import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import * as Icons from "lucide-react";
import { motion } from "framer-motion";
import { CATEGORIES, getAllQuestionRotationStats, getCategoryCount, type QuestionRotationStats } from "../services/questionService";

export const Route = createFileRoute("/quiz/")({
  head: () => ({
    meta: [
      { title: "Choose a Quiz — PrepPortal" },
      { name: "description", content: "Pick a category and start a 20-question, 30-minute quiz." },
    ],
  }),
  component: QuizIndex,
});

function QuizIndex() {
  const [rotationStats, setRotationStats] = useState<QuestionRotationStats[]>([]);

  useEffect(() => {
    setRotationStats(getAllQuestionRotationStats());
  }, []);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Choose a Quiz</h1>
        <p className="mt-2 text-sm text-muted-foreground">20 questions • 30 minutes • Random each time</p>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {CATEGORIES.map((c, i) => {
          const Icon = (Icons as any)[c.icon] ?? Icons.Sparkles;
          const rotation = rotationStats.find((s) => s.category === c.id) ?? { seenQuestions: 0, remainingQuestions: getCategoryCount(c.id), completion: 0 };
          return (
            <motion.div
              key={c.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
              whileHover={{ y: -3 }}
              className="relative overflow-hidden rounded-2xl border border-border/60 bg-card/60 p-6 shadow-card"
            >
              <div className={`absolute inset-0 -z-0 bg-gradient-to-br ${c.color} opacity-50`} />
              <div className="relative">
                <div className="flex items-center gap-3">
                  <div className="grid h-12 w-12 place-items-center rounded-xl bg-background/60 ring-1 ring-border/60">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <div className="text-lg font-semibold">{c.title}</div>
                    <div className="text-xs text-muted-foreground">{getCategoryCount(c.id)} questions in bank</div>
                  </div>
                </div>
                <p className="mt-4 text-sm text-muted-foreground">{c.description}</p>
                <div className="mt-4 rounded-xl border border-border/50 bg-background/35 p-3">
                  <div className="flex items-center justify-between text-[11px] text-muted-foreground">
                    <span>Seen {rotation.seenQuestions}</span>
                    <span>Remaining {rotation.remainingQuestions}</span>
                  </div>
                  <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-secondary">
                    <motion.div className="h-full bg-gradient-primary" initial={{ width: 0 }} animate={{ width: `${rotation.completion}%` }} transition={{ duration: 0.4 }} />
                  </div>
                </div>
                <Link
                  to="/quiz/$category"
                  params={{ category: c.id }}
                  className="mt-5 inline-flex items-center gap-2 rounded-xl bg-gradient-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-glow"
                >
                  <Icons.Play className="h-4 w-4" /> Start Quiz
                </Link>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
