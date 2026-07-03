"use client";

import React from "react";
import { IconSpeaker } from "@/components/icons";

interface ContentReaderProps {
  children: React.ReactNode;
  title?: string;
}

/**
 * Wrapper for learning content. Sets proper typography
 * and includes a TTS trigger button.
 */
export function ContentReader({ children, title }: ContentReaderProps) {
  const handleTTS = () => {
    // Use browser SpeechSynthesis API for TTS
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const el = document.getElementById("content-reader-body");
      if (el) {
        const utterance = new SpeechSynthesisUtterance(el.innerText);
        utterance.lang = "id-ID";
        utterance.rate = 0.9;
        window.speechSynthesis.speak(utterance);
      }
    }
  };

  return (
    <div className="relative">
      {/* TTS floating button */}
      <button
        onClick={handleTTS}
        className="fixed bottom-24 left-4 z-20 btn btn-secondary btn-md shadow-lg"
        style={{
          borderRadius: "50px",
          backgroundColor: "#fff",
          borderColor: "var(--color-primary-600)",
          gap: "6px",
        }}
        aria-label="Dengarkan materi ini"
      >
        <IconSpeaker size={18} color="var(--color-primary-600)" />
        <span className="text-sm" style={{ color: "var(--color-primary-600)" }}>Dengarkan</span>
      </button>

      {/* Content */}
      <div id="content-reader-body">
        {title && (
          <h2
            className="text-xl font-bold mb-4"
            style={{ fontFamily: "var(--font-display)", color: "var(--color-primary-700)" }}
          >
            {title}
          </h2>
        )}
        <div
          className="prose max-w-none"
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "18px",
            lineHeight: "1.8",
            color: "var(--color-neutral-700)",
          }}
        >
          {children}
        </div>
      </div>
    </div>
  );
}
