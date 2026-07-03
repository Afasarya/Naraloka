"use client";

import React from "react";
import Link from "next/link";
import { useAuth } from "@/lib/auth-context";
import { Card } from "@/components/ui/Card";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { IconBook, IconChat, IconTrophy } from "@/components/icons";
import { getLencanaIcon } from "@/components/icons";
import { NaraAvatar } from "@/components/nara/NaraAvatar";

const days = ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"];

export default function DashboardPage() {
  const { anakUser } = useAuth();

  if (!anakUser) return null;

  const maxActivity = Math.max(...anakUser.aktivitasMingguan, 1);

  return (
    <div className="px-4 py-6 space-y-6 animate-fade-in-up">
      {/* Greeting */}
      <div>
        <h1
          className="text-2xl font-extrabold"
          style={{ fontFamily: "var(--font-display)", color: "var(--color-primary-700)" }}
        >
          Halo, {anakUser.nama.split(" ")[0]}!
        </h1>
        <p className="text-sm mt-1" style={{ color: "var(--color-neutral-500)" }}>
          Ayo lanjutkan belajarmu hari ini
        </p>
      </div>

      {/* Progress Card */}
      <Card variant="elevated" padding="lg">
        <div className="flex items-center justify-between mb-3">
          <div>
            <p className="text-xs font-semibold" style={{ color: "var(--color-neutral-500)", fontFamily: "var(--font-display)" }}>
              Jenjang Kamu
            </p>
            <p className="text-lg font-bold" style={{ fontFamily: "var(--font-display)", color: "var(--color-primary-700)" }}>
              {anakUser.jenjang}
            </p>
          </div>
          <div
            className="text-2xl font-extrabold"
            style={{ fontFamily: "var(--font-display)", color: "var(--color-primary-600)" }}
          >
            {anakUser.progress}%
          </div>
        </div>
        <ProgressBar value={anakUser.progress} size="lg" animated />
        <p className="text-xs mt-2" style={{ color: "var(--color-neutral-500)" }}>
          {anakUser.progress < 50
            ? "Terus semangat, kamu sudah di jalur yang benar!"
            : anakUser.progress < 90
            ? "Hebat! Kamu sudah lebih dari setengah jalan!"
            : "Luar biasa! Sebentar lagi kamu lulus!"}
        </p>
      </Card>

      {/* Action Buttons */}
      <div className="grid grid-cols-3 gap-3">
        <Link href="/belajar" className="block">
          <Card variant="elevated" interactive padding="md" className="text-center">
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-2"
              style={{ backgroundColor: "var(--color-nara-light)" }}
            >
              <IconBook size={24} color="var(--color-primary-600)" />
            </div>
            <p className="text-xs font-bold" style={{ fontFamily: "var(--font-display)", color: "var(--color-primary-700)" }}>
              Lanjut Belajar
            </p>
          </Card>
        </Link>

        <Link href="/nara" className="block">
          <Card variant="elevated" interactive padding="md" className="text-center">
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-2"
              style={{ backgroundColor: "var(--color-nara-light)" }}
            >
              <IconChat size={24} color="var(--color-primary-600)" />
            </div>
            <p className="text-xs font-bold" style={{ fontFamily: "var(--font-display)", color: "var(--color-primary-700)" }}>
              Tanya NARA
            </p>
          </Card>
        </Link>

        <Link href="/sertifikat" className="block">
          <Card variant="elevated" interactive padding="md" className="text-center">
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-2"
              style={{ backgroundColor: "var(--color-nara-light)" }}
            >
              <IconTrophy size={24} color="var(--color-primary-600)" />
            </div>
            <p className="text-xs font-bold" style={{ fontFamily: "var(--font-display)", color: "var(--color-primary-700)" }}>
              Pencapaian
            </p>
          </Card>
        </Link>
      </div>

      {/* Lencana Section */}
      {anakUser.lencana.length > 0 && (
        <div>
          <h2
            className="text-base font-bold mb-3"
            style={{ fontFamily: "var(--font-display)", color: "var(--color-primary-700)" }}
          >
            Lencana Terbaru
          </h2>
          <div className="flex gap-3 overflow-x-auto pb-2" style={{ scrollbarWidth: "none" }}>
            {anakUser.lencana.slice(0, 4).map((lencana) => (
              <Card key={lencana.id} variant="elevated" padding="sm" className="flex-shrink-0" style={{ minWidth: "140px" } as React.CSSProperties}>
                <div className="flex flex-col items-center text-center gap-2 py-2">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: "var(--color-nara-light)" }}
                  >
                    {getLencanaIcon(lencana.iconType, { size: 20, color: "var(--color-primary-600)" })}
                  </div>
                  <p className="text-xs font-bold" style={{ fontFamily: "var(--font-display)", color: "var(--color-primary-700)" }}>
                    {lencana.nama}
                  </p>
                  <p className="text-xs" style={{ color: "var(--color-neutral-500)", fontSize: "10px" }}>
                    {lencana.tanggal}
                  </p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Weekly Activity */}
      <div>
        <h2
          className="text-base font-bold mb-3"
          style={{ fontFamily: "var(--font-display)", color: "var(--color-primary-700)" }}
        >
          Aktivitas Minggu Ini
        </h2>
        <Card variant="elevated" padding="md">
          <div className="flex items-end justify-between gap-2" style={{ height: "100px" }}>
            {anakUser.aktivitasMingguan.map((val, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-1">
                <div
                  className="w-full rounded-lg transition-all"
                  style={{
                    height: `${Math.max(8, (val / maxActivity) * 80)}px`,
                    backgroundColor: val > 0 ? "var(--color-primary-600)" : "var(--color-neutral-200)",
                    opacity: val > 0 ? 1 : 0.5,
                  }}
                />
                <span className="text-xs" style={{ color: "var(--color-neutral-500)", fontSize: "10px" }}>
                  {days[i]}
                </span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Floating NARA button */}
      <Link
        href="/nara"
        className="fixed bottom-24 right-4 z-20 shadow-lg"
        style={{ borderRadius: "50%" }}
        aria-label="Chat dengan NARA"
      >
        <NaraAvatar size={52} />
      </Link>
    </div>
  );
}
