"use client";

import { useState } from "react";
import { ChevronsDownUp, ChevronsUpDown } from "lucide-react";
import { useTranslations } from "next-intl";

export default function ExpandAll({ target }) {
  const t = useTranslations("Misc");
  const [open, setOpen] = useState(false);
  const toggle = () => {
    const next = !open;
    document.querySelectorAll(`#${target} details`).forEach((d) => (d.open = next));
    setOpen(next);
  };
  const Icon = open ? ChevronsDownUp : ChevronsUpDown;
  return (
    <button type="button" onClick={toggle} className="inline-flex h-9 items-center gap-2 rounded-lg bg-surface ps-3 pe-4 text-xs font-bold text-ink-2 ring-1 ring-line transition hover:text-ink hover:ring-[rgb(var(--c)/0.4)]">
      <Icon className="size-4 text-[rgb(var(--c))]" aria-hidden="true" />
      {open ? t("collapseAll") : t("expandAll")}
    </button>
  );
}
