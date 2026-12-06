import { NextResponse, type NextRequest } from "next/server";
import { ACCESS_TOKEN_COOKIE, verifyAccessToken } from "@/lib/auth/admin-auth";
import { getPrismaClient } from "@/lib/prisma";
import { createPresignedGetUrl, deleteS3Object, isMinioS3Configured } from "@/lib/storage/s3";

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

export async function GET(
  request: NextRequest,
  context: RouteContext<"/api/admin/properties/[id]">
) {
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
  } catch {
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

  const { id } = await context.params;

  try {
    const prisma = getPrismaClient();
    const s3Ready = isMinioS3Configured();

    const item = await prisma.propertySubmission.findUnique({
      where: { id },
      include: {
        photos: {
          orderBy: { sortOrder: "asc" },
        },
      },
    });

    if (!item) {
      return NextResponse.json(
        { error: "Property submission not found." },
        { status: 404, headers: NO_STORE_HEADERS }
      );
    }

    return NextResponse.json(
      {
        property: {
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
          updatedAt: item.updatedAt.toISOString(),
          photos: item.photos.map((photo) => ({
            id: photo.id,
            url: photo.url,
            viewUrl: resolvePhotoViewUrl(photo, s3Ready),
            storageKey: photo.storageKey,
            fileName: photo.fileName,
            mimeType: photo.mimeType,
            sizeBytes: photo.sizeBytes,
            sortOrder: photo.sortOrder,
          })),
        },
      },
      { status: 200, headers: NO_STORE_HEADERS }
    );
  } catch (err) {
    console.error("[admin-property-detail] Database error:", err);
    return NextResponse.json(
      { error: "Unable to load property details." },
      { status: 500, headers: NO_STORE_HEADERS }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  context: RouteContext<"/api/admin/properties/[id]">
) {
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
  } catch {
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

  const { id } = await context.params;

  try {
    const prisma = getPrismaClient();
    const existing = await prisma.propertySubmission.findUnique({
      where: { id },
      include: { photos: true },
    });

    if (!existing) {
      return NextResponse.json(
        { error: "Property submission not found." },
        { status: 404, headers: NO_STORE_HEADERS }
      );
    }

    await prisma.propertySubmission.delete({ where: { id } });

    // Best-effort cleanup of uploaded objects from MinIO S3
    if (isMinioS3Configured() && existing.photos.length > 0) {
      await Promise.allSettled(
        existing.photos
          .map((photo) => photo.storageKey)
          .filter((key): key is string => Boolean(key))
          .map((key) => deleteS3Object(key))
      );
    }

    return NextResponse.json(
      { deleted: true, id },
      { status: 200, headers: NO_STORE_HEADERS }
    );
  } catch (err) {
    console.error("[admin-property-delete] Error:", err);
    return NextResponse.json(
      { error: "Unable to delete property submission." },
      { status: 500, headers: NO_STORE_HEADERS }
    );
  }
}
