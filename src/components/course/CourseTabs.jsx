"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";

export default function CourseTabs({ items }) {
  const t = useTranslations("Misc");
  const [active, setActive] = useState(items[0].id);
  const [pill, setPill] = useState(null);
  const refs = useRef({});

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-35% 0px -60% 0px" }
    );
    items.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [items]);

  useEffect(() => {
    const el = refs.current[active];
    if (!el) return;
    setPill({ left: el.offsetLeft, width: el.offsetWidth });
    el.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
  }, [active]);

  return (
    <nav aria-label={t("courseSections")} className="sticky top-[5.5rem] z-30 -mx-1 rounded-2xl bg-surface/80 p-1.5 shadow-card ring-1 ring-line backdrop-blur-xl">
      <div className="no-scrollbar relative flex gap-1 overflow-x-auto">
        {pill && (
          <span aria-hidden="true" className="absolute inset-y-0 rounded-xl bg-[rgb(var(--c))] shadow-[0_10px_30px_-10px_rgb(var(--c))] transition-all duration-500 ease-[cubic-bezier(.22,1,.36,1)]" style={{ left: pill.left, width: pill.width }} />
        )}
        {items.map(({ id, label, count }) => (
          <a
            key={id}
            ref={(el) => (refs.current[id] = el)}
            href={`#${id}`}
            aria-current={active === id ? "true" : undefined}
            className={`relative flex shrink-0 items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition-colors duration-300 ${active === id ? "text-white" : "text-ink-muted hover:text-ink"}`}
          >
            {label}
            {count != null && <span className={`rounded-md px-1.5 py-0.5 font-mono text-[10px] ${active === id ? "bg-white/20" : "bg-surface-2"}`}>{count}</span>}
          </a>
        ))}
      </div>
    </nav>
  );
}
