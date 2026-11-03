"use client";

import { useEffect, useState } from "react";
import { Link } from "@/i18n/navigation";
import { Download, Loader2, Receipt } from "lucide-react";
import { toneVar } from "@/components/ui/tones";
import { api, download } from "@/lib/api";
import { useLocale, useTranslations } from "next-intl";
import { intlTag } from "@/lib/format";

const status = {
  paid: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
  pending: "bg-amber-500/10 text-amber-700 dark:text-amber-300",
  review: "bg-violet-500/10 text-violet-700 dark:text-violet-300",
  failed: "bg-rose-500/10 text-rose-700 dark:text-rose-300",
  expired: "bg-surface-2 text-ink-muted",
  refunded: "bg-sky-500/10 text-sky-700 dark:text-sky-300",
};
const egp = (n) => Number(n).toLocaleString("en-US", { maximumFractionDigits: 2 });
const date = (iso, locale) => new Date(iso).toLocaleDateString(intlTag(locale), { day: "numeric", month: "short", year: "numeric" });

export default function MyOrders() {
  const t = useTranslations("Student");
  const locale = useLocale();
  const [list, setList] = useState(null);

  const [busy, setBusy] = useState(null);
  const invoice = async (o) => {
    setBusy(o.id);
    try {
      await download(`/orders/${o.id}/invoice`, `skillora-invoice-${o.id.slice(0, 8).toUpperCase()}.pdf`);
    } catch (e) {
      alert(e.message);
    } finally {
      setBusy(null);
    }
  };
  useEffect(() => {
    api("/me/orders").then((r) => setList(r.data)).catch(() => setList([]));
  }, []);

  return (
    <div>
      <h1 className="text-[1.75rem] font-black text-ink">{t("ordersTitle")}</h1>
      <p className="mt-1 text-sm text-ink-muted">{t("ordersText")}</p>
      <div className="mt-6 overflow-hidden rounded-3xl border border-line bg-surface">
        {!list ? (
          <div className="space-y-px">{[1, 2, 3].map((i) => <span key={i} className="block h-20 animate-pulse bg-surface-2" />)}</div>
        ) : list.length === 0 ? (
          <div className="p-10 text-center">
            <Receipt className="mx-auto size-12 text-ink-muted" strokeWidth={1.4} aria-hidden="true" />
            <p className="mt-4 font-extrabold text-ink">{t("noOrders")}</p>
          </div>
        ) : (
          <ul className="divide-y divide-line">
            {list.map((o) => {
              const key = status[o.status] ? o.status : "expired";
              const [label, cls] = [t(`status.${key}`), status[key]];
              return (
                <li key={o.id} style={toneVar(o.course?.tone || "brand")} className="flex flex-wrap items-center gap-4 p-5 transition hover:bg-surface-2/50">
                  <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-night font-mono text-sm font-bold text-[rgb(var(--c))]" dir="ltr">{o.course?.glyph}</span>
                  <div className="min-w-0 flex-1">
                    <Link href={`/courses/${o.course?.slug}`} className="font-bold text-ink hover:underline">{o.course?.title}</Link>
                    <p className="mt-0.5 text-xs text-ink-muted">{date(o.createdAt, locale)} · <span className="font-mono" dir="ltr">#{o.id.slice(0, 8).toUpperCase()}</span>{o.coupon && <>{t("codeLabel")}<span className="font-mono" dir="ltr">{o.coupon}</span></>}</p>
                  </div>
                  {o.status === "pending" && o.manual ? (
                    <Link href={`/checkout/result?order=${o.id}`} className="rounded-lg bg-amber-500 px-3 py-1.5 text-xs font-extrabold text-white hover:bg-amber-600">{o.rejectReason ? t("reupload") : t("continueTransfer")}</Link>
                  ) : o.status === "review" ? (
                    <Link href={`/checkout/result?order=${o.id}`} className={`rounded-lg px-2.5 py-1 text-xs font-bold ${cls}`}>{label}</Link>
                  ) : <span className={`rounded-lg px-2.5 py-1 text-xs font-bold ${cls}`}>{label}</span>}
                  {["paid", "refunded"].includes(o.status) && o.total > 0 && (
                    <button type="button" disabled={busy === o.id} onClick={() => invoice(o)} className="flex items-center gap-1.5 rounded-lg bg-surface-2 px-3 py-1.5 text-xs font-bold text-ink-2 ring-1 ring-line transition hover:text-ink disabled:opacity-60">
                      {busy === o.id ? <Loader2 className="size-3.5 animate-spin" aria-hidden="true" /> : <Download className="size-3.5" aria-hidden="true" />}{t("invoice")}
                    </button>
                  )}
                  <span className="w-24 text-end font-mono font-black text-ink" dir="ltr">{o.total === 0 ? "FREE" : `${egp(o.total)} EGP`}</span>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}
