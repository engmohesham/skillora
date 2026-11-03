"use client";

import { useEffect, useRef, useState } from "react";
import { BadgeCheck, Check, CheckCircle2, Download, Laptop, Lock, MonitorSmartphone, Play, RefreshCw, Smartphone, X } from "lucide-react";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { toneVar } from "@/components/ui/tones";
import Icon from "@/components/ui/Icon";
import { useLocale, useTranslations } from "next-intl";
import { homeContent } from "@/data/content";

const lessonMeta = [{ n: 1, d: "14:40", s: "done" }, { n: 2, d: "11:05", s: "now" }, { n: 3, d: "16:22", s: "next" }, { n: 4, d: "18:30", s: "lock" }];

function PlayerScreen({ wide }) {
  const t = useTranslations("Home.app");
  const lessons = lessonMeta.map((l) => ({ ...l, t: t.raw("lessons")[l.n] }));
  return (
    <div className={`flex h-full gap-3 ${wide ? "flex-row" : "flex-col"}`}>
      <div className={`flex min-w-0 flex-col ${wide ? "flex-1" : ""}`}>
        <div className={`relative grid place-items-center overflow-hidden rounded-xl bg-gradient-to-br from-[#0f1b3d] via-[#0b1220] to-[#062a33] ${wide ? "flex-1" : "aspect-video"}`}>
          <div className="vid-pan absolute inset-0 bg-grid opacity-40 [--line:rgb(255_255_255/0.06)]" />
          <span className="relative grid size-11 animate-pulse-ring place-items-center rounded-full bg-white/15 ring-1 ring-white/25"><Play className="size-4 translate-x-px fill-white text-white" /></span>
          <div className="absolute inset-x-3 bottom-3 h-1 rounded-full bg-white/15"><div className="dev-progress h-full rounded-full bg-brand-gradient" /></div>
        </div>
        <p className="mt-3 text-sm font-extrabold text-slate-900">{t.raw("lessons")[2]}</p>
        <p className="text-[11px] text-slate-500">{t("lessonMeta")}</p>
      </div>
      <ul className={`space-y-1.5 ${wide ? "w-44 shrink-0 rounded-xl bg-slate-50 p-2" : ""}`}>
        {wide && <li className="px-1 pb-1 text-[11px] font-bold text-slate-500">{t("unitContent")}</li>}
        {lessons.slice(0, wide ? 4 : 3).map((l) => (
          <li key={l.t} className={`flex items-center gap-2 rounded-lg px-2.5 py-2 text-[11px] ${l.s === "now" ? "bg-blue-500/10 font-bold text-blue-700 ring-1 ring-blue-500/20" : "bg-white text-slate-600 ring-1 ring-slate-200/70"}`}>
            {l.s === "done" ? <CheckCircle2 className="size-3.5 shrink-0 text-emerald-500" /> : l.s === "lock" ? <Lock className="size-3.5 shrink-0 text-slate-400" /> : <Play className="size-3 shrink-0 text-blue-500" />}
            <span className="flex-1 truncate">{l.t}</span>
            <span className="font-mono text-[9px] text-slate-400" dir="ltr">{l.d}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function PracticeScreen({ wide }) {
  const t = useTranslations("Home.app");
  const answers = [["for (int i = 0; i < n; i++)", true], ["for (i = 0; i < n)", false], ["while (i < n) i++", false]];
  return (
    <div className={`flex h-full gap-4 ${wide ? "flex-row items-start" : "flex-col"}`}>
      <div className={wide ? "w-1/2" : ""}>
        <p className="text-[11px] font-bold text-blue-600">{t("quizCount")}</p>
        <p className="mt-2 text-sm leading-6 font-extrabold text-slate-900">{t("quizQ")}</p>
        <div className="mt-3 flex gap-1">{[1, 1, 0, 0, 0].map((d, i) => <span key={i} className={`h-1.5 flex-1 rounded-full ${d ? "bg-blue-500" : "bg-slate-200"}`} />)}</div>
      </div>
      <div className="flex-1">
        <ul className="space-y-2" dir="ltr">
          {answers.map(([a, ok]) => (
            <li key={a} className={`flex items-center justify-between rounded-xl border px-3 py-2.5 font-mono text-[11px] ${ok ? "border-emerald-500/40 bg-emerald-50 text-emerald-800" : "border-slate-200 bg-white text-slate-600"}`}>
              {a}
              {ok ? <Check className="size-4 text-emerald-600" /> : <X className="size-3.5 text-slate-300" />}
            </li>
          ))}
        </ul>
        <div className="mt-3 rounded-xl bg-emerald-500/10 p-3 text-xs leading-5 text-emerald-800">{t("quizOk")}</div>
      </div>
    </div>
  );
}

function CertificateScreen({ wide }) {
  const t = useTranslations("Home.app");
  return (
    <div className="grid h-full place-items-center">
      <div className={`w-full rounded-2xl border border-slate-200 bg-gradient-to-b from-blue-50 to-white text-center ${wide ? "max-w-sm p-6" : "p-4"}`}>
        <span className="mx-auto grid size-12 place-items-center rounded-xl bg-brand-gradient text-white shadow-glow"><BadgeCheck className="size-6" /></span>
        <p className="mt-3 text-[11px] text-slate-500">{t("certLabel")}</p>
        <p className="text-base font-black text-slate-900">{t("certName")}</p>
        <p className="mt-1 text-xs text-slate-600">{t("certCourse")}</p>
        <div className="mt-4 rounded-lg bg-slate-100 px-3 py-2 font-mono text-[10px] text-slate-500" dir="ltr">skillora.dev/c/SK-7F3K-92</div>
        <p className="mt-3 flex items-center justify-center gap-1 text-[11px] font-bold text-emerald-600"><CheckCircle2 className="size-3.5" />{t("certVerified")}</p>
      </div>
    </div>
  );
}

const screens = { player: PlayerScreen, practice: PracticeScreen, certificate: CertificateScreen };

const TICK = 4800;

const perkIcons = [MonitorSmartphone, RefreshCw, Download];

export default function StudentApp() {
  const t = useTranslations("Home.app");
  const { studentViews } = homeContent(useLocale());
  const perks = t.raw("perks").map(([label, sub], i) => ({ icon: perkIcons[i], label, sub }));
  // One counter drives both: even = laptop, odd = phone; every two ticks the next view plays.
  const [step, setStep] = useState(0);
  const pausedUntil = useRef(0);
  const view = studentViews[Math.floor(step / 2) % studentViews.length].id;
  const device = step % 2 === 0 ? "laptop" : "phone";
  const cycle = Math.floor(step / 2);
  const Screen = screens[view];
  const wide = device === "laptop";

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => {
      if (Date.now() >= pausedUntil.current) setStep((s) => s + 1);
    }, TICK);
    return () => clearInterval(t);
  }, []);

  const pause = () => { pausedUntil.current = Date.now() + 15000; };
  const pickDevice = (d) => { pause(); setStep((s) => s - (s % 2) + (d === "phone" ? 1 : 0)); };
  const pickView = (id) => {
    pause();
    const idx = studentViews.findIndex((v) => v.id === id);
    setStep((s) => (Math.floor(s / 2 / studentViews.length) * studentViews.length + idx) * 2 + (s % 2));
  };

  return (
    <div className="grid items-center gap-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <div>
        <div className="reveal">
          <Eyebrow dark>{t("eyebrow")}</Eyebrow>
          <h2 id="app-title" className="text-title font-extrabold text-balance text-white">{t("title")}</h2>
          <p className="mt-4 text-lg leading-8 text-slate-400">{t("text")}</p>
        </div>

        <div role="radiogroup" aria-label={t("device")} className="reveal relative mt-8 inline-grid grid-cols-2 rounded-2xl border border-white/[0.08] bg-white/[0.03] p-1.5">
          <span aria-hidden="true" className={`absolute inset-y-1.5 w-[calc(50%-6px)] rounded-xl bg-brand-gradient shadow-glow transition-all duration-500 ease-[cubic-bezier(.76,0,.24,1)] ${wide ? "start-1.5" : "start-[50%]"}`} />
          {[["laptop", t("laptop"), Laptop], ["phone", t("phone"), Smartphone]].map(([id, label, I]) => (
            <button key={id} role="radio" aria-checked={device === id} onClick={() => pickDevice(id)}
              className={`relative z-10 flex items-center justify-center gap-2 rounded-xl px-6 py-2.5 text-sm font-bold transition-colors duration-300 ${device === id ? "text-white" : "text-slate-400 hover:text-white"}`}>
              <I className="size-4" aria-hidden="true" />{label}
            </button>
          ))}
        </div>

        <div role="tablist" aria-label={t("parts")} className="mt-6 grid gap-3">
          {studentViews.map((v, n) => {
            const on = v.id === view;
            return (
              <div key={v.id} className="reveal" style={{ "--d": `${n * 90}ms` }}>
                <button
                  role="tab"
                  aria-selected={on}
                  onClick={() => pickView(v.id)}
                  style={toneVar(v.tone)}
                  className={`group relative w-full overflow-hidden rounded-2xl border p-4 text-start transition-all duration-500 ${
                    on
                      ? "border-[rgb(var(--c)/0.45)] bg-[linear-gradient(135deg,rgb(var(--c)/0.16),rgb(var(--c)/0.03)_60%)] shadow-[0_24px_60px_-30px_rgb(var(--c)/0.9)]"
                      : "border-white/[0.07] bg-white/[0.02] hover:border-white/15 hover:bg-white/[0.04]"
                  }`}
                >
                  <Icon name={v.icon} className={`absolute -bottom-6 -left-4 size-28 text-[rgb(var(--c))] transition-opacity duration-500 ${on ? "opacity-[0.12]" : "opacity-0"}`} />
                  <div className="relative flex items-center gap-4">
                    <span className={`grid size-12 shrink-0 place-items-center rounded-xl transition-all duration-500 ${on ? "tone-icon scale-105" : "bg-white/[0.05] text-[rgb(var(--c))]"}`}>
                      <Icon name={v.icon} className="size-6" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center justify-between gap-2">
                        <span className="font-extrabold text-white">{v.title}</span>
                        <span className={`font-mono text-xs font-semibold ${on ? "text-[rgb(var(--c))]" : "text-slate-600"}`} dir="ltr">0{n + 1}</span>
                      </span>
                      <span className="mt-1 block text-sm leading-6 text-slate-400">{v.text}</span>
                    </span>
                  </div>
                  <div className={`relative grid transition-[grid-template-rows,opacity] duration-500 ${on ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                    <div className="overflow-hidden">
                      <div className="flex flex-wrap gap-1.5 pt-4 ps-16">
                        {v.chips.map((c) => <span key={c} className="tone-tag rounded-md px-2 py-0.5 text-[11px] font-bold">{c}</span>)}
                      </div>
                      <div className="ms-16 mt-4 h-1 overflow-hidden rounded-full bg-white/[0.08]">
                        {on && <span key={cycle} className="story-fill block h-full origin-right rounded-full bg-[rgb(var(--c))]" style={{ animationDuration: `${TICK * 2}ms` }} />}
                      </div>
                    </div>
                  </div>
                </button>
              </div>
            );
          })}
        </div>

        <ul className="reveal mt-6 grid grid-cols-3 gap-3">
          {perks.map((p) => (
            <li key={p.label} className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-3 text-center">
              <p.icon className="mx-auto size-5 text-cyan-300" strokeWidth={1.6} aria-hidden="true" />
              <p className="mt-2 text-xs font-bold text-white">{p.label}</p>
              <p className="mt-0.5 text-[10px] leading-4 text-slate-500">{p.sub}</p>
            </li>
          ))}
        </ul>
      </div>

      <div className="reveal relative grid h-[640px] place-items-center" aria-hidden="true">
        <div className="absolute top-1/2 left-1/2 size-[30rem] -translate-1/2 rounded-full bg-blue-600/25 blur-[100px]" />
        <div className="absolute top-1/3 left-1/3 size-64 animate-drift-b rounded-full bg-cyan-400/10 blur-[80px]" />

        <span className="absolute top-10 right-2 z-20 flex animate-float-y items-center gap-2 rounded-xl border border-white/10 bg-[#0e1730]/90 px-3 py-2 text-xs font-bold text-white shadow-float backdrop-blur sm:right-8">
          <RefreshCw className="size-3.5 animate-spin text-cyan-300 [animation-duration:3s]" />{t("sync")}
        </span>
        <span className="absolute bottom-14 left-2 z-20 flex animate-float-y items-center gap-2 rounded-xl border border-white/10 bg-[#0e1730]/90 px-3 py-2 text-xs font-bold text-white shadow-float backdrop-blur [animation-delay:-3s] sm:left-8">
          <span className="rounded bg-brand-gradient px-1.5 py-0.5 font-mono text-[10px]">HD</span>{t("hd")}
        </span>
        <span className="absolute top-24 left-0 z-20 hidden animate-float-y items-center gap-2 rounded-xl border border-white/10 bg-[#0e1730]/90 px-3 py-2 text-xs font-bold text-white shadow-float backdrop-blur [animation-delay:-1.5s] sm:flex">
          <span className="size-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />{t("ofCourse")}
        </span>

        <div data-device={device} className="device-wrap flex flex-col items-center">
          <div className="device relative bg-gradient-to-b from-slate-600 to-slate-900 shadow-[0_40px_90px_-30px_rgba(0,0,0,0.9),inset_0_1px_1px_rgba(255,255,255,0.18)]">
            <div className="device-screen relative flex h-full flex-col overflow-hidden bg-[#f5f7fb]">
              <span className="device-notch absolute top-2.5 left-1/2 z-10 h-6 w-24 -translate-x-1/2 rounded-full bg-slate-900" />
              <div className="flex shrink-0 items-center gap-2 border-b border-slate-200/80 bg-white px-3 transition-[padding] duration-700" style={{ paddingTop: wide ? 8 : 44, paddingBottom: 8 }} dir="ltr">
                <span className={`flex gap-1 transition-all duration-500 ${wide ? "w-10 opacity-100" : "w-0 overflow-hidden opacity-0"}`}>
                  <span className="size-2 shrink-0 rounded-full bg-rose-400" /><span className="size-2 shrink-0 rounded-full bg-amber-400" /><span className="size-2 shrink-0 rounded-full bg-emerald-400" />
                </span>
                <span className="grid size-6 shrink-0 place-items-center rounded-md bg-brand-gradient font-mono text-[8px] font-semibold text-white">&lt;/&gt;</span>
                <span className={`truncate rounded-md bg-slate-100 px-2 py-1 font-mono text-[10px] text-slate-500 transition-all duration-500 ${wide ? "flex-1 opacity-100" : "w-0 flex-none overflow-hidden px-0 opacity-0"}`}>skillora.dev/learn/cpp-fundamentals</span>
                <span className={`text-xs font-black text-slate-900 ${wide ? "hidden" : "ms-auto"}`}>SKILL<span className="text-blue-600">ORA</span></span>
              </div>
              <div key={`${view}-${device}`} className="min-h-0 flex-1 animate-[screen-in_0.5s_cubic-bezier(.22,1,.36,1)_0.35s_both] p-4">
                <Screen wide={wide} />
              </div>
            </div>
          </div>
          <div className="device-base relative h-3.5 rounded-b-2xl bg-gradient-to-b from-slate-500 to-slate-700 shadow-[0_20px_40px_-12px_rgba(0,0,0,0.8)]">
            <span className="absolute top-0 left-1/2 h-1.5 w-24 -translate-x-1/2 rounded-b-lg bg-slate-800/60" />
          </div>
        </div>
      </div>
    </div>
  );
}
