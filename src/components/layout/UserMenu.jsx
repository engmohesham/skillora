"use client";

import { useEffect, useRef, useState } from "react";
import { Link } from "@/i18n/navigation";
import { Award, ChevronDown, LayoutGrid, LogOut, Settings } from "lucide-react";
import { useTranslations } from "next-intl";
import { logout } from "@/components/student/StudentShell";

const items = [["/dashboard", "myDashboard", LayoutGrid], ["/dashboard/certificates", "certificates", Award], ["/dashboard/settings", "settings", Settings]];

export default function UserMenu({ me }) {
  const [open, setOpen] = useState(false);
  const t = useTranslations("Nav");
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return;
    const close = (e) => !ref.current?.contains(e.target) && setOpen(false);
    const esc = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", esc);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-haspopup="menu" className="flex items-center gap-2 rounded-xl p-1 pe-2.5 ring-1 ring-line transition hover:bg-surface-2">
        <span className="grid size-8 place-items-center rounded-lg bg-brand-gradient text-sm font-black text-white">{me.name.trim()[0]}</span>
        <span className="hidden max-w-[7rem] truncate text-sm font-bold text-ink sm:block">{me.name.trim().split(" ")[0]}</span>
        <ChevronDown className={`size-4 text-ink-muted transition-transform duration-300 ${open ? "rotate-180" : ""}`} aria-hidden="true" />
      </button>
      <div role="menu" className={`absolute top-[calc(100%+0.5rem)] end-0 w-60 origin-top-left rtl:origin-top-left ltr:origin-top-right rounded-2xl bg-surface p-2 shadow-float ring-1 ring-line transition duration-200 ${open ? "scale-100 opacity-100" : "pointer-events-none scale-95 opacity-0"}`}>
        <div className="border-b border-line px-3 pt-1 pb-3">
          <p className="truncate text-sm font-extrabold text-ink">{me.name}</p>
          <p className="truncate font-mono text-[11px] text-ink-muted" dir="ltr">{me.email}</p>
        </div>
        {items.map(([href, label, Icon]) => (
          <Link key={href} href={href} role="menuitem" onClick={() => setOpen(false)} className="mt-1 flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-bold text-ink-2 transition hover:bg-surface-2 hover:text-ink">
            <Icon className="size-4" aria-hidden="true" />{t(label)}
          </Link>
        ))}
        <button type="button" role="menuitem" onClick={logout} className="mt-1 flex w-full items-center gap-3 rounded-xl border-t border-line px-3 py-2.5 text-sm font-bold text-rose-600 transition hover:bg-rose-500/10 dark:text-rose-400">
          <LogOut className="size-4" aria-hidden="true" />{t("logout")}
        </button>
      </div>
    </div>
  );
}
