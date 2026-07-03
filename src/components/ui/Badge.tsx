import React from "react";

type BadgeStatus = "selesai" | "sedang" | "terkunci" | "alert" | "aktif" | "perlu_perhatian" | "hampir_selesai" | "tidak_aktif";

interface BadgeProps {
  status: BadgeStatus;
  label?: string;
  className?: string;
}

const statusConfig: Record<BadgeStatus, { bg: string; text: string; defaultLabel: string }> = {
  selesai:          { bg: "var(--color-primary-600)", text: "#fff",                        defaultLabel: "Selesai" },
  sedang:           { bg: "var(--color-warning-100)", text: "var(--color-warning-600)",     defaultLabel: "Sedang" },
  terkunci:         { bg: "var(--color-neutral-200)", text: "var(--color-neutral-500)",     defaultLabel: "Terkunci" },
  alert:            { bg: "var(--color-danger-100)",  text: "var(--color-danger-600)",      defaultLabel: "Perhatian" },
  aktif:            { bg: "var(--color-success-100)", text: "var(--color-success-600)",     defaultLabel: "Aktif" },
  perlu_perhatian:  { bg: "var(--color-danger-100)",  text: "var(--color-danger-600)",      defaultLabel: "Perlu Perhatian" },
  hampir_selesai:   { bg: "var(--color-info-100)",    text: "var(--color-info-600)",        defaultLabel: "Hampir Selesai" },
  tidak_aktif:      { bg: "var(--color-neutral-200)", text: "var(--color-neutral-500)",     defaultLabel: "Tidak Aktif" },
};

export function Badge({ status, label, className = "" }: BadgeProps) {
  const config = statusConfig[status];
  return (
    <span
      className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${className}`}
      style={{
        backgroundColor: config.bg,
        color: config.text,
        fontFamily: "var(--font-display)",
      }}
    >
      {label || config.defaultLabel}
    </span>
  );
}
