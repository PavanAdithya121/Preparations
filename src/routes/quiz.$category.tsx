import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import * as Icons from "lucide-react";
import { CATEGORIES, DIFFICULTIES, DIFFICULTY_STYLES, type Difficulty, type Question, type QuizGenerationDebug } from "../services/questionService";
import { generateQuiz } from "../services/questionProvider";
import { useApp } from "../context/AppContext";

export const Route = createFileRoute("/quiz/$category")({
  component: QuizPlay,
});

const QUIZ_TIME = 30 * 60; // 30 minutes

function QuizPlay() {
  const { category } = Route.useParams();
  const navigate = useNavigate();
  const { addResult, touchStudy, setLastResultId, setLastQuiz, avgScore } = useApp();
  const meta = CATEGORIES.find((c) => c.id === category);

  const [questions, setQuestions] = useState<Question[]>([]);
  const [debug, setDebug] = useState<QuizGenerationDebug | null>(null);
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [marked, setMarked] = useState<Set<string>>(new Set());
  const [secondsLeft, setSecondsLeft] = useState(QUIZ_TIME);
  const [started, setStarted] = useState<number>(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    (async () => {
      const { questions: qs, debug: dbg } = await generateQuiz(category, avgScore, 20);
      if (cancelled) return;
      setQuestions(qs);
      setDebug(dbg);
      setStarted(Date.now());
      setLoading(false);
    })();
    return () => { cancelled = true; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [category]);

  useEffect(() => {
    if (!questions.length) return;
    const t = setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          clearInterval(t);
          submit();
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [questions]);

  const current = questions[idx];
  const progress = questions.length ? ((idx + 1) / questions.length) * 100 : 0;
  const score = useMemo(
    () => questions.reduce((acc, q) => acc + (answers[q.id] === q.answer ? 1 : 0), 0),
    [answers, questions]
  );

  function pick(optionIdx: number) {
    if (!current) return;
    setAnswers((a) => ({ ...a, [current.id]: optionIdx }));
  }
  function toggleMark() {
    if (!current) return;
    setMarked((m) => {
      const n = new Set(m);
      n.has(current.id) ? n.delete(current.id) : n.add(current.id);
      return n;
    });
  }
  function submit() {
    const correct = questions.filter((q) => answers[q.id] === q.answer).length;
    const attempted = questions.filter((q) => answers[q.id] !== undefined).length;
    const wrong = attempted - correct;
    const skipped = questions.length - attempted;
    const breakdown: Partial<Record<Difficulty, { correct: number; total: number }>> = {};
    for (const d of DIFFICULTIES) breakdown[d] = { correct: 0, total: 0 };
    for (const q of questions) {
      const b = breakdown[q.difficulty]!;
      b.total += 1;
      if (answers[q.id] === q.answer) b.correct += 1;
    }
    const id = Date.now().toString();
    addResult({
      id,
      category,
      score: correct,
      total: questions.length,
      correct,
      wrong,
      skipped,
      timeTaken: Math.round((Date.now() - started) / 1000),
      date: new Date().toISOString(),
      difficultyBreakdown: breakdown,
    });
    touchStudy();
    setLastResultId(id);
    setLastQuiz({ category, questions, answers, resultId: id });
    navigate({ to: "/results" });
  }

  if (!meta) {
    return <div className="p-10 text-center text-muted-foreground">Unknown category.</div>;
  }
  if (loading || !questions.length) {
    return (
      <div className="mx-auto max-w-md p-10 text-center">
        <Icons.Loader2 className="mx-auto h-8 w-8 animate-spin text-primary" />
        <p className="mt-4 text-sm text-muted-foreground">Fetching adaptive questions…</p>
      </div>
    );
  }

  const m = Math.floor(secondsLeft / 60);
  const s = secondsLeft % 60;
  const lowTime = secondsLeft < 60;
  const diff = DIFFICULTY_STYLES[current.difficulty];

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      {/* Header */}
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 sm:flex sm:items-center sm:justify-between">
        <div className="min-w-0">
          <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-muted-foreground">
            <span>{meta.title} Quiz</span>
            <span className={`rounded-full border px-2 py-0.5 text-[10px] normal-case tracking-normal ${diff.bg} ${diff.text} ${diff.border}`}>
              Difficulty: {current.difficulty}
            </span>
          </div>
          <div className="truncate text-lg font-semibold">Question {idx + 1} of {questions.length}</div>
        </div>
        <div className={`flex items-center gap-3 rounded-xl border border-border bg-card px-3 py-2 text-sm font-mono ${lowTime ? "text-destructive" : ""}`}>
          <Icons.Timer className="h-4 w-4" />
          {String(m).padStart(2, "0")}:{String(s).padStart(2, "0")}
        </div>
      </div>

      {/* Progress + score */}
      <div className="mt-4 flex items-center gap-3 text-xs text-muted-foreground">
        <div className="h-2 flex-1 overflow-hidden rounded-full bg-secondary">
          <motion.div
            className="h-full bg-gradient-primary"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
        <div className="shrink-0">Score: <span className="font-semibold text-foreground">{score}</span></div>
      </div>

      {debug && (
        <div className="mt-4 grid gap-2 rounded-2xl border border-border/60 bg-card/40 p-4 text-xs sm:grid-cols-5">
          <div><span className="text-muted-foreground">Category</span><div className="font-semibold text-foreground">{meta.title}</div></div>
          <div><span className="text-muted-foreground">Total Questions</span><div className="font-semibold text-foreground">{debug.totalQuestions}</div></div>
          <div><span className="text-muted-foreground">Seen Questions</span><div className="font-semibold text-foreground">{debug.seenBefore}</div></div>
          <div><span className="text-muted-foreground">Available Questions</span><div className="font-semibold text-foreground">{debug.availableBefore}</div></div>
          <div><span className="text-muted-foreground">Quiz Generated</span><div className="font-semibold text-foreground">{debug.quizGenerated}{debug.cycleReset ? " · Reset" : ""}</div></div>
        </div>
      )}

      {/* Question card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25 }}
          className="mt-6 rounded-2xl border border-border/60 bg-card/70 p-6 shadow-card backdrop-blur sm:p-8"
        >
          <div className="mb-3 flex items-center gap-2">
            <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${diff.bg} ${diff.text} ${diff.border}`}>
              {diff.label}
            </span>
          </div>
          <div className="flex items-start justify-between gap-4">
            <h2 className="text-lg font-semibold leading-snug sm:text-xl">{current.question}</h2>
            <button
              onClick={toggleMark}
              className={`shrink-0 rounded-lg border px-2 py-1 text-xs ${marked.has(current.id) ? "border-warning/50 bg-warning/10 text-warning" : "border-border text-muted-foreground"}`}
            >
              <Icons.Bookmark className="h-3.5 w-3.5" />
            </button>
          </div>
          <div className="mt-6 grid gap-3">
            {current.options.map((opt, i) => {
              const selected = answers[current.id] === i;
              return (
                <button
                  key={i}
                  onClick={() => pick(i)}
                  className={`group flex items-center gap-3 rounded-xl border px-4 py-3 text-left transition-all ${
                    selected
                      ? "border-primary bg-primary/10 shadow-glow"
                      : "border-border bg-background/40 hover:border-primary/50 hover:bg-accent/50"
                  }`}
                >
                  <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-full border text-xs font-semibold ${selected ? "border-primary bg-primary text-primary-foreground" : "border-border text-muted-foreground"}`}>
                    {String.fromCharCode(65 + i)}
                  </span>
                  <span className="text-sm">{opt}</span>
                </button>
              );
            })}
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Controls */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-2">
          <button
            onClick={() => setIdx((i) => Math.max(0, i - 1))}
            disabled={idx === 0}
            className="inline-flex items-center gap-1 rounded-lg border border-border px-3 py-2 text-sm disabled:opacity-50"
          >
            <Icons.ChevronLeft className="h-4 w-4" /> Previous
          </button>
          <button
            onClick={() => setAnswers((a) => { const n = { ...a }; delete n[current.id]; return n; })}
            className="rounded-lg border border-border px-3 py-2 text-sm text-muted-foreground hover:text-foreground"
          >
            Skip
          </button>
        </div>
        <div className="flex gap-2">
          {idx < questions.length - 1 ? (
            <button
              onClick={() => setIdx((i) => Math.min(questions.length - 1, i + 1))}
              className="inline-flex items-center gap-1 rounded-lg bg-gradient-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-glow"
            >
              Next <Icons.ChevronRight className="h-4 w-4" />
            </button>
          ) : (
            <button
              onClick={() => submit()}
              className="inline-flex items-center gap-1 rounded-lg bg-success px-4 py-2 text-sm font-semibold text-background"
            >
              <Icons.Check className="h-4 w-4" /> Submit Quiz
            </button>
          )}
        </div>
      </div>

      {/* Palette */}
      <div className="mt-8 rounded-2xl border border-border/60 bg-card/40 p-4">
        <div className="mb-3 text-xs uppercase tracking-wider text-muted-foreground">Question Palette</div>
        <div className="flex flex-wrap gap-2">
          {questions.map((q, i) => {
            const answered = answers[q.id] !== undefined;
            const isMarked = marked.has(q.id);
            const isCurrent = i === idx;
            return (
              <button
                key={q.id}
                onClick={() => setIdx(i)}
                className={`h-8 w-8 rounded-lg text-xs font-semibold transition-all ${
                  isCurrent ? "ring-2 ring-primary" : ""
                } ${
                  isMarked
                    ? "bg-warning/20 text-warning"
                    : answered
                    ? "bg-success/20 text-success"
                    : "bg-secondary text-muted-foreground"
                }`}
              >
                {i + 1}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
