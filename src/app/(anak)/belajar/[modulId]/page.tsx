"use client";

import React, { useState, useMemo } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { TopBar } from "@/components/layout/TopBar";
import { ContentReader } from "@/components/belajar/ContentReader";
import { NaraBubble } from "@/components/nara/NaraBubble";
import { Button } from "@/components/ui/Button";
import { IconChevronLeft, IconChevronRight } from "@/components/icons";
import { modulDummy, materiDummy } from "@/lib/dummy-data";

export default function MateriModulPage() {
  const params = useParams();
  const modulId = params.modulId as string;

  const modul = modulDummy.find((m) => m.id === modulId);
  const pages = useMemo(
    () => materiDummy.filter((m) => m.modulId === modulId).sort((a, b) => a.halaman - b.halaman),
    [modulId]
  );

  const [currentPage, setCurrentPage] = useState(0);

  if (!modul) {
    return (
      <div className="px-4 py-12 text-center">
        <p style={{ color: "var(--color-neutral-500)" }}>Modul tidak ditemukan</p>
      </div>
    );
  }

  // If no materi pages exist, show a placeholder
  if (pages.length === 0) {
    return (
      <>
        <TopBar title={modul.judul} showBack backHref="/belajar" />
        <div className="px-4 py-12 text-center space-y-4">
          <div
            className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto"
            style={{ backgroundColor: "var(--color-nara-light)" }}
          >
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary-600)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
              <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
            </svg>
          </div>
          <p className="text-base font-semibold" style={{ color: "var(--color-primary-700)", fontFamily: "var(--font-display)" }}>
            Materi sedang disiapkan
          </p>
          <p className="text-sm" style={{ color: "var(--color-neutral-500)" }}>
            Modul ini akan segera tersedia. Coba lagi nanti ya!
          </p>
          <Link href="/belajar">
            <Button variant="secondary" size="md">Kembali ke Daftar Modul</Button>
          </Link>
        </div>
      </>
    );
  }

  const page = pages[currentPage];
  const progress = Math.round(((currentPage + 1) / pages.length) * 100);
  const isLast = currentPage === pages.length - 1;

  return (
    <>
      <TopBar
        title={modul.judul}
        showBack
        backHref="/belajar"
        progress={progress}
        rightAction={
          <span className="text-xs font-semibold" style={{ color: "var(--color-neutral-500)", fontFamily: "var(--font-display)" }}>
            {currentPage + 1}/{pages.length}
          </span>
        }
      />

      <div className="px-4 py-6 animate-fade-in-up">
        <ContentReader title={page.judul}>
          {page.konten.split("\n").map((paragraph, i) => (
            <p key={i} className={paragraph.trim() === "" ? "h-4" : "mb-4"}>
              {paragraph}
            </p>
          ))}
        </ContentReader>

        {/* Simplify button */}
        <button
          className="mt-6 btn btn-ghost btn-sm"
          style={{ color: "var(--color-primary-600)" }}
          onClick={() => alert("NARA akan menyederhanakan materi ini untukmu!")}
          aria-label="Sederhanakan materi"
        >
          Sederhanakan
        </button>
      </div>

      {/* Bottom navigation */}
      <div
        className="fixed bottom-20 left-0 right-0 px-4 py-3 bg-white border-t"
        style={{ borderColor: "var(--color-neutral-200)" }}
      >
        <div className="flex gap-3 max-w-lg mx-auto">
          <Button
            variant="ghost"
            size="md"
            onClick={() => setCurrentPage((p) => Math.max(0, p - 1))}
            disabled={currentPage === 0}
            icon={<IconChevronLeft size={18} />}
            className="flex-1"
          >
            Sebelumnya
          </Button>
          {isLast ? (
            <Link href={`/kuis/${modulId}`} className="flex-1">
              <Button variant="primary" size="md" fullWidth>
                Mulai Kuis
              </Button>
            </Link>
          ) : (
            <Button
              variant="primary"
              size="md"
              onClick={() => setCurrentPage((p) => Math.min(pages.length - 1, p + 1))}
              className="flex-1"
              icon={<IconChevronRight size={18} />}
            >
              Selanjutnya
            </Button>
          )}
        </div>
      </div>

      {/* NARA bubble */}
      <NaraBubble />
    </>
  );
}
