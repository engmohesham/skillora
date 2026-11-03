"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { Link, localeHref } from "@/i18n/navigation";
import { usePathname } from "@/i18n/navigation";
import { Award, BookOpen, Compass, LayoutGrid, LifeBuoy, LogOut, Receipt, Settings, Sparkles } from "lucide-react";
import { openPathFinder } from "@/components/pathfinder/PathFinder";
import { api } from "@/lib/api";
import { useTranslations } from "next-intl";

const MeContext = createContext(null);
export const useMe = () => useContext(MeContext);

const links = [
  ["/dashboard", "home", LayoutGrid],
  ["/dashboard/certificates", "certificates", Award],
  ["/dashboard/orders", "orders", Receipt],
  ["/dashboard/settings", "settings", Settings],
];

export async function logout() {
  await api("/auth/logout", { method: "POST" }).catch(() => null);
  window.location.assign(localeHref("/"));
}

export default function StudentShell({ children }) {
  const t = useTranslations("Student");
  const pathname = usePathname();
  const [me, setMe] = useState(null);

  useEffect(() => {
    api("/auth/me")
      .then((r) => setMe(r.data))
      .catch((e) => e.status === 401 && window.location.assign(localeHref(`/auth/login?next=${encodeURIComponent(window.location.pathname)}`)));
  }, []);

  return (
    <MeContext.Provider value={{ me, setMe }}>
      <section className="relative isolate min-h-dvh pt-24 pb-20 lg:pt-28">
        <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-10 h-96 bg-grid mask-fade-b opacity-60" />
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 sm:px-5 lg:grid-cols-[250px_minmax(0,1fr)]">
          <aside className="min-w-0 lg:sticky lg:top-28 lg:self-start">
            <div className="overflow-hidden rounded-3xl border border-line bg-surface shadow-card">
              <div className="relative flex items-center gap-3 p-4 lg:flex-col lg:items-start lg:p-5">
                <div aria-hidden="true" className="absolute -top-16 -left-10 size-44 rounded-full bg-blue-500/15 blur-[50px]" />
                {me ? (
                  <span className="relative grid size-14 shrink-0 place-items-center rounded-2xl p-[2px] [background:conic-gradient(from_180deg,#2563eb,#22d3ee,#a855f7,#2563eb)]">
                    <span className="grid size-full place-items-center rounded-[14px] bg-surface text-xl font-black text-ink">{me.name.trim()[0]}</span>
                  </span>
                ) : <span className="size-14 shrink-0 animate-pulse rounded-2xl bg-surface-2" />}
                <div className="relative min-w-0">
                  <p className="truncate font-extrabold text-ink">{me?.name ?? "…"}</p>
                  <p className="truncate font-mono text-[11px] text-ink-muted" dir="ltr">{me?.email}</p>
                  {me && <span className="mt-2 hidden items-center gap-1 rounded-md bg-emerald-500/10 px-2 py-0.5 text-[10px] font-bold text-emerald-600 lg:inline-flex dark:text-emerald-400"><span className="size-1.5 rounded-full bg-emerald-500" />{t("activeStudent")}</span>}
                </div>
              </div>

              <nav aria-label={t("sections")} className="no-scrollbar flex gap-1 overflow-x-auto border-t border-line p-2 lg:flex-col">
                {links.map(([href, label, Icon]) => {
                  const on = pathname === href;
                  return (
                    <Link key={href} href={href} aria-current={on ? "page" : undefined}
                      className={`group relative flex shrink-0 items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-bold transition ${on ? "bg-blue-600/10 text-blue-700 dark:bg-cyan-400/10 dark:text-cyan-300" : "text-ink-2 hover:bg-surface-2 hover:text-ink"}`}>
                      <span aria-hidden="true" className={`absolute inset-y-2 right-0 hidden w-1 rounded-full bg-brand-gradient transition-all duration-300 lg:block ${on ? "opacity-100" : "scale-y-0 opacity-0"}`} />
                      <Icon className={`size-[18px] transition-transform duration-300 ${on ? "" : "group-hover:scale-110"}`} aria-hidden="true" />{t(`nav.${label}`)}
                    </Link>
                  );
                })}
              </nav>

              <div className="hidden space-y-2 border-t border-line p-3 lg:block">
                <p className="px-2 pt-1 text-[11px] font-extrabold tracking-wide text-ink-muted">{t("shortcuts")}</p>
                <button type="button" onClick={() => window.dispatchEvent(new Event("cg:assistant"))} className="group flex w-full items-center gap-3 rounded-xl bg-brand-gradient p-3 text-start text-sm font-extrabold text-white shadow-glow transition hover:brightness-110">
                  <span className="grid size-8 place-items-center rounded-lg bg-white/20 font-mono text-[11px]" dir="ltr">&lt;/&gt;</span>{t("askAi")}
                  <Sparkles className="ms-auto size-4 transition-transform duration-500 group-hover:rotate-12" aria-hidden="true" />
                </button>
                <button type="button" onClick={openPathFinder} className="flex w-full items-center gap-3 rounded-xl p-3 text-start text-sm font-bold text-ink-2 ring-1 ring-line transition hover:bg-surface-2">
                  <Compass className="size-[18px] text-violet-500" aria-hidden="true" />{t("nextPath")}
                </button>
                <Link href="/courses" className="flex items-center gap-3 rounded-xl p-3 text-sm font-bold text-ink-2 ring-1 ring-line transition hover:bg-surface-2">
                  <BookOpen className="size-[18px] text-emerald-500" aria-hidden="true" />{t("browse")}
                </Link>
              </div>

              <div className="flex items-center justify-between gap-2 border-t border-line p-3">
                <Link href="/contact" className="hidden items-center gap-2 rounded-xl px-3 py-2 text-xs font-bold text-ink-muted transition hover:bg-surface-2 hover:text-ink lg:flex"><LifeBuoy className="size-4" aria-hidden="true" />{t("help")}</Link>
                <button type="button" onClick={logout} className="flex shrink-0 items-center gap-2 rounded-xl px-3 py-2 text-xs font-bold text-rose-600 transition hover:bg-rose-500/10 dark:text-rose-400">
                  <LogOut className="size-4" aria-hidden="true" />{t("logout")}
                </button>
              </div>
            </div>
          </aside>
          <div key={pathname} className="auth-in min-w-0">{children}</div>
        </div>
      </section>
    </MeContext.Provider>
  );
}
