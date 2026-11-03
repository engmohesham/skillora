"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Link } from "@/i18n/navigation";
import { usePathname } from "@/i18n/navigation";
import {
  ArrowLeft, ArrowRight, Briefcase, Brain, CalendarClock, Clock, Code2, Coffee, Compass, Database, Globe, GraduationCap, Laptop, MessageCircle, RotateCcw, Sparkles, Sprout, Target, Timer, Trophy, X,
} from "lucide-react";
import { toneVar } from "@/components/ui/tones";
import { courses as seedCourses } from "@/data/catalog";
import { homeContent } from "@/data/content";
import { api } from "@/lib/api";
import { useLocale, useTranslations } from "next-intl";

export const openPathFinder = () => window.dispatchEvent(new Event("cg:pathfinder"));

const SEEN = "cg-pathfinder-seen";
const quiet = ["/auth", "/learn", "/dashboard", "/checkout", "/certificates"];

const questions = [
  { id: "goal", options: [["job", Briefcase], ["freelance", Laptop], ["college", GraduationCap], ["hobby", Coffee]] },
  { id: "level", options: [["zero", Sprout], ["basics", Code2], ["pro", Trophy]] },
  { id: "field", options: [["web", Globe], ["data", Database], ["logic", Brain], ["unsure", Compass]] },
  { id: "time", options: [["3", Coffee], ["6", CalendarClock], ["10", Trophy]] },
];

const previewIcons = [Target, Sprout, Compass, Timer];

const levelRank = { مبتدئ: 0, متوسط: 1, متقدم: 2 };

function recommend(a, courses, tracks) {
  const score = { fundamentals: 0, dsa: 0, web: 0, data: 0 };
  const add = (w) => Object.entries(w || {}).forEach(([k, v]) => (score[k] += v));
  add({ web: { web: 3 }, data: { data: 3 }, logic: { dsa: 3 }, unsure: { fundamentals: 2, web: 1 } }[a.field]);
  add({ job: { web: 1, dsa: 1 }, freelance: { web: 2 }, college: { dsa: 2, fundamentals: 1 }, hobby: { data: 1, fundamentals: 1 } }[a.goal]);
  if (a.level === "zero") score.fundamentals += 2;
  const id = Object.entries(score).sort((x, y) => y[1] - x[1])[0][0];

  let plan = courses.filter((c) => c.track === id);
  if (a.level === "zero" && !plan.some((c) => c.level === "مبتدئ")) plan = [courses.find((c) => c.slug === (id === "data" ? "python-basics" : "cpp-fundamentals")), ...plan];
  if (a.level === "pro") plan = plan.filter((c) => c.level !== "مبتدئ").length ? plan.filter((c) => c.level !== "مبتدئ") : plan;
  if (id === "fundamentals" && a.level !== "pro") plan = [...plan, ...courses.filter((c) => c.track === "dsa" && c.level === "متوسط").slice(0, 1)];
  plan = [...new Map(plan.filter(Boolean).map((c) => [c.slug, c])).values()].sort((x, y) => levelRank[x.level] - levelRank[y.level]);

  const hours = plan.reduce((h, c) => h + c.hours, 0);
  return { track: tracks.find((t) => t.id === id), plan, hours, weeks: Math.ceil(hours / Number(a.time)) };
}

export default function PathFinder() {
  const t = useTranslations("Path");
  const lv = useTranslations("Common.level");
  const locale = useLocale();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [courses, setCourses] = useState(seedCourses);
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [dir, setDir] = useState(1);
  const [closing, setClosing] = useState(false);
  const dialog = useRef(null);
  const closeTimer = useRef(null);

  // step -1 is the intro card; restart skips it.
  const show = useCallback((intro = true) => {
    clearTimeout(closeTimer.current);
    setClosing(false);
    setStep(intro === false ? 0 : -1);
    setAnswers({});
    setOpen(true);
    try { localStorage.setItem(SEEN, "1"); } catch {}
  }, []);
  const close = useCallback(() => {
    setClosing(true);
    closeTimer.current = setTimeout(() => { setOpen(false); setClosing(false); }, 320);
  }, []);
  useEffect(() => () => clearTimeout(closeTimer.current), []);

  const fetched = useRef(false);
  useEffect(() => {
    if (!open || fetched.current) return;
    fetched.current = true;
    api("/courses?per_page=48").then((r) => r.data?.length && setCourses(r.data.map((c) => ({ ...c, instructor: c.instructor?.name ?? "" })))).catch(() => {});
  }, [open]);

  useEffect(() => {
    const onOpen = () => show();
    window.addEventListener("cg:pathfinder", onOpen);
    return () => window.removeEventListener("cg:pathfinder", onOpen);
  }, [show]);

  // First visit only, and never in the middle of something (auth, learning, paying).
  useEffect(() => {
    let seen = true;
    try { seen = !!localStorage.getItem(SEEN); } catch {}
    // Not inside an iframe either (template previews): a popup there just covers the demo.
    if (seen || window.self !== window.top || quiet.some((p) => pathname.startsWith(p))) return;
    let done = false;
    const fire = () => { if (!done) { done = true; show(); } };
    const t = setTimeout(fire, 7000);
    const onScroll = () => window.scrollY > document.documentElement.scrollHeight * 0.35 && fire();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { clearTimeout(t); window.removeEventListener("scroll", onScroll); };
  }, [pathname, show]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    dialog.current?.focus();
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [open, close]);

  if (!open) return null;

  const intro = step < 0;
  const done = step >= questions.length;
  const q = questions[step];
  const result = done ? recommend(answers, courses, homeContent(locale).tracks) : null;
  const pick = (v) => {
    setAnswers((a) => ({ ...a, [q.id]: v }));
    setDir(1);
    setTimeout(() => setStep((s) => s + 1), 180);
  };
  const back = () => { setDir(-1); setStep((s) => Math.max(-1, s - 1)); };
  const start = () => { setDir(1); setStep(0); };

  return createPortal(
    <div className="fixed inset-0 z-[80] grid place-items-end p-0 sm:place-items-center sm:p-4">
      <button type="button" aria-label={t("close")} tabIndex={-1} onClick={close} className={`absolute inset-0 bg-slate-950/60 backdrop-blur-sm ${closing ? "animate-[fade-out_.32s_ease_forwards]" : "animate-[fade-in_.25s]"}`} />
      <div ref={dialog} tabIndex={-1} role="dialog" aria-modal="true" aria-labelledby="pf-title" style={toneVar(result?.track.tone || "brand")}
        className={`relative flex max-h-[92dvh] w-full max-w-xl flex-col ${closing ? "pointer-events-none animate-[pf-out_.32s_cubic-bezier(.55,0,.75,.2)_forwards]" : "animate-[pf-in_.5s_cubic-bezier(.22,1,.36,1)]"} overflow-hidden rounded-t-[2rem] bg-surface shadow-float ring-1 ring-line outline-none sm:rounded-[2rem]`}>
        <div aria-hidden="true" className="pointer-events-none absolute -top-24 -left-20 size-72 rounded-full bg-[rgb(var(--c)/0.18)] blur-[80px] transition-colors duration-700" />

        <header className="relative flex items-center gap-3 px-6 pt-6">
          <span className="grid size-10 place-items-center rounded-xl bg-brand-gradient text-white shadow-glow"><Sparkles className="size-5" aria-hidden="true" /></span>
          <div className="flex-1">
            <p id="pf-title" className="font-extrabold text-ink">{t("title")}</p>
            <p className="text-xs text-ink-muted">{intro ? t("introMeta", { n: questions.length }) : done ? t("planReady") : t("qOf", { n: step + 1, total: questions.length })}</p>
          </div>
          <button type="button" onClick={close} aria-label={t("close")} className="grid size-9 place-items-center rounded-xl text-ink-muted transition hover:rotate-90 hover:bg-surface-2"><X className="size-4" /></button>
        </header>

        <div className={`relative mx-6 mt-4 grid grid-cols-4 gap-1.5 transition-opacity duration-300 ${intro ? "opacity-0" : ""}`} aria-hidden="true">
          {questions.map((_, i) => (
            <span key={i} className="h-1.5 overflow-hidden rounded-full bg-surface-2">
              <span className="block h-full rounded-full bg-[rgb(var(--c))] transition-all duration-500" style={{ width: i < step || done ? "100%" : "0%" }} />
            </span>
          ))}
        </div>

        <div className="relative flex-1 overflow-y-auto p-6">
          {intro ? (
            <div key="intro" className="animate-[pf-step_.45s_cubic-bezier(.22,1,.36,1)] py-2 text-center" style={{ "--pf-x": `${dir * -40}px` }}>
              <span className="relative mx-auto grid size-20 place-items-center">
                <span aria-hidden="true" className="absolute inset-0 animate-pulse-ring rounded-[1.6rem] bg-[rgb(var(--c)/0.18)]" />
                <span className="relative grid size-20 place-items-center rounded-[1.6rem] bg-brand-gradient text-white shadow-glow"><Compass className="size-9" aria-hidden="true" /></span>
              </span>
              <h2 className="mt-6 text-2xl font-black text-ink">{t("introTitle")}</h2>
              <p className="mx-auto mt-2 max-w-sm leading-7 text-ink-muted">{t("introLead")}<b className="text-ink">{t("introBold", { n: questions.length })}</b> {t("introText")}</p>
              <ul className="mx-auto mt-6 grid max-w-sm grid-cols-4 gap-2" aria-label={t("aboutLabel")}>
                {previewIcons.map((Icon, i) => [Icon, t.raw("preview")[i]]).map(([Icon, label], i) => (
                  <li key={label} style={{ animationDelay: `${120 + i * 70}ms` }} className="flex animate-[pop-in_.4s_cubic-bezier(.22,1,.36,1)_backwards] flex-col items-center gap-1.5 rounded-2xl bg-surface-2/70 py-3 ring-1 ring-line">
                    <span className="relative grid size-9 place-items-center rounded-xl bg-surface text-[rgb(var(--c))] ring-1 ring-line"><Icon className="size-4" aria-hidden="true" /><span className="absolute -top-1.5 -left-1.5 grid size-4 place-items-center rounded-full bg-[rgb(var(--c))] font-mono text-[9px] font-black text-white">{i + 1}</span></span>
                    <span className="text-[11px] font-bold text-ink-2">{label}</span>
                  </li>
                ))}
              </ul>
              <button type="button" onClick={start} className="group mx-auto mt-7 flex h-13 w-full max-w-sm items-center justify-center gap-2 rounded-2xl bg-brand-gradient py-3.5 text-base font-extrabold text-white shadow-glow transition hover:-translate-y-0.5 hover:brightness-110 active:translate-y-0">
                {t("start")}<ArrowLeft className="size-5 transition rtl:group-hover:-translate-x-1 ltr:group-hover:translate-x-1" aria-hidden="true" />
              </button>
              <p className="mt-3 text-[11px] text-ink-muted">{t("noSignup")}</p>
            </div>
          ) : !done ? (
            <div key={step} className="animate-[pf-step_.45s_cubic-bezier(.22,1,.36,1)]" style={{ "--pf-x": `${dir * -40}px` }}>
              <h2 className="text-2xl font-black text-ink">{t(`q.${q.id}.title`)}</h2>
              <p className="mt-1 text-sm text-ink-muted">{t(`q.${q.id}.hint`)}</p>
              <div className="mt-6 grid gap-3 sm:grid-cols-2" role="radiogroup" aria-label={t(`q.${q.id}.title`)}>
                {q.options.map(([v, Icon], i) => {
                  const label = t(`q.${q.id}.o.${v}`);
                  const on = answers[q.id] === v;
                  return (
                    <button key={v} type="button" role="radio" aria-checked={on} onClick={() => pick(v)} style={{ animationDelay: `${i * 60}ms` }}
                      className={`group flex animate-[pop-in_.4s_cubic-bezier(.22,1,.36,1)_backwards] items-center gap-3 rounded-2xl p-4 text-start ring-1 transition duration-300 hover:-translate-y-0.5 ${on ? "bg-[rgb(var(--c)/0.08)] ring-2 ring-[rgb(var(--c))]" : "bg-surface-2/60 ring-line hover:bg-surface hover:shadow-card hover:ring-[rgb(var(--c)/0.4)]"}`}>
                      <span className={`grid size-11 shrink-0 place-items-center rounded-xl transition ${on ? "bg-[rgb(var(--c))] text-white" : "bg-surface text-[rgb(var(--c))] ring-1 ring-line group-hover:scale-110"}`}><Icon className="size-5" aria-hidden="true" /></span>
                      <span className="font-bold text-ink">{label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="animate-[pf-step_.5s_cubic-bezier(.22,1,.36,1)]" style={{ "--pf-x": "0px" }}>
              <div className="relative overflow-hidden rounded-3xl bg-night p-5 text-white">
                <div aria-hidden="true" className="absolute inset-0 bg-grid opacity-50 [--line:rgb(255_255_255/0.05)]" />
                <div aria-hidden="true" className="absolute -top-16 -right-10 size-52 rounded-full bg-[rgb(var(--c)/0.5)] blur-[60px]" />
                <p className="relative text-xs font-bold text-[rgb(var(--c))]">{result.track.badge}</p>
                <p className="relative mt-1 text-xl leading-snug font-black">{result.track.heading}</p>
                <p className="relative mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-300">
                  <span><b className="font-mono text-white">{result.plan.length}</b> {t("courses")}</span>
                  <span><b className="font-mono text-white">{result.hours}</b> {t("hoursContent")}</span>
                  <span>{t("about")} {t("weeks", { n: result.weeks })}</span>
                </p>
              </div>

              <ol className="relative mt-5 space-y-3">
                <span aria-hidden="true" className="absolute top-5 start-[1.1rem] bottom-5 w-px bg-gradient-to-b from-[rgb(var(--c))] to-transparent" />
                {result.plan.map((c, i) => (
                  <li key={c.slug} style={{ ...toneVar(c.tone), animationDelay: `${150 + i * 90}ms` }} className="relative flex animate-[pop-in_.45s_cubic-bezier(.22,1,.36,1)_backwards] items-center gap-3">
                    <span className={`relative z-10 grid size-9 shrink-0 place-items-center rounded-xl font-mono text-xs font-black ${i === 0 ? "tone-icon" : "bg-surface text-[rgb(var(--c))] ring-1 ring-line"}`}>{i + 1}</span>
                    <Link href={`/courses/${c.slug}`} onClick={close} className="group flex min-w-0 flex-1 items-center gap-3 rounded-2xl bg-surface-2/60 p-3 ring-1 ring-line transition hover:bg-surface hover:ring-[rgb(var(--c)/0.4)]">
                      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-night font-mono text-[11px] font-bold text-[rgb(var(--c))]" dir="ltr">{c.glyph}</span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-bold text-ink">{c.title}</span>
                        <span className="text-[11px] text-ink-muted">{t("courseMeta", { level: lv.has(c.level) ? lv(c.level) : c.level, hours: c.hours, price: (c.salePrice ?? c.price).toLocaleString("en-US") })}</span>
                      </span>
                      <ArrowLeft className="size-4 shrink-0 text-ink-muted transition rtl:group-hover:-translate-x-1 ltr:group-hover:translate-x-1 group-hover:text-[rgb(var(--c))]" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ol>
            </div>
          )}
        </div>

        <footer className="relative flex items-center gap-2 border-t border-line p-4">
          {done ? (
            <>
              <button type="button" onClick={() => show(false)} className="flex h-12 items-center gap-2 rounded-2xl px-4 text-sm font-bold text-ink-2 ring-1 ring-line hover:bg-surface-2"><RotateCcw className="size-4" aria-hidden="true" />{t("restart")}</button>
              <button type="button" onClick={() => { close(); window.dispatchEvent(new CustomEvent("cg:assistant", { detail: { prompt: t("askPrompt", { track: result.track.title }) } })); }} className="flex h-12 items-center gap-2 rounded-2xl px-4 text-sm font-bold text-ink-2 ring-1 ring-line hover:bg-surface-2"><MessageCircle className="size-4" aria-hidden="true" /><span className="hidden sm:inline">{t("askAi")}</span></button>
              <Link href={`/courses/${result.plan[0].slug}`} onClick={close} className="flex h-12 flex-1 items-center justify-center gap-2 rounded-2xl bg-brand-gradient text-sm font-extrabold text-white shadow-glow transition hover:brightness-110">{t("firstCourse")}<ArrowLeft className="size-4" aria-hidden="true" /></Link>
            </>
          ) : (
            <>
              {!intro && <button type="button" onClick={back} className="flex h-11 items-center gap-1.5 rounded-xl px-4 text-sm font-bold text-ink-2 ring-1 ring-line transition hover:bg-surface-2"><ArrowRight className="size-4" aria-hidden="true" />{t("back")}</button>}
              <span className="flex-1" />
              <button type="button" onClick={close} className="group flex h-11 items-center gap-2 rounded-xl bg-surface-2 px-5 text-sm font-extrabold text-ink ring-1 ring-line transition hover:bg-surface hover:shadow-card hover:ring-[rgb(var(--c)/0.45)] active:scale-[0.97]">
                <Clock className="size-4 text-[rgb(var(--c))] transition group-hover:-rotate-12" aria-hidden="true" />{t("later")}
              </button>
            </>
          )}
        </footer>
      </div>
    </div>,
    document.body
  );
}
