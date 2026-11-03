"use client";

import { Sparkles } from "lucide-react";
import { openPathFinder } from "@/components/pathfinder/PathFinder";
import { useTranslations } from "next-intl";

export default function PathFinderButton({ className = "" }) {
  const t = useTranslations("Home");
  return (
    <button type="button" onClick={openPathFinder}
      className={`group relative inline-flex h-14 items-center gap-2.5 overflow-hidden rounded-lg bg-surface px-7 text-base font-extrabold text-ink shadow-card ring-1 ring-line transition duration-300 hover:-translate-y-0.5 hover:ring-blue-500/40 ${className}`}>
      <span aria-hidden="true" className="absolute inset-0 -translate-x-full rtl:bg-gradient-to-l ltr:translate-x-full ltr:bg-gradient-to-r from-transparent via-blue-500/10 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
      <Sparkles className="size-5 text-blue-600 transition-transform duration-500 group-hover:rotate-12 group-hover:scale-110 dark:text-cyan-300" aria-hidden="true" />
      {t("pathfinder")}
    </button>
  );
}
