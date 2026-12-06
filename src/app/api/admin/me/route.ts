import { NextResponse, type NextRequest } from "next/server";
import { ACCESS_TOKEN_COOKIE, verifyAccessToken } from "@/lib/auth/admin-auth";

const NO_STORE_HEADERS = { "Cache-Control": "no-store" };

export async function GET(request: NextRequest) {
  // Read cookies before try/catch so Next.js 16 Cache Components can cleanly mark this route dynamic
  const token = request.cookies.get(ACCESS_TOKEN_COOKIE)?.value;

  if (!token) {
    return NextResponse.json(
      { authenticated: false },
      { status: 401, headers: NO_STORE_HEADERS }
    );
  }

  try {
    const session = verifyAccessToken(token);

    if (!session) {
      return NextResponse.json(
        { authenticated: false },
        { status: 401, headers: NO_STORE_HEADERS }
      );
    }

    return NextResponse.json(
      {
        authenticated: true,
        admin: {
          username: session.sub,
          role: session.role,
        },
        expiresAt: session.exp,
      },
      { status: 200, headers: NO_STORE_HEADERS }
    );
  } catch (err) {
    console.error("[admin-me] Auth configuration error:", err);
    return NextResponse.json(
      { error: "Admin authentication is not properly configured on the server." },
      { status: 500, headers: NO_STORE_HEADERS }
    );
  }
}
