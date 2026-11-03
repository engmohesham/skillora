import { BadgeCheck, Lock, ShieldCheck, Star } from "lucide-react";
import HeroCode from "@/components/home/HeroCode";
import { AuthStage, AuthSwitch } from "@/components/page/AuthSwitch";
import { useTranslations } from "next-intl";

export function AuthTitle({ title, text }) {
  return (
    <>
      <h1 className="text-[2rem] leading-tight font-black text-ink">{title}</h1>
      <p className="mt-2 mb-8 leading-7 text-ink-muted">{text}</p>
    </>
  );
}

// Rendered once by app/auth/layout.jsx, so it survives navigation between auth pages.
export default function AuthShell({ children }) {
  const t = useTranslations("Auth");
  return (
    <section className="relative isolate min-h-dvh overflow-hidden pt-24 pb-10 lg:pt-28">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-grid mask-fade-b opacity-70" />
      <div aria-hidden="true" className="absolute -top-40 right-[-10%] -z-10 size-[560px] animate-drift-a rounded-full bg-blue-500/15 blur-[130px]" />
      <div aria-hidden="true" className="absolute bottom-[-20%] left-[30%] -z-10 size-[420px] animate-drift-b rounded-full bg-cyan-400/10 blur-[120px]" />

      <div className="mx-auto grid max-w-7xl gap-5 px-4 sm:px-5 lg:min-h-[calc(100dvh-9.5rem)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
        <div className="flex flex-col justify-center rounded-[2rem] border border-line bg-surface/85 p-6 shadow-float backdrop-blur-xl sm:p-10 lg:px-14">
          <div className="mx-auto w-full max-w-md">
            <AuthSwitch />
            <AuthStage>{children}</AuthStage>
            <p className="mt-8 flex items-center justify-center gap-2 border-t border-line pt-5 text-xs text-ink-muted">
              <ShieldCheck className="size-4 text-emerald-500" aria-hidden="true" />
              {t("secure")}
            </p>
          </div>
        </div>

        <div data-theme="dark" className="relative isolate hidden overflow-hidden rounded-[2rem] bg-night p-10 text-white lg:flex lg:flex-col xl:p-12">
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-grid opacity-60 [--line:rgb(255_255_255/0.05)]" />
          <div aria-hidden="true" className="absolute -top-24 -left-24 -z-10 size-96 animate-drift-a rounded-full bg-blue-600/45 blur-[100px]" />
          <div aria-hidden="true" className="absolute -right-20 -bottom-28 -z-10 size-80 animate-drift-b rounded-full bg-cyan-400/20 blur-[90px]" />

          <div className="flex items-center gap-3">
            <span className="grid size-11 place-items-center rounded-xl bg-brand-gradient font-mono text-sm font-semibold shadow-glow" dir="ltr">&lt;/&gt;</span>
            <span className="text-xs font-bold tracking-wide text-slate-400">Skillora Academy</span>
          </div>
          <p className="mt-8 text-[2.4rem] leading-[1.35] font-black text-balance">
            {t("shellTitle1")}<span className="text-gradient">{t("shellTitle2")}</span>
          </p>
          <p className="mt-3 max-w-md leading-8 text-slate-400">{t("shellText")}</p>

          <div className="relative mt-16 flex-1">
            <div className="relative z-10 mx-auto h-[250px] max-w-md overflow-hidden rounded-2xl bg-[#0b1220]/90 shadow-[0_40px_80px_-30px_rgb(0_0_0/0.9)] ring-1 ring-white/10 backdrop-blur">
              <HeroCode />
            </div>

            <div className="absolute -top-12 -left-2 z-20 flex animate-float-y items-center gap-3 rounded-2xl bg-white/[0.07] p-3 pe-4 ring-1 ring-white/10 backdrop-blur-md">
              <span className="relative grid size-11 place-items-center">
                <svg viewBox="0 0 36 36" className="absolute inset-0 -rotate-90" aria-hidden="true">
                  <circle cx="18" cy="18" r="15" fill="none" stroke="rgb(255 255 255 / 0.1)" strokeWidth="3.5" />
                  <circle cx="18" cy="18" r="15" fill="none" stroke="url(#auth-ring)" strokeWidth="3.5" strokeLinecap="round" strokeDasharray="94.2" strokeDashoffset="30" />
                  <defs><linearGradient id="auth-ring"><stop stopColor="#2563eb" /><stop offset="1" stopColor="#22d3ee" /></linearGradient></defs>
                </svg>
                <span className="font-mono text-[10px] font-bold">68%</span>
              </span>
              <span><span className="block text-[11px] text-slate-400">{t("progress")}</span><span className="text-sm font-bold">{t("unitOf")}</span></span>
            </div>

            <div className="absolute right-0 -bottom-2 z-20 flex animate-float-y items-center gap-2.5 rounded-2xl bg-white/[0.07] p-3 pe-4 ring-1 ring-white/10 backdrop-blur-md [animation-delay:-3s]">
              <span className="grid size-9 place-items-center rounded-xl bg-emerald-500/15 text-emerald-300"><BadgeCheck className="size-5" aria-hidden="true" /></span>
              <span><span className="block text-[11px] text-slate-400">{t("newCert")}</span><span className="font-mono text-xs font-bold text-emerald-300" dir="ltr">SK-7F3K-92 ✓</span></span>
            </div>
          </div>

          <div className="mt-10 flex items-center justify-between gap-4 rounded-2xl bg-white/[0.04] p-4 ring-1 ring-white/10">
            <div className="flex items-center gap-3">
              <span className="flex -space-x-2 rtl:space-x-reverse" aria-hidden="true">
                {["from-blue-500 to-cyan-400", "from-violet-500 to-fuchsia-400", "from-emerald-500 to-teal-400", "from-amber-500 to-orange-400"].map((g, i) => [t.raw("avatars")[i], g]).map(([l, g]) => (
                  <span key={l} className={`grid size-9 place-items-center rounded-full bg-gradient-to-br ${g} text-xs font-black ring-2 ring-night`}>{l}</span>
                ))}
              </span>
              <span className="text-sm"><b className="font-mono">+4,000</b> <span className="text-slate-400">{t("learning")}</span></span>
            </div>
            <span className="flex items-center gap-1 text-sm font-bold"><Star className="size-4 fill-amber-400 text-amber-400" aria-hidden="true" />4.9</span>
          </div>
          <p className="mt-4 flex items-center gap-1.5 text-[11px] text-slate-500"><Lock className="size-3" aria-hidden="true" />{t("firstFree")}</p>
        </div>
      </div>
    </section>
  );
}
