"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { IconHome, IconBook, IconChat, IconUser } from "@/components/icons";

const navItems = [
  { href: "/dashboard", label: "Beranda", icon: IconHome },
  { href: "/belajar", label: "Belajar", icon: IconBook },
  { href: "/nara", label: "NARA", icon: IconChat },
  { href: "/sertifikat", label: "Profil", icon: IconUser },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t"
      style={{ borderColor: "var(--color-neutral-200)" }}
    >
      <div className="flex items-center justify-around max-w-lg mx-auto" style={{ height: "68px", paddingBottom: "env(safe-area-inset-bottom)" }}>
        {navItems.map((item) => {
          const isActive = pathname.startsWith(item.href);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className="flex flex-col items-center gap-1 px-3 py-2 rounded-xl transition-colors"
              style={{
                color: isActive ? "var(--color-primary-600)" : "var(--color-neutral-500)",
                background: isActive ? "var(--color-nara-light)" : "transparent",
                minWidth: "64px",
              }}
              aria-label={item.label}
            >
              <Icon size={22} color={isActive ? "var(--color-primary-600)" : "var(--color-neutral-500)"} />
              <span
                className="text-xs font-semibold"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
