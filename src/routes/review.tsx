import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo } from "react";
import { motion } from "framer-motion";
import * as Icons from "lucide-react";
import { useApp } from "../context/AppContext";
import { CATEGORIES, DIFFICULTY_STYLES } from "../services/questionService";

export const Route = createFileRoute("/review")({
  head: () => ({ meta: [{ title: "Review Answers — PrepPortal" }, { name: "description", content: "Review your wrong answers, explanations, and recommended next topics." }] }),
  component: Review,
});

function Review() {
  const { lastQuiz, results, difficultyStats } = useApp();

  const meta = lastQuiz ? CATEGORIES.find((c) => c.id === lastQuiz.category) : null;

  const items = useMemo(() => {
    if (!lastQuiz) return [];
    return lastQuiz.questions.map((q) => {
      const userIdx = lastQuiz.answers[q.id];
      const wasAnswered = userIdx !== undefined;
      const isCorrect = userIdx === q.answer;
      return { q, userIdx, wasAnswered, isCorrect };
    });
  }, [lastQuiz]);

  const wrong = items.filter((i) => i.wasAnswered && !i.isCorrect);
  const skipped = items.filter((i) => !i.wasAnswered);

  // Smart recommendations
  const recommendations = useMemo(() => {
    if (!lastQuiz) return [] as { category: string; title: string; reason: string }[];
    const recs: { category: string; title: string; reason: string }[] = [];

    // 1) The current category if accuracy was low
    const correctCount = items.filter((i) => i.isCorrect).length;
    const pct = lastQuiz.questions.length ? Math.round((correctCount / lastQuiz.questions.length) * 100) : 0;
    if (pct < 70 && meta) {
      recs.push({ category: meta.id, title: meta.title, reason: `Scored ${pct}% — practice more to strengthen this area.` });
    }

    // 2) Weak difficulty buckets in this quiz
    const buckets: Record<string, { c: number; t: number }> = {};
    for (const i of items) {
      const k = i.q.difficulty;
      buckets[k] ||= { c: 0, t: 0 };
      buckets[k].t += 1;
      if (i.isCorrect) buckets[k].c += 1;
    }
    const weakBuckets = Object.entries(buckets)
      .filter(([, v]) => v.t >= 2 && v.c / v.t < 0.5)
      .map(([k]) => k);
    if (weakBuckets.length && meta) {
      recs.push({ category: meta.id, title: meta.title, reason: `Struggled with ${weakBuckets.join(", ")} questions — focus on this level.` });
    }

    // 3) Globally weakest category from all results (different from current)
    const byCat: Record<string, { c: number; t: number }> = {};
    for (const r of results) {
      byCat[r.category] ||= { c: 0, t: 0 };
      byCat[r.category].c += r.correct;
      byCat[r.category].t += r.correct + r.wrong;
    }
    const weakest = Object.entries(byCat)
      .filter(([cat, v]) => v.t >= 5 && cat !== lastQuiz.category)
      .sort((a, b) => a[1].c / a[1].t - b[1].c / b[1].t)[0];
    if (weakest) {
      const c = CATEGORIES.find((c) => c.id === weakest[0]);
      if (c) recs.push({ category: c.id, title: c.title, reason: `Lowest overall accuracy across your attempts (${Math.round((weakest[1].c / weakest[1].t) * 100)}%).` });
    }

    // Dedupe by category
    const seen = new Set<string>();
    return recs.filter((r) => (seen.has(r.category) ? false : (seen.add(r.category), true))).slice(0, 3);
  }, [lastQuiz, items, results, meta]);

  if (!lastQuiz || !meta) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center">
        <Icons.SearchX className="mx-auto h-10 w-10 text-muted-foreground" />
        <h1 className="mt-4 text-2xl font-semibold">No quiz to review</h1>
        <p className="mt-2 text-sm text-muted-foreground">Take a quiz first — your last attempt will appear here.</p>
        <Link to="/quiz" className="mt-6 inline-flex rounded-xl bg-gradient-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-glow">
          Start a Quiz
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="text-xs uppercase tracking-wider text-muted-foreground">{meta.title}</div>
          <h1 className="mt-1 text-3xl font-bold tracking-tight sm:text-4xl">Answer Review</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {wrong.length} wrong · {skipped.length} skipped · {items.length - wrong.length - skipped.length} correct
          </p>
        </div>
        <div className="flex gap-2">
          <Link to="/results" className="inline-flex items-center gap-2 rounded-xl border border-border px-4 py-2 text-sm">
            <Icons.ChevronLeft className="h-4 w-4" /> Back to results
          </Link>
          <Link to="/quiz/$category" params={{ category: lastQuiz.category }} className="inline-flex items-center gap-2 rounded-xl bg-gradient-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-glow">
            <Icons.RotateCcw className="h-4 w-4" /> Retake
          </Link>
        </div>
      </div>

      {/* Recommendations */}
      {recommendations.length > 0 && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mb-6 rounded-2xl border border-primary/30 bg-gradient-to-br from-primary/10 to-card/60 p-5 shadow-card">
          <div className="mb-3 flex items-center gap-2 font-semibold">
            <Icons.Sparkles className="h-4 w-4 text-primary" /> Recommended practice
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            {recommendations.map((r) => (
              <Link
                key={r.category}
                to="/quiz/$category"
                params={{ category: r.category }}
                className="group rounded-xl border border-border/60 bg-background/40 p-4 transition-all hover:border-primary/50 hover:bg-accent/30"
              >
                <div className="flex items-center justify-between">
                  <div className="font-semibold">{r.title}</div>
                  <Icons.ArrowRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary" />
                </div>
                <p className="mt-2 text-xs text-muted-foreground">{r.reason}</p>
              </Link>
            ))}
          </div>
        </motion.div>
      )}

      {/* Wrong + skipped focus list */}
      {wrong.length + skipped.length === 0 ? (
        <div className="rounded-2xl border border-success/30 bg-success/10 p-8 text-center">
          <Icons.PartyPopper className="mx-auto h-8 w-8 text-success" />
          <div className="mt-2 text-lg font-semibold">Perfect run!</div>
          <p className="mt-1 text-sm text-muted-foreground">No mistakes to review. Try a harder category next.</p>
        </div>
      ) : (
        <div className="space-y-4">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Questions to revisit</h2>
          {items.map((it, idx) => {
            if (it.isCorrect) return null;
            const diff = DIFFICULTY_STYLES[it.q.difficulty];
            return (
              <motion.div
                key={it.q.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.02 }}
                className="rounded-2xl border border-border/60 bg-card/60 p-5 shadow-card"
              >
                <div className="mb-2 flex items-center gap-2 text-xs">
                  <span className="text-muted-foreground">Q{idx + 1}</span>
                  <span className={`rounded-full border px-2 py-0.5 font-medium ${diff.bg} ${diff.text} ${diff.border}`}>
                    {diff.label}
                  </span>
                  {it.wasAnswered ? (
                    <span className="rounded-full border border-destructive/40 bg-destructive/10 px-2 py-0.5 font-medium text-destructive">
                      Wrong
                    </span>
                  ) : (
                    <span className="rounded-full border border-border bg-muted/30 px-2 py-0.5 font-medium text-muted-foreground">
                      Skipped
                    </span>
                  )}
                </div>
                <h3 className="text-base font-semibold leading-snug">{it.q.question}</h3>
                <div className="mt-3 grid gap-2">
                  {it.q.options.map((opt, i) => {
                    const isCorrect = i === it.q.answer;
                    const isUser = i === it.userIdx;
                    return (
                      <div
                        key={i}
                        className={`flex items-center gap-3 rounded-lg border px-3 py-2 text-sm ${
                          isCorrect
                            ? "border-success/40 bg-success/10 text-success"
                            : isUser
                            ? "border-destructive/40 bg-destructive/10 text-destructive"
                            : "border-border/40 bg-background/40 text-muted-foreground"
                        }`}
                      >
                        <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full border border-current text-[10px] font-semibold">
                          {String.fromCharCode(65 + i)}
                        </span>
                        <span className="flex-1">{opt}</span>
                        {isCorrect && <Icons.CheckCircle2 className="h-4 w-4" />}
                        {isUser && !isCorrect && <Icons.XCircle className="h-4 w-4" />}
                      </div>
                    );
                  })}
                </div>
                {it.q.explanation && (
                  <div className="mt-3 rounded-lg border border-border/60 bg-background/40 p-3 text-xs">
                    <div className="mb-1 flex items-center gap-1 font-semibold text-primary">
                      <Icons.Lightbulb className="h-3.5 w-3.5" /> Explanation
                    </div>
                    <p className="text-muted-foreground">{it.q.explanation}</p>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      )}

      {/* Difficulty footer */}
      <div className="mt-8 rounded-2xl border border-border/60 bg-card/40 p-4 text-xs text-muted-foreground">
        Overall difficulty accuracy across all attempts:
        <span className="ml-2 inline-flex flex-wrap gap-2">
          {(Object.keys(difficultyStats) as Array<keyof typeof difficultyStats>).map((d) => {
            const s = difficultyStats[d];
            const pct = s.total ? Math.round((s.correct / s.total) * 100) : 0;
            const st = DIFFICULTY_STYLES[d];
            return (
              <span key={d} className={`rounded-full border px-2 py-0.5 ${st.bg} ${st.text} ${st.border}`}>
                {d}: {pct}%
              </span>
            );
          })}
        </span>
      </div>
    </div>
  );
}
