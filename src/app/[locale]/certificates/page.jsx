import { getTranslations, setRequestLocale } from "next-intl/server";
import PageHero from "@/components/page/PageHero";
import CertificateLookup from "@/components/page/CertificateLookup";
import { pageMeta } from "@/lib/meta";

export const generateMetadata = ({ params }) => pageMeta(params, "Certificates", "/certificates");

export default async function CertificatesPage({ params }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Certificates");
  return (
    <PageHero center crumbs={[{ name: t("title"), href: "/certificates" }]} eyebrow={t("eyebrow")} title={t("heading")} text={t("text")}>
      <CertificateLookup />
    </PageHero>
  );
}
