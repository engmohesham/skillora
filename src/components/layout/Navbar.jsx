"use client";

import { useEffect, useLayoutEffect, useState } from "react";
import { Link } from "@/i18n/navigation";
import { usePathname } from "@/i18n/navigation";
import { Menu, X } from "lucide-react";
import { useTranslations } from "next-intl";
import LanguageSwitch from "@/components/layout/LanguageSwitch";
import Logo from "@/components/ui/Logo";
import Button from "@/components/ui/Button";
import ThemeToggle from "@/components/ui/ThemeToggle";
import UserMenu from "@/components/layout/UserMenu";
import PagesMenu, { MobilePages } from "@/components/layout/PagesMenu";
import { api } from "@/lib/api";
import { nav } from "@/lib/site";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [onDark, setOnDark] = useState(false);
  const [me, setMe] = useState(null);
  const pathname = usePathname();
  const t = useTranslations("Nav");

  useEffect(() => {
    api("/auth/session").then((r) => setMe(r.data)).catch(() => setMe(null));
  }, []);

  // Sections marked data-nav-dark flip the bar to the dark tokens while it sits over them.
  useLayoutEffect(() => {
    const check = () => {
      setScrolled(window.scrollY > 12);
      setOnDark([...document.querySelectorAll("[data-nav-dark]")].some((el) => {
        const r = el.getBoundingClientRect();
        return r.top <= 48 && r.bottom > 48;
      }));
    };
    check();
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    return () => {
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, [pathname]);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  // App-like and standalone pages bring their own chrome.
  if (["/learn", "/coming-soon", "/maintenance"].some((p) => pathname.startsWith(p))) return null;

  return (
    <header data-theme={onDark ? "dark" : undefined} className="fixed inset-x-0 top-0 z-50 px-3 pt-3">
      <div
        className={`mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 rounded-2xl px-4 ring-1 backdrop-blur-xl transition-[background-color,box-shadow,--tw-ring-color] duration-500 ${
          onDark
            ? scrolled ? "bg-night/70 shadow-[0_20px_50px_-25px_rgb(0_0_0/0.8)] ring-white/10" : "bg-white/[0.04] ring-white/10"
            : scrolled ? "bg-surface/85 shadow-card ring-line" : "bg-surface/70 ring-line"
        }`}
      >
        <Logo />

        <nav aria-label={t("main")} className="hidden items-center gap-1 lg:flex">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="rounded-md px-3.5 py-2 text-sm text-ink-2 transition hover:bg-surface-2 hover:text-ink">
              {t(item.key)}
            </Link>
          ))}
          <PagesMenu />
        </nav>

        <div className="flex items-center gap-2">
          <LanguageSwitch className="hidden sm:flex" />
          <ThemeToggle />
          {me ? (
            <UserMenu me={me} />
          ) : (
            <>
              <Link href="/auth/login" className="hidden rounded-md px-4 py-2 text-sm font-medium text-ink-2 hover:text-ink sm:block">
                {t("login")}
              </Link>
              <Button href="/auth/register" size="sm" className="hidden sm:inline-flex">
                {t("start")}
              </Button>
            </>
          )}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? t("closeMenu") : t("openMenu")}
            aria-expanded={open}
            aria-controls="mobile-nav"
            className="grid size-9 place-items-center rounded-lg ring-1 ring-line lg:hidden"
          >
            {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      <div
        id="mobile-nav"
        className={`mx-auto mt-2 max-w-7xl overflow-hidden rounded-2xl bg-surface shadow-float ring-1 ring-line transition-all duration-500 lg:hidden ${
          open ? "max-h-[calc(100dvh-6rem)] overflow-y-auto opacity-100" : "pointer-events-none max-h-0 opacity-0"
        }`}
      >
        <nav aria-label={t("mobile")} className="flex flex-col p-3">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className="rounded-lg px-4 py-3 text-ink-2 hover:bg-surface-2">
              {t(item.key)}
            </Link>
          ))}
          <MobilePages onNavigate={() => setOpen(false)} />
          <LanguageSwitch className="mt-1 justify-center sm:hidden" />
          <div className="mt-2 grid grid-cols-2 gap-2 border-t border-line pt-3">
            {me ? (
              <Button href="/dashboard" size="sm" className="col-span-2">{t("myDashboard")}</Button>
            ) : (
              <>
                <Button href="/auth/login" variant="light" size="sm">{t("login")}</Button>
                <Button href="/auth/register" size="sm">{t("start")}</Button>
              </>
            )}
          </div>
        </nav>
      </div>
    </header>
  );
}
