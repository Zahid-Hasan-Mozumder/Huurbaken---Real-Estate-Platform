import { Suspense } from "react";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AdminLoginForm } from "@/components/admin/AdminLoginForm";
import { getServerAdminSessionState } from "@/lib/auth/admin-session";

export const metadata: Metadata = {
  title: "Admin Login",
  robots: { index: false, follow: false },
};

async function AdminLoginGate() {
  const state = await getServerAdminSessionState();
  if (state.status === "authenticated") {
    redirect("/admin");
  }
  return <AdminLoginForm />;
}

export default function AdminLoginPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-canvas">
          <div className="h-6 w-6 animate-spin rounded-full border-2 border-forest-900 border-t-gold-500" />
        </div>
      }
    >
      <AdminLoginGate />
    </Suspense>
  );
}
