import { Link } from "@/i18n/navigation";
import { Plus } from "lucide-react";
import Breadcrumbs from "@/components/page/Breadcrumbs";
import JsonLd from "@/components/ui/JsonLd";
import ContactForm from "@/components/contact/ContactForm";
import ContactChannels from "@/components/contact/ContactChannels";
import { QuickActions, SupportPill } from "@/components/contact/ContactBits";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { pageMeta } from "@/lib/meta";

export const generateMetadata = ({ params }) => pageMeta(params, "Contact", "/contact");

const statList = (t) => [
  ["24", t("hourUnit"), t("maxReply")],
  ["6", t("dayUnit"), t("supportDays")],
  ["24/7", "", t("assistant")],
];

const faqList = (t) => [
  { q: t("f1q"), a: t("f1a") },
  { q: t("f2q"), a: t("f2a"), link: ["/refund-policy", t("f2link")] },
  { q: t("f3q"), a: t("f3a"), link: ["/certificates", t("f3link")] },
  { q: t("f4q"), a: t("f4a") },
];

export default async function ContactPage({ params }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Contact");
  const stats = statList(t);
  const faqs = faqList(t);
  const schema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: t("schemaName"),
    mainEntity: { "@type": "Organization", name: "Skillora Academy", email: "hello@skillora.dev", contactPoint: { "@type": "ContactPoint", contactType: "customer support", email: "hello@skillora.dev", availableLanguage: ["ar", "en"], hoursAvailable: { "@type": "OpeningHoursSpecification", dayOfWeek: ["Saturday", "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"], opens: "10:00", closes: "20:00" } } },
  };

  return (
    <>
      <JsonLd data={schema} />
      <section data-nav-dark data-theme="dark" className="relative isolate overflow-hidden bg-night pt-32 pb-40 text-white lg:pt-40 lg:pb-48">
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-grid opacity-60 [--line:rgb(255_255_255/0.05)]" />
        <div aria-hidden="true" className="absolute -top-40 right-[-10%] -z-10 size-[520px] animate-drift-a rounded-full bg-blue-600/35 blur-[120px]" />
        <div aria-hidden="true" className="absolute bottom-0 left-[10%] -z-10 size-[360px] animate-drift-b rounded-full bg-cyan-400/15 blur-[110px]" />
        <div className="mx-auto grid max-w-7xl items-end gap-12 px-5 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
          <div>
            <Breadcrumbs items={[{ name: t("crumb"), href: "/contact" }]} dark />
            <SupportPill />
            <h1 className="max-w-2xl text-[2.25rem] leading-[1.35] font-black text-balance sm:text-5xl sm:leading-[1.3] lg:text-[3.4rem]">
              {t("heading1")} <span className="text-gradient">{t("heading2")}</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-slate-400">{t("intro")}</p>
            <QuickActions />
          </div>
          <div>
          <div aria-hidden="true" className="relative mx-auto mb-8 hidden size-64 lg:block">
            {[0, 1.2, 2.4].map((d) => <span key={d} className="ct-ping absolute inset-0 rounded-full ring-1 ring-cyan-300/40" style={{ animationDelay: `${d}s` }} />)}
            <span className="absolute inset-[38%] grid place-items-center rounded-full bg-brand-gradient font-mono text-2xl font-bold shadow-glow" dir="ltr">@</span>
          </div>
          <dl className="grid grid-cols-3 gap-3 lg:mb-1">
            {stats.map(([n, u, l]) => (
              <div key={l} className="rounded-2xl bg-white/[0.04] p-4 ring-1 ring-white/10 backdrop-blur">
                <dt className="sr-only">{l}</dt>
                <dd>
                  <span className="block font-mono text-2xl font-bold sm:text-3xl" dir="ltr">{n}<span className="ms-1 font-sans text-sm text-slate-400">{u}</span></span>
                  <span className="mt-1 block text-xs text-slate-400">{l}</span>
                </dd>
              </div>
            ))}
          </dl>
          </div>
        </div>
      </section>

      <section className="relative z-10 mx-auto -mt-28 grid scroll-mt-24 max-w-7xl gap-6 px-4 pb-24 sm:px-5 lg:-mt-32 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <ContactForm />
        <ContactChannels />
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-28">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
          <div>
            <p className="text-sm font-bold text-blue-600 dark:text-cyan-300">{t("faqEyebrow")}</p>
            <h2 className="mt-2 text-3xl leading-[1.4] font-black text-ink">{t("faqTitle")}</h2>
            <p className="mt-3 leading-8 text-ink-muted">{t("faqText")}</p>
          </div>
          <div className="grid content-start gap-3">
            {faqs.map((f) => (
              <details key={f.q} name="contact-faq" className="group rounded-2xl bg-surface ring-1 ring-line transition open:shadow-card open:ring-blue-500/30">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 leading-8 font-bold text-ink [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-surface-2 text-ink-muted transition duration-300 group-open:rotate-45 group-open:bg-blue-600 group-open:text-white"><Plus className="size-4" aria-hidden="true" /></span>
                </summary>
                <p className="px-5 pb-5 leading-8 text-ink-muted">
                  {f.a}
                  {f.link && <> <Link href={f.link[0]} className="font-bold text-blue-600 underline-offset-4 hover:underline dark:text-cyan-300">{f.link[1]} <span className="inline-block ltr:-scale-x-100">←</span></Link></>}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
