import { getTranslations, setRequestLocale } from "next-intl/server";
import { BadgeCheck, CircleAlert } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { AuthTitle } from "@/components/page/AuthShell";
import Button from "@/components/ui/Button";

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Auth.pages.verified" });
  return { title: t("meta"), robots: { index: false, follow: false } };
}

export default async function VerifiedPage({ params, searchParams }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Auth.pages.verified");
  const ok = (await searchParams).status === "ok";
  return (
    <>
      <AuthTitle title={ok ? t("okTitle") : t("badTitle")} text={ok ? t("okText") : t("badText")} />
      <div className="flex flex-col items-center gap-6 py-4 text-center">
        <span className={`grid size-20 place-items-center rounded-3xl ${ok ? "bg-emerald-500/10 text-emerald-500" : "bg-rose-500/10 text-rose-500"}`}>
          {ok ? <BadgeCheck className="size-10" aria-hidden="true" /> : <CircleAlert className="size-10" aria-hidden="true" />}
        </span>
        {ok ? <Button href="/courses" arrow>{t("browse")}</Button> : <p className="text-sm text-ink-muted">{t("askNew")}<Link href="/auth/login" className="font-bold text-blue-600 hover:underline dark:text-cyan-300">{t("login")}</Link></p>}
      </div>
    </>
  );
}
