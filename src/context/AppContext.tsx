import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { computeAchievements, computeLevel, type Achievement, type Difficulty, type LearningLevel, type Question } from "../services/questionService";

export type LastQuiz = {
  category: string;
  questions: Question[];
  answers: Record<string, number>;
  resultId: string;
};

export type QuizResult = {
  id: string;
  category: string;
  score: number;
  total: number;
  correct: number;
  wrong: number;
  skipped: number;
  timeTaken: number; // seconds
  date: string; // ISO
  difficultyBreakdown?: Partial<Record<Difficulty, { correct: number; total: number }>>;
};

export type Note = {
  id: string;
  title: string;
  content: string;
  updatedAt: string;
};

export type ResumeData = {
  personal: { name: string; email: string; phone: string; location: string; summary: string; website: string };
  education: { school: string; degree: string; year: string; score: string }[];
  skills: string[];
  projects: { name: string; description: string; tech: string; link: string }[];
  experience: { company: string; role: string; period: string; description: string }[];
  certifications: string[];
  achievements: string[];
};

type AppState = {
  results: QuizResult[];
  addResult: (r: QuizResult) => void;
  clearResults: () => void;
  notes: Note[];
  upsertNote: (n: Note) => void;
  deleteNote: (id: string) => void;
  clearNotes: () => void;
  resume: ResumeData;
  setResume: (r: ResumeData) => void;
  streak: number;
  lastStudy: string | null;
  touchStudy: () => void;
  pendingQuiz: { category: string; questions: any[] } | null;
  setPendingQuiz: (q: any) => void;
  lastResultId: string | null;
  setLastResultId: (id: string | null) => void;
  lastQuiz: LastQuiz | null;
  setLastQuiz: (q: LastQuiz | null) => void;
  avgScore: number;
  totalSolved: number;
  highestPct: number;
  level: LearningLevel;
  achievements: Achievement[];
  difficultyStats: Record<Difficulty, { correct: number; total: number }>;
};

const Ctx = createContext<AppState | null>(null);

const defaultResume: ResumeData = {
  personal: { name: "", email: "", phone: "", location: "", summary: "", website: "" },
  education: [],
  skills: [],
  projects: [],
  experience: [],
  certifications: [],
  achievements: [],
};

function load<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const v = localStorage.getItem(key);
    return v ? (JSON.parse(v) as T) : fallback;
  } catch {
    return fallback;
  }
}

function save(key: string, v: any) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(key, JSON.stringify(v));
  } catch {}
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [results, setResults] = useState<QuizResult[]>([]);
  const [notes, setNotes] = useState<Note[]>([]);
  const [resume, setResumeState] = useState<ResumeData>(defaultResume);
  const [streak, setStreak] = useState(0);
  const [lastStudy, setLastStudy] = useState<string | null>(null);
  const [pendingQuiz, setPendingQuiz] = useState<any>(null);
  const [lastResultId, setLastResultId] = useState<string | null>(null);
  const [lastQuiz, setLastQuizState] = useState<LastQuiz | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setResults(load("quizHistory", []));
    setNotes(load("notes", []));
    setResumeState(load("resumeData", defaultResume));
    const ss = load<{ streak: number; lastStudy: string | null }>("studyStreak", { streak: 0, lastStudy: null });
    setStreak(ss.streak);
    setLastStudy(ss.lastStudy);
    setLastQuizState(load<LastQuiz | null>("lastQuiz", null));
    setHydrated(true);
  }, []);

  const setLastQuiz = (q: LastQuiz | null) => {
    setLastQuizState(q);
    save("lastQuiz", q);
  };

  useEffect(() => { if (hydrated) save("quizHistory", results); }, [results, hydrated]);
  useEffect(() => { if (hydrated) save("notes", notes); }, [notes, hydrated]);
  useEffect(() => { if (hydrated) save("resumeData", resume); }, [resume, hydrated]);
  useEffect(() => { if (hydrated) save("studyStreak", { streak, lastStudy }); }, [streak, lastStudy, hydrated]);

  const addResult = (r: QuizResult) => setResults((prev) => [...prev, r]);
  const clearResults = () => setResults([]);

  const upsertNote = (n: Note) =>
    setNotes((prev) => {
      const i = prev.findIndex((x) => x.id === n.id);
      if (i >= 0) {
        const next = [...prev];
        next[i] = n;
        return next;
      }
      return [n, ...prev];
    });
  const deleteNote = (id: string) => setNotes((prev) => prev.filter((n) => n.id !== id));
  const clearNotes = () => setNotes([]);

  const setResume = (r: ResumeData) => setResumeState(r);

  const touchStudy = () => {
    const today = new Date().toDateString();
    if (lastStudy === today) return;
    const yesterday = new Date(Date.now() - 86400000).toDateString();
    setStreak((s) => (lastStudy === yesterday ? s + 1 : 1));
    setLastStudy(today);
  };

  const derived = useMemo(() => {
    const totalSolved = results.reduce((a, r) => a + r.correct + r.wrong, 0);
    const avgScore = results.length
      ? Math.round(results.reduce((a, r) => a + (r.score / r.total) * 100, 0) / results.length)
      : 0;
    const highestPct = results.length
      ? Math.max(...results.map((r) => Math.round((r.score / r.total) * 100)))
      : 0;
    const level = computeLevel({ avgScore, solved: totalSolved, streak });
    const achievements = computeAchievements({
      totalQuizzes: results.length,
      totalSolved,
      highestPct,
      streak,
      level: level.level,
    });
    const difficultyStats: Record<Difficulty, { correct: number; total: number }> = {
      Beginner: { correct: 0, total: 0 },
      Easy: { correct: 0, total: 0 },
      Medium: { correct: 0, total: 0 },
      Hard: { correct: 0, total: 0 },
      Expert: { correct: 0, total: 0 },
    };
    for (const r of results) {
      const b = r.difficultyBreakdown || {};
      (Object.keys(b) as Difficulty[]).forEach((d) => {
        difficultyStats[d].correct += b[d]!.correct;
        difficultyStats[d].total += b[d]!.total;
      });
    }
    return { avgScore, totalSolved, highestPct, level, achievements, difficultyStats };
  }, [results, streak]);

  return (
    <Ctx.Provider
      value={{
        results,
        addResult,
        clearResults,
        notes,
        upsertNote,
        deleteNote,
        clearNotes,
        resume,
        setResume,
        streak,
        lastStudy,
        touchStudy,
        pendingQuiz,
        setPendingQuiz,
        lastResultId,
        setLastResultId,
        lastQuiz,
        setLastQuiz,
        ...derived,
      }}
    >
      {children}
    </Ctx.Provider>
  );
}

export function useApp() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useApp outside provider");
  return c;
}
