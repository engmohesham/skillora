import { Link } from "@/i18n/navigation";
import { notFound } from "next/navigation";
import { Check, Clock, Target } from "lucide-react";
import Breadcrumbs from "@/components/page/Breadcrumbs";
import CourseCard from "@/components/home/CourseCard";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import JsonLd from "@/components/ui/JsonLd";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { toneVar } from "@/components/ui/tones";
import { getTrack, getTracks } from "@/lib/catalog";
import { site } from "@/lib/site";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { localized } from "@/lib/meta";

const plain = (s) => s.replace(/‎/g, "");

export async function generateStaticParams() {
  return (await getTracks()).map((t) => ({ slug: t.id }));
}

export async function generateMetadata({ params }) {
  const { slug, locale } = await params;
  const t = await getTrack(slug, locale);
  if (!t) return {};
  return {
    title: `${t.badge}: ${t.heading}`,
    description: `${t.lead} ${t.note}`,
    alternates: localized(locale, `/tracks/${t.id}`),
    openGraph: { url: localized(locale, `/tracks/${t.id}`).canonical, title: `${t.badge} | ${site.name}` },
  };
}

export default async function TrackPage({ params }) {
  const { slug, locale } = await params;
  setRequestLocale(locale);
  const tr = await getTranslations("Track");
  const t = await getTrack(slug, locale);
  if (!t) notFound();

  const tracks = await getTracks(locale);
  const hours = t.courses.reduce((h, c) => h + c.hours, 0);
  const schema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: t.badge,
    description: t.heading,
    itemListOrder: "https://schema.org/ItemListOrderAscending",
    itemListElement: t.courses.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: plain(c.title), url: `${site.url}/courses/${c.slug}` })),
  };

  return (
    <div style={toneVar(t.tone)}>
      <JsonLd data={schema} />
      <section className="relative isolate overflow-hidden pt-32 pb-16 lg:pt-40 lg:pb-24">
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-grid mask-fade-b opacity-60" />
        <div aria-hidden="true" className="absolute -top-40 right-[-10%] -z-10 size-[520px] animate-drift-a rounded-full bg-[rgb(var(--c)/0.22)] blur-[120px]" />
        <Icon name={t.icon} aria-hidden="true" className="absolute -bottom-16 left-[5%] -z-10 size-[420px] text-[rgb(var(--c))] opacity-[0.06]" />
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <Breadcrumbs items={[{ name: tr("crumb"), href: "/#tracks" }, { name: t.badge, href: `/tracks/${t.id}` }]} />
            <span className="tone-tag inline-flex items-center gap-2 rounded-md px-3 py-1.5 text-xs font-bold"><Icon name={t.icon} className="size-4" />{t.title}</span>
            <h1 className="mt-5 text-title font-black text-balance text-ink lg:text-[3rem] lg:leading-[1.35]">{t.heading}</h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-ink-muted">{t.lead} {t.note}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/auth/register" size="lg" arrow>{tr("start")}</Button>
              <Button href="/contact" variant="light" size="lg">{tr("advisor")}</Button>
            </div>
          </div>
          <dl className="grid grid-cols-2 gap-4">
            {[
              [t.stat, t.statLabel],
              [String(t.courses.length), tr("statCourses")],
              [String(hours), tr("statHours")],
              [t.learn.length + "+", tr("statSkills")],
            ].map(([v, l], i) => (
              <div key={l} className="tone-card rounded-3xl p-6" style={toneVar(t.tone)}>
                <dd className="text-4xl font-black text-[rgb(var(--c))]" dir="ltr">{v}</dd>
                <dt className="mt-2 text-sm leading-6 text-ink-muted">{l}</dt>
                {i === 0 && <Target className="tone-ghost -bottom-4 -left-4 size-24" aria-hidden="true" />}
                {i === 2 && <Clock className="tone-ghost -bottom-4 -left-4 size-24" aria-hidden="true" />}
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section aria-labelledby="path-title" className="mx-auto max-w-7xl px-5 pb-24">
        <Eyebrow>{tr("planEyebrow")}</Eyebrow>
        <h2 id="path-title" className="text-title font-extrabold text-ink">{tr("planTitle")}</h2>
        <ol className="relative mt-12 space-y-6 before:absolute before:inset-y-6 before:right-[27px] before:w-0.5 before:bg-gradient-to-b before:from-[rgb(var(--c))] before:to-transparent">
          {t.learn.map((step, i) => (
            <li key={step} className="reveal relative flex items-center gap-6" style={{ "--d": `${i * 90}ms` }}>
              <span className="tone-icon z-10 grid size-14 shrink-0 place-items-center rounded-2xl text-lg font-black">{i + 1}</span>
              <div className="flex-1 rounded-2xl border border-line bg-surface p-5">
                <p className="flex items-center gap-2 font-bold text-ink"><Check className="size-4 text-[rgb(var(--c))]" aria-hidden="true" />{step}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {t.courses.length > 0 && (
        <section aria-labelledby="tc-title" className="border-t border-line bg-surface-2 py-20">
          <div className="mx-auto max-w-7xl px-5">
            <h2 id="tc-title" className="text-2xl font-extrabold text-ink">{tr("courses")}</h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {t.courses.map((c, i) => <CourseCard key={c.slug} course={c} index={i} />)}
            </div>
          </div>
        </section>
      )}

      <section className="mx-auto max-w-7xl px-5 py-20">
        <h2 className="mb-6 text-xl font-extrabold text-ink">{tr("others")}</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {tracks.filter((x) => x.id !== t.id).map((x) => (
            <Link key={x.id} href={`/tracks/${x.id}`} style={toneVar(x.tone)} className="tone-card flex items-center gap-3 rounded-2xl p-4">
              <span className="tone-icon grid size-10 shrink-0 place-items-center rounded-xl"><Icon name={x.icon} className="size-5" /></span>
              <span><span className="block font-bold text-ink">{x.title}</span><span className="text-xs text-ink-muted">{x.badge}</span></span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
