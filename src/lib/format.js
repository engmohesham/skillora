// Arabic keeps Latin digits (the brand's style); English uses day-month-year.
export const intlTag = (locale) => (locale === "en" ? "en-GB" : "ar-EG-u-nu-latn");

export const fmtDate = (d, locale = "ar") => new Intl.DateTimeFormat(intlTag(locale), { day: "numeric", month: "long", year: "numeric" }).format(new Date(d));
