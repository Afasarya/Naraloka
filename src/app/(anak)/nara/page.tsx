"use client";

import React from "react";
import { NaraAvatar } from "@/components/nara/NaraAvatar";
import { NaraChat } from "@/components/nara/NaraChat";

export default function NaraPage() {
  return (
    <div className="flex flex-col h-[calc(100vh-68px)]">
      {/* Header */}
      <header
        className="px-4 py-3 bg-white border-b flex items-center gap-3"
        style={{ borderColor: "var(--color-neutral-200)" }}
      >
        <NaraAvatar size={40} />
        <div>
          <h1
            className="text-base font-bold"
            style={{ fontFamily: "var(--font-display)", color: "var(--color-primary-700)" }}
          >
            NARA
          </h1>
          <p className="text-xs" style={{ color: "var(--color-primary-600)" }}>
            Asisten belajarmu — siap membantu
          </p>
        </div>
      </header>

      {/* Chat */}
      <NaraChat fullPage />
    </div>
  );
}
