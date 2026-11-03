"use client";

import { useState } from "react";
import { ArrowUpLeft, Check, Clock, Copy, Instagram, Mail, MessageCircle, Sparkles } from "lucide-react";
import { site } from "@/lib/site";
import useSupportStatus, { CLOSE_HOUR, OPEN_HOUR, week } from "./useSupportStatus";
import { useTranslations } from "next-intl";

const EMAIL = "hello@skillora.dev";

function EmailCard() {
  const t = useTranslations("Support");
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {}
  };
  return (
    <li className="group relative flex items-center gap-4 rounded-2xl border border-line bg-surface p-4 transition hover:border-blue-500/40 hover:shadow-card">
      <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-blue-500/10 text-blue-600 dark:text-cyan-300"><Mail className="size-5" aria-hidden="true" /></span>
      <a href={`mailto:${EMAIL}`} className="min-w-0 flex-1 after:absolute after:inset-0 after:rounded-2xl">
        <span className="block text-xs text-ink-muted">{t("emailMeta")}</span>
        <span className="block truncate font-bold text-ink" dir="ltr">{EMAIL}</span>
      </a>
      <button type="button" onClick={copy} aria-label={copied ? t("copied") : t("copyEmail")} className="relative z-10 grid size-10 shrink-0 place-items-center rounded-xl text-ink-muted ring-1 ring-line transition hover:bg-surface-2 hover:text-ink">
        {copied ? <Check className="size-4 text-emerald-500" aria-hidden="true" /> : <Copy className="size-4" aria-hidden="true" />}
        <span className={`pointer-events-none absolute -top-9 rounded-lg bg-ink px-2 py-1 text-[11px] font-bold whitespace-nowrap text-surface transition ${copied ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0"}`}>{t("copiedTick")}</span>
      </button>
    </li>
  );
}

function Hours() {
  const t = useTranslations("Support");
  const s = useSupportStatus();
  return (
    <div className="rounded-2xl border border-line bg-surface p-5">
      <div className="flex items-center justify-between gap-3">
        <p className="flex items-center gap-2 font-extrabold text-ink"><Clock className="size-4 text-ink-muted" aria-hidden="true" />{t("hours")}</p>
        <span className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${!s ? "bg-surface-2 text-ink-muted" : s.open ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-300" : "bg-amber-500/10 text-amber-600 dark:text-amber-300"}`}>
          {!s ? "…" : s.open ? t("openNow") : t("closedNow")}
        </span>
      </div>
      <ol className="mt-4 grid grid-cols-7 gap-1.5 text-center" aria-label={t("daysLabel")}>
        {week.map((d) => {
          const off = d === "Fri";
          const today = s?.day === d;
          return (
            <li key={d} aria-current={today ? "date" : undefined} className={`rounded-lg py-2 text-[10px] font-bold transition ${today ? "bg-brand-gradient text-white shadow-glow" : off ? "bg-surface-2 text-ink-muted/60 line-through" : "bg-surface-2 text-ink-2"}`}>
              {t(`days.${d}`)}
            </li>
          );
        })}
      </ol>
      <p className="mt-3 text-xs leading-6 text-ink-muted">{t("hoursText", { open: OPEN_HOUR, close: CLOSE_HOUR - 12 })}</p>
    </div>
  );
}

export default function ContactChannels() {
  const t = useTranslations("Support");
  return (
    <aside className="grid min-w-0 content-start gap-4 lg:pt-2" aria-label={t("otherWays")}>
      <div data-theme="dark" className="relative isolate overflow-hidden rounded-2xl bg-night p-5 text-white ring-1 ring-white/10">
        <div aria-hidden="true" className="absolute -top-16 -left-10 -z-10 size-48 rounded-full bg-blue-600/40 blur-[60px]" />
        <p className="flex items-center gap-2 text-xs font-bold text-cyan-300"><Sparkles className="size-4" aria-hidden="true" />{t("fastest")}</p>
        <p className="mt-2 text-lg font-extrabold">{t("aiTitle")}</p>
        <p className="mt-1 text-sm leading-7 text-slate-400">{t("aiText")}</p>
        <button type="button" onClick={() => window.dispatchEvent(new CustomEvent("cg:assistant", { detail: { prompt: t("aiPrompt") } }))} className="mt-4 inline-flex h-10 items-center gap-2 rounded-xl bg-white px-4 text-sm font-extrabold text-slate-900 transition hover:-translate-y-0.5">
          {t("askAi")} <ArrowUpLeft className="size-4" aria-hidden="true" />
        </button>
      </div>

      <ul className="grid gap-3">
        <EmailCard />
        <li>
          <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 rounded-2xl border border-line bg-surface p-4 transition hover:border-fuchsia-500/40 hover:shadow-card">
            <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-amber-400 via-rose-500 to-fuchsia-600 text-white"><Instagram className="size-5" aria-hidden="true" /></span>
            <span className="min-w-0 flex-1"><span className="block text-xs text-ink-muted">{t("instagram")}</span><span className="block font-bold text-ink" dir="ltr">@skillora.academy</span></span>
            <ArrowUpLeft className="size-4 text-ink-muted" aria-hidden="true" />
          </a>
        </li>
        <li className="flex items-center gap-4 rounded-2xl border border-dashed border-line p-4">
          <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-300"><MessageCircle className="size-5" aria-hidden="true" /></span>
          <span className="min-w-0 flex-1"><span className="block text-xs text-ink-muted">{t("whatsapp")}</span><span className="block font-bold text-ink">{t("verySoon")}</span></span>
          <span className="rounded-full bg-surface-2 px-2.5 py-1 text-[10px] font-bold text-ink-muted">{t("soon")}</span>
        </li>
      </ul>

      <Hours />
    </aside>
  );
}
