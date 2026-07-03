"use client";

import React from "react";
import { useAuth } from "@/lib/auth-context";
import { modulDummy } from "@/lib/dummy-data";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { ModulCard } from "@/components/belajar/ModulCard";

export default function BelajarPage() {
  const { anakUser } = useAuth();

  if (!anakUser) return null;

  // Calculate overall progress
  const completedCount = modulDummy.filter((m) => m.status === "selesai").length;
  const overallProgress = Math.round((completedCount / modulDummy.length) * 100);

  return (
    <div className="px-4 py-6 space-y-6 animate-fade-in-up">
      {/* Header */}
      <div>
        <div className="flex items-center justify-between mb-1">
          <h1
            className="text-xl font-extrabold"
            style={{ fontFamily: "var(--font-display)", color: "var(--color-primary-700)" }}
          >
            Jenjang: {anakUser.jenjang}
          </h1>
          <span
            className="text-sm font-bold"
            style={{ fontFamily: "var(--font-display)", color: "var(--color-primary-600)" }}
          >
            {completedCount}/{modulDummy.length} modul
          </span>
        </div>
        <ProgressBar value={overallProgress} size="md" showLabel animated />
      </div>

      {/* Module Grid */}
      <div className="grid grid-cols-2 gap-3">
        {modulDummy.map((modul) => (
          <ModulCard key={modul.id} modul={modul} />
        ))}
      </div>
    </div>
  );
}
