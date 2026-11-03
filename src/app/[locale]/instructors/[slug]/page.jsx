import { notFound } from "next/navigation";
import { Briefcase, Star, Users } from "lucide-react";
import Breadcrumbs from "@/components/page/Breadcrumbs";
import CourseCard from "@/components/home/CourseCard";
import JsonLd from "@/components/ui/JsonLd";
import { toneVar } from "@/components/ui/tones";
import { getInstructor, getInstructors } from "@/lib/catalog";
import { site } from "@/lib/site";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { localized } from "@/lib/meta";

export async function generateStaticParams() {
  return (await getInstructors()).map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }) {
  const { slug, locale } = await params;
  const ins = await getInstructor(slug, locale);
  if (!ins) return {};
  return { title: `${ins.name} — ${ins.title}`, description: ins.bio, alternates: localized(locale, `/instructors/${ins.slug}`) };
}

export default async function InstructorPage({ params }) {
  const { slug, locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Instructors");
  const ins = await getInstructor(slug, locale);
  if (!ins) notFound();
  const list = ins.courses ?? [];

  const schema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: ins.name,
    jobTitle: ins.title,
    description: ins.bio,
    knowsAbout: ins.skills,
    worksFor: { "@type": "EducationalOrganization", name: site.name, url: site.url },
    url: `${site.url}${locale === "en" ? "/en" : ""}/instructors/${ins.slug}`,
  };

  return (
    <div style={toneVar(ins.tone)}>
      <JsonLd data={schema} />
      <section className="relative isolate overflow-hidden pt-32 pb-16 lg:pt-40">
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-grid mask-fade-b opacity-60" />
        <div aria-hidden="true" className="absolute -top-40 right-[-10%] -z-10 size-[520px] animate-drift-a rounded-full bg-[rgb(var(--c)/0.2)] blur-[120px]" />
        <div className="mx-auto max-w-7xl px-5">
          <Breadcrumbs items={[{ name: t("title"), href: "/instructors" }, { name: ins.name, href: `/instructors/${ins.slug}` }]} />
          <div className="flex flex-wrap items-center gap-8">
            <span className="tone-icon grid size-28 shrink-0 place-items-center rounded-[2rem] text-5xl font-black">{ins.name.replace(/^(م\.|Eng\.)\s*/, "")[0]}</span>
            <div className="min-w-0 flex-1">
              <h1 className="text-title font-black text-ink">{ins.name}</h1>
              <p className="mt-1 text-lg text-ink-muted" dir="auto">{ins.title}</p>
              <ul className="mt-5 flex flex-wrap gap-3 text-sm">
                <li className="flex items-center gap-1.5 rounded-xl bg-surface px-3 py-2 ring-1 ring-line"><Briefcase className="size-4 text-[rgb(var(--c))]" aria-hidden="true" /><b className="text-ink">{ins.years}</b> {t("years")}</li>
                <li className="flex items-center gap-1.5 rounded-xl bg-surface px-3 py-2 ring-1 ring-line"><Users className="size-4 text-[rgb(var(--c))]" aria-hidden="true" /><b className="text-ink">+{ins.students.toLocaleString("en-US")}</b> {t("students")}</li>
                <li className="flex items-center gap-1.5 rounded-xl bg-surface px-3 py-2 ring-1 ring-line"><Star className="size-4 fill-amber-400 text-amber-400" aria-hidden="true" /><b className="text-ink">{ins.rating ?? "—"}</b> {t("rating")}</li>
              </ul>
            </div>
          </div>
          <div className="mt-10 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
            <div className="rounded-3xl border border-line bg-surface p-6 sm:p-8">
              <h2 className="text-lg font-extrabold text-ink">{t("about")}</h2>
              <p className="mt-3 text-lg leading-9 text-ink-2">{ins.bio}</p>
            </div>
            <div className="rounded-3xl border border-line bg-surface p-6 sm:p-8">
              <h2 className="text-lg font-extrabold text-ink">{t("teaches")}</h2>
              <ul className="mt-4 flex flex-wrap gap-2" dir="ltr">
                {ins.skills.map((s) => <li key={s} className="tone-tag rounded-lg px-3 py-1.5 text-sm font-bold">{s}</li>)}
              </ul>
            </div>
          </div>
        </div>
      </section>
      {list.length > 0 && (
        <section aria-labelledby="ic-title" className="mx-auto max-w-7xl px-5 pb-28">
          <h2 id="ic-title" className="text-2xl font-extrabold text-ink">{t("coursesBy", { name: ins.name })}</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((c, i) => <CourseCard key={c.slug} course={c} index={i} />)}
          </div>
        </section>
      )}
    </div>
  );
}
