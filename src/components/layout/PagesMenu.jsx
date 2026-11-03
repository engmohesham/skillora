"use client";

import { useEffect, useRef, useState } from "react";
import { Link, usePathname } from "@/i18n/navigation";
import { ArrowLeft, ChevronDown, Sparkles } from "lucide-react";
import { useTranslations } from "next-intl";
import { pagesMenu } from "@/lib/site";

/** Desktop mega menu listing every page; opens on hover or click, closes on Esc, outside click or navigation. */
export default function PagesMenu() {
  const t = useTranslations("Nav");
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const root = useRef(null);
  const timer = useRef(null);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onDown = (e) => !root.current?.contains(e.target) && setOpen(false);
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const enter = () => {
    clearTimeout(timer.current);
    setOpen(true);
  };
  const leave = () => {
    timer.current = setTimeout(() => setOpen(false), 140);
  };
  const active = pagesMenu.some((g) => g.items.some((i) => i.href === pathname));

  return (
    <div ref={root} onMouseEnter={enter} onMouseLeave={leave} className="static">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="pages-menu"
        className={`flex items-center gap-1 rounded-md px-3.5 py-2 text-sm transition hover:bg-surface-2 hover:text-ink ${open || active ? "text-blue-600 dark:text-cyan-300" : "text-ink-2"}`}
      >
        {t("pages")}
        <ChevronDown className={`size-4 transition-transform duration-300 ${open ? "rotate-180" : ""}`} aria-hidden="true" />
      </button>

      <div
        id="pages-menu"
        className={`absolute inset-x-3 top-[4.5rem] mx-auto max-w-5xl origin-top transition duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          open ? "visible translate-y-0 scale-100 opacity-100" : "invisible -translate-y-2 scale-[0.98] opacity-0"
        }`}
      >
        <div className="grid gap-2 rounded-3xl bg-surface p-4 shadow-float ring-1 ring-line lg:grid-cols-[1fr_1fr_1fr_15rem]">
          {pagesMenu.map((group) => (
            <div key={group.key} className="p-3">
              <p className="px-3 text-[11px] font-black tracking-[0.18em] text-ink-muted uppercase">{t(`groups.${group.key}`)}</p>
              <ul className="mt-3 space-y-0.5">
                {group.items.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={`block rounded-xl px-3 py-2 text-sm transition ${
                        pathname === item.href ? "bg-blue-500/10 font-bold text-blue-600 dark:text-cyan-300" : "text-ink-2 hover:bg-surface-2 hover:text-ink"
                      }`}
                    >
                      {t(`items.${item.key}`)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <Link href="/courses" className="group relative isolate flex min-h-64 flex-col justify-end overflow-hidden rounded-2xl bg-night p-5 text-white">
            <div aria-hidden="true" className="absolute inset-0 -z-10 bg-grid opacity-40 [--line:rgb(255_255_255/0.06)]" />
            <div aria-hidden="true" className="absolute -top-16 -end-10 -z-10 size-48 rounded-full bg-blue-500/50 blur-3xl transition duration-500 group-hover:scale-125" />
            <div aria-hidden="true" className="absolute -bottom-10 -start-10 -z-10 size-40 rounded-full bg-cyan-400/30 blur-3xl" />
            <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-amber-400 px-2.5 py-1 text-[11px] font-black text-slate-900">
              <Sparkles className="size-3" aria-hidden="true" />
              {t("promoTag")}
            </span>
            <p className="mt-3 text-xl leading-snug font-black">{t("promoTitle")}</p>
            <p className="mt-1 text-sm text-slate-300">{t("promoText")}</p>
            <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-cyan-300">
              {t("promoCta")}
              <ArrowLeft className="size-4 transition group-hover:-translate-x-1 ltr:rotate-180 ltr:group-hover:translate-x-1" aria-hidden="true" />
            </span>
          </Link>
        </div>
      </div>
    </div>
  );
}

/** The same links, flattened into groups for the mobile drawer. */
export function MobilePages({ onNavigate }) {
  const t = useTranslations("Nav");
  return (
    <div className="mt-2 grid gap-4 border-t border-line px-1 pt-4 sm:grid-cols-3">
      {pagesMenu.map((group) => (
        <div key={group.key}>
          <p className="px-3 text-[11px] font-black tracking-[0.18em] text-ink-muted uppercase">{t(`groups.${group.key}`)}</p>
          <ul className="mt-1 grid grid-cols-2 sm:grid-cols-1">
            {group.items.map((item) => (
              <li key={item.href}>
                <Link href={item.href} onClick={onNavigate} className="block rounded-lg px-3 py-2 text-sm text-ink-2 hover:bg-surface-2">
                  {t(`items.${item.key}`)}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
