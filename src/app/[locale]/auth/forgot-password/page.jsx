import { Suspense } from "react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { AuthTitle } from "@/components/page/AuthShell";
import PasswordForm from "@/components/page/PasswordForm";

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Auth.pages.forgot" });
  return { title: t("meta"), robots: { index: false, follow: true } };
}

export default async function Page({ params }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Auth.pages.forgot");
  return (
    <>
      <AuthTitle title={t("title")} text={t("text")} />
      <Suspense><PasswordForm mode="forgot" /></Suspense>
    </>
  );
}
