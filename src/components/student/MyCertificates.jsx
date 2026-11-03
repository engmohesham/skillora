"use client";

import { useEffect, useState } from "react";
import { Link } from "@/i18n/navigation";
import { Award, BadgeCheck, Check, Copy, Download, ExternalLink } from "lucide-react";
import { api, certificatePdf } from "@/lib/api";
import { site } from "@/lib/site";
import { useLocale, useTranslations } from "next-intl";
import { intlTag } from "@/lib/format";

const date = (iso, locale) => new Date(iso).toLocaleDateString(intlTag(locale), { day: "numeric", month: "long", year: "numeric" });

function linkedIn(c) {
  const d = new Date(c.issuedAt);
  return `https://www.linkedin.com/profile/add?${new URLSearchParams({
    startTask: "CERTIFICATION_NAME", name: c.course.replace(/‎/g, ""), organizationName: site.name,
    issueYear: d.getFullYear(), issueMonth: d.getMonth() + 1, certUrl: `${site.url}/certificates/${c.code}`, certId: c.code,
  })}`;
}

export default function MyCertificates() {
  const t = useTranslations("Student");
  const locale = useLocale();
  const [list, setList] = useState(null);
  const [copied, setCopied] = useState("");

  useEffect(() => {
    api("/me/certificates").then((r) => setList(r.data)).catch(() => setList([]));
  }, []);

  const copy = async (code) => {
    await navigator.clipboard?.writeText(`${site.url}/certificates/${code}`).catch(() => null);
    setCopied(code);
    setTimeout(() => setCopied(""), 1800);
  };

  return (
    <div>
      <h1 className="text-[1.75rem] font-black text-ink">{t("certsTitle")}</h1>
      <p className="mt-1 text-sm text-ink-muted">{t("certsText")}</p>

      {!list ? (
        <div className="mt-6 grid gap-5 md:grid-cols-2">{[1, 2].map((i) => <span key={i} className="block h-72 animate-pulse rounded-[2rem] bg-surface-2" />)}</div>
      ) : list.length === 0 ? (
        <div className="mt-6 rounded-[2rem] border border-dashed border-line bg-surface p-10 text-center">
          <Award className="mx-auto size-12 text-ink-muted" strokeWidth={1.4} aria-hidden="true" />
          <p className="mt-4 text-lg font-extrabold text-ink">{t("noCerts")}</p>
          <p className="mt-1 text-sm text-ink-muted">{t("noCertsText")}</p>
        </div>
      ) : (
        <ul className="mt-6 grid gap-5 md:grid-cols-2">
          {list.map((c, i) => (
            <li key={c.code} style={{ animationDelay: `${i * 90}ms` }} className="animate-[pop-in_.5s_cubic-bezier(.22,1,.36,1)_backwards]">
              <div className="relative overflow-hidden rounded-[2rem] bg-night p-6 text-white shadow-float">
                <div aria-hidden="true" className="absolute inset-0 bg-grid opacity-50 [--line:rgb(255_255_255/0.05)]" />
                <div aria-hidden="true" className="absolute -top-20 -right-16 size-64 rounded-full bg-blue-600/40 blur-[80px]" />
                <div aria-hidden="true" className="absolute inset-3 rounded-[1.5rem] border border-white/10" />
                <div className="relative">
                  <div className="flex items-start justify-between">
                    <span className="font-mono text-[10px] tracking-[0.35em] text-slate-400" dir="ltr">CERTIFICATE OF COMPLETION</span>
                    <span className="grid size-12 place-items-center rounded-full bg-gradient-to-br from-amber-200 via-amber-400 to-amber-600 text-slate-900 shadow-[0_0_30px_rgb(251_191_36/0.45)]"><BadgeCheck className="size-6" aria-hidden="true" /></span>
                  </div>
                  <p className="mt-4 text-xs text-slate-400">{t("certConfirms")}</p>
                  <p className="mt-1 text-2xl font-black">{c.name}</p>
                  <p className="mt-2 text-sm text-slate-300">{t("completedCourse")}<b className="text-white">{c.course}</b></p>
                  <div className="mt-6 flex items-end justify-between border-t border-white/10 pt-4">
                    <span><span className="block text-[10px] text-slate-500">{t("issued")}</span><span className="text-xs font-bold">{date(c.issuedAt, locale)}</span></span>
                    <span className="font-mono text-sm font-black text-cyan-300" dir="ltr">{c.code}</span>
                  </div>
                </div>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
                <Link href={`/certificates/${c.code}`} className="flex h-10 items-center justify-center gap-1.5 rounded-xl text-xs font-bold text-ink-2 ring-1 ring-line transition hover:bg-surface"><ExternalLink className="size-3.5" aria-hidden="true" />{t("open")}</Link>
                <button type="button" onClick={() => copy(c.code)} className="flex h-10 items-center justify-center gap-1.5 rounded-xl text-xs font-bold text-ink-2 ring-1 ring-line transition hover:bg-surface">
                  {copied === c.code ? <><Check className="size-3.5 text-emerald-500" aria-hidden="true" />{t("copied")}</> : <><Copy className="size-3.5" aria-hidden="true" />{t("copyLink")}</>}
                </button>
                <a href={certificatePdf(c.code, locale)} className="flex h-10 items-center justify-center gap-1.5 rounded-xl text-xs font-bold text-ink-2 ring-1 ring-line transition hover:bg-surface"><Download className="size-3.5" aria-hidden="true" />PDF</a>
                <a href={linkedIn(c)} target="_blank" rel="noopener noreferrer" className="flex h-10 items-center justify-center gap-1.5 rounded-xl bg-[#0a66c2] text-xs font-bold text-white transition hover:brightness-110">LinkedIn</a>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
