import { ShieldCheck } from "lucide-react";
import PageHero from "@/components/page/PageHero";
import PricingPlans from "@/components/pages/PricingPlans";
import Button from "@/components/ui/Button";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { pageMeta } from "@/lib/meta";

export const generateMetadata = ({ params }) => pageMeta(params, "Pricing", "/pricing");

export default async function PricingPage({ params }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Pricing");
  const faq = await getTranslations("Faq");
  const plans = t.raw("plans");
  const rows = t.raw("rows");

  return (
    <>
      <PageHero center crumbs={[{ name: t("crumb"), href: "/pricing" }]} eyebrow={t("eyebrow")} title={t("heading")} text={t("intro")} />

      <section className="mx-auto max-w-7xl px-5">
        <PricingPlans
          plans={plans}
          labels={{ monthly: t("monthly"), yearly: t("yearly"), save: t("save"), perMonth: t("perMonth"), perYear: t("perYear"), once: t("once"), popular: t("popular"), currency: t("currency") }}
        />
      </section>

      <section aria-labelledby="compare" className="mx-auto max-w-5xl px-5 py-24">
        <h2 id="compare" className="text-center text-title font-extrabold text-ink">{t("compare")}</h2>
        <div className="mt-10 overflow-x-auto rounded-3xl bg-surface shadow-card ring-1 ring-line">
          <table className="w-full min-w-[560px] text-sm">
            <thead>
              <tr className="border-b border-line text-ink">
                <th className="p-5 text-start font-bold">{t("feature")}</th>
                {Object.values(plans).map((p) => <th key={p.name} className="p-5 text-center font-bold">{p.name}</th>)}
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {rows.map(([label, ...cells]) => (
                <tr key={label}>
                  <td className="p-5 text-ink-2">{label}</td>
                  {cells.map((c, i) => <td key={i} className={`p-5 text-center ${c === "✓" ? "font-black text-emerald-500" : c === "—" ? "text-ink-muted" : "font-semibold text-ink"}`}>{c}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-10 flex flex-col items-center gap-4 rounded-3xl bg-emerald-500/[0.07] p-6 text-center ring-1 ring-emerald-500/25 sm:flex-row sm:text-start">
          <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-emerald-500 text-white"><ShieldCheck className="size-6" aria-hidden="true" /></span>
          <div className="flex-1">
            <p className="font-extrabold text-ink">{t("guarantee")}</p>
            <p className="mt-1 text-sm text-ink-muted">{t("guaranteeText")}</p>
          </div>
          <Button href="/faq" variant="light" size="sm">{t("faqCta")}</Button>
        </div>
      </section>

      <section aria-labelledby="pay-faq" className="mx-auto max-w-3xl px-5 pb-28">
        <h2 id="pay-faq" className="text-center text-2xl font-black text-ink">{t("faqTitle")}</h2>
        <dl className="mt-8 space-y-3">
          {faq.raw("items").payments.map(([q, a]) => (
            <div key={q} className="rounded-2xl bg-surface p-5 ring-1 ring-line">
              <dt className="font-bold text-ink">{q}</dt>
              <dd className="mt-2 leading-7 text-ink-muted">{a}</dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  );
}
