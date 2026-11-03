"use client";

import { useState } from "react";
import { Link } from "@/i18n/navigation";
import { usePathname } from "@/i18n/navigation";
import { LogIn, UserPlus } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

const tabs = [
  ["/auth/login", "tabLogin", LogIn],
  ["/auth/register", "tabRegister", UserPlus],
];
const order = (p) => tabs.findIndex(([href]) => href === p);

export function AuthSwitch() {
  const t = useTranslations("Auth");
  const rtl = useLocale() === "ar";
  const pathname = usePathname();
  const active = order(pathname);
  if (active < 0) return null;

  return (
    <nav aria-label={t("tabsLabel")} className="relative mb-9 grid grid-cols-2 rounded-2xl bg-surface-2 p-1.5 ring-1 ring-line">
      <span
        aria-hidden="true"
        className="absolute inset-y-1.5 start-1.5 w-[calc(50%-0.375rem)] rounded-xl bg-surface shadow-card ring-1 ring-line transition-transform duration-500 ease-[cubic-bezier(.65,0,.25,1.25)]"
        style={{ transform: `translateX(${active * (rtl ? -100 : 100)}%)` }}
      >
        <span className="absolute inset-x-6 -bottom-px h-0.5 rounded-full bg-brand-gradient" />
      </span>
      {tabs.map(([href, label, Icon], i) => (
        <Link
          key={href}
          href={href}
          scroll={false}
          aria-current={active === i ? "page" : undefined}
          className={`relative flex items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-extrabold transition-colors duration-500 ${active === i ? "text-ink" : "text-ink-muted hover:text-ink"}`}
        >
          <Icon className={`size-4 transition-all duration-500 ${active === i ? "scale-110 text-blue-600 dark:text-cyan-300" : "scale-90 opacity-60"}`} aria-hidden="true" />
          {t(label)}
        </Link>
      ))}
    </nav>
  );
}

// Re-keys on every route so the incoming form plays its entrance; direction follows the tab order.
export function AuthStage({ children }) {
  const rtl = useLocale() === "ar";
  const pathname = usePathname();
  const [stage, setStage] = useState({ path: pathname, x: 0, y: 14 });
  if (stage.path !== pathname) {
    const from = order(stage.path);
    const to = order(pathname);
    setStage(from >= 0 && to >= 0 ? { path: pathname, x: (to > from ? -36 : 36) * (rtl ? 1 : -1), y: 0 } : { path: pathname, x: 0, y: 14 });
  }

  return (
    <div key={pathname} className="auth-in" style={{ "--ax": `${stage.x}px`, "--ay": `${stage.y}px` }}>
      {children}
    </div>
  );
}
