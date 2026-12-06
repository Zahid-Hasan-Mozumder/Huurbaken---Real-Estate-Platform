import { createHash, createHmac, randomUUID, timingSafeEqual } from "node:crypto";
import type { NextRequest, NextResponse } from "next/server";

export const ACCESS_TOKEN_COOKIE = "access_token";
export const REFRESH_TOKEN_COOKIE = "refresh_token";

export const ACCESS_TOKEN_TTL_SECONDS = 15 * 60; // 15 minutes
export const REFRESH_TOKEN_TTL_SECONDS = 7 * 24 * 60 * 60; // 7 days

const TOKEN_ISSUER = "huurbaken-admin";

export type AdminTokenType = "access" | "refresh";

export interface AdminTokenPayload {
  sub: string;
  role: "admin";
  typ: AdminTokenType;
  iss: string;
  jti: string;
  iat: number;
  exp: number;
}

interface AdminEnvConfig {
  username: string;
  password: string;
  accessSecret: string;
  refreshSecret: string;
}

export function getAdminEnvConfig(): AdminEnvConfig {
  const username = process.env.ADMIN_USERNAME;
  const password = process.env.ADMIN_PASSWORD;
  const accessSecret = process.env.JWT_ACCESS_SECRET;
  const refreshSecret = process.env.JWT_REFRESH_SECRET;

  if (!username || !password || !accessSecret || !refreshSecret) {
    throw new Error(
      "Missing admin auth environment variables. Configure ADMIN_USERNAME, ADMIN_PASSWORD, JWT_ACCESS_SECRET, and JWT_REFRESH_SECRET in .env."
    );
  }

  return { username, password, accessSecret, refreshSecret };
}

function sha256Buffer(value: string): Buffer {
  return createHash("sha256").update(value, "utf8").digest();
}

function constantTimeStringEqual(a: string, b: string): boolean {
  return timingSafeEqual(sha256Buffer(a), sha256Buffer(b));
}

export function verifyAdminCredentials(username: string, password: string): boolean {
  const config = getAdminEnvConfig();
  const userMatches = constantTimeStringEqual(username, config.username);
  const passMatches = constantTimeStringEqual(password, config.password);
  return userMatches && passMatches;
}

function base64UrlEncode(input: string | Buffer): string {
  return Buffer.from(input).toString("base64url");
}

function base64UrlDecode(input: string): string {
  return Buffer.from(input, "base64url").toString("utf8");
}

function signJwt(payload: AdminTokenPayload, secret: string): string {
  const header = { alg: "HS256", typ: "JWT" };
  const encodedHeader = base64UrlEncode(JSON.stringify(header));
  const encodedPayload = base64UrlEncode(JSON.stringify(payload));
  const signingInput = `${encodedHeader}.${encodedPayload}`;
  const signature = createHmac("sha256", secret).update(signingInput).digest("base64url");
  return `${signingInput}.${signature}`;
}

function verifyJwt(
  token: string,
  secret: string,
  expectedType: AdminTokenType
): AdminTokenPayload | null {
  try {
    const parts = token.split(".");
    if (parts.length !== 3) return null;

    const [encodedHeader, encodedPayload, encodedSignature] = parts;
    const header = JSON.parse(base64UrlDecode(encodedHeader)) as { alg?: string; typ?: string };
    if (header.alg !== "HS256" || header.typ !== "JWT") return null;

    const signingInput = `${encodedHeader}.${encodedPayload}`;
    const expectedSig = createHmac("sha256", secret).update(signingInput).digest();
    const actualSig = Buffer.from(encodedSignature, "base64url");

    if (expectedSig.length !== actualSig.length || !timingSafeEqual(expectedSig, actualSig)) {
      return null;
    }

    const payload = JSON.parse(base64UrlDecode(encodedPayload)) as Partial<AdminTokenPayload>;
    const now = Math.floor(Date.now() / 1000);

    if (
      payload.iss !== TOKEN_ISSUER ||
      payload.role !== "admin" ||
      payload.typ !== expectedType ||
      typeof payload.sub !== "string" ||
      typeof payload.exp !== "number" ||
      typeof payload.iat !== "number" ||
      typeof payload.jti !== "string" ||
      payload.exp <= now
    ) {
      return null;
    }

    return payload as AdminTokenPayload;
  } catch {
    return null;
  }
}

export function issueAdminTokenPair(username: string): {
  accessToken: string;
  refreshToken: string;
  accessExpiresAt: number;
  refreshExpiresAt: number;
} {
  const config = getAdminEnvConfig();
  const now = Math.floor(Date.now() / 1000);
  const accessExpiresAt = now + ACCESS_TOKEN_TTL_SECONDS;
  const refreshExpiresAt = now + REFRESH_TOKEN_TTL_SECONDS;

  const accessToken = signJwt(
    {
      sub: username,
      role: "admin",
      typ: "access",
      iss: TOKEN_ISSUER,
      jti: randomUUID(),
      iat: now,
      exp: accessExpiresAt,
    },
    config.accessSecret
  );

  const refreshToken = signJwt(
    {
      sub: username,
      role: "admin",
      typ: "refresh",
      iss: TOKEN_ISSUER,
      jti: randomUUID(),
      iat: now,
      exp: refreshExpiresAt,
    },
    config.refreshSecret
  );

  return { accessToken, refreshToken, accessExpiresAt, refreshExpiresAt };
}

export function verifyAccessToken(token: string): AdminTokenPayload | null {
  const config = getAdminEnvConfig();
  const payload = verifyJwt(token, config.accessSecret, "access");
  if (!payload || !constantTimeStringEqual(payload.sub, config.username)) {
    return null;
  }
  return payload;
}

export function verifyRefreshToken(token: string): AdminTokenPayload | null {
  const config = getAdminEnvConfig();
  const payload = verifyJwt(token, config.refreshSecret, "refresh");
  if (!payload || !constantTimeStringEqual(payload.sub, config.username)) {
    return null;
  }
  return payload;
}

function isSecureCookieEnabled(): boolean {
  if (process.env.COOKIE_SECURE === "true") return true;
  if (process.env.COOKIE_SECURE === "false") return false;
  return process.env.NODE_ENV === "production";
}

export function setAdminAuthCookies(
  response: NextResponse,
  tokens: { accessToken: string; refreshToken: string }
): void {
  const secure = isSecureCookieEnabled();

  response.cookies.set(ACCESS_TOKEN_COOKIE, tokens.accessToken, {
    httpOnly: true,
    secure,
    sameSite: "lax",
    path: "/",
    maxAge: ACCESS_TOKEN_TTL_SECONDS,
  });

  response.cookies.set(REFRESH_TOKEN_COOKIE, tokens.refreshToken, {
    httpOnly: true,
    secure,
    sameSite: "lax",
    path: "/",
    maxAge: REFRESH_TOKEN_TTL_SECONDS,
  });
}

export function clearAdminAuthCookies(response: NextResponse): void {
  const secure = isSecureCookieEnabled();

  response.cookies.set(ACCESS_TOKEN_COOKIE, "", {
    httpOnly: true,
    secure,
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });

  response.cookies.set(REFRESH_TOKEN_COOKIE, "", {
    httpOnly: true,
    secure,
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
}

export function getAdminFromRequest(request: NextRequest): AdminTokenPayload | null {
  const token = request.cookies.get(ACCESS_TOKEN_COOKIE)?.value;
  if (!token) return null;
  return verifyAccessToken(token);
}

// Simple in-memory login brute-force rate limiter (per client IP)
const LOGIN_WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const LOGIN_MAX_FAILURES = 10;

interface RateLimitEntry {
  count: number;
  resetAt: number;
}

const loginAttempts = new Map<string, RateLimitEntry>();

export function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

export function checkLoginRateLimit(ip: string): { allowed: boolean; retryAfterSeconds: number } {
  const now = Date.now();
  const entry = loginAttempts.get(ip);

  if (!entry || now > entry.resetAt) {
    if (entry) loginAttempts.delete(ip);
    return { allowed: true, retryAfterSeconds: 0 };
  }

  if (entry.count >= LOGIN_MAX_FAILURES) {
    return {
      allowed: false,
      retryAfterSeconds: Math.max(1, Math.ceil((entry.resetAt - now) / 1000)),
    };
  }

  return { allowed: true, retryAfterSeconds: 0 };
}

export function recordFailedLogin(ip: string): void {
  const now = Date.now();
  const entry = loginAttempts.get(ip);

  if (!entry || now > entry.resetAt) {
    loginAttempts.set(ip, { count: 1, resetAt: now + LOGIN_WINDOW_MS });
    return;
  }

  entry.count += 1;
}

export function clearFailedLogins(ip: string): void {
  loginAttempts.delete(ip);
}
