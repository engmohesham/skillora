"use client";

import { useId, useMemo, useState } from "react";
import { Plus, Search } from "lucide-react";

export default function FaqBrowser({ cats, labels }) {
  const [cat, setCat] = useState("all");
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(null);
  const uid = useId();

  const list = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return cats
      .filter((c) => cat === "all" || c.id === cat)
      .map((c) => ({ ...c, items: c.items.filter((f) => !needle || `${f.q} ${f.a}`.toLowerCase().includes(needle)) }))
      .filter((c) => c.items.length);
  }, [cats, cat, q]);

  return (
    <div>
      <label className="flex h-14 items-center gap-3 rounded-2xl bg-surface px-5 shadow-card ring-1 ring-line focus-within:ring-2 focus-within:ring-blue-500">
        <Search className="size-5 text-ink-muted" aria-hidden="true" />
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={labels.search} aria-label={labels.search} className="h-full flex-1 bg-transparent text-ink outline-none placeholder:text-ink-muted" />
      </label>

      <div role="tablist" className="no-scrollbar mt-5 flex gap-2 overflow-x-auto pb-1">
        {[{ id: "all", label: labels.all }, ...cats].map((c) => (
          <button
            key={c.id}
            type="button"
            role="tab"
            aria-selected={cat === c.id}
            onClick={() => setCat(c.id)}
            className={`h-10 shrink-0 rounded-full px-5 text-sm font-bold transition ${cat === c.id ? "bg-brand-gradient text-white shadow-glow" : "bg-surface text-ink-2 ring-1 ring-line hover:text-ink"}`}
          >
            {c.label}
          </button>
        ))}
      </div>

      {list.length === 0 && <p className="mt-10 rounded-3xl bg-surface p-10 text-center text-ink-muted ring-1 ring-line">{labels.empty}</p>}

      <div className="mt-8 space-y-10">
        {list.map((c) => (
          <section key={c.id} aria-labelledby={`${uid}-${c.id}`}>
            <h2 id={`${uid}-${c.id}`} className="text-lg font-black text-ink">{c.label}</h2>
            <div className="mt-4 space-y-3">
              {c.items.map((f) => {
                const key = `${c.id}:${f.q}`;
                const on = open === key;
                return (
                  <div key={key} className={`overflow-hidden rounded-2xl border bg-surface transition-colors duration-300 ${on ? "border-blue-500/40" : "border-line"}`}>
                    <h3>
                      <button type="button" aria-expanded={on} onClick={() => setOpen(on ? null : key)} className="flex w-full items-center gap-4 p-5 text-start font-bold text-ink">
                        <span className="flex-1">{f.q}</span>
                        <span className={`grid size-8 shrink-0 place-items-center rounded-full transition-all duration-500 ${on ? "rotate-[135deg] bg-blue-600 text-white" : "bg-surface-2 text-ink-muted"}`}>
                          <Plus className="size-4" aria-hidden="true" />
                        </span>
                      </button>
                    </h3>
                    <div className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(.22,1,.36,1)] ${on ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`} inert={!on}>
                      <p className="overflow-hidden px-5 leading-8 text-ink-muted"><span className="block pb-5">{f.a}</span></p>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
