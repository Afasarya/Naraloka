"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { NaraAvatar } from "./NaraAvatar";

interface NaraBubbleProps {
  message?: string;
  href?: string;
}

/**
 * Floating NARA bubble — appears proactively on learning pages.
 * Animates in with a subtle bounce.
 */
export function NaraBubble({
  message = "Hei, ada yang mau ditanyakan?",
  href = "/nara",
}: NaraBubbleProps) {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 2000);
    return () => clearTimeout(timer);
  }, []);

  if (dismissed || !visible) return null;

  return (
    <div
      className="fixed bottom-24 right-4 z-30 flex items-end gap-2"
      style={{
        animation: "fadeInUp 0.4s ease-out forwards",
      }}
    >
      {/* Message bubble */}
      <div
        className="card card-elevated px-4 py-3 max-w-[220px]"
        style={{ borderColor: "var(--color-primary-600)", borderWidth: "1px" }}
      >
        <p
          className="text-sm mb-2"
          style={{ color: "var(--color-primary-700)", fontFamily: "var(--font-body)" }}
        >
          {message}
        </p>
        <div className="flex gap-2">
          <Link
            href={href}
            className="btn btn-primary btn-sm flex-1 text-center"
            style={{ fontSize: "12px" }}
          >
            Tanya NARA
          </Link>
          <button
            onClick={() => setDismissed(true)}
            className="btn btn-ghost btn-sm"
            style={{ fontSize: "12px" }}
            aria-label="Tutup"
          >
            Nanti
          </button>
        </div>
      </div>

      {/* NARA avatar */}
      <NaraAvatar size={44} />
    </div>
  );
}
