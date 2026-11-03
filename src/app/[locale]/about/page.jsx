import { Code2, HeartHandshake, MessageCircleQuestion, Target } from "lucide-react";
import PageHero from "@/components/page/PageHero";
import Button from "@/components/ui/Button";
import { toneVar } from "@/components/ui/tones";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { homeContent } from "@/data/content";
import { pageMeta } from "@/lib/meta";

export const generateMetadata = ({ params }) => pageMeta(params, "About", "/about");

const valueList = (t) => [
  { icon: Code2, tone: "brand", title: t("v1Title"), text: t("v1Text") },
  { icon: MessageCircleQuestion, tone: "violet", title: t("v2Title"), text: t("v2Text") },
  { icon: Target, tone: "emerald", title: t("v3Title"), text: t("v3Text") },
  { icon: HeartHandshake, tone: "amber", title: t("v4Title"), text: t("v4Text") },
];

export default async function AboutPage({ params }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("About");
  const { stats } = homeContent(locale);
  const values = valueList(t);
  return (
    <>
      <PageHero crumbs={[{ name: t("crumb"), href: "/about" }]} eyebrow={t("eyebrow")} title={t("heading")}
        text={t("intro")} />

      <section aria-label={t("statsLabel")} className="mx-auto max-w-7xl px-5">
        <dl className="reveal grid grid-cols-2 gap-px overflow-hidden rounded-3xl bg-line ring-1 ring-line lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="bg-surface p-8 text-center">
              <dd className="text-4xl font-black text-gradient" dir="ltr">{s.value}</dd>
              <dt className="mt-2 text-sm text-ink-muted">{s.label}</dt>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="values-title" className="mx-auto max-w-7xl px-5 py-24">
        <h2 id="values-title" className="text-title font-extrabold text-ink">{t("believe")}</h2>
        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {values.map((v, i) => (
            <div key={v.title} style={{ ...toneVar(v.tone), "--d": `${i * 80}ms` }} className="reveal tone-card rounded-3xl p-7">
              <v.icon className="tone-ghost -bottom-6 -left-4 size-32" aria-hidden="true" />
              <span className="tone-icon grid size-12 place-items-center rounded-xl"><v.icon className="size-6" aria-hidden="true" /></span>
              <h3 className="mt-5 text-xl font-extrabold text-ink">{v.title}</h3>
              <p className="mt-2 leading-8 text-ink-muted">{v.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 pb-28 text-center">
        <h2 className="text-2xl font-extrabold text-ink">{t("ctaTitle")}</h2>
        <p className="mt-2 text-ink-muted">{t("ctaText")}</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Button href="/courses" arrow>{t("seeCourses")}</Button>
          <Button href="/instructors" variant="light">{t("meet")}</Button>
        </div>
      </section>
    </>
  );
}
