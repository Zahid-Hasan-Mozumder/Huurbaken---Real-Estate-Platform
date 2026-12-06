import { createHash, createHmac, randomUUID } from "node:crypto";

export const MAX_PROPERTY_PHOTOS = 10;
export const MAX_PHOTO_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB per photo

export const ALLOWED_PHOTO_MIME_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/heic",
  "image/heif",
] as const;

export type AllowedPhotoMimeType = (typeof ALLOWED_PHOTO_MIME_TYPES)[number];

export interface MinioS3Config {
  endpoint: string;
  publicBaseUrl: string;
  region: string;
  bucket: string;
  accessKey: string;
  secretKey: string;
}

export function getMinioS3Config(): MinioS3Config {
  const endpoint = (
    process.env.S3_ENDPOINT ||
    process.env.MINIO_ENDPOINT ||
    ""
  ).replace(/\/+$/, "");
  const region = process.env.S3_REGION || process.env.MINIO_REGION || process.env.AWS_REGION || "us-east-1";
  const bucket = process.env.S3_BUCKET || process.env.MINIO_BUCKET || process.env.AWS_S3_BUCKET || "";
  const accessKey =
    process.env.S3_ACCESS_KEY || process.env.MINIO_ACCESS_KEY || process.env.AWS_ACCESS_KEY_ID || "";
  const secretKey =
    process.env.S3_SECRET_KEY ||
    process.env.MINIO_SECRET_KEY ||
    process.env.AWS_SECRET_ACCESS_KEY ||
    "";
  const publicBaseUrl = (
    process.env.S3_PUBLIC_URL ||
    process.env.MINIO_PUBLIC_URL ||
    endpoint
  ).replace(/\/+$/, "");

  if (!endpoint || !bucket || !accessKey || !secretKey) {
    throw new Error(
      "Missing MinIO S3 configuration. Set S3_ENDPOINT, S3_BUCKET, S3_ACCESS_KEY, and S3_SECRET_KEY in .env."
    );
  }

  return { endpoint, publicBaseUrl, region, bucket, accessKey, secretKey };
}

export function isMinioS3Configured(): boolean {
  try {
    getMinioS3Config();
    return true;
  } catch {
    return false;
  }
}

function encodeRfc3986(value: string): string {
  return encodeURIComponent(value).replace(
    /[!'()*]/g,
    (ch) => `%${ch.charCodeAt(0).toString(16).toUpperCase()}`
  );
}

function encodeS3Path(pathValue: string): string {
  return pathValue
    .split("/")
    .filter((segment) => segment.length > 0)
    .map((segment) => encodeRfc3986(segment))
    .join("/");
}

function sha256Hex(value: string | Buffer): string {
  return createHash("sha256").update(value).digest("hex");
}

function hmacSha256(key: string | Buffer, data: string): Buffer {
  return createHmac("sha256", key).update(data, "utf8").digest();
}

function formatAmzDate(date: Date): { amzDate: string; dateStamp: string } {
  const iso = date.toISOString().replace(/[:-]|\.\d{3}/g, "");
  return {
    amzDate: iso, // YYYYMMDDTHHMMSSZ
    dateStamp: iso.slice(0, 8), // YYYYMMDD
  };
}

function getSigningKey(secretKey: string, dateStamp: string, region: string): Buffer {
  const kDate = hmacSha256(`AWS4${secretKey}`, dateStamp);
  const kRegion = hmacSha256(kDate, region);
  const kService = hmacSha256(kRegion, "s3");
  return hmacSha256(kService, "aws4_request");
}

export function sanitizeFileName(rawName: string): string {
  const base = rawName.split(/[/\\]/).pop() ?? "photo";
  const cleaned = base
    .normalize("NFKD")
    .replace(/[^a-zA-Z0-9._-]/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 100);
  return cleaned || "photo.jpg";
}

export function generatePropertyPhotoKey(fileName: string): string {
  const now = new Date();
  const year = now.getUTCFullYear();
  const month = String(now.getUTCMonth() + 1).padStart(2, "0");
  const safeName = sanitizeFileName(fileName);
  return `properties/${year}/${month}/${randomUUID()}-${safeName}`;
}

export function buildStoredObjectUrl(storageKey: string): string {
  const config = getMinioS3Config();
  return `${config.publicBaseUrl}/${encodeRfc3986(config.bucket)}/${encodeS3Path(storageKey)}`;
}

function createPresignedS3Url(options: {
  method: "GET" | "PUT";
  storageKey: string;
  expiresInSeconds: number;
  baseUrlOverride?: string;
}): string {
  const config = getMinioS3Config();
  const baseUrl = new URL(options.baseUrlOverride || config.endpoint);
  const { amzDate, dateStamp } = formatAmzDate(new Date());
  const credentialScope = `${dateStamp}/${config.region}/s3/aws4_request`;

  const basePathPrefix = baseUrl.pathname.replace(/\/+$/, "");
  const canonicalUri = `${basePathPrefix}/${encodeRfc3986(config.bucket)}/${encodeS3Path(options.storageKey)}`;

  const queryEntries: [string, string][] = [
    ["X-Amz-Algorithm", "AWS4-HMAC-SHA256"],
    ["X-Amz-Credential", `${config.accessKey}/${credentialScope}`],
    ["X-Amz-Date", amzDate],
    ["X-Amz-Expires", String(options.expiresInSeconds)],
    ["X-Amz-SignedHeaders", "host"],
  ];

  queryEntries.sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0));

  const canonicalQueryString = queryEntries
    .map(([k, v]) => `${encodeRfc3986(k)}=${encodeRfc3986(v)}`)
    .join("&");

  const canonicalHeaders = `host:${baseUrl.host}\n`;
  const signedHeaders = "host";

  const canonicalRequest = [
    options.method,
    canonicalUri,
    canonicalQueryString,
    canonicalHeaders,
    signedHeaders,
    "UNSIGNED-PAYLOAD",
  ].join("\n");

  const stringToSign = [
    "AWS4-HMAC-SHA256",
    amzDate,
    credentialScope,
    sha256Hex(canonicalRequest),
  ].join("\n");

  const signingKey = getSigningKey(config.secretKey, dateStamp, config.region);
  const signature = createHmac("sha256", signingKey).update(stringToSign, "utf8").digest("hex");

  return `${baseUrl.origin}${canonicalUri}?${canonicalQueryString}&X-Amz-Signature=${signature}`;
}

export function createPresignedPutUrl(storageKey: string, expiresInSeconds = 300): string {
  const config = getMinioS3Config();
  return createPresignedS3Url({
    method: "PUT",
    storageKey,
    expiresInSeconds,
    baseUrlOverride: config.publicBaseUrl,
  });
}

export function createPresignedGetUrl(storageKey: string, expiresInSeconds = 3600): string {
  const config = getMinioS3Config();
  return createPresignedS3Url({
    method: "GET",
    storageKey,
    expiresInSeconds,
    baseUrlOverride: config.publicBaseUrl,
  });
}

export async function deleteS3Object(storageKey: string): Promise<void> {
  const config = getMinioS3Config();
  const baseUrl = new URL(config.endpoint);
  const { amzDate, dateStamp } = formatAmzDate(new Date());
  const credentialScope = `${dateStamp}/${config.region}/s3/aws4_request`;

  const basePathPrefix = baseUrl.pathname.replace(/\/+$/, "");
  const canonicalUri = `${basePathPrefix}/${encodeRfc3986(config.bucket)}/${encodeS3Path(storageKey)}`;
  const payloadHash = sha256Hex("");

  const canonicalHeaders = [
    `host:${baseUrl.host}`,
    `x-amz-content-sha256:${payloadHash}`,
    `x-amz-date:${amzDate}`,
  ].join("\n") + "\n";

  const signedHeaders = "host;x-amz-content-sha256;x-amz-date";

  const canonicalRequest = [
    "DELETE",
    canonicalUri,
    "",
    canonicalHeaders,
    signedHeaders,
    payloadHash,
  ].join("\n");

  const stringToSign = [
    "AWS4-HMAC-SHA256",
    amzDate,
    credentialScope,
    sha256Hex(canonicalRequest),
  ].join("\n");

  const signingKey = getSigningKey(config.secretKey, dateStamp, config.region);
  const signature = createHmac("sha256", signingKey).update(stringToSign, "utf8").digest("hex");

  const authorization = `AWS4-HMAC-SHA256 Credential=${config.accessKey}/${credentialScope}, SignedHeaders=${signedHeaders}, Signature=${signature}`;

  const response = await fetch(`${baseUrl.origin}${canonicalUri}`, {
    method: "DELETE",
    headers: {
      "x-amz-content-sha256": payloadHash,
      "x-amz-date": amzDate,
      Authorization: authorization,
    },
  });

  if (!response.ok && response.status !== 404) {
    throw new Error(`MinIO S3 delete failed (${response.status}) for key ${storageKey}`);
  }
}
