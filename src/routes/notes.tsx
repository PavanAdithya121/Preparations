import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import * as Icons from "lucide-react";
import { useApp, type Note } from "../context/AppContext";

export const Route = createFileRoute("/notes")({
  head: () => ({ meta: [{ title: "Notes — PrepPortal" }] }),
  component: NotesPage,
});

function NotesPage() {
  const { notes, upsertNote, deleteNote } = useApp();
  const [q, setQ] = useState("");
  const [editing, setEditing] = useState<Note | null>(null);

  const filtered = useMemo(
    () => notes.filter((n) => (n.title + " " + n.content).toLowerCase().includes(q.toLowerCase())),
    [notes, q]
  );

  function newNote() {
    setEditing({ id: Date.now().toString(), title: "", content: "", updatedAt: new Date().toISOString() });
  }

  function save() {
    if (!editing) return;
    if (!editing.title.trim() && !editing.content.trim()) { setEditing(null); return; }
    upsertNote({ ...editing, updatedAt: new Date().toISOString() });
    setEditing(null);
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <div className="mb-6 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 sm:flex sm:items-center sm:justify-between">
        <div className="min-w-0">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Notes</h1>
          <p className="mt-1 text-sm text-muted-foreground">Capture insights from your prep sessions.</p>
        </div>
        <button onClick={newNote} className="inline-flex shrink-0 items-center gap-1 rounded-xl bg-gradient-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-glow">
          <Icons.Plus className="h-4 w-4" /> New
        </button>
      </div>

      <div className="relative mb-6">
        <Icons.Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search notes…"
          className="w-full rounded-xl border border-border bg-card/60 px-9 py-2.5 text-sm outline-none focus:border-primary"
        />
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-border p-12 text-center text-sm text-muted-foreground">
          {notes.length === 0 ? "No notes yet. Click New to add your first." : "No notes match your search."}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence>
            {filtered.map((n) => (
              <motion.div
                key={n.id}
                layout
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="group rounded-2xl border border-border/60 bg-card/60 p-4 shadow-card"
              >
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-semibold">{n.title || "Untitled"}</h3>
                  <div className="flex shrink-0 gap-1 opacity-60 group-hover:opacity-100">
                    <button onClick={() => setEditing(n)} className="rounded p-1 hover:bg-accent"><Icons.Pencil className="h-4 w-4" /></button>
                    <button onClick={() => deleteNote(n.id)} className="rounded p-1 text-destructive hover:bg-destructive/10"><Icons.Trash2 className="h-4 w-4" /></button>
                  </div>
                </div>
                <p className="mt-2 line-clamp-6 whitespace-pre-wrap text-sm text-muted-foreground">{n.content}</p>
                <div className="mt-3 text-[11px] text-muted-foreground">{new Date(n.updatedAt).toLocaleString()}</div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}

      <AnimatePresence>
        {editing && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 grid place-items-center bg-background/70 p-4 backdrop-blur">
            <motion.div initial={{ scale: 0.96, y: 10 }} animate={{ scale: 1, y: 0 }} className="w-full max-w-2xl rounded-2xl border border-border bg-card p-6 shadow-card">
              <input
                value={editing.title}
                onChange={(e) => setEditing({ ...editing, title: e.target.value })}
                placeholder="Note title"
                className="w-full rounded-lg border border-border bg-background/40 px-3 py-2 text-lg font-semibold outline-none focus:border-primary"
              />
              <textarea
                value={editing.content}
                onChange={(e) => setEditing({ ...editing, content: e.target.value })}
                placeholder="Write your note…"
                rows={10}
                className="mt-3 w-full resize-none rounded-lg border border-border bg-background/40 px-3 py-2 text-sm outline-none focus:border-primary"
              />
              <div className="mt-4 flex justify-end gap-2">
                <button onClick={() => setEditing(null)} className="rounded-lg border border-border px-4 py-2 text-sm">Cancel</button>
                <button onClick={save} className="rounded-lg bg-gradient-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-glow">Save</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
