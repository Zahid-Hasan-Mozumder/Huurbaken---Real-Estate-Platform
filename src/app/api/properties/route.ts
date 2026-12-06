import { createHash } from "node:crypto";
import { NextResponse, type NextRequest } from "next/server";
import { getClientIp } from "@/lib/auth/admin-auth";
import { getPrismaClient } from "@/lib/prisma";
import {
  validatePropertySubmission,
  type PropertySubmissionInput,
} from "@/lib/validation/property-submission";

const NO_STORE_HEADERS = { "Cache-Control": "no-store" };

const SUBMIT_WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const SUBMIT_MAX_REQUESTS = 10;
const DUPLICATE_WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const MIN_FORM_FILL_MS = 1500;

const submissionRateMap = new Map<string, { count: number; resetAt: number }>();

function checkSubmissionRateLimit(ip: string): { allowed: boolean; retryAfterSeconds: number } {
  const now = Date.now();
  const entry = submissionRateMap.get(ip);

  if (!entry || now > entry.resetAt) {
    submissionRateMap.set(ip, { count: 1, resetAt: now + SUBMIT_WINDOW_MS });
    return { allowed: true, retryAfterSeconds: 0 };
  }

  if (entry.count >= SUBMIT_MAX_REQUESTS) {
    return {
      allowed: false,
      retryAfterSeconds: Math.max(1, Math.ceil((entry.resetAt - now) / 1000)),
    };
  }

  entry.count += 1;
  return { allowed: true, retryAfterSeconds: 0 };
}

function sha256(value: string): string {
  return createHash("sha256").update(value, "utf8").digest("hex");
}

export async function POST(request: NextRequest) {
  const clientIp = getClientIp(request);
  const rateLimit = checkSubmissionRateLimit(clientIp);

  if (!rateLimit.allowed) {
    return NextResponse.json(
      {
        code: "RATE_LIMITED",
        error: "Too many submissions. Please wait a few minutes before trying again.",
        retryAfterSeconds: rateLimit.retryAfterSeconds,
      },
      {
        status: 429,
        headers: {
          ...NO_STORE_HEADERS,
          "Retry-After": String(rateLimit.retryAfterSeconds),
        },
      }
    );
  }

  let body: Partial<PropertySubmissionInput>;
  try {
    body = (await request.json()) as Partial<PropertySubmissionInput>;
  } catch {
    return NextResponse.json(
      { code: "INVALID_JSON", error: "Invalid JSON request body." },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  }

  // Honeypot anti-spam trap (bots fill hidden 'website' field)
  if (typeof body.website === "string" && body.website.trim().length > 0) {
    return NextResponse.json(
      { code: "SPAM_DETECTED", error: "Submission rejected." },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  }

  // Minimum fill-time anti-bot check (only enforced when client sends formStartedAt)
  if (typeof body.formStartedAt === "number" && Number.isFinite(body.formStartedAt)) {
    const elapsed = Date.now() - body.formStartedAt;
    if (elapsed >= 0 && elapsed < MIN_FORM_FILL_MS) {
      return NextResponse.json(
        { code: "SUBMISSION_TOO_FAST", error: "Please review your details before submitting." },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }
  }

  const validation = validatePropertySubmission(body);
  if (!validation.valid) {
    return NextResponse.json(
      {
        code: "VALIDATION_ERROR",
        error: "Please check the highlighted form fields.",
        fieldErrors: validation.errors,
      },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  }

  const data = validation.data;
  const normalizedAddress = data.propertyAddress.toLowerCase().replace(/\s+/g, " ");
  const submissionHash = sha256(`${data.email}|${normalizedAddress}|${data.propertyType}`);
  const ipHash =
    clientIp !== "unknown"
      ? sha256(`${clientIp}|${process.env.JWT_ACCESS_SECRET ?? "huurbaken-salt"}`)
      : null;

  try {
    const prisma = getPrismaClient();

    // Prevent accidental duplicate submissions within 15 minutes
    const duplicateCutoff = new Date(Date.now() - DUPLICATE_WINDOW_MS);
    const existingDuplicate = await prisma.propertySubmission.findFirst({
      where: {
        submissionHash,
        createdAt: { gte: duplicateCutoff },
      },
      select: { id: true, createdAt: true },
    });

    if (existingDuplicate) {
      return NextResponse.json(
        {
          code: "DUPLICATE_SUBMISSION",
          error: "A submission for this property was already received recently.",
          existingId: existingDuplicate.id,
        },
        { status: 409, headers: NO_STORE_HEADERS }
      );
    }

    const created = await prisma.propertySubmission.create({
      data: {
        fullName: data.fullName,
        email: data.email,
        phone: data.phone,
        propertyAddress: data.propertyAddress,
        propertyType: data.propertyType,
        numberOfUnits: data.numberOfUnits,
        currentlyRented: data.currentlyRented,
        additionalInfo: data.additionalInfo,
        privacyConsent: data.privacyConsent,
        locale: data.locale,
        submissionHash,
        ipHash,
        photos:
          data.photos.length > 0
            ? {
                create: data.photos.map((photo, index) => ({
                  url: photo.url,
                  storageKey: photo.storageKey,
                  fileName: photo.fileName,
                  mimeType: photo.mimeType,
                  sizeBytes: photo.sizeBytes,
                  sortOrder: index,
                })),
              }
            : undefined,
      },
      select: {
        id: true,
        createdAt: true,
        _count: {
          select: { photos: true },
        },
      },
    });

    return NextResponse.json(
      {
        id: created.id,
        referenceCode: `HB-${created.id.slice(-6).toUpperCase()}`,
        createdAt: created.createdAt.toISOString(),
        photoCount: created._count.photos,
      },
      { status: 201, headers: NO_STORE_HEADERS }
    );
  } catch (err) {
    console.error("[properties-post] Database error:", err);
    return NextResponse.json(
      {
        code: "SERVER_ERROR",
        error: "We could not save your property submission right now. Please try again later.",
      },
      { status: 500, headers: NO_STORE_HEADERS }
    );
  }
}
