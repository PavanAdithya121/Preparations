import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import * as Icons from "lucide-react";
import { useApp, type ResumeData } from "../context/AppContext";

export const Route = createFileRoute("/resume")({
  head: () => ({ meta: [{ title: "Resume Builder — PrepPortal" }] }),
  component: ResumePage,
});

const TEMPLATES = ["modern", "classic", "compact"] as const;
type Tmpl = (typeof TEMPLATES)[number];

function ResumePage() {
  const { resume, setResume } = useApp();
  const [tmpl, setTmpl] = useState<Tmpl>("modern");
  const [skillInput, setSkillInput] = useState("");

  function update<K extends keyof ResumeData>(key: K, value: ResumeData[K]) {
    setResume({ ...resume, [key]: value });
  }

  function downloadPDF() {
    window.print();
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <style>{`@media print {
        body { background: white !important; }
        .no-print { display: none !important; }
        .print-area { box-shadow: none !important; border: none !important; background: white !important; color: black !important; }
        .print-area * { color: black !important; border-color: #ddd !important; }
      }`}</style>

      <div className="no-print mb-6 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 sm:flex sm:items-center sm:justify-between">
        <div className="min-w-0">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Resume Builder</h1>
          <p className="mt-1 text-sm text-muted-foreground">Edit on the left, live preview on the right.</p>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <select value={tmpl} onChange={(e) => setTmpl(e.target.value as Tmpl)} className="rounded-lg border border-border bg-card px-3 py-2 text-sm">
            {TEMPLATES.map((t) => <option key={t} value={t}>{t[0].toUpperCase() + t.slice(1)}</option>)}
          </select>
          <button onClick={downloadPDF} className="inline-flex items-center gap-1 rounded-xl bg-gradient-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-glow">
            <Icons.Download className="h-4 w-4" /> Download PDF
          </button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Editor */}
        <div className="no-print space-y-4">
          <Section title="Personal Details">
            <div className="grid grid-cols-2 gap-2">
              <Input label="Name" value={resume.personal.name} onChange={(v) => update("personal", { ...resume.personal, name: v })} />
              <Input label="Email" value={resume.personal.email} onChange={(v) => update("personal", { ...resume.personal, email: v })} />
              <Input label="Phone" value={resume.personal.phone} onChange={(v) => update("personal", { ...resume.personal, phone: v })} />
              <Input label="Location" value={resume.personal.location} onChange={(v) => update("personal", { ...resume.personal, location: v })} />
              <Input label="Website" value={resume.personal.website} onChange={(v) => update("personal", { ...resume.personal, website: v })} />
            </div>
            <Textarea label="Summary" value={resume.personal.summary} onChange={(v) => update("personal", { ...resume.personal, summary: v })} />
          </Section>

          <Section title="Skills">
            <div className="flex gap-2">
              <input
                value={skillInput}
                onChange={(e) => setSkillInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && skillInput.trim()) {
                    update("skills", [...resume.skills, skillInput.trim()]);
                    setSkillInput("");
                  }
                }}
                placeholder="Type a skill and press Enter"
                className="flex-1 rounded-lg border border-border bg-background/40 px-3 py-2 text-sm outline-none focus:border-primary"
              />
            </div>
            <div className="mt-2 flex flex-wrap gap-2">
              {resume.skills.map((s, i) => (
                <span key={i} className="inline-flex items-center gap-1 rounded-full bg-primary/15 px-3 py-1 text-xs text-primary">
                  {s}
                  <button onClick={() => update("skills", resume.skills.filter((_, j) => j !== i))}><Icons.X className="h-3 w-3" /></button>
                </span>
              ))}
            </div>
          </Section>

          <Repeatable
            title="Education"
            items={resume.education}
            onChange={(v: any[]) => update("education", v)}
            empty={{ school: "", degree: "", year: "", score: "" }}
            fields={[["school", "School/University"], ["degree", "Degree"], ["year", "Year"], ["score", "Score/GPA"]]}
          />

          <Repeatable
            title="Experience"
            items={resume.experience}
            onChange={(v: any[]) => update("experience", v)}
            empty={{ company: "", role: "", period: "", description: "" }}
            fields={[["company", "Company"], ["role", "Role"], ["period", "Period"]]}
            textareaField={["description", "Description"]}
          />

          <Repeatable
            title="Projects"
            items={resume.projects}
            onChange={(v: any[]) => update("projects", v)}
            empty={{ name: "", description: "", tech: "", link: "" }}
            fields={[["name", "Name"], ["tech", "Tech"], ["link", "Link"]]}
            textareaField={["description", "Description"]}
          />

          <ListInput title="Certifications" items={resume.certifications} onChange={(v: string[]) => update("certifications", v)} />
          <ListInput title="Achievements" items={resume.achievements} onChange={(v: string[]) => update("achievements", v)} />
        </div>

        {/* Preview */}
        <div className="lg:sticky lg:top-20 lg:h-fit">
          <div className="print-area overflow-hidden rounded-2xl border border-border/60 bg-white text-slate-900 shadow-card">
            <ResumePreview resume={resume} tmpl={tmpl} />
          </div>
        </div>
      </div>
    </div>
  );
}

function Section({ title, children }: any) {
  return (
    <div className="rounded-2xl border border-border/60 bg-card/60 p-4">
      <div className="mb-3 font-semibold">{title}</div>
      <div className="space-y-2">{children}</div>
    </div>
  );
}
function Input({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <label className="block text-xs">
      <span className="text-muted-foreground">{label}</span>
      <input value={value} onChange={(e) => onChange(e.target.value)} className="mt-1 w-full rounded-lg border border-border bg-background/40 px-3 py-2 text-sm outline-none focus:border-primary" />
    </label>
  );
}
function Textarea({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <label className="block text-xs">
      <span className="text-muted-foreground">{label}</span>
      <textarea rows={3} value={value} onChange={(e) => onChange(e.target.value)} className="mt-1 w-full rounded-lg border border-border bg-background/40 px-3 py-2 text-sm outline-none focus:border-primary" />
    </label>
  );
}

function Repeatable({ title, items, onChange, empty, fields, textareaField }: any) {
  return (
    <Section title={title}>
      {items.map((it: any, idx: number) => (
        <div key={idx} className="rounded-lg border border-border/50 bg-background/30 p-3">
          <div className="grid grid-cols-2 gap-2">
            {fields.map(([k, label]: any) => (
              <Input key={k} label={label} value={it[k]} onChange={(v: string) => onChange(items.map((x: any, i: number) => i === idx ? { ...x, [k]: v } : x))} />
            ))}
          </div>
          {textareaField && (
            <div className="mt-2">
              <Textarea label={textareaField[1]} value={it[textareaField[0]]} onChange={(v: string) => onChange(items.map((x: any, i: number) => i === idx ? { ...x, [textareaField[0]]: v } : x))} />
            </div>
          )}
          <button onClick={() => onChange(items.filter((_: any, i: number) => i !== idx))} className="mt-2 inline-flex items-center gap-1 text-xs text-destructive"><Icons.Trash2 className="h-3 w-3" /> Remove</button>
        </div>
      ))}
      <button onClick={() => onChange([...items, empty])} className="inline-flex items-center gap-1 rounded-lg border border-border px-3 py-1.5 text-xs"><Icons.Plus className="h-3 w-3" /> Add</button>
    </Section>
  );
}

function ListInput({ title, items, onChange }: any) {
  const [v, setV] = useState("");
  return (
    <Section title={title}>
      <div className="flex gap-2">
        <input value={v} onChange={(e) => setV(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter" && v.trim()) { onChange([...items, v.trim()]); setV(""); } }} placeholder={`Add ${title.toLowerCase()} and press Enter`} className="flex-1 rounded-lg border border-border bg-background/40 px-3 py-2 text-sm outline-none focus:border-primary" />
      </div>
      <ul className="space-y-1">
        {items.map((x: string, i: number) => (
          <li key={i} className="flex items-center justify-between rounded-lg bg-background/40 px-3 py-1.5 text-sm">
            <span>{x}</span>
            <button onClick={() => onChange(items.filter((_: string, j: number) => j !== i))} className="text-destructive"><Icons.X className="h-3 w-3" /></button>
          </li>
        ))}
      </ul>
    </Section>
  );
}

function ResumePreview({ resume, tmpl }: { resume: ResumeData; tmpl: Tmpl }) {
  const p = resume.personal;
  const accent = tmpl === "modern" ? "border-l-4 border-blue-500 pl-3" : tmpl === "classic" ? "border-b border-slate-300 pb-1" : "";
  return (
    <div className="p-8 text-sm leading-relaxed">
      <div className={tmpl === "modern" ? "border-b-2 border-blue-500 pb-3" : "border-b border-slate-300 pb-3"}>
        <h1 className="text-2xl font-bold">{p.name || "Your Name"}</h1>
        <div className="mt-1 flex flex-wrap gap-x-3 gap-y-0.5 text-xs text-slate-600">
          {p.email && <span>{p.email}</span>}
          {p.phone && <span>• {p.phone}</span>}
          {p.location && <span>• {p.location}</span>}
          {p.website && <span>• {p.website}</span>}
        </div>
      </div>
      {p.summary && <p className="mt-3 text-xs text-slate-700">{p.summary}</p>}

      {resume.skills.length > 0 && (
        <Block tmpl={tmpl} title="Skills" accent={accent}>
          <div className="flex flex-wrap gap-1.5">
            {resume.skills.map((s, i) => <span key={i} className="rounded bg-slate-100 px-2 py-0.5 text-xs">{s}</span>)}
          </div>
        </Block>
      )}

      {resume.experience.length > 0 && (
        <Block tmpl={tmpl} title="Experience" accent={accent}>
          {resume.experience.map((e, i) => (
            <div key={i} className="mb-2">
              <div className="flex justify-between text-xs"><strong>{e.role}</strong><span className="text-slate-500">{e.period}</span></div>
              <div className="text-xs italic text-slate-600">{e.company}</div>
              {e.description && <p className="mt-0.5 text-xs">{e.description}</p>}
            </div>
          ))}
        </Block>
      )}

      {resume.projects.length > 0 && (
        <Block tmpl={tmpl} title="Projects" accent={accent}>
          {resume.projects.map((pr, i) => (
            <div key={i} className="mb-2">
              <div className="flex justify-between text-xs"><strong>{pr.name}</strong><span className="text-slate-500">{pr.tech}</span></div>
              {pr.description && <p className="text-xs">{pr.description}</p>}
              {pr.link && <p className="text-xs text-blue-600">{pr.link}</p>}
            </div>
          ))}
        </Block>
      )}

      {resume.education.length > 0 && (
        <Block tmpl={tmpl} title="Education" accent={accent}>
          {resume.education.map((e, i) => (
            <div key={i} className="mb-1.5 text-xs">
              <div className="flex justify-between"><strong>{e.degree}</strong><span className="text-slate-500">{e.year}</span></div>
              <div className="italic text-slate-600">{e.school} {e.score && `• ${e.score}`}</div>
            </div>
          ))}
        </Block>
      )}

      {resume.certifications.length > 0 && (
        <Block tmpl={tmpl} title="Certifications" accent={accent}>
          <ul className="list-inside list-disc text-xs">{resume.certifications.map((c, i) => <li key={i}>{c}</li>)}</ul>
        </Block>
      )}
      {resume.achievements.length > 0 && (
        <Block tmpl={tmpl} title="Achievements" accent={accent}>
          <ul className="list-inside list-disc text-xs">{resume.achievements.map((c, i) => <li key={i}>{c}</li>)}</ul>
        </Block>
      )}
    </div>
  );
}

function Block({ tmpl, title, accent, children }: any) {
  return (
    <section className="mt-4">
      <h2 className={`mb-2 text-xs font-bold uppercase tracking-wider ${tmpl === "modern" ? "text-blue-600" : "text-slate-700"} ${accent}`}>{title}</h2>
      {children}
    </section>
  );
}
