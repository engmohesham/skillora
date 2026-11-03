"use client";

import { usePathname } from "@/i18n/navigation";

// Lets server-rendered chrome (footer) step aside on app-like routes such as /learn.
export default function HideOn({ prefix, children }) {
  const path = usePathname();
  return [prefix].flat().some((p) => path.startsWith(p)) ? null : children;
}
