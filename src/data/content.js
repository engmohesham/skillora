import * as ar from "./home";
import * as en from "./home.en";

// Same arrays as data/home.js, with the text swapped for the requested locale.
const merge = (base, over) => base.map((item, i) => ({ ...item, ...(over?.[i] ?? {}) }));

export function homeContent(locale) {
  if (locale !== "en") return ar;
  return Object.fromEntries(Object.entries(ar).map(([k, v]) => [k, Array.isArray(v) && en[k] ? merge(v, en[k]) : v]));
}
