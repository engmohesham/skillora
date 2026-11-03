"use client";

import { useEffect, useState } from "react";
import { Maximize2, Pause, Volume2 } from "lucide-react";
import { useTranslations } from "next-intl";

const DURATION = 725;
const fmt = (s) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

// A looping "lesson video": the slide builds itself line by line while the timeline runs.
export default function HeroVideo() {
  const t = useTranslations("Home");
  const [sec, setSec] = useState(279);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setSec((s) => (s >= DURATION ? 0 : s + 1)), 1000);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-2xl bg-surface shadow-float ring-1 ring-line dark:bg-[#0b1220] dark:ring-white/10">
      <div className="relative min-h-36 flex-1 overflow-hidden bg-gradient-to-br from-[#0f1b3d] via-[#0b1220] to-[#062a33]">
        <div className="vid-pan absolute inset-0 bg-grid opacity-40 [--line:rgb(255_255_255/0.05)]" aria-hidden="true" />

        <div className="absolute inset-0 p-4" dir="ltr">
          <p className="vid-line font-mono text-[11px] font-semibold text-cyan-300" style={{ "--i": 0 }}>Lesson 3 · Pointers</p>
          <div className="mt-3 flex items-center gap-2">
            {["0x1A", "0x1B", "0x1C"].map((a, i) => (
              <div key={a} className="vid-box grid place-items-center rounded-md border border-cyan-400/30 bg-cyan-400/10 px-2 py-1.5 text-center" style={{ "--i": i + 1 }}>
                <span className="font-mono text-[10px] font-bold text-white">{[7, 42, 9][i]}</span>
                <span className="font-mono text-[8px] text-slate-400">{a}</span>
              </div>
            ))}
            <svg viewBox="0 0 40 12" className="vid-arrow h-3 w-10" aria-hidden="true"><path d="M2 6h32m-5-4 5 4-5 4" fill="none" stroke="#22d3ee" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
            <span className="vid-box rounded-md bg-blue-500/20 px-2 py-1 font-mono text-[10px] font-bold text-blue-200" style={{ "--i": 4 }}>int* p</span>
          </div>
          <p className="vid-line mt-3 font-mono text-[10px] text-slate-400" style={{ "--i": 5 }}>p = &amp;arr[1];  <span className="text-emerald-300">{"// *p == 42"}</span></p>
        </div>

        <span className="absolute top-3 right-3 flex items-center gap-1.5 rounded-md bg-black/40 px-2 py-1 text-[10px] font-bold text-white backdrop-blur">
          <span className="size-1.5 animate-pulse rounded-full bg-rose-500" />
          {t("playing")}
        </span>
      </div>

      <div className="px-3 pt-2 pb-3">
        <div className="relative h-1 rounded-full bg-slate-900/10 dark:bg-white/10">
          <div className="absolute inset-y-0 left-0 rounded-full bg-brand-gradient transition-[width] duration-1000 ease-linear" style={{ width: `${(sec / DURATION) * 100}%` }} />
          <span className="absolute top-1/2 size-2.5 -translate-1/2 rounded-full bg-white shadow transition-[left] duration-1000 ease-linear" style={{ left: `${(sec / DURATION) * 100}%` }} />
        </div>
        <div className="mt-2 flex items-center justify-between text-ink-muted" dir="ltr">
          <div className="flex items-center gap-2.5">
            <Pause className="size-3.5 fill-current text-ink" aria-hidden="true" />
            <Volume2 className="size-3.5" aria-hidden="true" />
            <span className="flex h-3 items-end gap-[2px]" aria-hidden="true">
              {[0, 1, 2, 3].map((i) => <span key={i} className="eq-bar w-[2px] rounded-full bg-cyan-300" style={{ animationDelay: `${i * -0.25}s` }} />)}
            </span>
            <span className="font-mono text-[10px]">{fmt(sec)} / {fmt(DURATION)}</span>
          </div>
          <Maximize2 className="size-3.5" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}
