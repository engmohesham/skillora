import { createNavigation } from "next-intl/navigation";
import { routing } from "./routing";

export const { Link, redirect, usePathname, useRouter, getPathname } = createNavigation(routing);

// For plain window.location jumps outside the router: keeps the visitor in their language.
export const localeHref = (path) => {
  if (typeof document === "undefined" || document.documentElement.lang !== "en" || !path?.startsWith("/") || /^\/en(\/|$|\?)/.test(path)) return path;
  return `/en${path === "/" ? "" : path}`;
};
