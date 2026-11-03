import { getTranslations, setRequestLocale } from "next-intl/server";
import ComingSoon from "@/components/pages/ComingSoon";

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Soon" });
  return { title: t("title"), description: t("description"), robots: { index: false } };
}

export default async function ComingSoonPage({ params }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <ComingSoon />;
}
