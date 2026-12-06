import { NextResponse, type NextRequest } from "next/server";
import {
  checkLoginRateLimit,
  clearFailedLogins,
  getClientIp,
  issueAdminTokenPair,
  recordFailedLogin,
  setAdminAuthCookies,
  verifyAdminCredentials,
} from "@/lib/auth/admin-auth";

const NO_STORE_HEADERS = { "Cache-Control": "no-store" };

export async function POST(request: NextRequest) {
  const clientIp = getClientIp(request);
  const rateLimit = checkLoginRateLimit(clientIp);

  if (!rateLimit.allowed) {
    return NextResponse.json(
      {
        error: "Too many failed login attempts. Please try again later.",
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

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON request body." },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  }

  const username =
    typeof (body as { username?: unknown })?.username === "string"
      ? (body as { username: string }).username.trim()
      : "";
  const password =
    typeof (body as { password?: unknown })?.password === "string"
      ? (body as { password: string }).password
      : "";

  if (!username || !password) {
    return NextResponse.json(
      { error: "Username and password are required." },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  }

  let isValid = false;
  try {
    isValid = verifyAdminCredentials(username, password);
  } catch (err) {
    console.error("[admin-login] Auth configuration error:", err);
    return NextResponse.json(
      { error: "Admin authentication is not properly configured on the server." },
      { status: 500, headers: NO_STORE_HEADERS }
    );
  }

  if (!isValid) {
    recordFailedLogin(clientIp);
    return NextResponse.json(
      { error: "Invalid username or password." },
      { status: 401, headers: NO_STORE_HEADERS }
    );
  }

  clearFailedLogins(clientIp);
  const tokens = issueAdminTokenPair(username);

  const response = NextResponse.json(
    {
      authenticated: true,
      admin: {
        username,
        role: "admin" as const,
      },
      expiresAt: tokens.accessExpiresAt,
    },
    { status: 200, headers: NO_STORE_HEADERS }
  );

  setAdminAuthCookies(response, tokens);
  return response;
}
