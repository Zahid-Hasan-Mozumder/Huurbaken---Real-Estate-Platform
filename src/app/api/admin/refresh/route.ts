import { NextResponse, type NextRequest } from "next/server";
import {
  clearAdminAuthCookies,
  issueAdminTokenPair,
  REFRESH_TOKEN_COOKIE,
  setAdminAuthCookies,
  verifyRefreshToken,
} from "@/lib/auth/admin-auth";

const NO_STORE_HEADERS = { "Cache-Control": "no-store" };

export async function POST(request: NextRequest) {
  const refreshToken = request.cookies.get(REFRESH_TOKEN_COOKIE)?.value;

  if (!refreshToken) {
    const response = NextResponse.json(
      { authenticated: false, error: "Refresh token is missing." },
      { status: 401, headers: NO_STORE_HEADERS }
    );
    clearAdminAuthCookies(response);
    return response;
  }

  let payload = null;
  try {
    payload = verifyRefreshToken(refreshToken);
  } catch (err) {
    console.error("[admin-refresh] Auth configuration error:", err);
    return NextResponse.json(
      { error: "Admin authentication is not properly configured on the server." },
      { status: 500, headers: NO_STORE_HEADERS }
    );
  }

  if (!payload) {
    const response = NextResponse.json(
      { authenticated: false, error: "Invalid or expired refresh token." },
      { status: 401, headers: NO_STORE_HEADERS }
    );
    clearAdminAuthCookies(response);
    return response;
  }

  const tokens = issueAdminTokenPair(payload.sub);

  const response = NextResponse.json(
    {
      authenticated: true,
      admin: {
        username: payload.sub,
        role: payload.role,
      },
      expiresAt: tokens.accessExpiresAt,
    },
    { status: 200, headers: NO_STORE_HEADERS }
  );

  setAdminAuthCookies(response, tokens);
  return response;
}
