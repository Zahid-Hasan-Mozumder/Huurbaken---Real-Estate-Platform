import { Suspense } from "react";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AdminDashboardView } from "@/components/admin/AdminDashboardView";
import { AdminSessionRefresher } from "@/components/admin/AdminSessionRefresher";
import { getServerAdminSessionState } from "@/lib/auth/admin-session";

export const metadata: Metadata = {
  title: "Admin Dashboard",
  robots: { index: false, follow: false },
};

async function ProtectedAdminDashboard() {
  const state = await getServerAdminSessionState();

  if (state.status === "unauthenticated") {
    redirect("/admin/login");
  }

  if (state.status === "needs_refresh") {
    return <AdminSessionRefresher />;
  }

  return (
    <AdminDashboardView
      key={state.session.jti}
      username={state.session.sub}
      expiresAt={state.session.exp}
    />
  );
}

export default function AdminDashboardPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-canvas">
          <div className="h-6 w-6 animate-spin rounded-full border-2 border-forest-900 border-t-gold-500" />
        </div>
      }
    >
      <ProtectedAdminDashboard />
    </Suspense>
  );
}
