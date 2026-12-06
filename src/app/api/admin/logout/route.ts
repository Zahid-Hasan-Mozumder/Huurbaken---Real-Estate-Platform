import { NextResponse } from "next/server";
import { clearAdminAuthCookies } from "@/lib/auth/admin-auth";

const NO_STORE_HEADERS = { "Cache-Control": "no-store" };

export async function POST() {
  const response = NextResponse.json(
    { authenticated: false, message: "Logged out successfully." },
    { status: 200, headers: NO_STORE_HEADERS }
  );

  clearAdminAuthCookies(response);
  return response;
}
