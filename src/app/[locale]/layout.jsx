import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HideOn from "@/components/layout/HideOn";
import PathFinder from "@/components/pathfinder/PathFinder";
import Assistant from "@/components/assistant/Assistant";
import Analytics from "@/components/analytics/Analytics";
import RevealObserver from "@/components/ui/RevealObserver";
import JsonLd from "@/components/ui/JsonLd";
import Preloader from "@/components/ui/Preloader";
import { notFound } from "next/navigation";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { dirOf, routing } from "@/i18n/routing";
import { site } from "@/lib/site";
import "../globals.css";

export const generateStaticParams = () => routing.locales.map((locale) => ({ locale }));

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Meta" });
  const home = locale === "ar" ? "/" : "/en";
  return {
    metadataBase: new URL(site.url),
    title: { default: t("title"), template: `%s | ${site.name}` },
    description: t("description"),
    applicationName: site.name,
    keywords: t("keywords").split(","),
    alternates: { canonical: home, languages: { ar: "/", en: "/en", "x-default": "/" } },
    openGraph: { type: "website", locale: locale === "ar" ? "ar_EG" : "en_US", siteName: site.name, url: home, title: t("title"), description: t("description") },
    twitter: { card: "summary_large_image", title: t("title"), description: t("description") },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
    icons: { icon: "/icon.svg", apple: "/logo.png" },
  };
}

export const viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f5f7fb" },
    { media: "(prefers-color-scheme: dark)", color: "#060a14" },
  ],
};

const themeScript = `(function(){try{var t=localStorage.getItem('theme');if(!t)t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';document.documentElement.dataset.theme=t}catch(e){}document.documentElement.classList.add('js')})()`;

const organization = (description) => ({
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: site.name,
  alternateName: site.nameAr,
  url: site.url,
  logo: `${site.url}/logo.png`,
  description,
  sameAs: [site.instagram],
});

export default async function LocaleLayout({ children, params }) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations("Meta");

  return (
    <html lang={locale} dir={dirOf(locale)} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <link rel="preload" href="/fonts/cairo-arabic-wght-normal.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      </head>
      <body className="min-h-dvh overflow-x-clip">
        <NextIntlClientProvider>
        <Preloader />
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:start-3 focus:z-[60] focus:rounded-lg focus:bg-surface focus:px-4 focus:py-2">
          {t("skip")}
        </a>
        <JsonLd data={organization(t("description"))} />
        <Navbar />
        <main id="main">{children}</main>
        <HideOn prefix={["/learn", "/coming-soon", "/maintenance"]}><Footer /></HideOn>
        <PathFinder />
        <Assistant />
        <Analytics />
        <RevealObserver />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
