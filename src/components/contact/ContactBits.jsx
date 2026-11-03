"use client";

import { Building2, CreditCard, Sparkles } from "lucide-react";
import useSupportStatus from "./useSupportStatus";
import { useTranslations } from "next-intl";

export function SupportPill() {
  const t = useTranslations("Support");
  const s = useSupportStatus();
  return (
    <p className="mb-6 inline-flex min-h-9 items-center gap-2.5 rounded-full bg-white/[0.06] py-1.5 ps-2 pe-4 text-xs font-bold text-slate-200 ring-1 ring-white/10 backdrop-blur" aria-live="polite">
      <span className="relative grid size-5 place-items-center">
        {s?.open && <span className="absolute inset-0 animate-ping rounded-full bg-emerald-400/40" />}
        <span className={`size-2 rounded-full ${!s ? "bg-slate-500" : s.open ? "bg-emerald-400 shadow-[0_0_10px_2px_rgb(52_211_153/0.7)]" : "bg-amber-400"}`} />
      </span>
      {!s ? t("checking") : s.open ? t("online") : t("offline", { next: t(`next.${s.next}`) })}
    </p>
  );
}

const pickTopic = (topic) => {
  window.dispatchEvent(new CustomEvent("cg:contact-topic", { detail: { topic } }));
  document.getElementById("contact-form")?.scrollIntoView({ behavior: "smooth", block: "start" });
};

export function QuickActions() {
  const t = useTranslations("Support");
  const chip = "group inline-flex h-11 items-center gap-2 rounded-xl px-4 text-sm font-bold ring-1 transition duration-300 hover:-translate-y-0.5";
  return (
    <div className="mt-8 flex flex-wrap gap-2.5">
      <button type="button" onClick={() => window.dispatchEvent(new CustomEvent("cg:assistant", { detail: { prompt: t("assistantPrompt") } }))} className={`${chip} bg-white text-slate-900 ring-white shadow-[0_12px_40px_-12px_rgb(34_211_238/0.7)]`}>
        <Sparkles className="size-4 text-blue-600 transition group-hover:rotate-12" aria-hidden="true" />
        {t("instant")}
      </button>
      <button type="button" onClick={() => pickTopic("payment")} className={`${chip} bg-white/[0.05] text-slate-200 ring-white/10 hover:bg-white/10`}>
        <CreditCard className="size-4 text-rose-300" aria-hidden="true" />{t("payment")}
      </button>
      <button type="button" onClick={() => pickTopic("business")} className={`${chip} bg-white/[0.05] text-slate-200 ring-white/10 hover:bg-white/10`}>
        <Building2 className="size-4 text-emerald-300" aria-hidden="true" />{t("business")}
      </button>
    </div>
  );
}
