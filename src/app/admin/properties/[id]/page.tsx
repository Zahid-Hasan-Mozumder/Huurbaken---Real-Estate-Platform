import { Suspense } from "react";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AdminPropertyDetailView } from "@/components/admin/AdminPropertyDetailView";
import { AdminSessionRefresher } from "@/components/admin/AdminSessionRefresher";
import { getServerAdminSessionState } from "@/lib/auth/admin-session";

export const metadata: Metadata = {
  title: "Property Details | Admin",
  robots: { index: false, follow: false },
};

async function ProtectedAdminPropertyDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const state = await getServerAdminSessionState();

  if (state.status === "unauthenticated") {
    redirect("/admin/login");
  }

  if (state.status === "needs_refresh") {
    return <AdminSessionRefresher />;
  }

  const { id } = await params;

  return (
    <AdminPropertyDetailView
      key={`${state.session.jti}-${id}`}
      propertyId={id}
      username={state.session.sub}
      expiresAt={state.session.exp}
    />
  );
}

export default function AdminPropertyDetailPage({
  params,
}: PageProps<"/admin/properties/[id]">) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-canvas">
          <div className="h-6 w-6 animate-spin rounded-full border-2 border-forest-900 border-t-gold-500" />
        </div>
      }
    >
      <ProtectedAdminPropertyDetail params={params} />
    </Suspense>
  );
}
