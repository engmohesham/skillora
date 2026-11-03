import { BadgePercent, Clapperboard, LayoutDashboard, Users } from "lucide-react";
import PageHero from "@/components/page/PageHero";
import TeachForm from "@/components/pages/TeachForm";
import Button from "@/components/ui/Button";
import { toneVar } from "@/components/ui/tones";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { pageMeta } from "@/lib/meta";

export const generateMetadata = ({ params }) => pageMeta(params, "Teach", "/teach");

const ICONS = [[BadgePercent, "emerald"], [Clapperboard, "violet"], [Users, "brand"], [LayoutDashboard, "amber"]];

export default async function TeachPage({ params }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Teach");

  return (
    <>
      <PageHero crumbs={[{ name: t("crumb"), href: "/teach" }]} eyebrow={t("eyebrow")} title={t("heading")} text={t("intro")}>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button href="#apply" arrow>{t("apply")}</Button>
          <Button href="#how" variant="light">{t("how")}</Button>
        </div>
        <dl className="mt-12 grid max-w-2xl grid-cols-3 gap-4">
          {t.raw("stats").map(([v, k]) => (
            <div key={k}>
              <dd className="text-3xl font-black text-gradient" dir="ltr">{v}</dd>
              <dt className="mt-1 text-sm text-ink-muted">{k}</dt>
            </div>
          ))}
        </dl>
      </PageHero>

      <section className="mx-auto grid max-w-7xl gap-5 px-5 sm:grid-cols-2 lg:grid-cols-4">
        {t.raw("perks").map(([title, text], i) => {
          const [Icon, tone] = ICONS[i];
          return (
            <div key={title} style={{ ...toneVar(tone), "--d": `${i * 80}ms` }} className="reveal tone-card rounded-3xl p-7">
              <Icon className="tone-ghost -bottom-6 -end-4 size-28" aria-hidden="true" />
              <span className="tone-icon grid size-12 place-items-center rounded-xl"><Icon className="size-6" aria-hidden="true" /></span>
              <h2 className="mt-5 text-lg font-extrabold text-ink">{title}</h2>
              <p className="mt-2 text-sm leading-7 text-ink-muted">{text}</p>
            </div>
          );
        })}
      </section>

      <section id="how" className="scroll-mt-28 mx-auto max-w-7xl px-5 py-24">
        <h2 className="text-title font-extrabold text-ink">{t("how")}</h2>
        <ol className="relative mt-10 grid gap-5 md:grid-cols-4">
          <div aria-hidden="true" className="absolute inset-x-8 top-7 hidden h-px bg-gradient-to-l from-blue-500 via-cyan-400 to-transparent md:block" />
          {t.raw("steps").map(([title, text], i) => (
            <li key={title} className="reveal relative" style={{ "--d": `${i * 90}ms` }}>
              <span className="relative grid size-14 place-items-center rounded-2xl bg-brand-gradient text-xl font-black text-white shadow-glow" dir="ltr">{i + 1}</span>
              <h3 className="mt-5 text-lg font-extrabold text-ink">{title}</h3>
              <p className="mt-2 text-sm leading-7 text-ink-muted">{text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="apply" className="scroll-mt-28 mx-auto max-w-3xl px-5 pb-28">
        <TeachForm />
      </section>
    </>
  );
}
