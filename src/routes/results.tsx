import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import * as Icons from "lucide-react";
import { useApp } from "../context/AppContext";
import { CATEGORIES } from "../services/questionService";

export const Route = createFileRoute("/results")({
  head: () => ({ meta: [{ title: "Quiz Results — PrepPortal" }] }),
  component: Results,
});

function useCount(target: number, duration = 900) {
  const [v, setV] = useState(0);
  useEffect(() => {
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      setV(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, duration]);
  return v;
}

function Results() {
  const { results, lastResultId } = useApp();
  const last = lastResultId ? results.find((r) => r.id === lastResultId) : results[results.length - 1];
  const pct = last ? Math.round((last.score / last.total) * 100) : 0;
  const animatedPct = useCount(pct);
  const cat = last && CATEGORIES.find((c) => c.id === last.category);

  if (!last) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center">
        <h1 className="text-2xl font-semibold">No results yet</h1>
        <p className="mt-2 text-sm text-muted-foreground">Take a quiz to see your performance here.</p>
        <Link to="/quiz" className="mt-6 inline-flex rounded-xl bg-gradient-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-glow">Start a Quiz</Link>
      </div>
    );
  }

  const label =
    pct >= 85 ? { text: "Excellent", color: "text-success", bg: "bg-success/15" } :
    pct >= 70 ? { text: "Good", color: "text-primary", bg: "bg-primary/15" } :
    pct >= 50 ? { text: "Average", color: "text-warning", bg: "bg-warning/15" } :
    { text: "Needs Improvement", color: "text-destructive", bg: "bg-destructive/15" };

  const min = Math.floor(last.timeTaken / 60);
  const sec = last.timeTaken % 60;

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="rounded-3xl border border-border/60 bg-card/60 p-8 shadow-card backdrop-blur sm:p-12">
        <div className="text-center">
          <div className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${label.bg} ${label.color}`}>{label.text}</div>
          <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">{cat?.title ?? last.category} Quiz</h1>
          <p className="mt-1 text-sm text-muted-foreground">Completed {new Date(last.date).toLocaleString()}</p>

          <div className="relative mx-auto mt-8 grid h-44 w-44 place-items-center">
            <svg className="absolute inset-0" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="44" stroke="currentColor" strokeWidth="8" className="text-secondary" fill="none" />
              <motion.circle
                cx="50" cy="50" r="44" stroke="url(#g)" strokeWidth="8" fill="none" strokeLinecap="round"
                strokeDasharray={2 * Math.PI * 44}
                initial={{ strokeDashoffset: 2 * Math.PI * 44 }}
                animate={{ strokeDashoffset: 2 * Math.PI * 44 * (1 - pct / 100) }}
                transition={{ duration: 1.2, ease: "easeOut" }}
                transform="rotate(-90 50 50)"
              />
              <defs>
                <linearGradient id="g" x1="0" x2="1">
                  <stop offset="0%" stopColor="oklch(0.74 0.14 250)" />
                  <stop offset="100%" stopColor="oklch(0.65 0.18 280)" />
                </linearGradient>
              </defs>
            </svg>
            <div>
              <div className="text-4xl font-bold tracking-tight">{animatedPct}%</div>
              <div className="text-center text-xs text-muted-foreground">Score</div>
            </div>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            { label: "Correct", value: last.correct, color: "text-success", Icon: Icons.CheckCircle2 },
            { label: "Wrong", value: last.wrong, color: "text-destructive", Icon: Icons.XCircle },
            { label: "Skipped", value: last.skipped, color: "text-muted-foreground", Icon: Icons.MinusCircle },
            { label: "Time", value: `${min}m ${sec}s`, color: "text-primary", Icon: Icons.Timer },
          ].map((s) => (
            <div key={s.label} className="rounded-xl border border-border/60 bg-background/40 p-4 text-center">
              <s.Icon className={`mx-auto h-5 w-5 ${s.color}`} />
              <div className="mt-1 text-xl font-semibold">{s.value}</div>
              <div className="text-[11px] uppercase tracking-wider text-muted-foreground">{s.label}</div>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link to="/review" className="inline-flex items-center gap-2 rounded-xl bg-gradient-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-glow">
            <Icons.ListChecks className="h-4 w-4" /> Review answers
          </Link>
          <Link to="/quiz/$category" params={{ category: last.category }} className="inline-flex items-center gap-2 rounded-xl border border-border px-5 py-3 text-sm font-semibold">
            <Icons.RotateCcw className="h-4 w-4" /> Retake
          </Link>
          <Link to="/dashboard" className="inline-flex items-center gap-2 rounded-xl border border-border px-5 py-3 text-sm font-semibold">
            <Icons.BarChart3 className="h-4 w-4" /> Dashboard
          </Link>
          <Link to="/quiz" className="inline-flex items-center gap-2 rounded-xl border border-border px-5 py-3 text-sm font-semibold">
            Try another category
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
