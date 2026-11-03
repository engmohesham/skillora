"use client";

import { useLocale, useTranslations } from "next-intl";
import { Languages } from "lucide-react";
import { Link, usePathname } from "@/i18n/navigation";

export default function LanguageSwitch({ className = "" }) {
  const t = useTranslations("Nav");
  const locale = useLocale();
  const pathname = usePathname();
  const other = locale === "ar" ? "en" : "ar";

  return (
    <Link href={pathname} locale={other} hrefLang={other} aria-label={t("languageLabel")} title={t("languageLabel")}
      className={`flex h-9 items-center gap-1.5 rounded-lg px-2.5 text-sm font-bold text-ink-2 ring-1 ring-line transition hover:bg-surface-2 hover:text-ink ${className}`}>
      <Languages className="size-4" aria-hidden="true" />
      <span lang={other}>{t("language")}</span>
    </Link>
  );
}
