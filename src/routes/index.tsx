import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useMemo } from "react";
import * as Icons from "lucide-react";
import { CATEGORIES, getCategoryCount } from "../services/questionService";
import { useApp } from "../context/AppContext";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "PrepPortal — Practice Aptitude, Coding & HR Interviews" },
      { name: "description", content: "Premium dark-themed portal to practice aptitude, reasoning, coding, technical and HR interview questions with analytics." },
    ],
  }),
  component: Home,
});

function StatCard({ label, value, icon: Icon, delay = 0 }: { label: string; value: string | number; icon: any; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4 }}
      className="group relative overflow-hidden rounded-2xl border border-border/60 bg-card/60 p-5 shadow-card backdrop-blur"
    >
      <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-primary/10 blur-2xl transition-opacity group-hover:opacity-80" />
      <div className="flex items-center justify-between">
        <div>
          <div className="text-xs uppercase tracking-wider text-muted-foreground">{label}</div>
          <div className="mt-1 text-2xl font-bold tracking-tight">{value}</div>
        </div>
        <div className="grid h-10 w-10 place-items-center rounded-xl bg-accent text-primary">
          <Icon className="h-5 w-5" />
        </div>
      </div>
    </motion.div>
  );
}

function Home() {
  const { results, streak } = useApp();
  const stats = useMemo(() => {
    const total = results.length;
    const highest = total ? Math.max(...results.map((r) => Math.round((r.score / r.total) * 100))) : 0;
    const avg = total ? Math.round(results.reduce((a, r) => a + (r.score / r.total) * 100, 0) / total) : 0;
    return { total, highest, avg };
  }, [results]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-16">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-3xl border border-border/60 bg-gradient-hero p-8 sm:p-14">
        <div className="absolute inset-0 -z-0 opacity-60" style={{ background: "radial-gradient(800px circle at 20% 0%, oklch(0.74 0.14 250 / 0.20), transparent 50%)" }} />
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="relative max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-background/40 px-3 py-1 text-xs text-muted-foreground backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-success animate-pulse" />
            Placement-ready • Updated daily
          </div>
          <h1 className="mt-5 text-4xl font-bold leading-tight tracking-tight sm:text-6xl">
            Interview Preparation <span className="bg-gradient-primary bg-clip-text text-transparent">Portal</span>
          </h1>
          <p className="mt-4 max-w-2xl text-base text-muted-foreground sm:text-lg">
            Practice aptitude, reasoning, coding, technical and HR interview questions. Track progress, take notes, and build a recruiter-ready resume — all in one place.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link to="/quiz" className="inline-flex items-center gap-2 rounded-xl bg-gradient-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-glow transition-transform hover:scale-[1.02]">
              <Icons.Play className="h-4 w-4" /> Start Quiz
            </Link>
            <Link to="/dashboard" className="inline-flex items-center gap-2 rounded-xl border border-border bg-background/40 px-5 py-3 text-sm font-semibold backdrop-blur transition-colors hover:bg-accent">
              <Icons.BarChart3 className="h-4 w-4" /> View Dashboard
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Stats */}
      <section className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard label="Total Quizzes" value={stats.total} icon={Icons.ListChecks} delay={0.05} />
        <StatCard label="Highest Score" value={`${stats.highest}%`} icon={Icons.Trophy} delay={0.1} />
        <StatCard label="Average Score" value={`${stats.avg}%`} icon={Icons.Gauge} delay={0.15} />
        <StatCard label="Study Streak" value={`${streak}d`} icon={Icons.Flame} delay={0.2} />
      </section>

      {/* Categories */}
      <section className="mt-14">
        <div className="mb-6 flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Question Categories</h2>
            <p className="mt-1 text-sm text-muted-foreground">Pick a track and start a 20-question quiz.</p>
          </div>
          <Link to="/quiz" className="hidden text-sm text-primary hover:underline sm:block">Browse all →</Link>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.map((c, i) => {
            const Icon = (Icons as any)[c.icon] ?? Icons.Sparkles;
            return (
              <motion.div
                key={c.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.04 }}
                whileHover={{ y: -4 }}
                className={`group relative overflow-hidden rounded-2xl border border-border/60 bg-card/60 p-5 shadow-card backdrop-blur`}
              >
                <div className={`absolute inset-0 -z-0 bg-gradient-to-br ${c.color} opacity-60`} />
                <div className="relative">
                  <div className="grid h-11 w-11 place-items-center rounded-xl bg-background/60 ring-1 ring-border/60">
                    <Icon className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold">{c.title}</h3>
                  <p className="mt-1 text-xs text-muted-foreground">{c.description}</p>
                  <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
                    <span>{getCategoryCount(c.id)} questions</span>
                    <Link
                      to="/quiz/$category"
                      params={{ category: c.id }}
                      className="inline-flex items-center gap-1 rounded-lg bg-primary/15 px-3 py-1.5 font-semibold text-primary transition-colors hover:bg-primary/25"
                    >
                      Start <Icons.ArrowRight className="h-3 w-3" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Feature row */}
      <section className="mt-14 grid gap-4 sm:grid-cols-3">
        {[
          { icon: Icons.Calendar, title: "Daily Challenge", desc: "10 fresh questions every day to keep your streak alive.", to: "/quiz" },
          { icon: Icons.NotebookPen, title: "Smart Notes", desc: "Save concepts, search instantly, never forget.", to: "/notes" },
          { icon: Icons.FileUser, title: "Resume Builder", desc: "Live preview, multiple templates, export-ready.", to: "/resume" },
        ].map((f) => (
          <Link key={f.title} to={f.to} className="group rounded-2xl border border-border/60 bg-card/60 p-5 transition-colors hover:bg-card">
            <f.icon className="h-5 w-5 text-primary" />
            <div className="mt-3 font-semibold">{f.title}</div>
            <div className="text-xs text-muted-foreground">{f.desc}</div>
          </Link>
        ))}
      </section>
    </div>
  );
}
