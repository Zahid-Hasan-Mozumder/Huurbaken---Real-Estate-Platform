import { NextResponse, type NextRequest } from "next/server";
import { ACCESS_TOKEN_COOKIE, verifyAccessToken } from "@/lib/auth/admin-auth";
import { getPrismaClient, PropertyType } from "@/lib/prisma";
import { createPresignedGetUrl, isMinioS3Configured } from "@/lib/storage/s3";
import { isValidPropertyType } from "@/lib/validation/property-submission";

const NO_STORE_HEADERS = { "Cache-Control": "no-store" };

function resolvePhotoViewUrl(photo: { url: string; storageKey: string | null }, s3Ready: boolean) {
  if (s3Ready && photo.storageKey) {
    try {
      return createPresignedGetUrl(photo.storageKey, 3600);
    } catch {
      return photo.url;
    }
  }
  return photo.url;
}

export async function GET(request: NextRequest) {
  // Read cookies before try/catch so Next.js 16 Cache Components cleanly marks this route dynamic
  const accessToken = request.cookies.get(ACCESS_TOKEN_COOKIE)?.value;
  if (!accessToken) {
    return NextResponse.json(
      { error: "Unauthorized" },
      { status: 401, headers: NO_STORE_HEADERS }
    );
  }

  let session = null;
  try {
    session = verifyAccessToken(accessToken);
  } catch (err) {
    console.error("[admin-properties] Auth configuration error:", err);
    return NextResponse.json(
      { error: "Admin authentication is not properly configured." },
      { status: 500, headers: NO_STORE_HEADERS }
    );
  }

  if (!session) {
    return NextResponse.json(
      { error: "Unauthorized" },
      { status: 401, headers: NO_STORE_HEADERS }
    );
  }

  const { searchParams } = request.nextUrl;
  const search = (searchParams.get("search") ?? "").trim();
  const propertyTypeParam = (searchParams.get("propertyType") ?? "").trim();
  const currentlyRentedParam = (searchParams.get("currentlyRented") ?? "").trim();
  const page = Math.max(1, Number.parseInt(searchParams.get("page") ?? "1", 10) || 1);
  const limit = Math.min(
    50,
    Math.max(1, Number.parseInt(searchParams.get("limit") ?? "12", 10) || 12)
  );

  const where: {
    propertyType?: PropertyType;
    currentlyRented?: boolean;
    OR?: Array<{
      fullName?: { contains: string; mode: "insensitive" };
      email?: { contains: string; mode: "insensitive" };
      phone?: { contains: string; mode: "insensitive" };
      propertyAddress?: { contains: string; mode: "insensitive" };
    }>;
  } = {};

  if (propertyTypeParam && isValidPropertyType(propertyTypeParam)) {
    where.propertyType = propertyTypeParam as PropertyType;
  }

  if (currentlyRentedParam === "true") {
    where.currentlyRented = true;
  } else if (currentlyRentedParam === "false") {
    where.currentlyRented = false;
  }

  if (search) {
    where.OR = [
      { fullName: { contains: search, mode: "insensitive" } },
      { email: { contains: search, mode: "insensitive" } },
      { phone: { contains: search, mode: "insensitive" } },
      { propertyAddress: { contains: search, mode: "insensitive" } },
    ];
  }

  try {
    const prisma = getPrismaClient();
    const s3Ready = isMinioS3Configured();

    const [
      filteredTotal,
      items,
      allCount,
      rentedCount,
      multiUnitCount,
      unitsAggregate,
      totalPhotos,
    ] = await Promise.all([
      prisma.propertySubmission.count({ where }),
      prisma.propertySubmission.findMany({
        where,
        orderBy: { createdAt: "desc" },
        skip: (page - 1) * limit,
        take: limit,
        include: {
          photos: {
            orderBy: { sortOrder: "asc" },
          },
        },
      }),
      prisma.propertySubmission.count(),
      prisma.propertySubmission.count({ where: { currentlyRented: true } }),
      prisma.propertySubmission.count({
        where: {
          OR: [
            { propertyType: PropertyType.MULTI_UNIT_BUILDING },
            { propertyType: PropertyType.PORTFOLIO },
            { numberOfUnits: { gte: 2 } },
          ],
        },
      }),
      prisma.propertySubmission.aggregate({
        _sum: { numberOfUnits: true },
      }),
      prisma.propertyPhoto.count(),
    ]);

    const enrichedItems = items.map((item) => ({
      id: item.id,
      referenceCode: `HB-${item.id.slice(-6).toUpperCase()}`,
      fullName: item.fullName,
      email: item.email,
      phone: item.phone,
      propertyAddress: item.propertyAddress,
      propertyType: item.propertyType,
      numberOfUnits: item.numberOfUnits,
      currentlyRented: item.currentlyRented,
      additionalInfo: item.additionalInfo,
      privacyConsent: item.privacyConsent,
      privacyConsentAt: item.privacyConsentAt.toISOString(),
      locale: item.locale,
      createdAt: item.createdAt.toISOString(),
      photos: item.photos.map((photo) => ({
        id: photo.id,
        url: photo.url,
        viewUrl: resolvePhotoViewUrl(photo, s3Ready),
        fileName: photo.fileName,
        mimeType: photo.mimeType,
        sizeBytes: photo.sizeBytes,
        sortOrder: photo.sortOrder,
      })),
    }));

    return NextResponse.json(
      {
        items: enrichedItems,
        pagination: {
          page,
          limit,
          total: filteredTotal,
          totalPages: Math.max(1, Math.ceil(filteredTotal / limit)),
        },
        summary: {
          total: allCount,
          rentedCount,
          multiUnitCount,
          totalUnits: unitsAggregate._sum.numberOfUnits ?? 0,
          totalPhotos,
        },
      },
      { status: 200, headers: NO_STORE_HEADERS }
    );
  } catch (err) {
    console.error("[admin-properties] Database error:", err);
    return NextResponse.json(
      { error: "Unable to load submitted properties from the database." },
      { status: 500, headers: NO_STORE_HEADERS }
    );
  }
}
