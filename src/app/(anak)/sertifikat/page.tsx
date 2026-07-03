"use client";

import React from "react";
import { useAuth } from "@/lib/auth-context";
import { CertificateCard } from "@/components/sertifikat/CertificateCard";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { IconDownload, IconShare, IconTrophy } from "@/components/icons";
import { sertifikatDummy } from "@/lib/dummy-data";

export default function SertifikatPage() {
  const { anakUser } = useAuth();

  if (!anakUser) return null;

  const userCerts = sertifikatDummy.filter((s) => s.anakId === anakUser.id);
  const hasCert = userCerts.length > 0;

  return (
    <div className="px-4 py-6 space-y-6 animate-fade-in-up">
      <h1
        className="text-xl font-extrabold"
        style={{ fontFamily: "var(--font-display)", color: "var(--color-primary-700)" }}
      >
        Sertifikat
      </h1>

      {hasCert ? (
        <>
          {userCerts.map((cert) => (
            <div key={cert.id} className="space-y-4">
              <CertificateCard sertifikat={cert} />

              {/* Actions */}
              <div className="flex gap-3">
                <Button
                  variant="primary"
                  size="md"
                  icon={<IconDownload size={18} />}
                  className="flex-1"
                  onClick={() => alert("Sertifikat akan diunduh sebagai PDF")}
                >
                  Unduh PDF
                </Button>
                <Button
                  variant="secondary"
                  size="md"
                  icon={<IconShare size={18} />}
                  className="flex-1"
                  onClick={() => alert("Link sertifikat telah disalin!")}
                >
                  Bagikan
                </Button>
              </div>
            </div>
          ))}
        </>
      ) : (
        /* No certificate yet — motivational state */
        <Card variant="elevated" padding="lg" className="text-center">
          <div
            className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4"
            style={{ backgroundColor: "var(--color-nara-light)" }}
          >
            <IconTrophy size={32} color="var(--color-primary-600)" />
          </div>
          <h2
            className="text-lg font-bold mb-2"
            style={{ fontFamily: "var(--font-display)", color: "var(--color-primary-700)" }}
          >
            Sertifikat Pertamamu
          </h2>
          <p className="text-sm mb-4" style={{ color: "var(--color-neutral-500)" }}>
            Selesaikan semua modul di jenjang {anakUser.jenjang} untuk mendapatkan sertifikat pertamamu!
          </p>

          {/* Progress toward certificate */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs">
              <span style={{ color: "var(--color-neutral-500)" }}>Progress menuju sertifikat</span>
              <span className="font-bold" style={{ color: "var(--color-primary-600)", fontFamily: "var(--font-display)" }}>
                {anakUser.progress}%
              </span>
            </div>
            <ProgressBar value={anakUser.progress} size="lg" animated />
          </div>

          <p className="text-xs mt-4" style={{ color: "var(--color-neutral-500)" }}>
            {anakUser.progress < 50
              ? "Terus semangat belajar! Setiap langkah membawamu lebih dekat."
              : "Hebat! Kamu sudah lebih dari setengah jalan menuju sertifikat!"}
          </p>
        </Card>
      )}

      {/* Profile section */}
      <Card variant="elevated" padding="md">
        <h3
          className="text-base font-bold mb-3"
          style={{ fontFamily: "var(--font-display)", color: "var(--color-primary-700)" }}
        >
          Profil Belajar
        </h3>
        <div className="space-y-3">
          <div className="flex justify-between">
            <span className="text-sm" style={{ color: "var(--color-neutral-500)" }}>Nama</span>
            <span className="text-sm font-semibold" style={{ color: "var(--color-neutral-700)" }}>{anakUser.nama}</span>
          </div>
          <div className="h-px" style={{ backgroundColor: "var(--color-neutral-200)" }} />
          <div className="flex justify-between">
            <span className="text-sm" style={{ color: "var(--color-neutral-500)" }}>Jenjang</span>
            <span className="text-sm font-semibold" style={{ color: "var(--color-neutral-700)" }}>{anakUser.jenjang}</span>
          </div>
          <div className="h-px" style={{ backgroundColor: "var(--color-neutral-200)" }} />
          <div className="flex justify-between">
            <span className="text-sm" style={{ color: "var(--color-neutral-500)" }}>Masa Pembinaan</span>
            <span className="text-sm font-semibold" style={{ color: "var(--color-neutral-700)" }}>{anakUser.masaPembinaan}</span>
          </div>
          <div className="h-px" style={{ backgroundColor: "var(--color-neutral-200)" }} />
          <div className="flex justify-between">
            <span className="text-sm" style={{ color: "var(--color-neutral-500)" }}>Lencana</span>
            <span className="text-sm font-semibold" style={{ color: "var(--color-neutral-700)" }}>{anakUser.lencana.length} diraih</span>
          </div>
        </div>
      </Card>

      {/* Logout */}
      <div className="text-center pt-2">
        <button
          className="text-sm underline"
          style={{ color: "var(--color-neutral-500)" }}
          onClick={() => {
            if (typeof window !== "undefined") {
              localStorage.removeItem("bijak_role");
              localStorage.removeItem("bijak_user_id");
              window.location.href = "/login";
            }
          }}
        >
          Keluar dari akun
        </button>
      </div>
    </div>
  );
}
