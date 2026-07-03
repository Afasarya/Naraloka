"use client";

import React from "react";
import Link from "next/link";
import { getModulIcon } from "@/components/icons";
import { IconCheck, IconLock } from "@/components/icons";
import { CircularProgress } from "@/components/ui/ProgressBar";
import type { Modul } from "@/lib/dummy-data";

interface ModulCardProps {
  modul: Modul;
}

export function ModulCard({ modul }: ModulCardProps) {
  const isLocked = modul.status === "terkunci";
  const isDone = modul.status === "selesai";

  const cardStyle: React.CSSProperties = isDone
    ? { background: "var(--color-nara-light)", borderColor: "var(--color-primary-600)" }
    : isLocked
    ? { background: "var(--color-neutral-100)", borderColor: "var(--color-neutral-300)", opacity: 0.7 }
    : { background: "#fff", borderColor: "var(--color-primary-600)" };

  const content = (
    <div
      className="card p-4 h-full flex flex-col gap-3 transition-all"
      style={{ ...cardStyle, borderWidth: isDone || modul.status === "sedang" ? "2px" : "1px" }}
    >
      {/* Icon + Status */}
      <div className="flex items-start justify-between">
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center"
          style={{
            backgroundColor: isLocked ? "var(--color-neutral-200)" : isDone ? "var(--color-primary-600)" : "var(--color-nara-light)",
          }}
        >
          {getModulIcon(modul.iconType, {
            size: 24,
            color: isLocked ? "var(--color-neutral-500)" : isDone ? "#fff" : "var(--color-primary-600)",
          })}
        </div>
        {isDone ? (
          <div
            className="w-8 h-8 rounded-full flex items-center justify-center"
            style={{ backgroundColor: "var(--color-success-600)" }}
          >
            <IconCheck size={16} color="#fff" />
          </div>
        ) : isLocked ? (
          <IconLock size={20} color="var(--color-neutral-400)" />
        ) : (
          <CircularProgress value={modul.progress} size={36} strokeWidth={3} showLabel />
        )}
      </div>

      {/* Text */}
      <div className="flex-1">
        <h3
          className="text-sm font-bold mb-0.5"
          style={{
            fontFamily: "var(--font-display)",
            color: isLocked ? "var(--color-neutral-500)" : "var(--color-primary-700)",
          }}
        >
          {modul.judul}
        </h3>
        <p
          className="text-xs"
          style={{ color: "var(--color-neutral-500)", fontFamily: "var(--font-body)" }}
        >
          {modul.topik}
        </p>
      </div>

      {/* Progress text */}
      {!isLocked && !isDone && (
        <p className="text-xs" style={{ color: "var(--color-primary-600)", fontFamily: "var(--font-display)", fontWeight: 600 }}>
          Halaman {modul.halamanSekarang}/{modul.jumlahHalaman}
        </p>
      )}
      {isDone && (
        <p className="text-xs font-semibold" style={{ color: "var(--color-success-600)", fontFamily: "var(--font-display)" }}>
          Selesai
        </p>
      )}
    </div>
  );

  if (isLocked) {
    return <div className="cursor-not-allowed">{content}</div>;
  }

  return (
    <Link href={`/belajar/${modul.id}`} className="block hover:no-underline">
      {content}
    </Link>
  );
}
