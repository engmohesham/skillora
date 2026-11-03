import { Laptop, MessageCircle, Quote, Smartphone, Sparkles, Star, Wallet } from "lucide-react";
import Hero from "@/components/home/Hero";
import Ticker from "@/components/home/Ticker";
import Tracks from "@/components/home/Tracks";
import Features from "@/components/home/Features";
import CourseCard from "@/components/home/CourseCard";
import StudentApp from "@/components/home/StudentApp";
import Steps from "@/components/home/Steps";
import Faq from "@/components/home/Faq";
import SectionHeading, { Eyebrow } from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import JsonLd from "@/components/ui/JsonLd";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { homeContent } from "@/data/content";
import { getCourses } from "@/lib/catalog";
import { site } from "@/lib/site";
import { Link } from "@/i18n/navigation";

const courseList = (courses, t, locale) => ({
  "@context": "https://schema.org",
  "@type": "ItemList",
  itemListElement: courses.map((c, i) => ({
    "@type": "ListItem",
    position: i + 1,
    item: {
      "@type": "Course",
      name: c.title.replace(/‎/g, ""),
      url: `${site.url}${locale === "en" ? "/en" : ""}/courses/${c.slug}`,
      description: t("ldDescription", { title: c.title.replace(/‎/g, ""), lessons: c.lessons, hours: c.hours, level: c.level }),
      inLanguage: "ar",
      provider: { "@type": "EducationalOrganization", name: site.name, sameAs: site.url },
      offers: { "@type": "Offer", price: c.salePrice ?? c.price, priceCurrency: "EGP", category: "Paid", availability: "https://schema.org/InStock" },
      aggregateRating: { "@type": "AggregateRating", ratingValue: c.rating, reviewCount: c.reviews },
      hasCourseInstance: { "@type": "CourseInstance", courseMode: "Online", courseWorkload: `PT${c.hours}H` },
    },
  })),
});

export default async function Home({ params }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Home");
  const { stats, testimonials, trust } = homeContent(locale);
  const courses = await getCourses(locale);
  return (
    <>
      <JsonLd data={courseList(courses, t, locale)} />
      <Hero />
      <Ticker />

      <section id="tracks" aria-labelledby="tracks-title" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-28 lg:py-36">
        <SectionHeading id="tracks-title" eyebrow={t("tracksEyebrow")} title={t("tracksTitle")} text={t("tracksText")} />
        <Tracks />
      </section>

      <section id="features" aria-labelledby="features-title" className="mx-auto max-w-7xl scroll-mt-24 px-5 pb-28 lg:pb-36">
        <SectionHeading wide id="features-title" eyebrow={t("featuresEyebrow")} title={t("featuresTitle")} text={t("featuresText")} />
        <Features />
      </section>

      <section id="courses" aria-labelledby="courses-title" className="mx-auto max-w-7xl scroll-mt-24 px-5 pb-28 lg:pb-36">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading id="courses-title" eyebrow={t("coursesEyebrow")} title={t("coursesTitle")} text={t("coursesText")} />
          <Button href="/courses" variant="light" className="reveal">{t("allCourses")}</Button>
        </div>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {courses.map((c, i) => <CourseCard key={c.slug} course={c} index={i} />)}
        </div>
      </section>

      <section data-nav-dark aria-labelledby="app-title" className="relative overflow-hidden border-y border-white/[0.06] bg-night">
        <div aria-hidden="true" className="absolute inset-0 bg-grid opacity-40 [--line:rgb(255_255_255/0.035)]" />
        <div aria-hidden="true" className="absolute top-0 left-1/2 h-px w-2/3 -translate-x-1/2 bg-gradient-to-l from-transparent via-cyan-400/50 to-transparent" />
        <div aria-hidden="true" className="absolute -top-40 right-[-10%] size-[520px] animate-drift-a rounded-full bg-violet-600/15 blur-[120px]" />
        <div className="relative mx-auto max-w-7xl px-5 py-24 lg:py-32">
          <StudentApp />
        </div>
      </section>

      <section aria-labelledby="steps-title" className="bg-surface-2 py-28 lg:py-36">
        <div className="mx-auto max-w-7xl px-5">
          <SectionHeading center id="steps-title" eyebrow={t("stepsEyebrow")} title={t("stepsTitle")} />
          <Steps />
        </div>
      </section>

      <section aria-labelledby="trust-title" className="mx-auto max-w-7xl px-5 py-28 lg:py-36">
        <div className="reveal grid gap-10 rounded-3xl border border-line bg-surface p-7 shadow-card sm:p-10 lg:grid-cols-[1fr_1.4fr] lg:items-center">
          <div>
            <Eyebrow>{t("trustEyebrow")}</Eyebrow>
            <h2 id="trust-title" className="text-title font-extrabold text-ink">{t("trustTitle")}</h2>
            <p className="mt-4 leading-8 text-ink-muted">{t("trustText")}</p>
            <dl className="mt-8 grid grid-cols-2 gap-4">
              {stats.map((s) => (
                <div key={s.label} className="rounded-2xl bg-surface-2 p-4">
                  <dd className="text-2xl font-black text-gradient" dir="ltr">{s.value}</dd>
                  <dt className="mt-1 text-xs text-ink-muted">{s.label}</dt>
                </div>
              ))}
            </dl>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {trust.map((tr, i) => (
              <div key={tr.title} style={{ "--d": `${i * 80}ms` }} className="reveal rounded-2xl border border-line bg-surface-2 p-5">
                <Icon name={tr.icon} className="size-5 text-emerald-500" />
                <h3 className="mt-3 font-extrabold text-ink">{tr.title}</h3>
                <p className="mt-1.5 text-sm leading-6 text-ink-muted">{tr.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="reviews-title" className="mx-auto max-w-7xl px-5 pb-28 lg:pb-36">
        <SectionHeading center id="reviews-title" eyebrow={t("reviewsEyebrow")} title={t("reviewsTitle")} />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {testimonials.map((r, i) => (
            <figure key={r.name} style={{ "--d": `${i * 90}ms` }} className="reveal relative overflow-hidden rounded-2xl border border-line bg-surface p-7 transition duration-500 hover:-translate-y-1 hover:shadow-card">
              <Quote className="absolute -bottom-4 -end-3 size-24 text-blue-500/[0.07]" aria-hidden="true" />
              <div role="img" className="flex gap-0.5" aria-label={t("outOf5", { n: r.rating })}>
                {Array.from({ length: r.rating }).map((_, k) => <Star key={k} className="size-4 fill-amber-400 text-amber-400" aria-hidden="true" />)}
              </div>
              <blockquote className="mt-4 leading-8 text-ink-2">{r.text}</blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <span aria-hidden="true" className="grid size-10 place-items-center rounded-full bg-brand-gradient font-bold text-white">{r.name[0]}</span>
                <span><span className="block font-bold text-ink">{r.name}</span><span className="text-sm text-ink-muted">{r.role}</span></span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section id="faq" aria-labelledby="faq-title" className="mx-auto max-w-3xl scroll-mt-24 px-5 pb-28 lg:pb-36">
        <SectionHeading center id="faq-title" eyebrow={t("faqEyebrow")} title={t("faqTitle")} />
        <Faq />
        <p className="reveal mt-6 text-center text-sm text-ink-muted">
          {t("faqMore")} <Link href="/contact" className="font-bold text-blue-600 hover:underline dark:text-cyan-300">{t("faqContact")}</Link>
        </p>
      </section>

      <section aria-labelledby="cta-title" className="mx-auto max-w-6xl px-5 pb-32">
        <div className="reveal relative isolate overflow-hidden rounded-3xl border border-line bg-surface px-6 py-20 text-center shadow-float sm:px-16">
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-grid opacity-50 mask-fade-b" />
          <div aria-hidden="true" className="absolute -top-40 left-1/2 -z-10 size-[520px] -translate-x-1/2 animate-drift-a rounded-full bg-blue-500/15 blur-[110px]" />
          <Eyebrow><Sparkles className="size-3.5" />{t("ctaEyebrow")}</Eyebrow>
          <h2 id="cta-title" className="mx-auto max-w-2xl text-title font-black text-ink">{t("ctaTitle")}</h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-ink-muted">{t("ctaText")}</p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <Button href="/auth/register" size="lg" arrow>{t("ctaStart")}</Button>
            <Button href="/contact" variant="light" size="lg"><span className="flex items-center gap-2"><MessageCircle className="size-4" aria-hidden="true" />{t("ctaAdvisor")}</span></Button>
          </div>
          <ul className="mt-10 flex flex-wrap justify-center gap-x-8 gap-y-3 text-sm text-ink-muted">
            <li className="flex items-center gap-1.5"><Laptop className="size-4" aria-hidden="true" />{t("ctaOnline")}</li>
            <li className="flex items-center gap-1.5"><Wallet className="size-4" aria-hidden="true" />{t("ctaPay")}</li>
            <li className="flex items-center gap-1.5"><Smartphone className="size-4" aria-hidden="true" />{t("ctaMobile")}</li>
          </ul>
        </div>
      </section>
    </>
  );
}
