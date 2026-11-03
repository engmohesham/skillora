import { Link } from "@/i18n/navigation";
import { ArrowLeft, BookOpen, Clock, Star, Users } from "lucide-react";
import { toneVar } from "@/components/ui/tones";
import TiltCard from "@/components/ui/TiltCard";
import { useTranslations } from "next-intl";

const egp = (n) => n.toLocaleString("en-US");
const levelBars = { مبتدئ: 1, متوسط: 2, متقدم: 3 };

function LevelSignal({ level }) {
  const t = useTranslations("Common");
  const on = levelBars[level] ?? 1;
  return (
    <span className="inline-flex items-center gap-1.5 rounded-md bg-[rgb(var(--c)/0.1)] px-2 py-1 text-[11px] font-bold text-[rgb(var(--c))]">
      <span className="flex h-3 items-end gap-[2px]" aria-hidden="true">
        {[1, 2, 3].map((b) => <span key={b} style={{ height: `${b * 33}%` }} className={`w-[3px] rounded-full ${b <= on ? "bg-current" : "bg-current opacity-25"}`} />)}
      </span>
      {t.has(`level.${level}`) ? t(`level.${level}`) : level}
    </span>
  );
}

export default function CourseCard({ course, index = 0, reveal = true }) {
  const t = useTranslations("Common");
  const off = course.salePrice ? Math.round((1 - course.salePrice / course.price) * 100) : 0;
  const name = course.title.replace(/‎/g, "");

  return (
    <div className={`h-full ${reveal ? "reveal-card" : ""}`} style={{ "--d": `${(index % 3) * 120 + Math.floor(index / 3) * 80}ms` }}>
    <TiltCard style={toneVar(course.tone)} className="h-full">
    <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-surface transition-[border-color,box-shadow] duration-500 hover:border-[rgb(var(--c)/0.45)] hover:shadow-[0_30px_70px_-35px_rgb(var(--c)/0.9)]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[1] opacity-0 transition-opacity duration-500 group-hover:opacity-100 [background:radial-gradient(420px_circle_at_var(--mx,50%)_var(--my,0%),rgb(var(--c)/0.16),transparent_45%)]" />
      <div className="relative aspect-[16/10] overflow-hidden bg-[#0b1220]">
        <div aria-hidden="true" className="absolute inset-0 bg-grid opacity-60 [--line:rgb(255_255_255/0.05)]" />
        <div aria-hidden="true" className="absolute -top-16 -left-10 size-56 rounded-full bg-[rgb(var(--c)/0.45)] blur-[70px] transition duration-700 group-hover:scale-125 group-hover:bg-[rgb(var(--c)/0.6)]" />
        <div aria-hidden="true" className="absolute -right-12 -bottom-20 size-48 rounded-full bg-[rgb(var(--c)/0.2)] blur-[60px]" />

        <div className="relative flex items-center gap-1.5 border-b border-white/[0.06] bg-black/20 px-4 py-2.5 backdrop-blur-sm" dir="ltr">
          <span className="size-2 rounded-full bg-rose-400/80" />
          <span className="size-2 rounded-full bg-amber-400/80" />
          <span className="size-2 rounded-full bg-emerald-400/80" />
          <span className="ms-2 rounded bg-white/[0.07] px-2 py-0.5 font-mono text-[10px] text-slate-300">{course.file}</span>
          {course.badge && <span className="ms-auto rounded-md bg-white px-2 py-0.5 text-[10px] font-bold text-slate-900" dir="rtl">{course.badge}</span>}
        </div>

        <div className="relative flex h-[calc(100%-37px)] items-center px-6" dir="ltr" aria-hidden="true">
          <div className="space-y-2 opacity-60">
            <span className="block h-1.5 w-16 rounded-full bg-white/10" />
            <span className="block h-1.5 w-24 rounded-full bg-[rgb(var(--c)/0.35)]" />
            <span className="block h-1.5 w-12 rounded-full bg-white/10" />
            <span className="block h-1.5 w-20 rounded-full bg-white/10" />
          </div>
          <span className="ms-auto bg-gradient-to-br from-white to-[rgb(var(--c))] bg-clip-text font-mono text-6xl font-semibold text-transparent drop-shadow-[0_8px_30px_rgb(var(--c)/0.6)] transition duration-700 group-hover:scale-110 [transform:translate3d(calc(var(--ry,0deg)*-1.6px/1deg),calc(var(--rx,0deg)*1.6px/1deg),0)]">
            {course.glyph}
          </span>
        </div>

        <span className="absolute start-3 bottom-3 z-[2] flex max-w-[65%] items-center gap-2 rounded-full bg-black/45 py-1 ps-1 pe-3 text-[11px] font-bold text-white shadow-lg ring-1 ring-white/15 backdrop-blur-md transition duration-500 group-hover:-translate-y-0.5">
          {course.instructorPhoto ? (
            <img src={course.instructorPhoto} alt="" width={26} height={26} loading="lazy" className="size-[26px] rounded-full object-cover ring-2 ring-[rgb(var(--c))]" />
          ) : (
            <span aria-hidden="true" className="grid size-[26px] shrink-0 place-items-center rounded-full bg-gradient-to-br from-[rgb(var(--c))] to-white/40 text-[11px] font-black ring-2 ring-white/20">{course.instructor.replace(/^(م\.|Eng\.)\s*/, "")[0]}</span>
          )}
          <span className="truncate">{course.instructor}</span>
        </span>

        {off > 0 && (
          <span className="absolute bottom-3 end-3 z-[2] rounded-lg bg-rose-500 px-2 py-1 text-[11px] font-black text-white shadow-lg shadow-rose-500/30">{t("off", { n: off })}</span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between gap-2 text-xs">
          <LevelSignal level={course.level} />
          <span className="flex items-center gap-1 text-ink-muted">
            {course.reviews > 0 ? (
              <>
                <Star className="size-3.5 fill-amber-400 text-amber-400" aria-hidden="true" />
                <span className="font-bold text-ink">{course.rating}</span>
                <span>({course.reviews})</span>
              </>
            ) : <span className="rounded-md bg-emerald-500/10 px-1.5 py-0.5 font-bold text-emerald-600 dark:text-emerald-400">{t("newCourse")}</span>}
          </span>
        </div>

        <h3 className="mt-4 text-lg leading-8 font-extrabold text-ink">
          <Link href={`/courses/${course.slug}`} className="after:absolute after:inset-0 focus-visible:outline-none">{course.title}</Link>
        </h3>

        <ul className="mt-5 grid grid-cols-3 gap-2 rounded-2xl bg-surface-2 p-3 text-center text-[11px] text-ink-muted">
          <li><BookOpen className="mx-auto mb-1 size-4 text-[rgb(var(--c))]" strokeWidth={1.7} aria-hidden="true" /><b className="text-sm text-ink">{course.lessons}</b> {t("lessons")}</li>
          <li><Clock className="mx-auto mb-1 size-4 text-[rgb(var(--c))]" strokeWidth={1.7} aria-hidden="true" /><b className="text-sm text-ink">{course.hours}</b> {t("hours")}</li>
          <li><Users className="mx-auto mb-1 size-4 text-[rgb(var(--c))]" strokeWidth={1.7} aria-hidden="true" /><b className="text-sm text-ink">{course.students ?? course.reviews}</b> {t("students")}</li>
        </ul>

        <div className="mt-auto flex items-end justify-between pt-5">
          <p>
            {course.salePrice && <del className="block text-xs text-ink-muted">{egp(course.price)} {t("egp")}</del>}
            <span className="text-2xl font-black text-ink">{egp(course.salePrice ?? course.price)}</span>
            <span className="ms-1 text-sm font-bold text-ink-muted">{t("egp")}</span>
          </p>
          <span aria-hidden="true" className="relative z-10 grid size-11 place-items-center rounded-full bg-[rgb(var(--c)/0.12)] text-[rgb(var(--c))] transition duration-500 group-hover:-rotate-45 group-hover:bg-[rgb(var(--c))] group-hover:text-white">
            <ArrowLeft className="size-5" strokeWidth={2} />
          </span>
        </div>
      </div>
      <span className="sr-only">{name}</span>
    </article>
    </TiltCard>
    </div>
  );
}
