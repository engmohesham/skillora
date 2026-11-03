import { getTranslations } from "next-intl/server";
import { site } from "@/lib/site";

// Canonical + hreflang for a path that exists in both languages ("/" Arabic, "/en" English).
export const localized = (locale, path) => {
  const ar = path || "/";
  const en = `/en${path === "/" ? "" : path}`;
  return { canonical: locale === "en" ? en : ar, languages: { ar, en, "x-default": ar } };
};

/** Metadata for a static page whose title/description live in messages under `ns`. */
export async function pageMeta(params, ns, path, extra = {}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: ns });
  const alternates = localized(locale, path);
  return {
    title: t("title"),
    description: t("description"),
    alternates,
    openGraph: { url: alternates.canonical, title: `${t("title")} | ${site.name}`, description: t("description") },
    ...extra,
  };
}

/** Title-only metadata for private pages (checkout, dashboard, learning) that stay out of search. */
export async function privateMeta(params, ns, key = "meta") {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: ns });
  return { title: t(key), robots: { index: false, follow: false } };
}
