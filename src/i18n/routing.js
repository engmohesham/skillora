import { defineRouting } from "next-intl/routing";

// Arabic lives at "/", English under "/en". No browser-language redirects: the market is Egypt.
export const routing = defineRouting({
  locales: ["ar", "en"],
  defaultLocale: "ar",
  localePrefix: "as-needed",
  localeDetection: false,
});

export const dirOf = (locale) => (locale === "ar" ? "rtl" : "ltr");
