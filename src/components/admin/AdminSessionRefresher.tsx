"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export function AdminSessionRefresher() {
  const router = useRouter();

  useEffect(() => {
    let active = true;

    async function refresh() {
      try {
        const res = await fetch("/api/admin/refresh", {
          method: "POST",
          credentials: "same-origin",
        });

        if (!active) return;

        if (res.ok) {
          router.refresh();
        } else {
          router.replace("/admin/login");
        }
      } catch {
        if (active) {
          router.replace("/admin/login");
        }
      }
    }

    refresh();
    return () => {
      active = false;
    };
  }, [router]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-canvas px-6">
      <div className="flex flex-col items-center gap-3 rounded-2xl border border-border bg-surface px-8 py-6 shadow-(--shadow-card)">
        <div className="h-6 w-6 animate-spin rounded-full border-2 border-forest-900 border-t-gold-500" />
        <p className="text-sm font-medium text-ink-600">Refreshing admin session...</p>
      </div>
    </div>
  );
}
