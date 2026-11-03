"use client";

import { useEffect, useState } from "react";
import { Link, localeHref } from "@/i18n/navigation";
import { useSearchParams } from "next/navigation";
import { ArrowLeft, Check, CircleAlert, FileSearch, Loader2, PartyPopper } from "lucide-react";
import { toneVar } from "@/components/ui/tones";
import { authBtn, Shine } from "@/components/page/AuthField";
import TransferPay from "@/components/checkout/TransferPay";
import { api } from "@/lib/api";
import { useTranslations } from "next-intl";

const egp = (n) => Number(n).toLocaleString("en-US", { maximumFractionDigits: 2 });

// Gateways decide the outcome by webhook and manual transfers by admin review; this page polls until it settles.
export default function CheckoutResult() {
  const t = useTranslations("Result");
  const id = useSearchParams().get("order");
  const [order, setOrder] = useState(null);
  const [transfer, setTransfer] = useState(null);
  const [error, setError] = useState(id ? "" : t("noOrder"));
  const [timedOut, setTimedOut] = useState(false);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (!id) return;
    let tries = 0;
    let timer;
    const poll = async () => {
      try {
        const r = await api(`/orders/${encodeURIComponent(id)}`);
        setOrder(r.data);
        setTransfer(r.transfer);
        if (r.data.status === "pending" && r.data.manual) return;
        if (r.data.status !== "pending" && r.data.status !== "review") return;
        if (++tries >= (r.data.status === "review" ? 120 : 30)) return setTimedOut(true);
        timer = setTimeout(poll, r.data.status === "review" ? 15000 : 2000);
      } catch (e) {
        if (e.status === 401) return window.location.assign(localeHref(`/auth/login?next=${encodeURIComponent(`/checkout/result?order=${id}`)}`));
        setError(e.message);
      }
    };
    poll();
    return () => clearTimeout(timer);
  }, [id, tick]);

  const status = error ? "error" : order?.status ?? "loading";
  const tone = toneVar(order?.course?.tone || "brand");

  if (status === "pending" && order.manual && transfer) {
    return (
      <section style={tone} className="relative isolate min-h-dvh overflow-hidden px-4 pt-28 pb-16 sm:px-5">
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-grid mask-fade-b opacity-60" />
        <div aria-hidden="true" className="absolute -top-40 right-[-10%] -z-10 size-[520px] rounded-full bg-[rgb(var(--c)/0.15)] blur-[120px]" />
        <h1 className="sr-only">{t("payTransfer")}</h1>
        <TransferPay order={order} transfer={transfer} onSubmitted={(o) => { setOrder(o); setTransfer(null); setTick((t) => t + 1); }} />
      </section>
    );
  }

  const paid = status === "paid";
  const review = status === "review";
  const failed = ["failed", "expired", "refunded", "error"].includes(status);

  return (
    <section style={tone} className="relative isolate grid min-h-dvh place-items-center overflow-hidden px-4 pt-28 pb-16">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-grid mask-fade-b opacity-60" />
      <div aria-hidden="true" className={`absolute top-1/4 left-1/2 -z-10 size-[520px] -translate-x-1/2 rounded-full blur-[130px] transition-colors duration-1000 ${paid ? "bg-emerald-500/20" : failed ? "bg-rose-500/15" : review ? "bg-amber-500/15" : "bg-[rgb(var(--c)/0.15)]"}`} />

      <div className="w-full max-w-md rounded-[2rem] border border-line bg-surface p-8 text-center shadow-float sm:p-10" role="status" aria-live="polite">
        <span className="relative mx-auto grid size-24 place-items-center">
          {!failed && <span aria-hidden="true" className={`absolute inset-0 animate-pulse-ring rounded-[1.75rem] ${paid ? "bg-emerald-500/25" : review ? "bg-amber-500/25" : "bg-[rgb(var(--c)/0.2)]"}`} />}
          <span className={`relative grid size-24 place-items-center rounded-[1.75rem] text-white transition-all duration-700 ${paid ? "scale-100 bg-gradient-to-br from-emerald-400 to-emerald-600 shadow-[0_24px_50px_-18px_rgb(16_185_129)]" : failed ? "bg-gradient-to-br from-rose-400 to-rose-600" : review ? "bg-gradient-to-br from-amber-400 to-orange-500" : "tone-icon"}`}>
            {paid ? <PartyPopper className="size-11 animate-[pop-in_.6s_cubic-bezier(.34,1.56,.64,1)]" aria-hidden="true" /> : failed ? <CircleAlert className="size-11" aria-hidden="true" /> : review ? <FileSearch className="size-11" aria-hidden="true" /> : <Loader2 className="size-10 animate-spin" aria-hidden="true" />}
          </span>
        </span>

        <h1 className="mt-7 text-2xl font-black text-ink">
          {paid ? t("paidTitle") : failed ? (status === "expired" ? t("expiredTitle") : t("failedTitle")) : review ? t("reviewTitle") : timedOut ? t("waitingTitle") : t("confirming")}
        </h1>
        <p className="mt-3 leading-7 text-ink-muted">
          {paid ? t("paidText")
            : failed ? error || (status === "expired" ? t("expiredText") : t("failedText"))
              : review ? t("reviewText")
                : timedOut ? t("waitingText") : t("dontClose")}
        </p>

        {review && (
          <ol className="mt-6 space-y-3 text-start text-sm">
            {[[t("r1"), true], [t("r2"), true], [t("r3"), false], [t("r4"), false]].map(([t, done], i) => (
              <li key={t} className="flex items-center gap-3">
                <span className={`grid size-7 shrink-0 place-items-center rounded-full text-xs font-black ${done ? "bg-emerald-500 text-white" : i === 2 ? "bg-amber-500/15 text-amber-600 ring-2 ring-amber-500/40 dark:text-amber-300" : "bg-surface-2 text-ink-muted ring-1 ring-line"}`}>
                  {done ? <Check className="size-3.5" strokeWidth={3} aria-hidden="true" /> : i === 2 ? <Loader2 className="size-3.5 animate-spin" aria-hidden="true" /> : i + 1}
                </span>
                <span className={done || i === 2 ? "font-bold text-ink" : "text-ink-muted"}>{t}</span>
              </li>
            ))}
          </ol>
        )}

        {order && (
          <div className="mt-6 rounded-2xl bg-surface-2 p-4 text-start">
            <p className="text-sm font-bold text-ink">{order.course?.title}</p>
            <p className="mt-1 flex justify-between text-xs text-ink-muted"><span>{t("amount")}</span>{order.total === 0 ? <span className="font-bold text-emerald-600 dark:text-emerald-400">{t("free")}</span> : <span className="font-mono font-bold text-ink" dir="ltr">{egp(order.total)} EGP</span>}</p>
            <p className="mt-1 flex justify-between text-xs text-ink-muted"><span>{t("orderNo")}</span><span className="font-mono" dir="ltr">{order.ref}</span></p>
            {order.payer && <p className="mt-1 flex justify-between text-xs text-ink-muted"><span>{t("from")}</span><span>{order.payer.name} · <span className="font-mono" dir="ltr">{order.payer.account}</span></span></p>}
          </div>
        )}

        <div className="mt-7 space-y-3">
          {paid && <Link href={`/learn/${order.course.slug}`} className={authBtn}><Shine />{t("start")}<ArrowLeft className="size-5" aria-hidden="true" /></Link>}
          {failed && order && <Link href={`/checkout/${order.course.slug}`} className={authBtn}><Shine />{t("retry")}<ArrowLeft className="size-5" aria-hidden="true" /></Link>}
          {review && <Link href="/dashboard/orders" className={authBtn}><Shine />{t("myOrders")}<ArrowLeft className="size-5" aria-hidden="true" /></Link>}
          <Link href="/courses" className="block text-sm font-bold text-ink-muted hover:text-ink">{t("browse")}</Link>
        </div>
      </div>
    </section>
  );
}
