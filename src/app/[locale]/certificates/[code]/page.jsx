import { Suspense } from "react";
import CertificateResult from "@/components/page/CertificateResult";
import Breadcrumbs from "@/components/page/Breadcrumbs";
import { getTranslations, setRequestLocale } from "next-intl/server";

// Certificates carry personal names, so they're reachable by link but kept out of search results.
export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Certificates" });
  return { title: t("resultTitle"), robots: { index: false, follow: false } };
}

export default async function CertificatePage({ params }) {
  const { code, locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Certificates");
  return (
    <section className="relative isolate overflow-hidden pt-32 pb-28 lg:pt-40 print:pt-6">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-grid mask-fade-b opacity-60 print:hidden" />
      <div className="mx-auto max-w-2xl px-5">
        <div className="print:hidden"><Breadcrumbs items={[{ name: t("title"), href: "/certificates" }, { name: decodeURIComponent(code), href: `/certificates/${code}` }]} /></div>
        <Suspense><CertificateResult code={decodeURIComponent(code)} locale={locale} /></Suspense>
      </div>
    </section>
  );
}
