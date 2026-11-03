"use client";

import { useEffect, useState } from "react";
import { Link, localeHref } from "@/i18n/navigation";
import {
  ArrowLeft, BadgeCheck, Banknote, BookOpen, Check, Clock, CreditCard, FileSearch, Info, Loader2, Lock, MailWarning, RotateCcw, ShieldCheck, Star, Store, TicketPercent, X, Zap,
} from "lucide-react";
import { toneVar } from "@/components/ui/tones";
import { authBtn, Shine } from "@/components/page/AuthField";
import { Input } from "@/components/ui/form";
import { api } from "@/lib/api";
import { useTranslations } from "next-intl";

const egp = (n) => Number(n).toLocaleString("en-US", { maximumFractionDigits: 2 });

// Order is fixed so the picker doesn't reshuffle when the admin toggles a gateway.
const METHODS = { paymob: CreditCard, kashier: Zap, fawry: Store, transfer: Banknote };
const ORDER = ["paymob", "kashier", "fawry", "transfer"];

function Row({ label, value, tone = "text-ink", big }) {
  return (
    <div className={`flex items-baseline justify-between gap-3 ${big ? "pt-4" : ""}`}>
      <dt className={big ? "font-extrabold text-ink" : "text-sm text-ink-muted"}>{label}</dt>
      <dd className={`font-mono ${big ? "text-3xl font-black" : "text-sm font-bold"} ${tone}`} dir="ltr">{value}</dd>
    </div>
  );
}

export default function CheckoutPanel({ course }) {
  const tx = useTranslations("Checkout");
  const lv = useTranslations("Common.level");
  const steps = tx.raw("steps");
  const [quote, setQuote] = useState(null);
  const [state, setState] = useState("loading"); // loading | ready | enrolled | unverified | review
  const [method, setMethod] = useState(null);
  const [code, setCode] = useState("");
  const [applied, setApplied] = useState(null);
  const [couponError, setCouponError] = useState("");
  const [checking, setChecking] = useState(false);
  const [paying, setPaying] = useState(false);
  const [error, setError] = useState("");
  const [resent, setResent] = useState("");
  const next = `/checkout/${course.slug}`;

  useEffect(() => {
    api("/checkout/quote", { method: "POST", body: { course: course.slug } })
      .then((r) => {
        setQuote(r.data);
        setMethod(ORDER.find((m) => r.data.methods.includes(m)) ?? null);
        setState(r.data.enrolled ? "enrolled" : r.data.inReview ? "review" : "ready");
      })
      .catch((e) => {
        if (e.status === 401) window.location.assign(localeHref(`/auth/login?next=${encodeURIComponent(next)}`));
        else { setError(e.message); setState("ready"); }
      });
  }, [course.slug, next]);

  const applyCoupon = async (e) => {
    e.preventDefault();
    if (!code.trim()) return;
    setChecking(true);
    setCouponError("");
    try {
      const r = await api("/checkout/quote", { method: "POST", body: { course: course.slug, coupon: code } });
      setQuote(r.data);
      setApplied(r.data.coupon);
    } catch (ex) {
      setCouponError(ex.errors.coupon?.[0] || ex.message);
    }
    setChecking(false);
  };

  const removeCoupon = async () => {
    setApplied(null);
    setCode("");
    const r = await api("/checkout/quote", { method: "POST", body: { course: course.slug } }).catch(() => null);
    if (r) setQuote(r.data);
  };

  const pay = async () => {
    setPaying(true);
    setError("");
    try {
      const r = await api("/checkout", { method: "POST", body: { course: course.slug, coupon: applied?.code, method: free ? null : method } });
      window.location.assign(localeHref(r.data.checkoutUrl || `/checkout/result?order=${r.data.order.id}`));
    } catch (ex) {
      if (ex.status === 403) setState("unverified");
      else if (ex.status === 409) window.location.reload();
      else if (ex.errors.method) setError(ex.errors.method[0]);
      else if (ex.errors.coupon) { setApplied(null); setCouponError(ex.errors.coupon[0]); removeCoupon(); }
      else setError(ex.message);
      setPaying(false);
    }
  };

  const resend = async () => {
    try {
      setResent((await api("/auth/email/resend", { method: "POST" })).message);
    } catch (ex) {
      setResent(ex.message);
    }
  };

  const free = quote && quote.total === 0;
  const available = quote ? ORDER.filter((m) => quote.methods.includes(m)) : [];
  // Two card gateways look the same to a student, so Kashier steps aside when Paymob is on.
  const shown = available.filter((m) => !(m === "kashier" && available.includes("paymob")));
  const noMethod = quote && !free && !available.length;

  return (
    <section style={toneVar(course.tone)} className="relative isolate min-h-dvh overflow-hidden pt-28 pb-20">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-grid mask-fade-b opacity-60" />
      <div aria-hidden="true" className="absolute -top-40 right-[-10%] -z-10 size-[520px] animate-drift-a rounded-full bg-[rgb(var(--c)/0.15)] blur-[120px]" />

      <div className="mx-auto max-w-6xl px-4 sm:px-5">
        <ol className="mx-auto mb-10 flex max-w-lg items-center" aria-label={tx("stepsLabel")}>
          {steps.map((s, i) => (
            <li key={s} className="flex flex-1 items-center last:flex-none">
              <span className="flex items-center gap-2">
                <span className={`grid size-8 place-items-center rounded-full text-xs font-black transition ${i === 0 ? "bg-emerald-500 text-white" : i === 1 ? "tone-icon shadow-[0_8px_20px_-6px_rgb(var(--c))]" : "bg-surface-2 text-ink-muted ring-1 ring-line"}`}>
                  {i === 0 ? <Check className="size-4" strokeWidth={3} aria-hidden="true" /> : i + 1}
                </span>
                <span className={`text-sm font-bold ${i === 2 ? "text-ink-muted" : "text-ink"}`}>{s}</span>
              </span>
              {i < steps.length - 1 && <span aria-hidden="true" className={`mx-3 h-0.5 flex-1 rounded-full ${i === 0 ? "rtl:bg-gradient-to-l ltr:bg-gradient-to-r from-[rgb(var(--c))] to-emerald-500" : "bg-line"}`} />}
            </li>
          ))}
        </ol>

        <div className="grid items-start gap-6 lg:grid-cols-[1fr_400px]">
          <div className="space-y-6">
            <article className="overflow-hidden rounded-[2rem] border border-line bg-surface">
              <div className="relative flex items-center gap-5 overflow-hidden bg-night p-6 text-white sm:p-8">
                <div aria-hidden="true" className="absolute inset-0 bg-grid opacity-60 [--line:rgb(255_255_255/0.05)]" />
                <div aria-hidden="true" className="absolute -top-16 -left-10 size-56 rounded-full bg-[rgb(var(--c)/0.5)] blur-[70px]" />
                <span className="relative grid size-20 shrink-0 place-items-center rounded-2xl bg-white/[0.06] font-mono text-2xl font-bold text-[rgb(var(--c))] ring-1 ring-white/10 sm:size-24 sm:text-3xl" dir="ltr">{course.glyph}</span>
                <div className="relative min-w-0">
                  <p className="font-mono text-[11px] text-slate-400" dir="ltr">{course.file}</p>
                  <h1 className="mt-1 text-xl leading-snug font-black sm:text-2xl">{course.title}</h1>
                  <p className="mt-2 text-sm text-slate-300">{tx("byLevel", { instructor: course.instructor, level: lv.has(course.level) ? lv(course.level) : course.level })}</p>
                </div>
              </div>
              <ul className="grid grid-cols-3 divide-x divide-x-reverse divide-line text-center">
                {[[BookOpen, tx("lessonsN", { n: course.lessons })], [Clock, tx("hoursN", { n: course.hours })], [Star, course.reviews > 0 ? tx("ratingN", { n: course.rating }) : tx("newCourse")]].map(([I, t]) => (
                  <li key={t} className="flex items-center justify-center gap-2 py-4 text-sm font-bold text-ink-2"><I className="size-4 text-[rgb(var(--c))]" aria-hidden="true" />{t}</li>
                ))}
              </ul>
            </article>

            <div className="rounded-[2rem] border border-line bg-surface p-6 sm:p-8">
              <h2 className="font-extrabold text-ink">{tx("includes")}</h2>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {[...course.learn, tx("lifetime"), tx("cert")].map((l) => (
                  <li key={l} className="flex items-start gap-3 text-sm leading-7 text-ink-2"><span className="tone-icon mt-0.5 size-5 shrink-0 rounded-full"><Check className="size-3" strokeWidth={3.5} aria-hidden="true" /></span>{l}</li>
                ))}
              </ul>
            </div>

            <div className="flex items-start gap-4 rounded-[2rem] border border-emerald-500/25 bg-emerald-500/[0.06] p-6">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-emerald-500 text-white"><RotateCcw className="size-5" aria-hidden="true" /></span>
              <div>
                <p className="font-extrabold text-ink">{tx("refundTitle")}</p>
                <p className="mt-1 text-sm leading-7 text-ink-muted">{tx("refundText")}<Link href="/refund-policy" className="font-bold text-emerald-700 hover:underline dark:text-emerald-400">{tx("refundLink")}</Link></p>
              </div>
            </div>
          </div>

          <aside className="lg:sticky lg:top-28" aria-label={tx("summary")}>
            <div className="overflow-hidden rounded-[2rem] border border-line bg-surface shadow-float">
              <div className="p-6 sm:p-7">
                <h2 className="text-lg font-extrabold text-ink">{tx("summary")}</h2>

                {state === "loading" ? (
                  <div className="mt-6 space-y-3" aria-busy="true">
                    {[70, 50, 90].map((w) => <span key={w} className="block h-4 animate-pulse rounded-md bg-surface-2" style={{ width: `${w}%` }} />)}
                    <span className="mt-6 block h-12 animate-pulse rounded-2xl bg-surface-2" />
                  </div>
                ) : state === "enrolled" ? (
                  <div className="mt-6 text-center">
                    <span className="mx-auto grid size-16 place-items-center rounded-2xl bg-emerald-500/10 text-emerald-500"><BadgeCheck className="size-8" aria-hidden="true" /></span>
                    <p className="mt-4 font-extrabold text-ink">{tx("enrolled")}</p>
                    <Link href={`/learn/${course.slug}`} className={`${authBtn} mt-6`}><Shine />{tx("continue")}<ArrowLeft className="size-5" aria-hidden="true" /></Link>
                  </div>
                ) : state === "review" ? (
                  <div className="mt-6 text-center">
                    <span className="mx-auto grid size-16 place-items-center rounded-2xl bg-amber-500/10 text-amber-500"><FileSearch className="size-8" aria-hidden="true" /></span>
                    <p className="mt-4 font-extrabold text-ink">{tx("reviewing")}</p>
                    <p className="mt-2 text-sm leading-7 text-ink-muted">{tx("reviewingText")}</p>
                    <Link href={`/checkout/result?order=${quote.inReview}`} className={`${authBtn} mt-6`}><Shine />{tx("track")}<ArrowLeft className="size-5" aria-hidden="true" /></Link>
                  </div>
                ) : state === "unverified" ? (
                  <div className="mt-6 text-center">
                    <span className="mx-auto grid size-16 place-items-center rounded-2xl bg-amber-500/10 text-amber-500"><MailWarning className="size-8" aria-hidden="true" /></span>
                    <p className="mt-4 font-extrabold text-ink">{tx("verifyFirst")}</p>
                    <p className="mt-2 text-sm leading-7 text-ink-muted">{tx("verifyText")}</p>
                    <button type="button" onClick={resend} className="mt-5 w-full rounded-2xl py-3 text-sm font-bold text-blue-600 ring-1 ring-line transition hover:bg-surface-2 dark:text-cyan-300">{tx("resend")}</button>
                    {resent && <p role="status" className="mt-3 text-xs font-bold text-ink-muted">{resent}</p>}
                  </div>
                ) : (
                  <>
                    <form onSubmit={applyCoupon} className="mt-6">
                      <label htmlFor="coupon" className="mb-2 flex items-center gap-1.5 text-sm font-bold text-ink-2"><TicketPercent className="size-4 text-[rgb(var(--c))]" aria-hidden="true" />{tx("coupon")}</label>
                      {applied ? (
                        <div className="flex animate-[pop-in_.4s_cubic-bezier(.34,1.56,.64,1)] items-center gap-3 rounded-2xl border border-dashed border-emerald-500/50 bg-emerald-500/[0.07] p-3">
                          <span className="grid size-9 place-items-center rounded-xl bg-emerald-500 text-white"><Check className="size-4" strokeWidth={3} aria-hidden="true" /></span>
                          <span className="flex-1">
                            <span className="block font-mono text-sm font-black text-emerald-700 dark:text-emerald-300" dir="ltr">{applied.code}</span>
                            <span className="text-xs text-ink-muted">{applied.type === "percent" ? tx("percentOff", { n: applied.value }) : tx("fixedOff", { n: applied.value })}</span>
                          </span>
                          <button type="button" onClick={removeCoupon} aria-label={tx("removeCode")} className="grid size-8 place-items-center rounded-lg text-ink-muted hover:bg-surface-2 hover:text-ink"><X className="size-4" /></button>
                        </div>
                      ) : (
                        <div className="flex gap-2">
                          <Input id="coupon" value={code} onChange={(e) => { setCode(e.target.value.toUpperCase()); setCouponError(""); }} placeholder="RAMADAN30" dir="ltr" autoComplete="off" error={couponError}
                            wrapClassName="min-w-0 flex-1" className="font-mono text-sm tracking-wider uppercase" />
                          <button type="submit" disabled={checking || !code.trim()} className="h-12 shrink-0 rounded-2xl bg-ink px-5 text-sm font-extrabold text-surface transition hover:opacity-90 disabled:opacity-40">
                            {checking ? <Loader2 className="size-4 animate-spin" aria-label={tx("checking")} /> : tx("apply")}
                          </button>
                        </div>
                      )}
                      {couponError && <p role="alert" className="mt-2 text-xs font-bold text-rose-500">{couponError}</p>}
                    </form>

                    {quote && (
                      <dl className="mt-6 space-y-3 border-t border-dashed border-line pt-5">
                        <Row label={tx("coursePrice")} value={`${egp(quote.subtotal)} EGP`} />
                        {quote.discount > 0 && <Row label={tx("discount")} value={`−${egp(quote.discount)} EGP`} tone="text-emerald-600 dark:text-emerald-400" />}
                        <div className="border-t border-line">{free ? <div className="flex items-baseline justify-between pt-4"><dt className="font-extrabold text-ink">{tx("total")}</dt><dd className="text-3xl font-black text-emerald-600 dark:text-emerald-400">{tx("free")}</dd></div> : <Row big label={tx("total")} value={`${egp(quote.total)} EGP`} />}</div>
                      </dl>
                    )}

                    {quote && !free && shown.length > 0 && (
                      <fieldset className="mt-6">
                        <legend className="mb-2 text-sm font-bold text-ink-2">{tx("howPay")}</legend>
                        <div className="space-y-2">
                          {shown.map((m) => {
                            const Icon = METHODS[m];
                            const on = method === m;
                            return (
                              <label key={m} className={`flex cursor-pointer items-center gap-3 rounded-2xl p-3 ring-1 transition ${on ? "bg-[rgb(var(--c)/0.07)] ring-2 ring-[rgb(var(--c))]" : "ring-line hover:bg-surface-2"}`}>
                                <input type="radio" name="method" value={m} checked={on} onChange={() => setMethod(m)} className="sr-only" />
                                <span className={`grid size-10 shrink-0 place-items-center rounded-xl transition ${on ? "tone-icon" : "bg-surface-2 text-ink-muted"}`}><Icon className="size-5" aria-hidden="true" /></span>
                                <span className="min-w-0 flex-1">
                                  <span className="block text-sm font-extrabold text-ink">{tx(`methods.${m}.title`)}</span>
                                  <span className="block truncate text-[11px] text-ink-muted">{tx(`methods.${m}.text`)}</span>
                                </span>
                                <span className={`hidden shrink-0 rounded-md px-1.5 py-0.5 text-[10px] font-bold sm:block ${m === "transfer" ? "bg-amber-500/10 text-amber-700 dark:text-amber-300" : "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"}`}>{tx(`methods.${m}.note`)}</span>
                                <span aria-hidden="true" className={`grid size-5 shrink-0 place-items-center rounded-full ring-2 transition ${on ? "bg-[rgb(var(--c))] ring-[rgb(var(--c))]" : "ring-line"}`}>{on && <Check className="size-3 text-white" strokeWidth={4} />}</span>
                              </label>
                            );
                          })}
                        </div>
                      </fieldset>
                    )}

                    {noMethod ? (
                      <p role="alert" className="mt-6 flex items-center gap-2 rounded-2xl bg-amber-500/10 p-3 text-sm font-semibold text-amber-800 dark:text-amber-200"><Info className="size-4 shrink-0" aria-hidden="true" />{tx("paused")}</p>
                    ) : (
                      <button type="button" onClick={pay} disabled={paying || !quote} className={`${authBtn} mt-6`}>
                        <Shine />
                        {paying ? <Loader2 className="size-5 animate-spin" aria-hidden="true" /> : <Lock className="size-4" aria-hidden="true" />}
                        {paying ? tx("preparing") : free ? tx("enrollFree") : method === "transfer" ? tx("toTransfer") : tx("payN", { n: quote ? egp(quote.total) : "" })}
                      </button>
                    )}
                    {error && <p role="alert" className="mt-3 flex items-center gap-2 rounded-2xl bg-rose-500/10 p-3 text-sm font-semibold text-rose-700 dark:text-rose-300"><Info className="size-4 shrink-0" aria-hidden="true" />{error}</p>}
                  </>
                )}
              </div>

              <div className="border-t border-line bg-surface-2/60 px-6 py-5 sm:px-7">
                <p className="flex items-center gap-2 text-xs font-bold text-ink-2"><ShieldCheck className="size-4 text-emerald-500" aria-hidden="true" />
                  {method === "transfer" ? tx("transferSafe") : tx("gatewaySafe")}
                </p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
