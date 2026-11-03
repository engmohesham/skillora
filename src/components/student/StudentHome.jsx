"use client";

import { useEffect, useState } from "react";
import { Link } from "@/i18n/navigation";
import { ArrowLeft, Award, BookOpen, CheckCircle2, Clock, Flame, Loader2, PlayCircle, Sparkles, Star } from "lucide-react";
import ReviewDialog from "@/components/student/ReviewDialog";
import { useMe } from "@/components/student/StudentShell";
import { toneVar } from "@/components/ui/tones";
import { api } from "@/lib/api";
import { useLocale, useTranslations } from "next-intl";
import { intlTag } from "@/lib/format";

const dayName = (d, locale) => new Date(d).toLocaleDateString(locale === "en" ? "en-GB" : "ar-EG", { weekday: "short" });
const sinceText = (iso, t) => {
  if (!iso) return t("notStarted");
  const days = Math.floor((Date.now() - new Date(iso)) / 864e5);
  return days <= 0 ? t("today") : days === 1 ? t("yesterday") : t("daysAgo", { n: days });
};

function Ring({ percent, size = 88 }) {
  const r = 42;
  const c = 2 * Math.PI * r;
  return (
    <span className="relative grid shrink-0 place-items-center" style={{ width: size, height: size }}>
      <svg viewBox="0 0 100 100" className="absolute inset-0 -rotate-90" aria-hidden="true">
        <circle cx="50" cy="50" r={r} fill="none" stroke="rgb(255 255 255 / 0.1)" strokeWidth="8" />
        <circle cx="50" cy="50" r={r} fill="none" stroke="rgb(var(--c))" strokeWidth="8" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - percent / 100)} className="transition-[stroke-dashoffset] duration-[1.4s] ease-out" />
      </svg>
      <span className="font-mono text-xl font-black">{percent}%</span>
    </span>
  );
}

export default function StudentHome() {
  const t = useTranslations("StudentHome");
  const locale = useLocale();
  const since = (iso) => sinceText(iso, t);
  const { me } = useMe();
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [reviewing, setReviewing] = useState(null);
  const [claiming, setClaiming] = useState(null);

  useEffect(() => {
    api("/me/dashboard").then((r) => setData(r.data)).catch((e) => e.status !== 401 && setError(e.message));
  }, []);

  const claim = async (slug) => {
    setClaiming(slug);
    try {
      const r = await api(`/me/certificates/${slug}`, { method: "POST" });
      setData((d) => ({ ...d, stats: { ...d.stats, certificates: d.stats.certificates + 1 }, courses: d.courses.map((c) => (c.slug === slug ? { ...c, certificate: r.data.code } : c)) }));
    } catch (e) {
      setError(e.errors.course?.[0] || e.message);
    }
    setClaiming(null);
  };

  if (error && !data) return <p className="rounded-3xl bg-rose-500/10 p-6 font-bold text-rose-700 dark:text-rose-300">{error}</p>;
  if (!data) {
    return (
      <div className="space-y-5" aria-busy="true">
        <span className="block h-24 animate-pulse rounded-3xl bg-surface-2" />
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">{[1, 2, 3, 4].map((i) => <span key={i} className="block h-28 animate-pulse rounded-3xl bg-surface-2" />)}</div>
        <span className="block h-56 animate-pulse rounded-[2rem] bg-surface-2" />
      </div>
    );
  }

  const first = (me?.name || data.user.name).trim().split(" ")[0];
  const current = data.courses.find((c) => c.percent < 100) ?? data.courses[0];
  const activeDays = data.week.filter((d) => d.active).length;
  const stats = [
    [BookOpen, data.stats.courses, t("statCourses"), "brand"],
    [CheckCircle2, data.stats.completedLessons, t("statLessons"), "emerald"],
    [Clock, data.stats.hours, t("statHours"), "violet"],
    [Award, data.stats.certificates, t("statCerts"), "amber"],
  ];

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-4 rounded-3xl border border-line bg-surface p-6 shadow-card">
        <div>
          <p className="text-sm text-ink-muted">{new Date().toLocaleDateString(intlTag(locale), { weekday: "long", day: "numeric", month: "long" })}</p>
          <h1 className="mt-1 text-[1.75rem] font-black text-ink">{t("hello", { name: first })}</h1>
          <p className="mt-1 text-sm text-ink-muted">{activeDays ? t("activeWeek", { n: activeDays }) : t("newWeek")}</p>
        </div>
        <div aria-label={t("activityLabel")}>
          <p className="mb-2 flex items-center gap-1.5 text-xs font-bold text-ink-2"><Flame className="size-4 text-orange-500" aria-hidden="true" />{t("activityTitle")}</p>
          <ol className="flex gap-1.5">
            {data.week.map((d) => (
              <li key={d.date} className="flex flex-col items-center gap-1">
                <span className={`grid size-8 place-items-center rounded-xl text-[10px] transition ${d.active ? "bg-gradient-to-br from-orange-400 to-rose-500 text-white shadow-[0_8px_18px_-8px_rgb(249_115_22)]" : "bg-surface-2 text-ink-muted"}`}>
                  {d.active ? <Flame className="size-4" aria-label={t("learned")} /> : "·"}
                </span>
                <span className="text-[10px] text-ink-muted">{dayName(d.date, locale)}</span>
              </li>
            ))}
          </ol>
        </div>
      </header>

      <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map(([I, v, t, tone], i) => (
          <li key={t} style={{ ...toneVar(tone), animationDelay: `${i * 70}ms` }} className="tone-card animate-[pop-in_.5s_cubic-bezier(.22,1,.36,1)_backwards] rounded-3xl bg-surface p-5">
            <span className="tone-icon size-11 rounded-xl"><I className="size-5" strokeWidth={1.8} aria-hidden="true" /></span>
            <p className="mt-4 font-mono text-3xl font-black text-ink">{v}</p>
            <p className="mt-0.5 text-xs text-ink-muted">{t}</p>
          </li>
        ))}
      </ul>

      {current ? (
        <article style={toneVar(current.tone)} className="relative isolate overflow-hidden rounded-[2rem] bg-night p-6 text-white sm:p-8">
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-grid opacity-60 [--line:rgb(255_255_255/0.05)]" />
          <div aria-hidden="true" className="absolute -top-24 -right-16 -z-10 size-80 animate-drift-a rounded-full bg-[rgb(var(--c)/0.5)] blur-[90px]" />
          <span aria-hidden="true" className="absolute bottom-0 left-6 -z-10 font-mono text-[8rem] leading-none font-black text-white/[0.05] select-none" dir="ltr">{current.glyph}</span>
          <div className="flex flex-wrap items-center gap-6">
            <Ring percent={current.percent} />
            <div className="min-w-0 flex-1">
              <p className="flex items-center gap-1.5 text-xs font-bold text-slate-400"><Sparkles className="size-3.5 text-[rgb(var(--c))]" aria-hidden="true" />{t("resume", { when: since(current.lastActivity) })}</p>
              <h2 className="mt-2 text-2xl leading-snug font-black">{current.title}</h2>
              <p className="mt-1 text-sm text-slate-300">{t("doneOf", { done: current.done, total: current.lessons })}{current.next && <>{t("nextUp")}<b className="text-white">{current.next.title}</b></>}</p>
            </div>
            <Link href={`/learn/${current.slug}${current.next ? `?lesson=${current.next.id}` : ""}`} className="inline-flex h-12 items-center gap-2 rounded-2xl bg-white px-6 font-extrabold text-slate-900 shadow-[0_20px_40px_-18px_rgb(var(--c))] transition hover:-translate-y-0.5">
              <PlayCircle className="size-5" aria-hidden="true" />{current.percent ? t("continue") : t("start")}
            </Link>
          </div>
        </article>
      ) : (
        <div className="rounded-[2rem] border border-dashed border-line bg-surface p-10 text-center">
          <BookOpen className="mx-auto size-12 text-ink-muted" strokeWidth={1.4} aria-hidden="true" />
          <p className="mt-4 text-lg font-extrabold text-ink">{t("noCourses")}</p>
          <p className="mt-1 text-sm text-ink-muted">{t("noCoursesText")}</p>
          <Link href="/courses" className="mt-6 inline-flex h-11 items-center gap-2 rounded-xl bg-brand-gradient px-6 text-sm font-extrabold text-white shadow-glow">{t("browse")}<ArrowLeft className="size-4" aria-hidden="true" /></Link>
        </div>
      )}

      {data.courses.length > 0 && (
        <section aria-labelledby="my-courses">
          <div className="mb-4 flex items-end justify-between">
            <h2 id="my-courses" className="text-xl font-black text-ink">{t("myCourses")}</h2>
            <Link href="/courses" className="text-sm font-bold text-blue-600 hover:underline dark:text-cyan-300">{t("otherCourses")}</Link>
          </div>
          {error && <p role="alert" className="mb-4 rounded-2xl bg-rose-500/10 p-3 text-sm font-bold text-rose-700 dark:text-rose-300">{error}</p>}
          <ul className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {data.courses.map((c, i) => (
              <li key={c.slug} style={{ ...toneVar(c.tone), animationDelay: `${i * 80}ms` }} className="group flex animate-[pop-in_.5s_cubic-bezier(.22,1,.36,1)_backwards] flex-col overflow-hidden rounded-3xl border border-line bg-surface transition duration-500 hover:-translate-y-1 hover:border-[rgb(var(--c)/0.35)] hover:shadow-[0_30px_60px_-35px_rgb(var(--c))]">
                <div className="relative flex h-28 items-center justify-between overflow-hidden bg-night px-5">
                  <div aria-hidden="true" className="absolute inset-0 bg-grid opacity-60 [--line:rgb(255_255_255/0.05)]" />
                  <div aria-hidden="true" className="absolute -top-10 -left-10 size-40 rounded-full bg-[rgb(var(--c)/0.45)] blur-[50px] transition duration-700 group-hover:scale-125" />
                  <span className="relative rounded bg-white/[0.07] px-2 py-0.5 font-mono text-[10px] text-slate-300" dir="ltr">{c.file}</span>
                  <span className="relative bg-gradient-to-br from-white to-[rgb(var(--c))] bg-clip-text font-mono text-4xl font-semibold text-transparent" dir="ltr">{c.glyph}</span>
                  {c.percent === 100 && <span className="absolute top-3 end-3 flex items-center gap-1 rounded-full bg-emerald-500 px-2.5 py-1 text-[10px] font-black text-white"><CheckCircle2 className="size-3" aria-hidden="true" />{t("finished")}</span>}
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-extrabold leading-7 text-ink">{c.title}</h3>
                  <p className="mt-0.5 text-xs text-ink-muted">{t("lastActivity", { instructor: c.instructor, when: since(c.lastActivity) })}</p>
                  <div className="mt-4">
                    <div className="mb-1.5 flex justify-between text-xs"><span className="text-ink-muted">{t("doneOf", { done: c.done, total: c.lessons })}</span><b className="font-mono text-ink">{c.percent}%</b></div>
                    <span className="block h-2 overflow-hidden rounded-full bg-surface-2"><span className="block h-full rounded-full bg-[rgb(var(--c))] transition-[width] duration-1000" style={{ width: `${c.percent}%` }} /></span>
                  </div>
                  <div className="mt-auto flex items-center gap-2 pt-5">
                    {c.percent === 100 ? (
                      c.certificate ? (
                        <Link href={`/certificates/${c.certificate}`} className="flex h-10 flex-1 items-center justify-center gap-2 rounded-xl bg-amber-500/10 text-sm font-extrabold text-amber-700 ring-1 ring-amber-500/30 transition hover:bg-amber-500/15 dark:text-amber-300"><Award className="size-4" aria-hidden="true" />{t("certificate")}</Link>
                      ) : (
                        <button type="button" onClick={() => claim(c.slug)} disabled={claiming === c.slug} className="flex h-10 flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-l from-amber-400 to-orange-500 text-sm font-extrabold text-white shadow-[0_12px_24px_-12px_rgb(249_115_22)]">
                          {claiming === c.slug ? <Loader2 className="size-4 animate-spin" aria-hidden="true" /> : <Award className="size-4" aria-hidden="true" />}{t("claim")}
                        </button>
                      )
                    ) : (
                      <Link href={`/learn/${c.slug}${c.next ? `?lesson=${c.next.id}` : ""}`} className="flex h-10 flex-1 items-center justify-center gap-2 rounded-xl bg-[rgb(var(--c))] text-sm font-extrabold text-white transition hover:brightness-110"><PlayCircle className="size-4" aria-hidden="true" />{c.percent ? t("continue") : t("start")}</Link>
                    )}
                    <button type="button" onClick={() => setReviewing(c)} aria-label={c.review ? t("yourReview", { n: c.review.rating }) : t("rate")}
                      className="flex h-10 items-center gap-1 rounded-xl px-3 text-sm font-bold text-ink-2 ring-1 ring-line transition hover:bg-surface-2">
                      <Star className={`size-4 ${c.review ? "fill-amber-400 text-amber-400" : ""}`} aria-hidden="true" />{c.review ? c.review.rating : t("rateShort")}
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}

      {reviewing && (
        <ReviewDialog
          course={reviewing}
          onClose={() => setReviewing(null)}
          onSaved={(review) => {
            setData((d) => ({ ...d, courses: d.courses.map((c) => (c.slug === reviewing.slug ? { ...c, review } : c)) }));
            setReviewing(null);
          }}
        />
      )}
    </div>
  );
}
