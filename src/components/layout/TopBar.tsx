"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { IconChevronLeft } from "@/components/icons";
import { ProgressBar } from "@/components/ui/ProgressBar";

interface TopBarProps {
  title: string;
  showBack?: boolean;
  backHref?: string;
  progress?: number; // 0-100, shows progress bar if provided
  rightAction?: React.ReactNode;
}

export function TopBar({ title, showBack = false, backHref, progress, rightAction }: TopBarProps) {
  const router = useRouter();

  const handleBack = () => {
    if (backHref) {
      router.push(backHref);
    } else {
      router.back();
    }
  };

  return (
    <header className="sticky top-0 z-30 bg-white border-b" style={{ borderColor: "var(--color-neutral-200)" }}>
      <div className="flex items-center gap-3 px-4 max-w-3xl mx-auto" style={{ height: "56px" }}>
        {showBack && (
          <button
            onClick={handleBack}
            className="p-2 -ml-2 rounded-xl hover:bg-[var(--color-neutral-100)] transition-colors"
            aria-label="Kembali"
          >
            <IconChevronLeft size={22} color="var(--color-primary-700)" />
          </button>
        )}
        <h1
          className="flex-1 text-base font-bold truncate"
          style={{ fontFamily: "var(--font-display)", color: "var(--color-primary-700)" }}
        >
          {title}
        </h1>
        {rightAction && <div className="flex-shrink-0">{rightAction}</div>}
      </div>
      {progress !== undefined && (
        <div className="px-4 pb-2 max-w-3xl mx-auto">
          <ProgressBar value={progress} size="sm" />
        </div>
      )}
    </header>
  );
}
