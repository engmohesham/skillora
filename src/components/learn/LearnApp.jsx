"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { Link, localeHref } from "@/i18n/navigation";
import {
  ArrowLeft, ArrowRight, BookOpen, Check, CheckCircle2, ChevronDown, Circle, ListVideo, Lock, PartyPopper, X,
} from "lucide-react";
import Player from "@/components/learn/Player";
import ThemeToggle from "@/components/ui/ThemeToggle";
import { toneVar } from "@/components/ui/tones";
import { api } from "@/lib/api";
import { useTranslations } from "next-intl";

function deviceId() {
  try {
    let id = localStorage.getItem("cg-device");
    if (!id) localStorage.setItem("cg-device", (id = crypto.randomUUID()));
    return id;
  } catch {
    return crypto.randomUUID();
  }
}

function Ring({ percent }) {
  const t = useTranslations("Learn");
  return (
    <span className="relative grid size-10 place-items-center" aria-label={t("donePct", { n: percent })}>
      <svg viewBox="0 0 36 36" className="absolute inset-0 -rotate-90" aria-hidden="true">
        <circle cx="18" cy="18" r="15" fill="none" stroke="var(--line)" strokeWidth="3.5" />
        <circle cx="18" cy="18" r="15" fill="none" stroke="rgb(var(--c))" strokeWidth="3.5" strokeLinecap="round" strokeDasharray="94.25" strokeDashoffset={94.25 * (1 - percent / 100)} className="transition-[stroke-dashoffset] duration-1000" />
      </svg>
      <span className="font-mono text-[10px] font-black text-ink">{percent}%</span>
    </span>
  );
}

function LessonIcon({ l, current }) {
  const t = useTranslations("Learn");
  if (l.completed) return <CheckCircle2 className="size-5 text-emerald-500" aria-label={t("completed")} />;
  if (l.locked) return <Lock className="size-4 text-ink-muted" aria-label={t("locked")} />;
  if (current) {
    return (
      <span className="flex h-4 items-end gap-[2px]" aria-label={t("watching")}>
        {[0, 1, 2].map((i) => <span key={i} className="eq-bar w-[3px] rounded-full bg-[rgb(var(--c))]" style={{ animationDelay: `${i * 0.15}s` }} />)}
      </span>
    );
  }
  return <Circle className="size-5 text-ink-muted/50" aria-hidden="true" />;
}

export default function LearnApp({ slug }) {
  const t = useTranslations("Learn");
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [currentId, setCurrentId] = useState(null);
  const [menu, setMenu] = useState(false);
  const [ended, setEnded] = useState(false);
  const [device] = useState(() => (typeof window === "undefined" ? "" : deviceId()));

  useEffect(() => {
    api(`/learn/${slug}`)
      .then((r) => {
        setData(r.data);
        const asked = Number(new URLSearchParams(window.location.search).get("lesson"));
        const all = r.data.sections.flatMap((s) => s.lessons);
        setCurrentId(all.some((l) => l.id === asked) ? asked : r.data.resumeLessonId);
      })
      .catch((e) => {
        if (e.status === 401) window.location.assign(localeHref(`/auth/login?next=${encodeURIComponent(`/learn/${slug}`)}`));
        else setError(e.status === 404 ? t("notFound") : e.message);
      });
  }, [slug]);

  const flat = useMemo(() => (data ? data.sections.flatMap((s, si) => s.lessons.map((l, li) => ({ ...l, si, li, section: s.title }))) : []), [data]);
  const idx = flat.findIndex((l) => l.id === currentId);
  const lesson = flat[idx];
  const prev = flat[idx - 1];
  const next = flat[idx + 1];

  const go = (id) => {
    setCurrentId(id);
    setEnded(false);
    setMenu(false);
    window.history.replaceState(null, "", localeHref(`/learn/${slug}?lesson=${id}`));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const onProgress = useCallback((id, p) => {
    setData((d) => {
      const sections = d.sections.map((s) => ({ ...s, lessons: s.lessons.map((l) => (l.id === id ? { ...l, seconds: p.seconds, completed: l.completed || p.completed } : l)) }));
      const done = sections.flatMap((s) => s.lessons).filter((l) => l.completed).length;
      return { ...d, sections, progress: { ...d.progress, done, percent: Math.round((done / d.progress.total) * 100) } };
    });
  }, []);

  const complete = async () => {
    await api(`/learn/lessons/${lesson.id}/complete`, { method: "POST" }).catch(() => null);
    onProgress(lesson.id, { seconds: 0, completed: true });
    if (next && !next.locked) go(next.id);
  };

  if (error) {
    return (
      <div className="grid min-h-dvh place-items-center p-6 text-center">
        <div><p className="text-xl font-black text-ink">{error}</p><Link href="/courses" className="mt-4 inline-block font-bold text-blue-600 dark:text-cyan-300">{t("backCourses")}</Link></div>
      </div>
    );
  }

  if (!data || !lesson) {
    return (
      <div className="min-h-dvh p-4 lg:p-6" aria-busy="true">
        <span className="block h-12 animate-pulse rounded-2xl bg-surface-2" />
        <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_380px]">
          <span className="block aspect-video animate-pulse rounded-3xl bg-surface-2" />
          <span className="hidden h-[60vh] animate-pulse rounded-3xl bg-surface-2 lg:block" />
        </div>
      </div>
    );
  }

  const curriculum = (
    <div className="flex h-full flex-col">
      <div className="border-b border-line p-5">
        <div className="flex items-center justify-between">
          <p className="font-extrabold text-ink">{t("content")}</p>
          <button type="button" onClick={() => setMenu(false)} aria-label={t("closeMenu")} className="grid size-8 place-items-center rounded-lg text-ink-muted hover:bg-surface-2 lg:hidden"><X className="size-4" /></button>
        </div>
        <div className="mt-3 flex items-center gap-3 text-xs text-ink-muted">
          <span className="h-2 flex-1 overflow-hidden rounded-full bg-surface-2"><span className="block h-full rounded-full bg-[rgb(var(--c))] transition-[width] duration-1000" style={{ width: `${data.progress.percent}%` }} /></span>
          <span className="font-mono font-bold text-ink" dir="ltr">{data.progress.done}/{data.progress.total}</span>
        </div>
      </div>
      <div className="flex-1 overflow-y-auto p-3">
        {data.sections.map((s, si) => {
          const doneHere = s.lessons.filter((l) => l.completed).length;
          return (
            <details key={s.id} open={s.lessons.some((l) => l.id === currentId) || undefined} className="group mb-2 rounded-2xl open:bg-surface-2/50">
              <summary className="flex cursor-pointer list-none items-center gap-3 rounded-2xl p-3 hover:bg-surface-2 [&::-webkit-details-marker]:hidden">
                <span className={`grid size-8 shrink-0 place-items-center rounded-xl font-mono text-xs font-black ${doneHere === s.lessons.length ? "bg-emerald-500 text-white" : "bg-[rgb(var(--c)/0.12)] text-[rgb(var(--c))]"}`} dir="ltr">
                  {doneHere === s.lessons.length ? <Check className="size-4" strokeWidth={3} /> : String(si + 1).padStart(2, "0")}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-bold text-ink">{s.title}</span>
                  <span className="text-[11px] text-ink-muted">{t("doneOf", { done: doneHere, total: s.lessons.length })}</span>
                </span>
                <ChevronDown className="size-4 text-ink-muted transition-transform duration-300 group-open:rotate-180" aria-hidden="true" />
              </summary>
              <ul className="space-y-0.5 px-1.5 pb-2">
                {s.lessons.map((l) => {
                  const cur = l.id === currentId;
                  return (
                    <li key={l.id}>
                      <button type="button" onClick={() => go(l.id)} aria-current={cur ? "true" : undefined}
                        className={`relative flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-start text-sm transition ${cur ? "bg-surface font-bold text-ink shadow-card ring-1 ring-[rgb(var(--c)/0.35)]" : "text-ink-2 hover:bg-surface"}`}>
                        <span className="grid w-5 shrink-0 place-items-center"><LessonIcon l={l} current={cur} /></span>
                        <span className="min-w-0 flex-1">
                          <span className={`block truncate ${l.locked ? "text-ink-muted" : ""}`}>{l.title}</span>
                          {!l.completed && l.seconds > 0 && <span className="mt-1 block h-1 overflow-hidden rounded-full bg-surface-2"><span className="block h-full bg-[rgb(var(--c))]" style={{ width: `${Math.min(100, (l.seconds / Math.max(l.minutes * 60, 1)) * 100)}%` }} /></span>}
                        </span>
                        {l.free && !data.enrolled && <span className="rounded-md bg-emerald-500/10 px-1.5 py-0.5 text-[10px] font-bold text-emerald-600 dark:text-emerald-400">{t("free")}</span>}
                        <span className="font-mono text-[11px] text-ink-muted" dir="ltr">{l.minutes}m</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </details>
          );
        })}
      </div>
      {!data.enrolled && (
        <div className="border-t border-line p-4">
          <Link href={`/checkout/${slug}`} className="flex h-12 items-center justify-center gap-2 rounded-2xl bg-brand-gradient text-sm font-extrabold text-white shadow-glow transition hover:brightness-110">{t("unlockAll")}<ArrowLeft className="size-4" aria-hidden="true" /></Link>
        </div>
      )}
    </div>
  );

  return (
    <div style={toneVar(data.course.tone)} className="min-h-dvh">
      <header className="sticky top-0 z-40 flex h-16 items-center gap-3 border-b border-line bg-surface/85 px-3 backdrop-blur-xl sm:px-5">
        <Link href={`/courses/${slug}`} aria-label={t("backCourse")} className="grid size-10 shrink-0 place-items-center rounded-xl text-ink-2 ring-1 ring-line transition hover:bg-surface-2"><ArrowRight className="size-4" /></Link>
        <span className="hidden size-10 shrink-0 place-items-center rounded-xl bg-night font-mono text-xs font-bold text-[rgb(var(--c))] sm:grid" dir="ltr">{data.course.glyph}</span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-extrabold text-ink">{data.course.title}</p>
          <p className="truncate text-[11px] text-ink-muted">{data.course.instructor}</p>
        </div>
        <div className="hidden items-center gap-2 sm:flex">
          <Ring percent={data.progress.percent} />
          <span className="text-xs text-ink-muted">{t("doneOf", { done: data.progress.done, total: data.progress.total })}</span>
        </div>
        <ThemeToggle />
        <button type="button" onClick={() => setMenu(true)} className="flex h-10 items-center gap-2 rounded-xl px-3 text-sm font-bold text-ink-2 ring-1 ring-line lg:hidden"><ListVideo className="size-4" aria-hidden="true" />{t("lessons")}</button>
      </header>

      <div className="lg:grid lg:grid-cols-[1fr_380px]">
        <main className="min-w-0 p-3 sm:p-5 lg:p-7">
          <div className="relative">
            <Player lesson={lesson} glyph={data.course.glyph} slug={slug} device={device} heartbeat={data.heartbeat} onProgress={onProgress} onEnded={() => setEnded(true)} />
            {ended && next && (
              <div className="absolute inset-0 z-30 grid animate-[pop-in_.4s_ease-out] place-items-center rounded-3xl bg-black/70 p-6 text-center text-white backdrop-blur-sm">
                <div>
                  <PartyPopper className="mx-auto size-10 text-amber-300" aria-hidden="true" />
                  <p className="mt-3 text-lg font-extrabold">{t("lessonDone")}</p>
                  <p className="mt-1 text-sm text-slate-300">{t("nextLabel", { title: next.title })}</p>
                  <div className="mt-5 flex justify-center gap-2">
                    <button type="button" onClick={() => setEnded(false)} className="h-11 rounded-xl px-5 text-sm font-bold ring-1 ring-white/20 hover:bg-white/10">{t("rewatch")}</button>
                    <button type="button" onClick={() => go(next.id)} className="inline-flex h-11 items-center gap-2 rounded-xl bg-white px-5 text-sm font-extrabold text-slate-900">{t("nextLesson")}<ArrowLeft className="size-4" aria-hidden="true" /></button>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div key={lesson.id} className="auth-in mt-6 flex flex-wrap items-start justify-between gap-4">
            <div className="min-w-0">
              <p className="text-xs font-bold text-[rgb(var(--c))]">{t("position", { unit: lesson.si + 1, n: idx + 1, total: flat.length })}</p>
              <h1 className="mt-1.5 text-2xl leading-snug font-black text-ink">{lesson.title}</h1>
              <p className="mt-1 flex items-center gap-1.5 text-sm text-ink-muted"><BookOpen className="size-4" aria-hidden="true" />{t("sectionMin", { section: lesson.section, n: lesson.minutes })}</p>
            </div>
            {lesson.completed ? (
              <span className="flex h-11 items-center gap-2 rounded-xl bg-emerald-500/10 px-4 text-sm font-bold text-emerald-600 dark:text-emerald-400"><CheckCircle2 className="size-4" aria-hidden="true" />{t("doneLesson")}</span>
            ) : !lesson.locked && !lesson.hasVideo && data.enrolled ? (
              <button type="button" onClick={complete} className="flex h-11 items-center gap-2 rounded-xl bg-emerald-500 px-5 text-sm font-extrabold text-white transition hover:bg-emerald-600"><Check className="size-4" strokeWidth={3} aria-hidden="true" />{t("markDone")}</button>
            ) : null}
          </div>

          <nav aria-label={t("navLabel")} className="mt-8 grid gap-3 border-t border-line pt-6 sm:grid-cols-2">
            {prev ? (
              <button type="button" onClick={() => go(prev.id)} className="group flex items-center gap-3 rounded-2xl border border-line bg-surface p-4 text-start transition hover:border-[rgb(var(--c)/0.35)]">
                <ArrowRight className="size-5 text-ink-muted transition group-hover:translate-x-1 group-hover:text-[rgb(var(--c))]" aria-hidden="true" />
                <span className="min-w-0"><span className="block text-[11px] text-ink-muted">{t("prev")}</span><span className="block truncate text-sm font-bold text-ink">{prev.title}</span></span>
              </button>
            ) : <span />}
            {next && (
              <button type="button" onClick={() => go(next.id)} className="group flex items-center gap-3 rounded-2xl border border-line bg-surface p-4 text-start transition hover:border-[rgb(var(--c)/0.35)] sm:flex-row-reverse sm:text-end">
                <ArrowLeft className="size-5 text-ink-muted transition group-hover:-translate-x-1 group-hover:text-[rgb(var(--c))]" aria-hidden="true" />
                <span className="min-w-0 flex-1"><span className="block text-[11px] text-ink-muted">{t("next")}</span><span className="flex items-center gap-1.5 truncate text-sm font-bold text-ink sm:justify-end">{next.locked && <Lock className="size-3.5 text-ink-muted" aria-hidden="true" />}{next.title}</span></span>
              </button>
            )}
          </nav>
        </main>

        <aside className="hidden border-s border-line bg-surface lg:sticky lg:top-16 lg:block lg:h-[calc(100dvh-4rem)]" aria-label={t("lessons")}>{curriculum}</aside>
      </div>

      <div className={`fixed inset-0 z-50 lg:hidden ${menu ? "" : "pointer-events-none"}`} aria-hidden={!menu}>
        <button type="button" tabIndex={-1} onClick={() => setMenu(false)} aria-label={t("close")} className={`absolute inset-0 bg-black/50 transition-opacity duration-300 ${menu ? "opacity-100" : "opacity-0"}`} />
        <div className={`absolute inset-y-0 right-0 w-[min(380px,88vw)] bg-surface shadow-float transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] ${menu ? "translate-x-0" : "translate-x-full"}`} inert={!menu}>{curriculum}</div>
      </div>
    </div>
  );
}
