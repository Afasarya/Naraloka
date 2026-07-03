"use client";

import React, { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { PinInput } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { useAuth } from "@/lib/auth-context";

export default function LoginPage() {
  const [pin, setPin] = useState<string[]>(["", "", "", ""]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { loginAnak } = useAuth();
  const router = useRouter();

  const handleSubmit = useCallback(() => {
    const pinStr = pin.join("");
    if (pinStr.length < 4) {
      setError("Masukkan 4 digit PIN kamu");
      return;
    }
    setError("");
    setLoading(true);

    // Simulate login delay
    setTimeout(() => {
      const success = loginAnak(pinStr);
      if (success) {
        router.push("/dashboard");
      } else {
        setError("PIN tidak ditemukan. Coba lagi atau hubungi pengawas.");
        setLoading(false);
      }
    }, 600);
  }, [pin, loginAnak, router]);

  const handleNumpad = (digit: string) => {
    const firstEmpty = pin.findIndex((p) => !p);
    if (digit === "delete") {
      // Delete last filled
      const lastFilled = pin.reduce((acc, p, i) => (p ? i : acc), -1);
      if (lastFilled >= 0) {
        const newPin = [...pin];
        newPin[lastFilled] = "";
        setPin(newPin);
      }
      return;
    }
    if (firstEmpty >= 0 && firstEmpty < 4) {
      const newPin = [...pin];
      newPin[firstEmpty] = digit;
      setPin(newPin);
      setError("");
    }
  };

  const isPinComplete = pin.every((p) => p !== "");

  return (
    <div
      className="flex-1 flex flex-col items-center justify-center px-6 py-8"
      style={{
        background: "linear-gradient(180deg, #E8F7FA 0%, #FAFAFA 60%, #FFFFFF 100%)",
        minHeight: "100vh",
      }}
    >
      {/* Logo */}
      <div className="mb-8 text-center">
        <div className="mb-4">
          <svg width="80" height="80" viewBox="0 0 80 80" fill="none" className="mx-auto">
            {/* Book shape */}
            <rect x="15" y="18" width="50" height="44" rx="6" fill="#0E2B49" />
            <rect x="19" y="22" width="42" height="36" rx="4" fill="#53ACBB" />
            <line x1="40" y1="22" x2="40" y2="58" stroke="#0E2B49" strokeWidth="2" />
            {/* Star accent */}
            <circle cx="56" cy="14" r="6" fill="#61E2BD" />
            <path d="M56 10L57.5 13H54.5L56 10Z" fill="#0E2B49" />
            {/* Pages */}
            <rect x="23" y="28" width="14" height="2" rx="1" fill="rgba(255,255,255,0.5)" />
            <rect x="23" y="33" width="12" height="2" rx="1" fill="rgba(255,255,255,0.5)" />
            <rect x="23" y="38" width="14" height="2" rx="1" fill="rgba(255,255,255,0.5)" />
            <rect x="44" y="28" width="14" height="2" rx="1" fill="rgba(255,255,255,0.5)" />
            <rect x="44" y="33" width="12" height="2" rx="1" fill="rgba(255,255,255,0.5)" />
            <rect x="44" y="38" width="14" height="2" rx="1" fill="rgba(255,255,255,0.5)" />
          </svg>
        </div>
        <h1
          className="text-3xl font-extrabold tracking-tight"
          style={{ fontFamily: "var(--font-display)", color: "var(--color-primary-700)" }}
        >
          BIJAK
        </h1>
        <p
          className="text-sm mt-1"
          style={{ color: "var(--color-neutral-500)", fontFamily: "var(--font-body)" }}
        >
          Belajar Hari Ini, Bangkit Esok Hari
        </p>
      </div>

      {/* Illustration — simple SVG of child reading */}
      <div className="mb-8">
        <svg width="160" height="120" viewBox="0 0 160 120" fill="none" className="mx-auto">
          {/* Desk */}
          <rect x="30" y="85" width="100" height="8" rx="4" fill="var(--color-neutral-300)" />
          {/* Chair back */}
          <rect x="58" y="55" width="4" height="35" rx="2" fill="var(--color-neutral-400)" />
          <rect x="98" y="55" width="4" height="35" rx="2" fill="var(--color-neutral-400)" />
          <rect x="56" y="50" width="48" height="8" rx="4" fill="var(--color-neutral-400)" />
          {/* Person body */}
          <rect x="64" y="58" width="32" height="28" rx="8" fill="var(--color-primary-600)" />
          {/* Head */}
          <circle cx="80" cy="44" r="14" fill="#F7E2BD" />
          {/* Hair */}
          <path d="M66 40C66 32 72 28 80 28C88 28 94 32 94 40" fill="var(--color-primary-700)" />
          {/* Eyes */}
          <circle cx="75" cy="44" r="1.5" fill="var(--color-primary-700)" />
          <circle cx="85" cy="44" r="1.5" fill="var(--color-primary-700)" />
          {/* Smile */}
          <path d="M76 49C76 49 78 51 80 51C82 51 84 49 84 49" stroke="var(--color-primary-700)" strokeWidth="1.5" strokeLinecap="round" />
          {/* Book on desk */}
          <rect x="35" y="72" width="28" height="14" rx="2" fill="var(--color-primary-600)" />
          <line x1="49" y1="72" x2="49" y2="86" stroke="var(--color-primary-700)" strokeWidth="1" />
          <rect x="38" y="75" width="8" height="1.5" rx="0.75" fill="rgba(255,255,255,0.4)" />
          <rect x="38" y="78" width="6" height="1.5" rx="0.75" fill="rgba(255,255,255,0.4)" />
          {/* Arms reading */}
          <rect x="52" y="68" width="20" height="6" rx="3" fill="var(--color-primary-600)" />
        </svg>
      </div>

      {/* PIN Input */}
      <div className="w-full max-w-xs space-y-4">
        <p
          className="text-center text-xl font-bold"
          style={{ fontFamily: "var(--font-display)", color: "var(--color-primary-700)" }}
        >
          Masukkan PIN kamu
        </p>

        <PinInput value={pin} onChange={setPin} error={error} />

        {/* Virtual Numpad */}
        <div className="grid grid-cols-3 gap-2 mt-4">
          {["1", "2", "3", "4", "5", "6", "7", "8", "9", "", "0", "delete"].map((key) => {
            if (key === "") return <div key="empty" />;
            return (
              <button
                key={key}
                onClick={() => handleNumpad(key)}
                className="h-14 rounded-xl text-lg font-bold transition-all active:scale-95"
                style={{
                  fontFamily: "var(--font-display)",
                  backgroundColor: key === "delete" ? "var(--color-neutral-200)" : "white",
                  color: key === "delete" ? "var(--color-neutral-600)" : "var(--color-primary-700)",
                  border: "1px solid var(--color-neutral-200)",
                }}
                aria-label={key === "delete" ? "Hapus" : `Angka ${key}`}
              >
                {key === "delete" ? (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mx-auto">
                    <path d="M21 4H8l-7 8 7 8h13a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2z" />
                    <line x1="18" y1="9" x2="12" y2="15" />
                    <line x1="12" y1="9" x2="18" y2="15" />
                  </svg>
                ) : (
                  key
                )}
              </button>
            );
          })}
        </div>

        {/* Login button */}
        <Button
          variant="primary"
          size="lg"
          fullWidth
          onClick={handleSubmit}
          loading={loading}
          disabled={!isPinComplete}
          className="mt-4"
        >
          Masuk
        </Button>

        {/* Help link */}
        <p className="text-center text-sm mt-4" style={{ color: "var(--color-neutral-500)" }}>
          Butuh bantuan?{" "}
          <Link
            href="/login-pengawas"
            className="font-semibold underline"
            style={{ color: "var(--color-primary-600)" }}
          >
            Hubungi pengawas
          </Link>
        </p>
      </div>
    </div>
  );
}
