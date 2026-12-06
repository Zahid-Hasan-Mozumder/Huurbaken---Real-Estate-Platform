import { NextResponse, type NextRequest } from "next/server";
import { getClientIp } from "@/lib/auth/admin-auth";
import {
  ALLOWED_PHOTO_MIME_TYPES,
  buildStoredObjectUrl,
  createPresignedPutUrl,
  generatePropertyPhotoKey,
  MAX_PHOTO_SIZE_BYTES,
  MAX_PROPERTY_PHOTOS,
} from "@/lib/storage/s3";

const NO_STORE_HEADERS = { "Cache-Control": "no-store" };

const PRESIGN_WINDOW_MS = 15 * 60 * 1000;
const PRESIGN_MAX_REQUESTS = 20;
const presignRequests = new Map<string, { count: number; resetAt: number }>();

function checkPresignRateLimit(ip: string): { allowed: boolean; retryAfterSeconds: number } {
  const now = Date.now();
  const entry = presignRequests.get(ip);

  if (!entry || now > entry.resetAt) {
    presignRequests.set(ip, { count: 1, resetAt: now + PRESIGN_WINDOW_MS });
    return { allowed: true, retryAfterSeconds: 0 };
  }

  if (entry.count >= PRESIGN_MAX_REQUESTS) {
    return {
      allowed: false,
      retryAfterSeconds: Math.max(1, Math.ceil((entry.resetAt - now) / 1000)),
    };
  }

  entry.count += 1;
  return { allowed: true, retryAfterSeconds: 0 };
}

interface PresignFileRequest {
  fileName: string;
  mimeType: string;
  sizeBytes: number;
}

export async function POST(request: NextRequest) {
  const ip = getClientIp(request);
  const rateLimit = checkPresignRateLimit(ip);

  if (!rateLimit.allowed) {
    return NextResponse.json(
      {
        code: "RATE_LIMITED",
        error: "Too many upload requests. Please try again shortly.",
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

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { code: "INVALID_JSON", error: "Invalid JSON payload." },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  }

  const rawFiles = (body as { files?: unknown })?.files;
  if (!Array.isArray(rawFiles) || rawFiles.length === 0) {
    return NextResponse.json(
      { code: "NO_FILES", error: "At least one image file must be specified." },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  }

  if (rawFiles.length > MAX_PROPERTY_PHOTOS) {
    return NextResponse.json(
      {
        code: "TOO_MANY_FILES",
        error: `A maximum of ${MAX_PROPERTY_PHOTOS} photos can be uploaded per property.`,
      },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  }

  const validatedFiles: PresignFileRequest[] = [];
  for (const item of rawFiles) {
    const fileName =
      typeof (item as { fileName?: unknown })?.fileName === "string"
        ? (item as { fileName: string }).fileName.trim()
        : "";
    const mimeType =
      typeof (item as { mimeType?: unknown })?.mimeType === "string"
        ? (item as { mimeType: string }).mimeType.trim().toLowerCase()
        : "";
    const sizeBytes = Number((item as { sizeBytes?: unknown })?.sizeBytes);

    if (!fileName || fileName.length > 255) {
      return NextResponse.json(
        { code: "INVALID_FILE_NAME", error: "Each photo must have a valid filename." },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }

    if (!(ALLOWED_PHOTO_MIME_TYPES as readonly string[]).includes(mimeType)) {
      return NextResponse.json(
        {
          code: "INVALID_FILE_TYPE",
          error: `Unsupported image type "${mimeType}". Allowed: JPG, PNG, WebP, HEIC.`,
        },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }

    if (!Number.isInteger(sizeBytes) || sizeBytes <= 0 || sizeBytes > MAX_PHOTO_SIZE_BYTES) {
      return NextResponse.json(
        {
          code: "FILE_TOO_LARGE",
          error: "Each photo must be between 1 byte and 10 MB.",
        },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }

    validatedFiles.push({ fileName, mimeType, sizeBytes });
  }

  try {
    const expiresInSeconds = 300; // 5 minutes
    const uploads = validatedFiles.map((file) => {
      const storageKey = generatePropertyPhotoKey(file.fileName);
      const uploadUrl = createPresignedPutUrl(storageKey, expiresInSeconds);
      const url = buildStoredObjectUrl(storageKey);

      return {
        fileName: file.fileName,
        mimeType: file.mimeType,
        sizeBytes: file.sizeBytes,
        storageKey,
        uploadUrl,
        url,
        expiresInSeconds,
      };
    });

    return NextResponse.json({ uploads }, { status: 200, headers: NO_STORE_HEADERS });
  } catch (err) {
    console.error("[uploads-presign] MinIO S3 configuration error:", err);
    return NextResponse.json(
      {
        code: "STORAGE_NOT_CONFIGURED",
        error: "Object storage (MinIO S3) is not configured on the server.",
      },
      { status: 503, headers: NO_STORE_HEADERS }
    );
  }
}
