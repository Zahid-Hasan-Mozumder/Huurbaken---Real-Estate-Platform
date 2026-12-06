import { cookies } from "next/headers";
import { connection } from "next/server";
import {
  ACCESS_TOKEN_COOKIE,
  REFRESH_TOKEN_COOKIE,
  verifyAccessToken,
  verifyRefreshToken,
  type AdminTokenPayload,
} from "@/lib/auth/admin-auth";

export type AdminSessionState =
  | { status: "authenticated"; session: AdminTokenPayload }
  | { status: "needs_refresh" }
  | { status: "unauthenticated" };

export async function getServerAdminSessionState(): Promise<AdminSessionState> {
  // Defer JWT expiry checks (Date.now()) to request time under Next.js 16 partialPrefetching
  await connection();

  const cookieStore = await cookies();
  const accessToken = cookieStore.get(ACCESS_TOKEN_COOKIE)?.value;
  const refreshToken = cookieStore.get(REFRESH_TOKEN_COOKIE)?.value;

  if (accessToken) {
    try {
      const payload = verifyAccessToken(accessToken);
      if (payload) {
        return { status: "authenticated", session: payload };
      }
    } catch {
      return { status: "unauthenticated" };
    }
  }

  if (refreshToken) {
    try {
      const refreshPayload = verifyRefreshToken(refreshToken);
      if (refreshPayload) {
        return { status: "needs_refresh" };
      }
    } catch {
      return { status: "unauthenticated" };
    }
  }

  return { status: "unauthenticated" };
}
