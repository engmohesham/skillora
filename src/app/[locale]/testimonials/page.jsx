import { Quote, Star } from "lucide-react";
import { Link } from "@/i18n/navigation";
import PageHero from "@/components/page/PageHero";
import Button from "@/components/ui/Button";
import { tones, toneVar } from "@/components/ui/tones";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { getCourses } from "@/lib/catalog";
import { pageMeta } from "@/lib/meta";
import { stats, testimonials } from "@/data/testimonials";

export const generateMetadata = ({ params }) => pageMeta(params, "Testimonials", "/testimonials");

export default async function TestimonialsPage({ params }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Testimonials");
  const courses = Object.fromEntries((await getCourses(locale)).map((c) => [c.slug, c]));
  const toneKeys = Object.keys(tones);

  return (
    <>
      <PageHero center crumbs={[{ name: t("crumb"), href: "/testimonials" }]} eyebrow={t("eyebrow")} title={t("heading")} text={t("intro")} />

      <section className="mx-auto max-w-5xl px-5">
        <dl className="reveal grid grid-cols-2 gap-px overflow-hidden rounded-3xl bg-line ring-1 ring-line lg:grid-cols-4">
          {[[stats.rating, t("avg")], [stats.reviews, t("reviews")], [stats.students, t("students")], [stats.recommend, t("recommend")]].map(([v, k]) => (
            <div key={k} className="bg-surface p-7 text-center">
              <dd className="text-3xl font-black text-gradient" dir="ltr">{v}</dd>
              <dt className="mt-1 text-sm text-ink-muted">{k}</dt>
            </div>
          ))}
        </dl>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20">
        <div className="columns-1 gap-5 sm:columns-2 lg:columns-3">
          {testimonials.map((r, i) => {
            const c = courses[r.course];
            const tone = c?.tone ?? toneKeys[i % toneKeys.length];
            const name = r.name[locale] ?? r.name.en;
            return (
              <figure key={i} style={{ ...toneVar(tone), "--d": `${(i % 3) * 80}ms` }} className="reveal tone-card mb-5 break-inside-avoid rounded-3xl p-7">
                <Quote className="tone-ghost -top-4 -end-3 size-24" aria-hidden="true" />
                <div className="flex gap-0.5 text-amber-400" aria-label={`${r.rating}/5`}>
                  {Array.from({ length: r.rating }, (_, k) => <Star key={k} className="size-4 fill-current" aria-hidden="true" />)}
                </div>
                <blockquote className="mt-4 leading-8 text-ink-2">“{r[locale] ?? r.en}”</blockquote>
                <figcaption className="mt-6 flex items-center gap-3">
                  <span className="tone-icon grid size-11 place-items-center rounded-full text-lg font-black">{name.trim()[0]}</span>
                  <span className="min-w-0">
                    <b className="block text-ink">{name}</b>
                    <span className="block truncate text-xs text-ink-muted">
                      {r.role[locale] ?? r.role.en}
                      {c && <> · {t("on")} <Link href={`/courses/${c.slug}`} className="font-bold text-[rgb(var(--c))] hover:underline">{c.title}</Link></>}
                    </span>
                  </span>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 pb-28 text-center">
        <h2 className="text-title font-black text-ink">{t("cta")}</h2>
        <p className="mt-3 text-ink-muted">{t("ctaText")}</p>
        <Button href="/courses" arrow className="mt-7">{t("cta")}</Button>
      </section>
    </>
  );
}
