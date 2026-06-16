import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import * as Icons from "lucide-react";
import { useApp } from "../context/AppContext";
import { CATEGORIES, resetHistory } from "../services/questionService";

export const Route = createFileRoute("/settings")({
  head: () => ({ meta: [{ title: "Settings — PrepPortal" }] }),
  component: SettingsPage,
});

function SettingsPage() {
  const { clearResults, clearNotes } = useApp();
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [msg, setMsg] = useState("");

  function flash(m: string) {
    setMsg(m);
    setTimeout(() => setMsg(""), 2000);
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Settings</h1>
      <p className="mt-1 text-sm text-muted-foreground">Preferences and data management.</p>

      <div className="mt-8 space-y-4">
        <Card title="Appearance" desc="Choose your preferred theme.">
          <div className="flex gap-2">
            {(["dark", "light"] as const).map((t) => (
              <button
                key={t}
                onClick={() => setTheme(t)}
                className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-sm ${theme === t ? "border-primary bg-primary/10 text-primary" : "border-border"}`}
              >
                {t === "dark" ? <Icons.Moon className="h-4 w-4" /> : <Icons.Sun className="h-4 w-4" />}
                {t[0].toUpperCase() + t.slice(1)}
              </button>
            ))}
          </div>
          <p className="mt-2 text-xs text-muted-foreground">Light mode coming soon — dark theme is optimized for long study sessions.</p>
        </Card>

        <Card title="Reset Progress" desc="Clear all your quiz history and analytics.">
          <button onClick={() => { clearResults(); flash("Quiz history cleared"); }} className="inline-flex items-center gap-2 rounded-xl border border-destructive/40 bg-destructive/10 px-4 py-2 text-sm text-destructive">
            <Icons.Trash2 className="h-4 w-4" /> Reset Quiz History
          </button>
        </Card>

        <Card title="Reset Question Rotation" desc="Clear seen-question cycles for every category.">
          <button onClick={() => { resetHistory(); flash("Question rotation reset"); }} className="inline-flex items-center gap-2 rounded-xl border border-warning/40 bg-warning/10 px-4 py-2 text-sm text-warning">
            <Icons.RefreshCw className="h-4 w-4" /> Reset Seen Questions
          </button>
        </Card>

        <Card title="Clear Notes" desc="Delete all saved notes.">
          <button onClick={() => { clearNotes(); flash("Notes cleared"); }} className="inline-flex items-center gap-2 rounded-xl border border-destructive/40 bg-destructive/10 px-4 py-2 text-sm text-destructive">
            <Icons.Trash2 className="h-4 w-4" /> Clear All Notes
          </button>
        </Card>

        <Card title="Local Data" desc="All data is stored in your browser (localStorage). Nothing leaves this device.">
          <div className="text-xs text-muted-foreground">Keys: quizHistory, notes, resumeData, studyStreak, {CATEGORIES.map((c) => `${c.id}_seen_questions`).join(", ")}</div>
        </Card>
      </div>

      {msg && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 rounded-xl border border-border bg-card px-4 py-2 text-sm shadow-card">
          {msg}
        </div>
      )}
    </div>
  );
}

function Card({ title, desc, children }: any) {
  return (
    <div className="rounded-2xl border border-border/60 bg-card/60 p-5 shadow-card">
      <div className="mb-1 font-semibold">{title}</div>
      <p className="mb-3 text-xs text-muted-foreground">{desc}</p>
      {children}
    </div>
  );
}
