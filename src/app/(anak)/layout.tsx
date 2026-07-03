"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import { BottomNav } from "@/components/layout/BottomNav";

export default function AnakLayout({ children }: { children: React.ReactNode }) {
  const { isLoggedIn, role } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoggedIn || role !== "anak") {
      router.replace("/login");
    }
  }, [isLoggedIn, role, router]);

  if (!isLoggedIn || role !== "anak") {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: "var(--color-neutral-50)" }}>
        <div className="text-center space-y-2">
          <div
            className="w-8 h-8 border-3 border-[var(--color-primary-600)] border-t-transparent rounded-full mx-auto"
            style={{ animation: "spin 0.8s linear infinite" }}
          />
          <p className="text-sm" style={{ color: "var(--color-neutral-500)" }}>Memuat...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen" style={{ background: "var(--color-neutral-50)" }}>
      <main className="pb-safe max-w-lg mx-auto">
        {children}
      </main>
      <BottomNav />
    </div>
  );
}
