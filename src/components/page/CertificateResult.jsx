"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Link } from "@/i18n/navigation";
import { BadgeCheck, CalendarDays, Loader2, Printer, ShieldAlert, UserRound } from "lucide-react";
import { useTranslations } from "next-intl";
import { fmtDate } from "@/lib/format";

// Certificates live in the demo store (the browser), so the lookup runs on the client.
export default function CertificateResult({ code, locale }) {
  const t = useTranslations("Certificates");
  const print = useSearchParams().get("print");
  const [cert, setCert] = useState(undefined);

  useEffect(() => {
    import("@/lib/demo").then(({ findCertificate }) => setCert(findCertificate(code)));
  }, [code]);

  useEffect(() => {
    if (cert && print) setTimeout(() => window.print(), 300);
  }, [cert, print]);

  if (cert === undefined) return <div className="grid place-items-center py-24"><Loader2 className="size-8 animate-spin text-ink-muted" aria-hidden="true" /></div>;

  if (!cert) {
    return (
      <div className="rounded-[2rem] border border-rose-500/30 bg-surface p-10 text-center shadow-card">
        <ShieldAlert className="mx-auto size-14 text-rose-500" strokeWidth={1.5} aria-hidden="true" />
        <h1 className="mt-4 text-2xl font-black text-ink">{t("notFound")}</h1>
        <p className="mt-2 text-ink-muted">{t("notFoundText")}</p>
        <Link href="/certificates" className="mt-6 inline-block rounded-xl bg-surface-2 px-5 py-2.5 font-bold text-ink ring-1 ring-line">{t("tryAnother")}</Link>
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden rounded-[2rem] border border-emerald-500/30 bg-surface p-8 text-center shadow-float sm:p-12">
      <div aria-hidden="true" className="absolute -top-24 left-1/2 size-72 -translate-x-1/2 rounded-full bg-emerald-500/15 blur-[80px]" />
      <span className="relative mx-auto grid size-16 place-items-center rounded-2xl bg-emerald-500 text-white shadow-[0_20px_40px_-16px_rgb(16_185_129)]"><BadgeCheck className="size-8" aria-hidden="true" /></span>
      <p className="relative mt-5 font-bold text-emerald-600 dark:text-emerald-400">{t("valid")}</p>
      <h1 className="relative mt-2 text-3xl font-black text-ink">{cert.name}</h1>
      <p className="relative mt-2 text-lg text-ink-2">{t("completed")}<b>{cert.course}</b></p>
      <dl className="relative mt-8 grid gap-3 text-start sm:grid-cols-3">
        {[[UserRound, t("instructor"), cert.instructor ?? "—"], [CalendarDays, t("issued"), fmtDate(cert.issuedAt, locale)], [BadgeCheck, t("code"), cert.code]].map(([I, k, v]) => (
          <div key={k} className="rounded-2xl bg-surface-2 p-4"><dt className="flex items-center gap-1.5 text-xs text-ink-muted"><I className="size-3.5" aria-hidden="true" />{k}</dt><dd className="mt-1 font-bold text-ink" dir="auto">{v}</dd></div>
        ))}
      </dl>
      <button type="button" onClick={() => window.print()} className="relative mt-8 inline-flex h-12 items-center gap-2 rounded-xl bg-emerald-500 px-6 font-extrabold text-white shadow-[0_16px_34px_-14px_rgb(16_185_129)] transition hover:bg-emerald-600 print:hidden"><Printer className="size-5" aria-hidden="true" />{t("downloadPdf")}</button>
    </div>
  );
}
