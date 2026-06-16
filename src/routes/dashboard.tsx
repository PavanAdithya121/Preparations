import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import * as Icons from "lucide-react";
import { Bar, BarChart, CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { useApp } from "../context/AppContext";
import { CATEGORIES, DIFFICULTIES, DIFFICULTY_STYLES, getAllQuestionRotationStats, type QuestionRotationStats } from "../services/questionService";

export const Route = createFileRoute("/dashboard")({
  head: () => ({ meta: [{ title: "Dashboard — PrepPortal" }, { name: "description", content: "Track your interview prep progress: scores, categories, streaks." }] }),
  component: Dashboard,
});

function Dashboard() {
  const { results, streak, level, achievements, difficultyStats, totalSolved } = useApp();
  const [rotationStats, setRotationStats] = useState<QuestionRotationStats[]>([]);

  useEffect(() => {
    setRotationStats(getAllQuestionRotationStats());
  }, [results]);

  const stats = useMemo(() => {
    const totalQuizzes = results.length;
    const totalAttempted = results.reduce((a, r) => a + r.correct + r.wrong, 0);
    const highest = totalQuizzes ? Math.max(...results.map((r) => Math.round((r.score / r.total) * 100))) : 0;
    const avg = totalQuizzes ? Math.round(results.reduce((a, r) => a + (r.score / r.total) * 100, 0) / totalQuizzes) : 0;
    return { totalQuizzes, totalAttempted, highest, avg };
  }, [results]);

  const byCategory = useMemo(() => {
    return CATEGORIES.map((c) => {
      const rs = results.filter((r) => r.category === c.id);
      const avg = rs.length ? Math.round(rs.reduce((a, r) => a + (r.score / r.total) * 100, 0) / rs.length) : 0;
      return { name: c.title, score: avg, attempts: rs.length };
    });
  }, [results]);

  const weekly = useMemo(() => {
    const days = Array.from({ length: 7 }).map((_, i) => {
      const d = new Date();
      d.setDate(d.getDate() - (6 - i));
      const key = d.toDateString();
      const rs = results.filter((r) => new Date(r.date).toDateString() === key);
      const avg = rs.length ? Math.round(rs.reduce((a, r) => a + (r.score / r.total) * 100, 0) / rs.length) : 0;
      return { day: d.toLocaleDateString(undefined, { weekday: "short" }), score: avg, attempts: rs.length };
    });
    return days;
  }, [results]);

  const weak = byCategory.filter((c) => c.attempts > 0).sort((a, b) => a.score - b.score).slice(0, 3);
  const rec = weak[0];

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Dashboard</h1>
          <p className="mt-1 text-sm text-muted-foreground">Your preparation analytics at a glance.</p>
        </div>
        <Link to="/quiz" className="inline-flex items-center gap-2 rounded-xl bg-gradient-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-glow">
          <Icons.Play className="h-4 w-4" /> New Quiz
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-5">
        {[
          { l: "Quizzes", v: stats.totalQuizzes, i: Icons.ListChecks },
          { l: "Questions Attempted", v: stats.totalAttempted, i: Icons.Target },
          { l: "Highest", v: `${stats.highest}%`, i: Icons.Trophy },
          { l: "Average", v: `${stats.avg}%`, i: Icons.Gauge },
          { l: "Streak", v: `${streak}d`, i: Icons.Flame },
        ].map((s, i) => (
          <motion.div key={s.l} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className="rounded-2xl border border-border/60 bg-card/60 p-4 shadow-card">
            <div className="flex items-center justify-between">
              <div className="text-xs uppercase tracking-wider text-muted-foreground">{s.l}</div>
              <s.i className="h-4 w-4 text-primary" />
            </div>
            <div className="mt-2 text-2xl font-bold">{s.v}</div>
          </motion.div>
        ))}
      </div>

      {/* Level + Achievements + Difficulty Performance */}
      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        <div className="rounded-2xl border border-border/60 bg-gradient-to-br from-primary/15 to-card/60 p-5 shadow-card">
          <div className="mb-2 flex items-center gap-2 text-xs uppercase tracking-wider text-muted-foreground">
            <Icons.GraduationCap className="h-4 w-4 text-primary" /> Learning Level
          </div>
          <div className="text-3xl font-bold">Level {level.level}</div>
          <div className="text-sm text-primary">{level.name}</div>
          <div className="mt-4">
            <div className="mb-1 flex items-center justify-between text-xs text-muted-foreground">
              <span>Progress</span><span>{level.progress}%</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-secondary">
              <motion.div className="h-full bg-gradient-primary" initial={{ width: 0 }} animate={{ width: `${level.progress}%` }} transition={{ duration: 0.6 }} />
            </div>
            {level.next && <div className="mt-2 text-xs text-muted-foreground">Next: {level.next}</div>}
          </div>
        </div>

        <div className="rounded-2xl border border-border/60 bg-card/60 p-5 shadow-card lg:col-span-2">
          <div className="mb-3 flex items-center gap-2 font-semibold">
            <Icons.Award className="h-4 w-4 text-warning" /> Achievements
            <span className="ml-auto text-xs font-normal text-muted-foreground">
              {achievements.filter((a) => a.unlocked).length} / {achievements.length}
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {achievements.map((a) => {
              const Ico = (Icons as any)[a.icon] ?? Icons.Star;
              return (
                <div
                  key={a.id}
                  className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-xs ${
                    a.unlocked ? "border-primary/30 bg-primary/10 text-foreground" : "border-border/40 bg-background/40 text-muted-foreground opacity-60"
                  }`}
                  title={a.description}
                >
                  <Ico className={`h-4 w-4 ${a.unlocked ? "text-primary" : ""}`} />
                  <span className="truncate font-medium">{a.title}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="mt-6 rounded-2xl border border-border/60 bg-card/60 p-5 shadow-card">
        <div className="mb-3 flex items-center gap-2 font-semibold">
          <Icons.Layers className="h-4 w-4 text-primary" /> Difficulty Performance
          <span className="ml-auto text-xs font-normal text-muted-foreground">{totalSolved} solved</span>
        </div>
        <div className="grid gap-2 sm:grid-cols-5">
          {DIFFICULTIES.map((d) => {
            const s = difficultyStats[d];
            const pct = s.total ? Math.round((s.correct / s.total) * 100) : 0;
            const st = DIFFICULTY_STYLES[d];
            return (
              <div key={d} className={`rounded-xl border p-3 ${st.bg} ${st.border}`}>
                <div className={`text-xs font-medium ${st.text}`}>{st.label}</div>
                <div className="mt-1 text-lg font-bold">{s.correct}<span className="text-xs text-muted-foreground">/{s.total}</span></div>
                <div className="text-[10px] text-muted-foreground">Accuracy {pct}%</div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-6 rounded-2xl border border-border/60 bg-card/60 p-5 shadow-card">
        <div className="mb-4 flex items-center gap-2 font-semibold">
          <Icons.RefreshCw className="h-4 w-4 text-primary" /> Question Rotation Progress
          <span className="ml-auto text-xs font-normal text-muted-foreground">No-repeat cycle by category</span>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {rotationStats.map((s) => {
            const cat = CATEGORIES.find((c) => c.id === s.category);
            return (
              <div key={s.category} className="rounded-xl border border-border/60 bg-background/40 p-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="truncate text-sm font-semibold">{cat?.title ?? s.category}</div>
                  <div className="text-xs text-primary">{s.completion}%</div>
                </div>
                <div className="mt-2 h-2 overflow-hidden rounded-full bg-secondary">
                  <motion.div className="h-full bg-gradient-primary" initial={{ width: 0 }} animate={{ width: `${s.completion}%` }} transition={{ duration: 0.5 }} />
                </div>
                <div className="mt-2 grid grid-cols-2 gap-2 text-[11px] text-muted-foreground">
                  <span>Seen: <b className="text-foreground">{s.seenQuestions}</b></span>
                  <span>Remaining: <b className="text-foreground">{s.remainingQuestions}</b></span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">

        <div className="rounded-2xl border border-border/60 bg-card/60 p-5 shadow-card">
          <div className="mb-4 font-semibold">Category Performance</div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={byCategory}>
                <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.32 0.10 265 / 0.3)" />
                <XAxis dataKey="name" stroke="oklch(0.72 0.03 255)" tick={{ fontSize: 10 }} interval={0} angle={-25} dy={10} height={60} />
                <YAxis stroke="oklch(0.72 0.03 255)" tick={{ fontSize: 11 }} />
                <Tooltip contentStyle={{ background: "oklch(0.19 0.04 265)", border: "1px solid oklch(0.32 0.10 265)", borderRadius: 12 }} />
                <Bar dataKey="score" fill="oklch(0.74 0.14 250)" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="rounded-2xl border border-border/60 bg-card/60 p-5 shadow-card">
          <div className="mb-4 font-semibold">Weekly Progress</div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={weekly}>
                <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.32 0.10 265 / 0.3)" />
                <XAxis dataKey="day" stroke="oklch(0.72 0.03 255)" tick={{ fontSize: 11 }} />
                <YAxis stroke="oklch(0.72 0.03 255)" tick={{ fontSize: 11 }} />
                <Tooltip contentStyle={{ background: "oklch(0.19 0.04 265)", border: "1px solid oklch(0.32 0.10 265)", borderRadius: 12 }} />
                <Line type="monotone" dataKey="score" stroke="oklch(0.74 0.14 250)" strokeWidth={2.5} dot={{ r: 4, fill: "oklch(0.74 0.14 250)" }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        <div className="rounded-2xl border border-border/60 bg-card/60 p-5">
          <div className="mb-3 flex items-center gap-2 font-semibold"><Icons.AlertTriangle className="h-4 w-4 text-warning" /> Weak Areas</div>
          {weak.length === 0 ? (
            <p className="text-sm text-muted-foreground">Take a few quizzes to see weak areas.</p>
          ) : (
            <ul className="space-y-2">
              {weak.map((w) => (
                <li key={w.name} className="flex items-center justify-between rounded-lg bg-background/40 px-3 py-2 text-sm">
                  <span>{w.name}</span>
                  <span className="text-warning">{w.score}%</span>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="rounded-2xl border border-border/60 bg-card/60 p-5">
          <div className="mb-3 flex items-center gap-2 font-semibold"><Icons.Sparkles className="h-4 w-4 text-primary" /> Recommended Practice</div>
          {rec ? (
            <div>
              <div className="text-sm text-muted-foreground">Boost your weakest skill:</div>
              <div className="mt-1 text-lg font-semibold">{rec.name}</div>
              <Link
                to="/quiz/$category"
                params={{ category: CATEGORIES.find((c) => c.title === rec.name)?.id ?? "aptitude" }}
                className="mt-3 inline-flex rounded-lg bg-gradient-primary px-3 py-2 text-xs font-semibold text-primary-foreground shadow-glow"
              >
                Practice now
              </Link>
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">Complete a quiz to get personalized recommendations.</p>
          )}
        </div>
        <div className="rounded-2xl border border-border/60 bg-card/60 p-5">
          <div className="mb-3 flex items-center gap-2 font-semibold"><Icons.Crown className="h-4 w-4 text-warning" /> Leaderboard</div>
          <ol className="space-y-2 text-sm">
            {[
              { n: "Aarav S.", s: 96 },
              { n: "Priya M.", s: 92 },
              { n: "You", s: stats.highest, you: true },
              { n: "Rahul K.", s: 84 },
              { n: "Neha T.", s: 80 },
            ]
              .sort((a, b) => b.s - a.s)
              .map((p, i) => (
                <li key={p.n} className={`flex items-center justify-between rounded-lg px-3 py-2 ${p.you ? "bg-primary/15 text-primary" : "bg-background/40"}`}>
                  <span>{i + 1}. {p.n}</span>
                  <span>{p.s}%</span>
                </li>
              ))}
          </ol>
        </div>
      </div>

      <div className="mt-6 rounded-2xl border border-border/60 bg-card/60 p-5">
        <div className="mb-3 font-semibold">Recent Attempts</div>
        {results.length === 0 ? (
          <p className="text-sm text-muted-foreground">No attempts yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="text-left text-xs uppercase tracking-wider text-muted-foreground">
                <tr><th className="py-2">Category</th><th>Score</th><th>%</th><th>Time</th><th>Date</th></tr>
              </thead>
              <tbody>
                {[...results].reverse().slice(0, 8).map((r) => (
                  <tr key={r.id} className="border-t border-border/40">
                    <td className="py-2">{CATEGORIES.find((c) => c.id === r.category)?.title ?? r.category}</td>
                    <td>{r.score}/{r.total}</td>
                    <td>{Math.round((r.score / r.total) * 100)}%</td>
                    <td>{Math.floor(r.timeTaken / 60)}m {r.timeTaken % 60}s</td>
                    <td>{new Date(r.date).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
