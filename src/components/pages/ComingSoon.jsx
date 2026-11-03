"use client";

import { useEffect, useState } from "react";
import { ArrowLeft, BellRing, Check, Sparkles } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import Logo from "@/components/ui/Logo";

// Launch date of the countdown. Set your own; the clock simply stops at zero.
const LAUNCH = Date.UTC(2027, 0, 15, 10);

const split = (ms) => {
  const s = Math.max(0, Math.floor(ms / 1000));
  return [Math.floor(s / 86400), Math.floor((s % 86400) / 3600), Math.floor((s % 3600) / 60), s % 60];
};

export default function ComingSoon() {
  const t = useTranslations("Soon");
  const [left, setLeft] = useState(null);
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    const tick = () => setLeft(split(LAUNCH - Date.now()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <section data-theme="dark" className="relative isolate grid min-h-dvh place-items-center overflow-hidden bg-night px-5 py-16 text-white">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-grid opacity-40 [--line:rgb(255_255_255/0.05)]" />
      <div aria-hidden="true" className="absolute -top-40 start-1/4 -z-10 size-[520px] animate-drift-a rounded-full bg-blue-600/40 blur-[130px]" />
      <div aria-hidden="true" className="absolute -bottom-40 end-1/4 -z-10 size-[460px] animate-drift-b rounded-full bg-cyan-400/25 blur-[130px]" />

      <div className="absolute top-6 start-6"><Logo dark /></div>

      <div className="w-full max-w-2xl text-center">
        <span className="inline-flex items-center gap-2 rounded-full bg-white/[0.07] px-4 py-1.5 text-sm font-bold text-cyan-300 ring-1 ring-white/10">
          <Sparkles className="size-4" aria-hidden="true" />
          {t("tag")}
        </span>
        <h1 className="mt-6 text-4xl leading-tight font-black text-balance sm:text-6xl sm:leading-tight">{t("heading")}</h1>
        <p className="mx-auto mt-5 max-w-xl text-lg leading-8 text-slate-300">{t("text")}</p>

        <dl className="mx-auto mt-10 grid max-w-lg grid-cols-4 gap-3" dir="ltr">
          {["days", "hours", "minutes", "seconds"].map((k, i) => (
            <div key={k} className="rounded-2xl bg-white/[0.05] py-5 ring-1 ring-white/10 backdrop-blur">
              <dd className="font-mono text-3xl font-black tabular-nums sm:text-4xl">{left ? String(left[i]).padStart(2, "0") : "--"}</dd>
              <dt className="mt-1 text-xs text-slate-400">{t(k)}</dt>
            </div>
          ))}
        </dl>

        {done ? (
          <p className="mx-auto mt-10 flex max-w-md items-center justify-center gap-2 rounded-2xl bg-emerald-500/15 px-5 py-4 font-bold text-emerald-300 ring-1 ring-emerald-500/30">
            <Check className="size-5" aria-hidden="true" />
            {t("done")}
          </p>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (/^\S+@\S+\.\S+$/.test(email)) setDone(true);
            }}
            className="mx-auto mt-10 flex max-w-md gap-2 rounded-2xl bg-white/[0.06] p-1.5 ring-1 ring-white/10 focus-within:ring-cyan-400/60"
          >
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder={t("email")} aria-label={t("email")} dir="ltr" className="min-w-0 flex-1 bg-transparent px-4 text-white outline-none placeholder:text-slate-500" />
            <button type="submit" className="inline-flex h-11 items-center gap-2 rounded-xl bg-brand-gradient px-5 text-sm font-extrabold text-white shadow-glow transition hover:brightness-110">
              <BellRing className="size-4" aria-hidden="true" />
              {t("notify")}
            </button>
          </form>
        )}

        <Link href="/" className="mt-10 inline-flex items-center gap-2 text-sm font-bold text-slate-400 transition hover:text-white">
          <ArrowLeft className="size-4 ltr:rotate-180" aria-hidden="true" />
          {t("back")}
        </Link>
      </div>
    </section>
  );
}
