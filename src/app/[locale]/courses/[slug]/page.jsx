import { Link } from "@/i18n/navigation";
import { notFound } from "next/navigation";
import {
  ArrowLeft, Award, BadgeCheck, BookOpen, Briefcase, Check, Clock, Infinity as InfinityIcon, Layers, ListChecks, Lock, MessageCircleQuestion, Play, PlayCircle, Plus, Quote, RefreshCw, ShieldCheck, Smartphone, Star, Target, Users,
  MessageSquareQuote,
} from "lucide-react";
import Breadcrumbs from "@/components/page/Breadcrumbs";
import Accordion from "@/components/course/Accordion";
import CourseTabs from "@/components/course/CourseTabs";
import ExpandAll from "@/components/course/ExpandAll";
import CourseCard from "@/components/home/CourseCard";
import Button from "@/components/ui/Button";
import JsonLd from "@/components/ui/JsonLd";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { toneVar } from "@/components/ui/tones";
import { getCourse, getCourseReviews, getCourses, getInstructor } from "@/lib/catalog";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { homeContent } from "@/data/content";
import { site } from "@/lib/site";
import { localized } from "@/lib/meta";
import { intlTag } from "@/lib/format";

const plain = (s) => s.replace(/‎/g, "");
const egp = (n) => n.toLocaleString("en-US");

export async function generateStaticParams() {
  return (await getCourses()).map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }) {
  const { slug, locale } = await params;
  const c = await getCourse(slug, locale);
  if (!c) return {};
  const title = plain(c.title);
  return {
    title,
    description: c.summary,
    alternates: localized(locale, `/courses/${c.slug}`),
    openGraph: { type: "website", url: localized(locale, `/courses/${c.slug}`).canonical, title: `${title} | ${site.name}`, description: c.summary },
  };
}

export default async function CoursePage({ params }) {
  const { slug, locale } = await params;
  setRequestLocale(locale);
  const c = await getCourse(slug, locale);
  if (!c) notFound();
  const tx = await getTranslations("CoursePage");
  const lv = await getTranslations("Common.level");
  const level = lv.has(c.level) ? lv(c.level) : c.level;
  const { faqs } = homeContent(locale);
  const audience = tx.raw("audience");

  const [ins, courses, reviews] = await Promise.all([c.instructorSlug ? getInstructor(c.instructorSlug, locale) : null, getCourses(locale), getCourseReviews(c.slug)]);
  const dist = [5, 4, 3, 2, 1].map((n) => [n, reviews.total ? Math.round(((reviews.distribution[n] ?? 0) / reviews.total) * 100) : 0]);
  const price = c.salePrice ?? c.price;
  const off = c.salePrice ? Math.round((1 - c.salePrice / c.price) * 100) : 0;
  const totalMin = c.sections.reduce((m, s) => m + s.lessons.reduce((k, l) => k + l.min, 0), 0);
  const related = courses.filter((x) => x.slug !== c.slug && (x.track === c.track || x.level === c.level)).slice(0, 3);
  const courseFaqs = faqs.slice(1, 5);
  const lessonCount = c.sections.reduce((n, s) => n + s.lessons.length, 0);
  const freeCount = c.sections.reduce((n, s) => n + s.lessons.filter((l) => l.free).length, 0);
  const maxMin = Math.max(...c.sections.map((s) => s.lessons.reduce((m, l) => m + l.min, 0)));
  const insCourses = ins?.courses?.length ?? 0;
  const otherCourses = (ins?.courses ?? []).filter((x) => x.slug !== c.slug).slice(0, 2);

  const schema = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: plain(c.title),
    description: c.summary,
    url: `${site.url}/courses/${c.slug}`,
    inLanguage: "ar",
    educationalLevel: c.level,
    teaches: c.learn,
    coursePrerequisites: c.requirements,
    provider: { "@type": "EducationalOrganization", name: site.name, sameAs: site.url },
    instructor: ins && { "@type": "Person", name: ins.name, jobTitle: ins.title, url: `${site.url}/instructors/${ins.slug}` },
    ...(reviews.total > 0 && { aggregateRating: { "@type": "AggregateRating", ratingValue: c.rating, reviewCount: reviews.total, bestRating: 5 } }),
    offers: { "@type": "Offer", price, priceCurrency: "EGP", category: "Paid", availability: "https://schema.org/InStock", url: `${site.url}/courses/${c.slug}` },
    hasCourseInstance: { "@type": "CourseInstance", courseMode: "Online", courseWorkload: `PT${c.hours}H`, instructor: ins && { "@type": "Person", name: ins.name } },
  };
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: courseFaqs.map((f) => ({ "@type": "Question", name: plain(f.q), acceptedAnswer: { "@type": "Answer", text: plain(f.a) } })),
  };

  return (
    <div style={toneVar(c.tone)}>
      <JsonLd data={schema} />
      <JsonLd data={faqSchema} />

      <section data-nav-dark className="relative isolate overflow-hidden bg-night pt-32 pb-16 text-white lg:pt-36 lg:pb-24">
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-grid opacity-60 [--line:rgb(255_255_255/0.04)]" />
        <div aria-hidden="true" className="absolute -top-32 right-[-5%] -z-10 size-[520px] animate-drift-a rounded-full bg-[rgb(var(--c)/0.35)] blur-[120px]" />
        <div aria-hidden="true" className="absolute bottom-0 left-[10%] -z-10 size-[360px] animate-drift-b rounded-full bg-cyan-400/10 blur-[100px]" />
        <div className="mx-auto grid max-w-7xl gap-10 px-5 lg:grid-cols-[1fr_380px]">
          <div>
            <Breadcrumbs dark items={[{ name: tx("courses"), href: "/courses" }, { name: c.title, href: `/courses/${c.slug}` }]} />
            <div className="flex flex-wrap items-center gap-2">
              {c.badge && <span className="rounded-md bg-white px-2.5 py-1 text-xs font-bold text-slate-900">{c.badge}</span>}
              <span className="rounded-md bg-[rgb(var(--c)/0.2)] px-2.5 py-1 text-xs font-bold text-white ring-1 ring-[rgb(var(--c)/0.4)]">{tx("levelLabel", { level })}</span>
              <span className="rounded-md bg-white/[0.06] px-2.5 py-1 font-mono text-xs text-slate-300 ring-1 ring-white/10" dir="ltr">{c.file}</span>
            </div>
            <h1 className="mt-5 text-title font-black text-balance lg:text-[3rem] lg:leading-[1.35]">{c.title}</h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-300">{c.summary}</p>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-300">
              <li className="flex items-center gap-1.5"><Star className="size-4 fill-amber-400 text-amber-400" aria-hidden="true" />{c.reviews > 0 ? <><b className="text-white">{c.rating}</b> {tx("ratingCount", { n: c.reviews })}</> : <b className="text-white">{tx("noRatingsYet")}</b>}</li>
              <li className="flex items-center gap-1.5"><Users className="size-4 text-[rgb(var(--c))]" aria-hidden="true" /><b className="text-white">{c.students}</b> {tx("students")}</li>
              <li className="flex items-center gap-1.5"><BookOpen className="size-4 text-[rgb(var(--c))]" aria-hidden="true" />{tx("lessonsN", { n: c.lessons })}</li>
              <li className="flex items-center gap-1.5"><Clock className="size-4 text-[rgb(var(--c))]" aria-hidden="true" />{tx("hoursN", { n: c.hours })}</li>
              <li className="flex items-center gap-1.5"><RefreshCw className="size-4 text-[rgb(var(--c))]" aria-hidden="true" />{tx("updated", { date: c.updated })}</li>
            </ul>
            {ins && (
              <Link href={`/instructors/${ins.slug}`} className="mt-8 inline-flex items-center gap-3 rounded-2xl bg-white/[0.05] p-2 pe-5 ring-1 ring-white/10 transition hover:bg-white/[0.08]">
                <span className="grid size-10 place-items-center rounded-xl bg-[rgb(var(--c))] font-bold">{ins.name.replace(/^(م\.|Eng\.)\s*/, "")[0]}</span>
                <span><span className="block text-xs text-slate-400">{tx("instructor")}</span><span className="font-bold">{ins.name}</span></span>
              </Link>
            )}
          </div>
        </div>
      </section>

      <div className="mx-auto grid max-w-7xl gap-10 px-5 lg:grid-cols-[1fr_380px]">
        <aside className="order-first lg:order-last lg:-mt-[22rem]" aria-label={tx("subscribe")}>
          <div className="sticky top-24 overflow-hidden rounded-3xl border border-line bg-surface shadow-float">
            <div className="relative grid aspect-video place-items-center overflow-hidden bg-[#0b1220]">
              <div aria-hidden="true" className="absolute inset-0 bg-grid opacity-60 [--line:rgb(255_255_255/0.05)]" />
              <div aria-hidden="true" className="absolute -top-10 -left-10 size-48 rounded-full bg-[rgb(var(--c)/0.5)] blur-[60px]" />
              <span className="relative bg-gradient-to-br from-white to-[rgb(var(--c))] bg-clip-text font-mono text-6xl font-semibold text-transparent" dir="ltr" aria-hidden="true">{c.glyph}</span>
              <span className="absolute bottom-3 flex items-center gap-1.5 rounded-full bg-black/50 px-3 py-1.5 text-xs font-bold text-white backdrop-blur"><PlayCircle className="size-4" aria-hidden="true" />{tx("freeIntro")}</span>
            </div>
            <div className="p-6">
              <p className="flex items-baseline gap-2">
                <span className="text-4xl font-black text-ink">{egp(price)}</span><span className="font-bold text-ink-muted">{tx("egp")}</span>
                {c.salePrice && <del className="text-ink-muted">{egp(c.price)}</del>}
                {off > 0 && <span className="ms-auto rounded-lg bg-rose-500/10 px-2 py-1 text-xs font-black text-rose-600 dark:text-rose-400">{tx("off", { n: off })}</span>}
              </p>
              <div className="mt-5 grid gap-2.5">
                <Button href={`/checkout/${c.slug}`} size="lg" arrow className="w-full !justify-between">{tx("enroll")}</Button>
                <Button href={`/learn/${c.slug}`} variant="light" className="w-full">{tx("tryFree")}</Button>
              </div>
              <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-ink-muted"><ShieldCheck className="size-4 text-emerald-500" aria-hidden="true" />{tx("refund7")}</p>
              <ul className="mt-6 space-y-3 border-t border-line pt-5 text-sm text-ink-2">
                {[[BookOpen, tx("videoLessons", { n: c.lessons })], [ListChecks, tx("inc1")], [MessageCircleQuestion, tx("inc2")], [InfinityIcon, tx("inc3")], [Smartphone, tx("inc4")], [Award, tx("inc5")]].map(([I, t]) => (
                  <li key={t} className="flex items-center gap-3"><I className="size-4 text-[rgb(var(--c))]" aria-hidden="true" />{t}</li>
                ))}
              </ul>
            </div>
          </div>
        </aside>

        <div className="min-w-0 space-y-20 py-10 lg:py-14">
          <CourseTabs items={[
            { id: "overview", label: tx("tabOverview") },
            { id: "curriculum", label: tx("tabCurriculum"), count: lessonCount },
            { id: "instructor", label: tx("tabInstructor") },
            { id: "reviews", label: tx("tabReviews"), count: c.reviews },
            { id: "faq", label: tx("tabFaq") },
          ]} />

          <section id="overview" aria-labelledby="learn-title" className="scroll-mt-40">
            <div className="reveal relative overflow-hidden rounded-[2rem] border border-line bg-surface p-6 sm:p-9">
              <div aria-hidden="true" className="absolute -top-24 -left-24 size-72 rounded-full bg-[rgb(var(--c)/0.14)] blur-[80px]" />
              <span aria-hidden="true" className="pointer-events-none absolute -bottom-10 left-6 font-mono text-[9rem] leading-none font-black text-[rgb(var(--c)/0.06)] select-none" dir="ltr">{c.glyph}</span>
              <div className="relative flex flex-wrap items-end justify-between gap-4">
                <div>
                  <span className="tone-tag inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[11px] font-bold"><Target className="size-3.5" aria-hidden="true" />{tx("skillsN", { n: c.learn.length })}</span>
                  <h2 id="learn-title" className="mt-3 text-[1.75rem] leading-tight font-black text-ink">{tx("learnTitle")}</h2>
                </div>
                <p className="max-w-xs text-sm leading-7 text-ink-muted">{tx("learnText")}</p>
              </div>
              <ol className="relative mt-8 grid gap-3 sm:grid-cols-2">
                {c.learn.map((l, i) => (
                  <li key={l} className="group flex items-center gap-4 rounded-2xl bg-surface-2/70 p-4 ring-1 ring-line transition duration-300 hover:-translate-y-0.5 hover:bg-surface hover:shadow-[0_18px_40px_-28px_rgb(var(--c))] hover:ring-[rgb(var(--c)/0.35)]">
                    <span className="font-mono text-xl font-black text-[rgb(var(--c)/0.35)] transition group-hover:text-[rgb(var(--c))]" dir="ltr">{String(i + 1).padStart(2, "0")}</span>
                    <span className="flex-1 leading-7 font-semibold text-ink-2">{l}</span>
                    <Check className="size-4 shrink-0 text-[rgb(var(--c))] opacity-0 transition group-hover:opacity-100" strokeWidth={3} aria-hidden="true" />
                  </li>
                ))}
              </ol>
            </div>

            <ul className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
              {[
                [PlayCircle, lessonCount, tx("statVideo")],
                [Clock, `${Math.floor(totalMin / 60)}h ${totalMin % 60}m`, tx("statContent")],
                [Layers, c.sections.length, tx("statUnits")],
                [Award, "1", tx("statCert")],
              ].map(([I, v, t], i) => (
                <li key={t} className="reveal flex items-center gap-3 rounded-2xl border border-line bg-surface p-4" style={{ "--d": `${i * 80}ms` }}>
                  <span className="tone-icon size-11 shrink-0 rounded-xl"><I className="size-5" strokeWidth={1.8} aria-hidden="true" /></span>
                  <span><b className="block font-mono text-lg leading-tight text-ink" dir="ltr">{v}</b><span className="text-xs text-ink-muted">{t}</span></span>
                </li>
              ))}
            </ul>
          </section>

          <section id="curriculum" aria-labelledby="curriculum-title" className="scroll-mt-40">
            <div className="reveal flex flex-wrap items-end justify-between gap-4">
              <div>
                <Eyebrow>{tx("curEyebrow")}</Eyebrow>
                <h2 id="curriculum-title" className="text-[1.75rem] leading-tight font-black text-ink">{tx("curTitle")}</h2>
                <p className="mt-2 text-sm text-ink-muted">{tx("curSummary", { units: c.sections.length, lessons: lessonCount, h: Math.floor(totalMin / 60), m: totalMin % 60 })}<span className="font-bold text-emerald-600 dark:text-emerald-400">{tx("freeN", { n: freeCount })}</span></p>
              </div>
              <ExpandAll target="curriculum-list" />
            </div>

            <ol id="curriculum-list" className="relative mt-8 space-y-4">
              <span aria-hidden="true" className="absolute top-6 right-[1.375rem] bottom-6 w-px bg-gradient-to-b from-[rgb(var(--c))] via-[rgb(var(--c)/0.3)] to-transparent sm:right-[1.625rem]" />
              {c.sections.map((s, i) => {
                const min = s.lessons.reduce((m, l) => m + l.min, 0);
                const first = c.sections.slice(0, i).reduce((n, x) => n + x.lessons.length, 0);
                return (
                  <li key={s.title} className="reveal relative flex gap-3 sm:gap-5" style={{ "--d": `${i * 70}ms` }}>
                    <span className={`relative z-10 mt-3 grid size-11 shrink-0 place-items-center rounded-2xl font-mono text-sm font-black sm:size-[3.25rem] ${i === 0 ? "tone-icon shadow-[0_12px_30px_-10px_rgb(var(--c))]" : "bg-surface text-[rgb(var(--c))] ring-1 ring-[rgb(var(--c)/0.3)]"}`} dir="ltr">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <details open={i === 0} className="group min-w-0 flex-1 overflow-hidden rounded-3xl border border-line bg-surface transition-shadow duration-500 open:border-[rgb(var(--c)/0.3)] open:shadow-[0_24px_60px_-40px_rgb(var(--c))]">
                      <summary className="flex cursor-pointer list-none items-center gap-4 p-5 transition hover:bg-surface-2/60 [&::-webkit-details-marker]:hidden">
                        <span className="min-w-0 flex-1">
                          <span className="block text-[11px] font-bold text-[rgb(var(--c))]">{tx("unitN", { n: i + 1 })}</span>
                          <span className="mt-0.5 block text-lg font-extrabold text-ink">{s.title}</span>
                          <span className="mt-2 flex items-center gap-3 text-xs text-ink-muted">
                            <span className="flex items-center gap-1"><PlayCircle className="size-3.5" aria-hidden="true" />{tx("unitLessons", { n: s.lessons.length })}</span>
                            <span className="flex items-center gap-1"><Clock className="size-3.5" aria-hidden="true" />{tx("minutesN", { n: min })}</span>
                            <span aria-hidden="true" className="hidden h-1 w-20 overflow-hidden rounded-full bg-surface-2 sm:block"><span className="block h-full rounded-full bg-[rgb(var(--c))]" style={{ width: `${Math.round((min / maxMin) * 100)}%` }} /></span>
                          </span>
                        </span>
                        <span className="grid size-9 shrink-0 place-items-center rounded-full bg-surface-2 text-ink-muted transition duration-500 group-open:rotate-45 group-open:bg-[rgb(var(--c))] group-open:text-white">
                          <Plus className="size-4" strokeWidth={2.4} aria-hidden="true" />
                        </span>
                      </summary>
                      <ul className="space-y-1 border-t border-line p-3">
                        {s.lessons.map((l, k) => (
                          <li key={l.t} className={`flex items-center gap-3 rounded-2xl px-3 py-3 text-sm transition ${l.free ? "bg-emerald-500/[0.06] ring-1 ring-emerald-500/20" : "hover:bg-surface-2"}`}>
                            <span className="w-6 text-center font-mono text-[11px] text-ink-muted" dir="ltr">{first + k + 1}</span>
                            <span className={`grid size-8 shrink-0 place-items-center rounded-xl ${l.free ? "bg-emerald-500 text-white" : "bg-surface-2 text-ink-muted"}`}>
                              {l.free ? <Play className="size-3.5 fill-current" aria-hidden="true" /> : <Lock className="size-3.5" aria-hidden="true" />}
                            </span>
                            <span className={`flex-1 ${l.free ? "font-bold text-ink" : "text-ink-2"}`}>{l.t}</span>
                            {l.free && <span className="hidden rounded-md bg-emerald-500/10 px-2 py-0.5 text-[11px] font-bold text-emerald-600 sm:inline dark:text-emerald-400">{tx("freePreview")}</span>}
                            <span className="font-mono text-xs text-ink-muted" dir="ltr">{String(l.min).padStart(2, "0")}:00</span>
                          </li>
                        ))}
                      </ul>
                    </details>
                  </li>
                );
              })}
            </ol>
          </section>

          <section aria-label={tx("reqCert")} className="grid gap-4 md:grid-cols-2">
            <div className="reveal rounded-3xl border border-line bg-surface p-6 sm:p-7">
              <span className="tone-icon size-11 rounded-xl"><ListChecks className="size-5" aria-hidden="true" /></span>
              <h2 className="mt-4 text-lg font-extrabold text-ink">{tx("reqTitle")}</h2>
              <ul className="mt-4 space-y-3 text-ink-2">{c.requirements.map((r) => <li key={r} className="flex items-start gap-3"><Check className="mt-1 size-4 shrink-0 text-[rgb(var(--c))]" strokeWidth={3} aria-hidden="true" />{r}</li>)}</ul>
              <h3 className="mt-7 border-t border-line pt-5 text-sm font-extrabold text-ink">{tx("forYou")}</h3>
              <ul className="mt-3 flex flex-wrap gap-2">{(audience[c.level] || audience["مبتدئ"]).map((a) => <li key={a} className="tone-tag rounded-full px-3 py-1.5 text-xs font-bold">{a}</li>)}</ul>
            </div>

            <div className="reveal relative overflow-hidden rounded-3xl bg-night p-6 text-white sm:p-7" style={{ "--d": "90ms" }}>
              <div aria-hidden="true" className="absolute inset-0 bg-grid opacity-50 [--line:rgb(255_255_255/0.05)]" />
              <div aria-hidden="true" className="absolute -top-16 -right-16 size-56 rounded-full bg-[rgb(var(--c)/0.45)] blur-[70px]" />
              <div className="relative">
                <p className="text-xs font-bold text-slate-400">{tx("youGet")}</p>
                <h2 className="mt-1 text-lg font-extrabold">{tx("certTitle")}</h2>
                <div className="mt-5 rounded-2xl bg-gradient-to-br from-white/[0.1] to-white/[0.02] p-5 ring-1 ring-white/15 backdrop-blur" aria-hidden="true">
                  <div className="flex items-start justify-between">
                    <span className="font-mono text-[10px] tracking-[0.3em] text-slate-400" dir="ltr">CERTIFICATE</span>
                    <span className="grid size-10 place-items-center rounded-full bg-gradient-to-br from-amber-300 to-amber-500 text-slate-900 shadow-[0_0_24px_rgb(251_191_36/0.5)]"><BadgeCheck className="size-5" /></span>
                  </div>
                  <p className="mt-3 text-xl font-black">{tx("yourName")}</p>
                  <p className="mt-1 text-sm text-slate-300">{c.title}</p>
                  <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 font-mono text-[10px] text-slate-400" dir="ltr">
                    <span>skillora.dev/verify</span><span className="text-[rgb(var(--c))]">SK-XXXX-XX</span>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-7 text-slate-300">{tx("certText")}</p>
              </div>
            </div>
          </section>

          {ins && (
            <section id="instructor" aria-labelledby="ins-title" className="scroll-mt-40">
              <div className="reveal mb-8">
                <Eyebrow>{tx("learnWith")}</Eyebrow>
                <h2 className="text-[1.75rem] leading-tight font-black text-ink">{tx("instructor")}</h2>
              </div>
              <div className="reveal group/ins relative grid overflow-hidden rounded-[2rem] border border-line bg-surface md:grid-cols-[280px_1fr]">
                <div className="relative isolate flex min-h-[300px] flex-col justify-end overflow-hidden bg-night p-5 text-white">
                  <div aria-hidden="true" className="absolute inset-0 -z-10 bg-grid opacity-60 [--line:rgb(255_255_255/0.06)]" />
                  <div aria-hidden="true" className="absolute -top-16 -right-10 -z-10 size-64 animate-drift-a rounded-full bg-[rgb(var(--c)/0.6)] blur-[70px]" />
                  <div aria-hidden="true" className="absolute -bottom-20 -left-10 -z-10 size-52 animate-drift-b rounded-full bg-cyan-400/20 blur-[60px]" />
                  {ins.photo ? (
                    <img src={ins.photo} alt={ins.name} className="absolute inset-0 -z-10 size-full object-cover opacity-90 transition duration-700 group-hover/ins:scale-105" />
                  ) : (
                    <span aria-hidden="true" className="absolute inset-x-0 top-0 -z-10 bg-gradient-to-b from-white via-white/80 to-[rgb(var(--c))] bg-clip-text pt-6 pb-16 text-center text-[11rem] leading-[1.5] font-black text-transparent drop-shadow-[0_20px_50px_rgb(var(--c)/0.55)] transition duration-700 group-hover/ins:scale-110">
                      {ins.name.replace(/^(م\.|Eng\.)\s*/, "")[0]}
                    </span>
                  )}
                  <span className="absolute top-5 right-5 flex animate-float-y items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-xs font-bold ring-1 ring-white/15 backdrop-blur-md">
                    <Star className="size-3.5 fill-amber-400 text-amber-400" aria-hidden="true" />{ins.rating ?? "—"}
                  </span>
                  <span className="absolute bottom-32 left-5 flex animate-float-y items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-xs font-bold ring-1 ring-white/15 backdrop-blur-md [animation-delay:-3s]">
                    <Briefcase className="size-3.5 text-[rgb(var(--c))]" aria-hidden="true" />{tx("years", { n: ins.years })}
                  </span>
                  <div className="rounded-2xl bg-white/[0.07] p-4 ring-1 ring-white/10 backdrop-blur-md">
                    <p className="flex items-center gap-1.5 text-[11px] font-bold text-emerald-300"><BadgeCheck className="size-4" aria-hidden="true" />{tx("certified")}</p>
                    <p className="mt-1.5 font-mono text-xs text-slate-300" dir="ltr">{ins.title}</p>
                  </div>
                </div>

                <div className="flex min-w-0 flex-col p-6 sm:p-8">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <h3 id="ins-title" className="text-2xl font-black text-ink">
                      <Link href={`/instructors/${ins.slug}`} className="transition hover:text-[rgb(var(--c))]">{ins.name}</Link>
                    </h3>
                    <Button href={`/instructors/${ins.slug}`} variant="light" size="sm" arrow>{tx("fullProfile")}</Button>
                  </div>

                  <blockquote className="relative mt-5 rounded-2xl bg-surface-2/70 p-5 ps-12 leading-8 text-ink-2">
                    <Quote className="absolute top-4 right-4 size-5 text-[rgb(var(--c))]" aria-hidden="true" />
                    {ins.bio}
                  </blockquote>

                  <dl className="mt-6 grid grid-cols-3 divide-x divide-x-reverse divide-line rounded-2xl border border-line">
                    {[[`+${ins.students.toLocaleString("en-US")}`, tx("learnedWith")], [ins.rating, tx("avgRating")], [insCourses, insCourses === 1 ? tx("course1") : tx("courseN")]].map(([v, t]) => (
                      <div key={t} className="px-3 py-4 text-center">
                        <dd className="font-mono text-xl font-black text-ink" dir="ltr">{v}</dd>
                        <dt className="mt-1 text-[11px] text-ink-muted">{t}</dt>
                      </div>
                    ))}
                  </dl>

                  <ul className="mt-5 flex flex-wrap gap-2" aria-label={tx("skills")}>
                    {ins.skills.map((k) => <li key={k} className="tone-tag rounded-lg px-2.5 py-1 font-mono text-xs font-semibold" dir="ltr">{k}</li>)}
                  </ul>

                  {otherCourses.length > 0 && (
                    <div className="mt-6 border-t border-line pt-5">
                      <p className="text-xs font-bold text-ink-muted">{tx("moreBy")}</p>
                      <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                        {otherCourses.map((o) => (
                          <li key={o.slug} style={toneVar(o.tone)}>
                            <Link href={`/courses/${o.slug}`} className="group/oc flex items-center gap-3 rounded-2xl p-2 pe-3 ring-1 ring-line transition hover:bg-surface-2 hover:ring-[rgb(var(--c)/0.35)]">
                              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-night font-mono text-xs font-bold text-[rgb(var(--c))]" dir="ltr">{o.glyph}</span>
                              <span className="min-w-0 flex-1"><span className="block truncate text-sm font-bold text-ink">{o.title}</span><span className="text-[11px] text-ink-muted">{tx("levelLessons", { level: lv.has(o.level) ? lv(o.level) : o.level, n: o.lessons })}</span></span>
                              <ArrowLeft className="size-4 text-ink-muted transition group-hover/oc:-translate-x-1 group-hover/oc:text-[rgb(var(--c))]" aria-hidden="true" />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            </section>
          )}

          <section id="reviews" aria-labelledby="reviews-title" className="scroll-mt-40">
            <div className="reveal">
              <Eyebrow>{tx("fromStudents")}</Eyebrow>
              <h2 id="reviews-title" className="text-[1.75rem] leading-tight font-black text-ink">{tx("reviewsTitle")}</h2>
            </div>
            <div className="mt-8 grid gap-4 lg:grid-cols-[260px_1fr]">
              <div className="reveal relative overflow-hidden rounded-3xl border border-line bg-surface p-6 text-center lg:sticky lg:top-44 lg:self-start">
                <div aria-hidden="true" className="absolute -top-16 left-1/2 size-40 -translate-x-1/2 rounded-full bg-amber-400/20 blur-[50px]" />
                <p className="relative font-mono text-6xl font-black text-ink">{reviews.total ? c.rating : "—"}</p>
                <div className="relative mt-2 flex justify-center gap-0.5" aria-hidden="true">{[1, 2, 3, 4, 5].map((n) => <Star key={n} className={`size-5 ${n <= Math.round(c.rating) && reviews.total ? "fill-amber-400 text-amber-400" : "text-line"}`} />)}</div>
                <p className="relative mt-2 text-sm text-ink-muted">{reviews.total ? tx("fromTotal", { n: reviews.total }) : tx("noReviews")}</p>
                <ul className="relative mt-6 space-y-2" aria-label={tx("distribution")}>
                  {dist.map(([n, p]) => (
                    <li key={n} className="flex items-center gap-2 text-xs text-ink-muted">
                      <span className="flex w-6 items-center gap-0.5 font-mono">{n}<Star className="size-3 fill-current" aria-hidden="true" /></span>
                      <span className="h-2 flex-1 overflow-hidden rounded-full bg-surface-2"><span className="block h-full rounded-full bg-gradient-to-l from-amber-300 to-amber-500" style={{ width: `${p}%` }} /></span>
                      <span className="w-8 text-end font-mono" dir="ltr">{p}%</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {!reviews.items.length && (
                  <div className="reveal grid place-items-center rounded-3xl border border-dashed border-line p-10 text-center sm:col-span-2">
                    <MessageSquareQuote className="size-8 text-ink-muted" aria-hidden="true" />
                    <p className="mt-3 font-bold text-ink">{tx("reviewsEmpty")}</p>
                    <p className="mt-1 text-sm text-ink-muted">{tx("reviewsEmptyText")}</p>
                  </div>
                )}
                {reviews.items.map((t, i) => (
                  <figure key={`${t.name}-${t.date}`} className={`reveal relative flex flex-col rounded-3xl border border-line bg-surface p-6 transition duration-300 hover:-translate-y-1 hover:shadow-card ${i === 0 && t.body?.length > 120 ? "sm:col-span-2" : ""}`} style={{ "--d": `${(i % 4) * 90}ms` }}>
                    <Quote className="absolute top-5 left-5 size-8 text-[rgb(var(--c)/0.15)]" aria-hidden="true" />
                    <div role="img" className="flex gap-0.5" aria-label={tx("outOf5", { n: t.rating })}>{Array.from({ length: 5 }, (_, k) => <Star key={k} className={`size-4 ${k < t.rating ? "fill-amber-400 text-amber-400" : "text-line"}`} aria-hidden="true" />)}</div>
                    <blockquote className={`mt-3 flex-1 leading-8 text-ink-2 ${i === 0 ? "text-lg" : ""}`}>{t.body || tx("noComment")}</blockquote>
                    <figcaption className="mt-5 flex items-center gap-3 border-t border-line pt-4">
                      <span aria-hidden="true" className="tone-icon size-10 rounded-full text-sm font-black">{t.name[0]}</span>
                      <span><b className="block text-sm text-ink">{t.name}</b><span className="text-xs text-ink-muted">{new Date(t.date).toLocaleDateString(intlTag(locale), { month: "long", year: "numeric" })}</span></span>
                      <BadgeCheck className="ms-auto size-5 text-emerald-500" aria-label={tx("enrolledStudent")} />
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </section>

          <section id="faq" aria-labelledby="cfaq-title" className="scroll-mt-40">
            <div className="reveal">
              <Eyebrow>{tx("beforeEnroll")}</Eyebrow>
              <h2 id="cfaq-title" className="text-[1.75rem] leading-tight font-black text-ink">{tx("faqTitle")}</h2>
            </div>
            <div className="mt-8"><Accordion items={courseFaqs} /></div>
          </section>
        </div>
      </div>

      <section data-nav-dark aria-label={tx("startCourse")} className="relative isolate mx-auto mt-6 max-w-7xl px-5 pb-20">
        <div className="reveal relative overflow-hidden rounded-[2.5rem] bg-night px-6 py-12 text-white sm:px-12 sm:py-16">
          <div aria-hidden="true" className="absolute inset-0 bg-grid opacity-60 [--line:rgb(255_255_255/0.05)]" />
          <div aria-hidden="true" className="absolute -top-32 -right-20 size-[420px] animate-drift-a rounded-full bg-[rgb(var(--c)/0.45)] blur-[110px]" />
          <div aria-hidden="true" className="absolute -bottom-32 left-0 size-[320px] animate-drift-b rounded-full bg-cyan-400/15 blur-[100px]" />
          <span aria-hidden="true" className="pointer-events-none absolute top-1/2 left-10 hidden -translate-y-1/2 bg-gradient-to-br from-white/20 to-transparent bg-clip-text font-mono text-[11rem] leading-none font-black text-transparent select-none lg:block" dir="ltr">{c.glyph}</span>
          <div className="relative max-w-xl">
            <h2 className="text-title font-black text-balance">{tx("ctaTitle")}</h2>
            <p className="mt-4 text-lg leading-8 text-slate-300">{tx("ctaText")}</p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button href={`/checkout/${c.slug}`} size="lg" arrow>{tx("enrollFor", { price: egp(price) })}</Button>
              <Button href={`/learn/${c.slug}`} variant="dark" size="lg">{tx("tryFirst")}</Button>
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section aria-labelledby="related-title" className="border-t border-line bg-surface-2 py-20">
          <div className="mx-auto max-w-7xl px-5">
            <h2 id="related-title" className="text-2xl font-extrabold text-ink">{tx("related")}</h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((r, i) => <CourseCard key={r.slug} course={r} index={i} />)}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
