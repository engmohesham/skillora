import PageHero from "@/components/page/PageHero";
import FaqBrowser from "@/components/pages/FaqBrowser";
import Button from "@/components/ui/Button";
import JsonLd from "@/components/ui/JsonLd";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { pageMeta } from "@/lib/meta";

export const generateMetadata = ({ params }) => pageMeta(params, "Faq", "/faq");

export default async function FaqPage({ params }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Faq");
  const items = t.raw("items");
  const cats = Object.keys(items).map((id) => ({ id, label: t(`cats.${id}`), items: items[id].map(([q, a]) => ({ q, a })) }));
  const all = cats.flatMap((c) => c.items);

  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: all.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }} />
      <PageHero center crumbs={[{ name: t("crumb"), href: "/faq" }]} eyebrow={t("eyebrow")} title={t("heading")} text={t("intro")} />
      <section className="mx-auto max-w-4xl px-5 pb-16">
        <FaqBrowser cats={cats} labels={{ search: t("search"), empty: t("empty"), all: t("all") }} />
      </section>
      <section className="mx-auto max-w-4xl px-5 pb-28">
        <div className="relative isolate flex flex-col items-center gap-5 overflow-hidden rounded-[2rem] bg-night p-10 text-center text-white sm:flex-row sm:text-start" data-theme="dark">
          <div aria-hidden="true" className="absolute -top-20 -end-10 -z-10 size-64 rounded-full bg-blue-500/40 blur-[90px]" />
          <div className="flex-1">
            <h2 className="text-2xl font-black">{t("stillTitle")}</h2>
            <p className="mt-2 text-slate-300">{t("stillText")}</p>
          </div>
          <Button href="/contact" variant="dark" arrow>{t("stillCta")}</Button>
        </div>
      </section>
    </>
  );
}
