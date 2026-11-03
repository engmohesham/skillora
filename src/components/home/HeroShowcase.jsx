"use client";

import { useEffect, useState } from "react";
import { BadgeCheck, CheckCircle2, Code2, Flame, PlayCircle, TrendingUp, Trophy } from "lucide-react";
import HeroCode from "./HeroCode";
import HeroVideo from "./HeroVideo";
import { useTranslations } from "next-intl";

const tests = ["[2,7,11,15], 9", "[3,2,4], 6", "[3,3], 6", "[1,5,9], 10", "[0,4,3,0], 0"];

function TestsScene() {
  const t = useTranslations("Home");
  return (
    <div className="flex h-full flex-col p-4" dir="ltr">
      <div className="flex items-center justify-between">
        <p className="font-mono text-xs font-semibold text-ink-2">Running tests · two_sum.py</p>
        <span className="test-badge rounded-md bg-emerald-500/15 px-2 py-1 font-mono text-[10px] font-bold text-emerald-700 dark:text-emerald-300">5/5 passed</span>
      </div>
      <ul className="mt-4 space-y-2">
        {tests.map((t, i) => (
          <li key={t} className="test-row flex items-center gap-3 rounded-lg bg-surface-2 px-3 py-2.5 font-mono text-[11px] ring-1 ring-line" style={{ "--i": i }}>
            <span className="test-check grid size-4 place-items-center rounded-full bg-emerald-500 text-white"><CheckCircle2 className="size-3" /></span>
            <span className="flex-1 text-ink-2">two_sum({t})</span>
            <span className="text-ink-muted">{[1, 3, 2, 4, 1][i]}ms</span>
          </li>
        ))}
      </ul>
      <div className="test-done mt-auto flex items-center gap-3 rounded-xl bg-gradient-to-r from-emerald-500/20 to-cyan-400/10 p-3" dir="rtl">
        <Trophy className="size-5 text-amber-400" aria-hidden="true" />
        <p className="text-sm font-bold text-ink">{t("solved")} <span className="font-normal text-ink-muted">{t("points")}</span></p>
      </div>
    </div>
  );
}

function ProgressScene() {
  const t = useTranslations("Home");
  const week = t.raw("week");
  return (
    <div className="grid h-full grid-cols-2 gap-3 p-4">
      <div className="scene-card flex flex-col justify-between rounded-xl bg-surface-2 p-4 ring-1 ring-line" style={{ "--i": 0 }}>
        <div className="flex items-start justify-between gap-2">
          <p className="text-[11px] text-ink-muted">{t("hoursWeek")}</p>
          <span className="flex items-center gap-1 rounded-md bg-emerald-500/15 px-1.5 py-0.5 text-[10px] font-bold text-emerald-700 dark:text-emerald-300" dir="ltr"><TrendingUp className="size-3" />+18%</span>
        </div>
        <p className="text-3xl font-black text-ink" dir="ltr">12.5<span className="ms-1 text-xs font-bold text-ink-muted">h</span></p>
        <svg viewBox="0 0 220 60" preserveAspectRatio="none" className="h-12 w-full overflow-visible" aria-hidden="true">
          <defs>
            <linearGradient id="sc-fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="rgb(37 99 235)" stopOpacity="0.35" /><stop offset="1" stopColor="rgb(34 211 238)" stopOpacity="0" /></linearGradient>
            <linearGradient id="sc-line" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#22d3ee" /><stop offset="1" stopColor="#2563eb" /></linearGradient>
          </defs>
          <path className="spark-fill" d="M0 48 C 25 44, 35 30, 60 34 S 95 46, 115 30 S 150 12, 172 20 S 205 8, 220 4 L220 60 L0 60Z" fill="url(#sc-fill)" />
          <path className="spark-line" d="M0 48 C 25 44, 35 30, 60 34 S 95 46, 115 30 S 150 12, 172 20 S 205 8, 220 4" fill="none" stroke="url(#sc-line)" strokeWidth="3" strokeLinecap="round" />
        </svg>
      </div>
      <div className="scene-card flex flex-col justify-between rounded-xl bg-surface-2 p-4 ring-1 ring-line" style={{ "--i": 1 }}>
        <div className="flex items-center gap-2">
          <span className="grid size-9 place-items-center rounded-lg bg-orange-500/15 text-orange-400"><Flame className="size-5 animate-[flame_1.6s_ease-in-out_infinite]" /></span>
          <div><p className="font-black text-ink">{t("streakDays")}</p><p className="text-[10px] text-ink-muted">{t("streakText")}</p></div>
        </div>
        <div className="grid grid-cols-7 gap-1">
          {week.map((d, i) => <span key={i} className="streak-day grid aspect-square place-items-center rounded-md text-[9px] font-bold" style={{ "--i": i }}>{d}</span>)}
        </div>
      </div>
      <div className="scene-card col-span-2 flex items-center gap-3 rounded-xl bg-gradient-to-l from-blue-600/25 to-cyan-400/10 p-4 ring-1 ring-blue-400/20" style={{ "--i": 2 }}>
        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-gradient text-white"><BadgeCheck className="size-5" /></span>
        <div className="flex-1">
          <div className="flex justify-between text-xs"><span className="font-bold text-ink">{t("nearCert")}</span><span className="font-bold text-cyan-600 dark:text-cyan-300" dir="ltr">86%</span></div>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-900/10 dark:bg-white/10"><div className="cert-bar h-full rounded-full bg-brand-gradient" /></div>
        </div>
      </div>
    </div>
  );
}

const scenes = [
  { id: "watch", icon: PlayCircle, ms: 6500 },
  { id: "code", icon: Code2, ms: 7000 },
  { id: "test", icon: CheckCircle2, ms: 5000 },
  { id: "grow", icon: TrendingUp, ms: 6000 },
];

export default function HeroShowcase() {
  const t = useTranslations("Home");
  const [i, setI] = useState(0);
  const [still, setStill] = useState(false);
  const scene = scenes[i];

  useEffect(() => setStill(matchMedia("(prefers-reduced-motion: reduce)").matches), []);

  useEffect(() => {
    if (still) return;
    const t = setTimeout(() => setI((n) => (n + 1) % scenes.length), scene.ms);
    return () => clearTimeout(t);
  }, [i, scene.ms, still]);

  return (
    <div className="overflow-hidden rounded-2xl bg-surface shadow-float ring-1 ring-line dark:bg-[#0b1220] dark:ring-white/10">
      <div className="flex items-center gap-3 border-b border-line px-4 py-3">
        <span className="flex gap-1.5" dir="ltr">
          <span className="size-2.5 rounded-full bg-rose-400/80" /><span className="size-2.5 rounded-full bg-amber-400/80" /><span className="size-2.5 rounded-full bg-emerald-400/80" />
        </span>
        <div role="tablist" aria-label={t("show.label")} className="grid flex-1 grid-cols-4 gap-2">
          {scenes.map((s, n) => (
            <button key={s.id} role="tab" aria-selected={n === i} onClick={() => setI(n)} className="group text-start">
              <span className={`mb-1.5 flex items-center gap-1 text-[10px] font-bold transition ${n === i ? "text-ink" : "text-ink-muted group-hover:text-ink-2"}`}>
                <s.icon className="size-3" aria-hidden="true" />{n + 1}. {t(`show.${s.id}`)}
              </span>
              <span className="block h-1 overflow-hidden rounded-full bg-slate-900/10 dark:bg-white/10">
                <span
                  key={n === i ? `on-${i}` : "off"}
                  className={`block h-full rtl:origin-right ltr:origin-left rounded-full bg-brand-gradient ${n < i ? "scale-x-100" : n === i ? "story-fill" : "scale-x-0"}`}
                  style={n === i ? { animationDuration: `${s.ms}ms` } : undefined}
                />
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="relative h-[340px]">
        <div key={scene.id} className="scene absolute inset-0 flex flex-col">
          {scene.id === "watch" && <div className="h-full p-3"><HeroVideo /></div>}
          {scene.id === "code" && <div className="h-full p-1.5"><HeroCode start={1} loop={false} /></div>}
          {scene.id === "test" && <TestsScene />}
          {scene.id === "grow" && <ProgressScene />}
        </div>
      </div>
    </div>
  );
}
