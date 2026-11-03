"use client";

import { useId, useState } from "react";
import { MessageCircleQuestion, Plus } from "lucide-react";

const ease = "ease-[cubic-bezier(.22,1,.36,1)]";

export default function Accordion({ items, defaultOpen = 0 }) {
  const [open, setOpen] = useState(defaultOpen);
  const uid = useId();

  return (
    <div className="space-y-3">
      {items.map((f, i) => {
        const on = open === i;
        return (
          <div key={f.q} className="reveal" style={{ "--d": `${i * 60}ms` }}>
            <div className={`group/acc overflow-hidden rounded-3xl border bg-surface transition-[border-color,box-shadow] duration-500 ${ease} ${on ? "border-[rgb(var(--c)/0.35)] shadow-[0_28px_60px_-42px_rgb(var(--c))]" : "border-line hover:border-[rgb(var(--c)/0.25)]"}`}>
              <h3>
                <button
                  type="button"
                  id={`${uid}-b${i}`}
                  aria-expanded={on}
                  aria-controls={`${uid}-p${i}`}
                  onClick={() => setOpen(on ? -1 : i)}
                  className="flex w-full items-center gap-4 p-5 text-start"
                >
                  <span className={`grid size-10 shrink-0 place-items-center rounded-xl transition-all duration-500 ${ease} ${on ? "scale-105 bg-[rgb(var(--c))] text-white shadow-[0_10px_24px_-8px_rgb(var(--c))]" : "bg-[rgb(var(--c)/0.1)] text-[rgb(var(--c))]"}`}>
                    <MessageCircleQuestion className="size-[18px]" aria-hidden="true" />
                  </span>
                  <span className={`flex-1 font-bold transition-colors duration-300 ${on ? "text-[rgb(var(--c))]" : "text-ink"}`}>{f.q}</span>
                  <span className={`grid size-9 shrink-0 place-items-center rounded-full transition-all duration-500 ${ease} ${on ? "rotate-[135deg] bg-[rgb(var(--c))] text-white" : "bg-surface-2 text-ink-muted group-hover/acc:text-ink"}`}>
                    <Plus className="size-4" strokeWidth={2.4} aria-hidden="true" />
                  </span>
                </button>
              </h3>
              <div
                id={`${uid}-p${i}`}
                role="region"
                aria-labelledby={`${uid}-b${i}`}
                inert={!on}
                className={`grid transition-[grid-template-rows] duration-500 ${ease} ${on ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
              >
                <div className="overflow-hidden">
                  <p className={`px-5 pb-6 ps-[4.75rem] leading-8 text-ink-muted transition-[opacity,translate] duration-500 ${ease} ${on ? "translate-y-0 opacity-100 delay-100" : "-translate-y-2 opacity-0"}`}>{f.a}</p>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
