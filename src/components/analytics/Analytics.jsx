"use client";

import { useEffect, useState } from "react";
import Script from "next/script";
import { Link } from "@/i18n/navigation";
import { Cookie } from "lucide-react";
import { useTranslations } from "next-intl";

const GA = process.env.NEXT_PUBLIC_GA_ID;
const KEY = "cg-consent";

// GA4 loads only after the visitor says yes; until then nothing is sent and no cookie is set.
export default function Analytics() {
  const t = useTranslations("Misc");
  const [choice, setChoice] = useState("unknown");

  useEffect(() => {
    try { setChoice(localStorage.getItem(KEY) || "ask"); } catch { setChoice("ask"); }
  }, []);

  if (!GA || !/^G-[A-Z0-9]+$/.test(GA)) return null;

  const decide = (v) => {
    setChoice(v);
    try { localStorage.setItem(KEY, v); } catch {}
  };

  return (
    <>
      {choice === "granted" && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA}`} strategy="afterInteractive" />
          <Script id="ga-init" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});gtag('config','${GA}',{anonymize_ip:true});`}
          </Script>
        </>
      )}
      {choice === "ask" && (
        <div role="dialog" aria-label={t("cookiesLabel")} className="fixed end-4 bottom-4 z-[66] w-[min(380px,calc(100vw-2rem))] animate-[pf-in_.5s_cubic-bezier(.22,1,.36,1)] rounded-3xl bg-surface p-5 shadow-float ring-1 ring-line">
          <p className="flex items-center gap-2 font-extrabold text-ink"><Cookie className="size-5 text-amber-500" aria-hidden="true" />{t("cookiesTitle")}</p>
          <p className="mt-2 text-sm leading-6 text-ink-muted">{t("cookiesText")}<Link href="/privacy" className="font-bold text-blue-600 underline dark:text-cyan-300">{t("details")}</Link></p>
          <div className="mt-4 flex gap-2">
            <button type="button" onClick={() => decide("denied")} className="h-10 flex-1 rounded-xl text-sm font-bold text-ink-2 ring-1 ring-line transition hover:bg-surface-2">{t("decline")}</button>
            <button type="button" onClick={() => decide("granted")} className="h-10 flex-1 rounded-xl bg-brand-gradient text-sm font-extrabold text-white shadow-glow">{t("accept")}</button>
          </div>
        </div>
      )}
    </>
  );
}
