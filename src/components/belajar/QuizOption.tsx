"use client";

import React from "react";

interface QuizOptionProps {
  label: string; // "A", "B", "C", "D"
  text: string;
  state: "default" | "selected" | "correct" | "incorrect";
  onSelect: () => void;
  disabled?: boolean;
}

export function QuizOption({ label, text, state, onSelect, disabled = false }: QuizOptionProps) {
  const getStyles = (): { bg: string; border: string; text: string; labelBg: string; labelText: string } => {
    switch (state) {
      case "selected":
        return {
          bg: "var(--color-nara-light)",
          border: "var(--color-primary-600)",
          text: "var(--color-primary-700)",
          labelBg: "var(--color-primary-600)",
          labelText: "#fff",
        };
      case "correct":
        return {
          bg: "var(--color-success-100)",
          border: "var(--color-success-600)",
          text: "var(--color-primary-700)",
          labelBg: "var(--color-success-600)",
          labelText: "#fff",
        };
      case "incorrect":
        return {
          bg: "var(--color-danger-100)",
          border: "var(--color-danger-600)",
          text: "var(--color-primary-700)",
          labelBg: "var(--color-danger-600)",
          labelText: "#fff",
        };
      default:
        return {
          bg: "#fff",
          border: "var(--color-neutral-300)",
          text: "var(--color-neutral-700)",
          labelBg: "var(--color-neutral-200)",
          labelText: "var(--color-neutral-600)",
        };
    }
  };

  const styles = getStyles();

  return (
    <button
      onClick={onSelect}
      disabled={disabled}
      className="w-full flex items-center gap-4 px-4 py-4 rounded-2xl border-2 transition-all text-left"
      style={{
        backgroundColor: styles.bg,
        borderColor: styles.border,
        color: styles.text,
        minHeight: "56px",
        cursor: disabled ? "default" : "pointer",
        transform: state === "selected" ? "scale(1.01)" : "scale(1)",
      }}
      aria-label={`Pilihan ${label}: ${text}`}
    >
      {/* Letter label */}
      <span
        className="w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold flex-shrink-0"
        style={{
          backgroundColor: styles.labelBg,
          color: styles.labelText,
          fontFamily: "var(--font-display)",
        }}
      >
        {label}
      </span>
      {/* Answer text */}
      <span
        className="text-base font-medium flex-1"
        style={{ fontFamily: "var(--font-body)", fontSize: "16px" }}
      >
        {text}
      </span>
    </button>
  );
}
