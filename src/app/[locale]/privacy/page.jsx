import { getTranslations, setRequestLocale } from "next-intl/server";
import LegalPage from "@/components/page/LegalPage";
import { pageMeta } from "@/lib/meta";

export const generateMetadata = ({ params }) => pageMeta(params, "LegalDocs.privacy", "/privacy");

export default async function Page({ params }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("LegalDocs.privacy");
  return <LegalPage path="/privacy" name={t("title")} title={t("title")} updated={t("updated")} intro={t("intro")} sections={t.raw("sections")} />;
}
