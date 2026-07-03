"use client";

import React, { useState, useMemo, useCallback } from "react";
import { useParams, useRouter } from "next/navigation";
import { TopBar } from "@/components/layout/TopBar";
import { QuizOption } from "@/components/belajar/QuizOption";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { NaraAvatar } from "@/components/nara/NaraAvatar";
import { IconCheck, IconChevronRight } from "@/components/icons";
import { kuisDummy, modulDummy } from "@/lib/dummy-data";

export default function KuisPage() {
  const params = useParams();
  const router = useRouter();
  const modulId = params.modulId as string;

  const modul = modulDummy.find((m) => m.id === modulId);
  const questions = useMemo(
    () => kuisDummy.filter((q) => q.modulId === modulId).sort((a, b) => a.nomorSoal - b.nomorSoal),
    [modulId]
  );

  const [currentQ, setCurrentQ] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  if (!modul || questions.length === 0) {
    return (
      <>
        <TopBar title="Kuis" showBack backHref={`/belajar/${modulId}`} />
        <div className="px-4 py-12 text-center">
          <p style={{ color: "var(--color-neutral-500)" }}>Kuis belum tersedia untuk modul ini</p>
        </div>
      </>
    );
  }

  const question = questions[currentQ];
  const isCorrect = selected === question.jawabanBenar;
  const progress = Math.round(((currentQ + 1) / questions.length) * 100);

  const handleSelect = (index: number) => {
    if (submitted) return;
    setSelected(index);
  };

  const handleSubmit = () => {
    if (selected === null) return;
    setSubmitted(true);
    if (selected === question.jawabanBenar) {
      setScore((s) => s + 1);
    }
  };

  const handleNext = () => {
    if (currentQ < questions.length - 1) {
      setCurrentQ((q) => q + 1);
      setSelected(null);
      setSubmitted(false);
    } else {
      setFinished(true);
    }
  };

  // Finished screen
  if (finished) {
    const percentage = Math.round((score / questions.length) * 100);
    const getMessage = () => {
      if (percentage >= 80) return "Luar biasa! Kamu memahami materi ini dengan sangat baik!";
      if (percentage >= 60) return "Bagus! Kamu sudah berkembang. Terus belajar ya!";
      return "Jangan menyerah! Coba baca ulang materinya dan kuis lagi.";
    };

    return (
      <>
        <TopBar title="Hasil Kuis" showBack backHref="/belajar" />
        <div className="px-4 py-8 space-y-6 animate-fade-in-up">
          <Card variant="elevated" padding="lg" className="text-center">
            <NaraAvatar size={64} className="mx-auto mb-4" />
            <h2
              className="text-2xl font-extrabold mb-2"
              style={{ fontFamily: "var(--font-display)", color: "var(--color-primary-700)" }}
            >
              Kuis Selesai!
            </h2>
            <div
              className="text-4xl font-extrabold my-4"
              style={{
                fontFamily: "var(--font-display)",
                color: percentage >= 60 ? "var(--color-success-600)" : "var(--color-warning-600)",
              }}
            >
              {score}/{questions.length}
            </div>
            <p className="text-sm mb-6" style={{ color: "var(--color-neutral-600)" }}>
              {getMessage()}
            </p>
            <div className="flex gap-3">
              <Button
                variant="secondary"
                size="md"
                className="flex-1"
                onClick={() => {
                  setCurrentQ(0);
                  setSelected(null);
                  setSubmitted(false);
                  setScore(0);
                  setFinished(false);
                }}
              >
                Ulangi Kuis
              </Button>
              <Button
                variant="primary"
                size="md"
                className="flex-1"
                onClick={() => router.push("/belajar")}
              >
                Kembali
              </Button>
            </div>
          </Card>
        </div>
      </>
    );
  }

  return (
    <>
      <TopBar
        title={modul.judul}
        showBack
        backHref={`/belajar/${modulId}`}
        progress={progress}
        rightAction={
          <span className="text-xs font-semibold" style={{ color: "var(--color-neutral-500)", fontFamily: "var(--font-display)" }}>
            Soal {currentQ + 1}/{questions.length}
          </span>
        }
      />

      <div className="px-4 py-6 space-y-5 animate-fade-in-up">
        {/* Question */}
        <div>
          <p
            className="text-lg font-bold leading-relaxed"
            style={{
              fontFamily: "var(--font-display)",
              color: "var(--color-primary-700)",
              fontSize: "18px",
              lineHeight: "1.6",
            }}
          >
            {question.pertanyaan}
          </p>
        </div>

        {/* Options */}
        <div className="space-y-3">
          {question.pilihan.map((pilihan, index) => {
            const label = String.fromCharCode(65 + index); // A, B, C, D
            let state: "default" | "selected" | "correct" | "incorrect" = "default";
            if (submitted) {
              if (index === question.jawabanBenar) state = "correct";
              else if (index === selected) state = "incorrect";
            } else if (index === selected) {
              state = "selected";
            }

            return (
              <QuizOption
                key={index}
                label={label}
                text={pilihan}
                state={state}
                onSelect={() => handleSelect(index)}
                disabled={submitted}
              />
            );
          })}
        </div>

        {/* Feedback from NARA */}
        {submitted && (
          <Card
            padding="md"
            className="animate-fade-in-up"
            style={{
              backgroundColor: isCorrect ? "var(--color-success-100)" : "var(--color-nara-light)",
              borderColor: isCorrect ? "var(--color-success-600)" : "var(--color-primary-600)",
              borderWidth: "1px",
            } as React.CSSProperties}
          >
            <div className="flex items-start gap-3">
              <NaraAvatar size={32} />
              <div className="flex-1">
                <p
                  className="text-sm font-bold mb-1"
                  style={{
                    fontFamily: "var(--font-display)",
                    color: isCorrect ? "var(--color-success-600)" : "var(--color-primary-700)",
                  }}
                >
                  {isCorrect ? "Tepat sekali!" : "Belum tepat, tapi tidak apa-apa!"}
                </p>
                <p className="text-sm" style={{ color: "var(--color-neutral-600)", lineHeight: "1.6" }}>
                  {question.penjelasan}
                </p>
              </div>
            </div>
          </Card>
        )}

        {/* Actions */}
        <div className="flex gap-3">
          {!submitted ? (
            <Button
              variant="primary"
              size="lg"
              fullWidth
              disabled={selected === null}
              onClick={handleSubmit}
              icon={<IconCheck size={18} />}
            >
              Jawab
            </Button>
          ) : (
            <Button
              variant="primary"
              size="lg"
              fullWidth
              onClick={handleNext}
              icon={<IconChevronRight size={18} />}
            >
              {currentQ < questions.length - 1 ? "Soal Berikutnya" : "Lihat Hasil"}
            </Button>
          )}
        </div>
      </div>
    </>
  );
}
