"use client";

import { useState } from "react";
import { Link, localeHref } from "@/i18n/navigation";
import { ArrowLeft, Check, Eye, EyeOff, Info, KeyRound, Loader2, Lock, Mail, ShieldCheck, User } from "lucide-react";
import AuthField, { authBtn, Shine } from "@/components/page/AuthField";
import { Checkbox } from "@/components/ui/form";
import { api, safeNext } from "@/lib/api";
import { demo } from "@/data/demo/settings";
import { useTranslations } from "next-intl";

// Mirrors the API's Password::defaults(): min 8, letters, numbers.
const rules = [
  ["len", (p) => p.length >= 8],
  ["letter", (p) => /[A-Za-z]/.test(p)],
  ["digit", (p) => /\d/.test(p)],
];
const meter = ["bg-surface-2", "bg-rose-500", "bg-amber-500", "bg-emerald-500"];

export function EyeToggle({ show, onClick }) {
  const t = useTranslations("Auth");
  return (
    <button type="button" onClick={onClick} aria-label={show ? t("hidePw") : t("showPw")} className="grid size-9 place-items-center rounded-xl text-ink-muted transition hover:bg-surface-2 hover:text-ink">
      {show ? <EyeOff className="size-[18px]" /> : <Eye className="size-[18px]" />}
    </button>
  );
}

export function PasswordRules({ value }) {
  const t = useTranslations("Auth");
  const passed = rules.filter(([, test]) => test(value)).length;
  return (
    <div className="mt-3" aria-live="polite">
      <span className="grid grid-cols-3 gap-1.5" aria-hidden="true">
        {rules.map((_, i) => <span key={i} className={`h-1.5 rounded-full transition-colors duration-500 ${i < passed ? meter[passed] : "bg-surface-2"}`} />)}
      </span>
      <ul className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1.5 text-xs">
        {rules.map(([label, test]) => {
          const ok = test(value);
          return (
            <li key={label} className={`flex items-center gap-1.5 font-bold transition-colors duration-300 ${ok ? "text-emerald-600 dark:text-emerald-400" : "text-ink-muted"}`}>
              <span className={`grid size-4 place-items-center rounded-full transition-all duration-300 ${ok ? "scale-100 bg-emerald-500 text-white" : "scale-90 bg-surface-2"}`}>
                <Check className={`size-2.5 transition-opacity ${ok ? "opacity-100" : "opacity-0"}`} strokeWidth={4} aria-hidden="true" />
              </span>
              {t(`rules.${label}`)}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export const serverErrors = (ex) => Object.fromEntries(Object.entries(ex.errors).map(([k, v]) => [k === "password_confirmation" ? "confirm" : k, v[0]]));

export default function AuthForm({ mode }) {
  const t = useTranslations("Auth");
  const register = mode === "register";
  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "", agree: false, remember: true });
  const [show, setShow] = useState(false);
  const [errors, setErrors] = useState({});
  const [note, setNote] = useState(null);
  const [busy, setBusy] = useState(false);
  const [twoFactor, setTwoFactor] = useState(null);
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.type === "checkbox" ? e.target.checked : e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    const err = {};
    if (register && form.name.trim().length < 2) err.name = t("errName");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) err.email = t("errEmail");
    if (register ? !rules.every(([, test]) => test(form.password)) : !form.password) err.password = register ? t("errPwRules") : t("errPw");
    if (register && form.confirm !== form.password) err.confirm = t("errConfirm");
    if (register && !form.agree) err.agree = t("errAgree");
    setErrors(err);
    setNote(null);
    if (Object.keys(err).length) return;

    setBusy(true);
    const next = safeNext(new URLSearchParams(window.location.search).get("next"));
    try {
      if (register) {
        await api("/auth/register", { method: "POST", body: { name: form.name, email: form.email, password: form.password, password_confirmation: form.confirm, agree: form.agree } });
        setNote({ ok: true, text: t("created", { email: form.email }) });
        setTimeout(() => window.location.assign(localeHref(next)), 1800);
      } else {
        const r = await api("/auth/login", { method: "POST", body: { email: form.email, password: form.password, remember: form.remember } });
        if (r?.two_factor) {
          setTwoFactor({ code: "", recovery: false });
          setBusy(false);
          return;
        }
        setNote({ ok: true, text: t("welcome") });
        window.location.assign(localeHref(next));
      }
    } catch (ex) {
      const server = serverErrors(ex);
      setErrors(server);
      if (!Object.keys(server).length) setNote({ ok: false, text: ex.message });
      setBusy(false);
    }
  };

  const verify = async (e) => {
    e.preventDefault();
    setBusy(true);
    setErrors({});
    try {
      await api("/auth/2fa/challenge", { method: "POST", body: twoFactor.recovery ? { recovery_code: twoFactor.code } : { code: twoFactor.code } });
      setNote({ ok: true, text: t("welcome") });
      window.location.assign(localeHref(safeNext(new URLSearchParams(window.location.search).get("next"))));
    } catch (ex) {
      setErrors({ code: ex.errors.code?.[0] ?? ex.message });
      setTwoFactor((t) => ({ ...t, code: "" }));
      setBusy(false);
    }
  };

  if (twoFactor) {
    const ok = twoFactor.recovery ? twoFactor.code.length === 11 : twoFactor.code.length === 6;
    return (
      <form onSubmit={verify} noValidate className="space-y-5">
        <p className="flex items-start gap-2 rounded-2xl bg-blue-500/10 p-4 text-sm leading-7 text-ink-2"><ShieldCheck className="mt-1 size-4 shrink-0 text-blue-600 dark:text-cyan-300" aria-hidden="true" />{twoFactor.recovery ? t("recoveryHint") : t("totpHint")}</p>
        <AuthField label={twoFactor.recovery ? t("recoveryCode") : t("code")} icon={KeyRound} value={twoFactor.code} onChange={(e) => setTwoFactor((t) => ({ ...t, code: t.recovery ? e.target.value.toUpperCase().slice(0, 11) : e.target.value.replace(/\D/g, "").slice(0, 6) }))} inputMode={twoFactor.recovery ? "text" : "numeric"} autoComplete="one-time-code" dir="ltr" placeholder={twoFactor.recovery ? "XXXXX-XXXXX" : "000000"} error={errors.code} autoFocus />
        <button type="submit" disabled={busy || !ok || note?.ok} className={authBtn}><Shine />{busy ? <Loader2 className="size-5 animate-spin" aria-hidden="true" /> : null}{busy ? t("wait") : t("confirm")}</button>
        <button type="button" onClick={() => setTwoFactor((t) => ({ code: "", recovery: !t.recovery }))} className="w-full text-center text-sm font-bold text-blue-600 hover:underline dark:text-cyan-300">{twoFactor.recovery ? t("useApp") : t("noPhone")}</button>
        {note && <p role="status" className="rounded-2xl bg-emerald-500/10 p-3.5 text-sm font-semibold text-emerald-700 dark:text-emerald-300">{note.text}</p>}
      </form>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="space-y-5">
      {!register && demo.showLogin && (
        <button
          type="button"
          onClick={() => setForm((f) => ({ ...f, email: demo.student.email, password: demo.student.password }))}
          className="flex w-full items-center gap-3 rounded-2xl border border-dashed border-blue-500/40 bg-blue-500/[0.06] px-4 py-3 text-start text-sm transition hover:bg-blue-500/10"
        >
          <Info className="size-4 shrink-0 text-blue-600 dark:text-cyan-300" aria-hidden="true" />
          <span className="min-w-0">
            <b className="block text-ink">{t("demoTitle")}</b>
            <span className="block truncate font-mono text-xs text-ink-muted" dir="ltr">{demo.student.email} · {demo.student.password}</span>
          </span>
        </button>
      )}
      {register && <AuthField label={t("name")} icon={User} value={form.name} onChange={set("name")} autoComplete="name" placeholder={t("namePh")} error={errors.name} />}
      <AuthField label={t("email")} icon={Mail} type="email" value={form.email} onChange={set("email")} autoComplete="email" dir="ltr" placeholder="you@mail.com" error={errors.email} />
      <div>
        <AuthField
          label={t("password")}
          icon={Lock}
          type={show ? "text" : "password"}
          value={form.password}
          onChange={set("password")}
          autoComplete={register ? "new-password" : "current-password"}
          dir="ltr"
          placeholder="••••••••"
          error={errors.password}
          aside={!register && <Link href="/auth/forgot-password" className="text-xs font-bold text-blue-600 hover:underline dark:text-cyan-300">{t("forgot")}</Link>}
          end={<EyeToggle show={show} onClick={() => setShow((v) => !v)} />}
        />
        {register && <PasswordRules value={form.password} />}
      </div>
      {register && <AuthField label={t("confirmPw")} icon={Lock} type={show ? "text" : "password"} value={form.confirm} onChange={set("confirm")} autoComplete="new-password" dir="ltr" placeholder="••••••••" error={errors.confirm} />}

      <Checkbox checked={register ? form.agree : form.remember} onChange={(v) => setForm((f) => ({ ...f, [register ? "agree" : "remember"]: v }))} error={errors.agree}>
        {register ? (
          <>{t("agree")} <Link href="/terms" className="font-bold text-blue-600 hover:underline dark:text-cyan-300">{t("terms")}</Link>{t("and")}<Link href="/privacy" className="font-bold text-blue-600 hover:underline dark:text-cyan-300">{t("privacy")}</Link></>
        ) : t("remember")}
      </Checkbox>
      {errors.agree && <span className="-mt-3 block text-xs font-bold text-rose-500" role="alert">{errors.agree}</span>}

      <button type="submit" disabled={busy || note?.ok} className={authBtn}>
        <Shine />
        {busy ? <Loader2 className="size-5 animate-spin" aria-hidden="true" /> : null}
        {busy ? t("wait") : register ? t("createFree") : t("login")}
        {!busy && <ArrowLeft className="size-5 transition-transform duration-300 rtl:group-hover/btn:-translate-x-1 ltr:group-hover/btn:translate-x-1" aria-hidden="true" />}
      </button>

      {note && (
        <p role="status" className={`flex items-center gap-2 rounded-2xl p-3.5 text-sm font-semibold ${note.ok ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300" : "bg-rose-500/10 text-rose-700 dark:text-rose-300"}`}>
          <Info className="size-4 shrink-0" aria-hidden="true" />{note.text}
        </p>
      )}

      <p className="text-center text-sm text-ink-muted">
        {register ? t("haveAccount") : t("firstTime")}
        <Link href={register ? "/auth/login" : "/auth/register"} className="font-bold text-blue-600 hover:underline dark:text-cyan-300">{register ? t("loginHere") : t("createAccount")}</Link>
      </p>
    </form>
  );
}
