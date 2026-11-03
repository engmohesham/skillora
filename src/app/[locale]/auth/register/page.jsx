import { getTranslations, setRequestLocale } from "next-intl/server";
import { AuthTitle } from "@/components/page/AuthShell";
import AuthForm from "@/components/page/AuthForm";

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Auth.pages.register" });
  return { title: t("meta"), robots: { index: false, follow: true } };
}

export default async function Page({ params }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Auth.pages.register");
  return (
    <>
      <AuthTitle title={t("title")} text={t("text")} />
      <AuthForm mode="register" />
    </>
  );
}
