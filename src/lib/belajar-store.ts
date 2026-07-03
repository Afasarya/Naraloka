import { create } from "zustand";

interface BelajarState {
  // Current module being studied
  currentModulId: string | null;
  currentHalaman: number;

  // Quiz state
  quizAnswers: Record<string, number | null>; // questionId -> selectedIndex
  quizSubmitted: Record<string, boolean>;
  quizScore: number;
  quizTotal: number;

  // Actions
  setCurrentModul: (modulId: string) => void;
  setCurrentHalaman: (halaman: number) => void;
  nextHalaman: () => void;
  prevHalaman: () => void;
  selectAnswer: (questionId: string, answerIndex: number) => void;
  submitAnswer: (questionId: string) => void;
  resetQuiz: () => void;
  setQuizTotals: (score: number, total: number) => void;
}

export const useBelajarStore = create<BelajarState>((set) => ({
  currentModulId: null,
  currentHalaman: 1,
  quizAnswers: {},
  quizSubmitted: {},
  quizScore: 0,
  quizTotal: 0,

  setCurrentModul: (modulId) => set({ currentModulId: modulId, currentHalaman: 1 }),
  setCurrentHalaman: (halaman) => set({ currentHalaman: halaman }),
  nextHalaman: () => set((s) => ({ currentHalaman: s.currentHalaman + 1 })),
  prevHalaman: () => set((s) => ({ currentHalaman: Math.max(1, s.currentHalaman - 1) })),

  selectAnswer: (questionId, answerIndex) =>
    set((s) => ({
      quizAnswers: { ...s.quizAnswers, [questionId]: answerIndex },
    })),

  submitAnswer: (questionId) =>
    set((s) => ({
      quizSubmitted: { ...s.quizSubmitted, [questionId]: true },
    })),

  resetQuiz: () =>
    set({
      quizAnswers: {},
      quizSubmitted: {},
      quizScore: 0,
      quizTotal: 0,
    }),

  setQuizTotals: (score, total) => set({ quizScore: score, quizTotal: total }),
}));
