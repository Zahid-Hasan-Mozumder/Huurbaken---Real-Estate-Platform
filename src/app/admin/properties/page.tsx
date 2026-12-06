import { Suspense } from "react";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AdminPropertiesView } from "@/components/admin/AdminPropertiesView";
import { AdminSessionRefresher } from "@/components/admin/AdminSessionRefresher";
import { getServerAdminSessionState } from "@/lib/auth/admin-session";

export const metadata: Metadata = {
  title: "Listed Properties | Admin",
  robots: { index: false, follow: false },
};

async function ProtectedAdminProperties() {
  const state = await getServerAdminSessionState();

  if (state.status === "unauthenticated") {
    redirect("/admin/login");
  }

  if (state.status === "needs_refresh") {
    return <AdminSessionRefresher />;
  }

  return (
    <AdminPropertiesView
      key={state.session.jti}
      username={state.session.sub}
      expiresAt={state.session.exp}
    />
  );
}

export default function AdminPropertiesPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-canvas">
          <div className="h-6 w-6 animate-spin rounded-full border-2 border-forest-900 border-t-gold-500" />
        </div>
      }
    >
      <ProtectedAdminProperties />
    </Suspense>
  );
}
