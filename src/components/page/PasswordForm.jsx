"use client";

import { useEffect, useState } from "react";
import { Link } from "@/i18n/navigation";
import { useSearchParams } from "next/navigation";
import { ArrowLeft, ArrowRight, Info, KeyRound, Loader2, Lock, Mail, MailCheck, ShieldCheck } from "lucide-react";
import AuthField, { authBtn, Shine } from "@/components/page/AuthField";
import { EyeToggle, PasswordRules, serverErrors } from "@/components/page/AuthForm";
import { api } from "@/lib/api";
import { useTranslations } from "next-intl";

function BackLink() {
  const t = useTranslations("Auth");
  return (
    <Link href="/auth/login" className="mx-auto flex w-fit items-center gap-1.5 text-sm font-bold text-ink-muted transition hover:text-ink">
      <ArrowRight className="size-4" aria-hidden="true" />{t("back")}
    </Link>
  );
}

function Done({ icon: Icon, title, text, children }) {
  return (
    <div className="animate-[pop-in_.5s_cubic-bezier(.22,1,.36,1)] text-center" role="status">
      <span className="relative mx-auto grid size-20 place-items-center">
        <span aria-hidden="true" className="absolute inset-0 animate-pulse-ring rounded-3xl bg-emerald-500/20" />
        <span className="relative grid size-20 place-items-center rounded-3xl bg-gradient-to-br from-emerald-400 to-emerald-600 text-white shadow-[0_20px_40px_-15px_rgb(16_185_129)]"><Icon className="size-9" aria-hidden="true" /></span>
      </span>
      <p className="mt-6 text-xl font-black text-ink">{title}</p>
      <p className="mt-2 leading-7 text-ink-muted">{text}</p>
      <div className="mt-7 space-y-4">{children}</div>
    </div>
  );
}

export default function PasswordForm({ mode }) {
  const t = useTranslations("Auth");
  const reset = mode === "reset";
  const params = useSearchParams();
  const [form, setForm] = useState({ email: params.get("email") || "", password: "", confirm: "" });
  const [show, setShow] = useState(false);
  const [errors, setErrors] = useState({});
  const [note, setNote] = useState(null);
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const [wait, setWait] = useState(0);
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const token = params.get("token");

  useEffect(() => {
    if (wait <= 0) return;
    const t = setTimeout(() => setWait((w) => w - 1), 1000);
    return () => clearTimeout(t);
  }, [wait]);

  if (reset && !token) {
    return (
      <div className="space-y-6">
        <p className="flex items-start gap-3 rounded-2xl bg-rose-500/10 p-4 text-sm leading-7 text-rose-700 dark:text-rose-300"><Info className="mt-1 size-4 shrink-0" aria-hidden="true" />{t("badLink")}</p>
        <Link href="/auth/forgot-password" className={authBtn}><Shine />{t("newLink")}<ArrowLeft className="size-5" aria-hidden="true" /></Link>
      </div>
    );
  }

  const send = async () => {
    setBusy(true);
    setNote(null);
    try {
      const res = reset
        ? await api("/auth/reset-password", { method: "POST", body: { token, email: form.email, password: form.password, password_confirmation: form.confirm } })
        : await api("/auth/forgot-password", { method: "POST", body: { email: form.email } });
      setSent(res.message);
      setWait(60);
    } catch (ex) {
      const server = serverErrors(ex);
      setErrors(server);
      if (!Object.keys(server).length) setNote(ex.message);
    }
    setBusy(false);
  };

  const submit = (e) => {
    e.preventDefault();
    const err = {};
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) err.email = t("errEmail");
    if (reset && !(form.password.length >= 8 && /[A-Za-z]/.test(form.password) && /\d/.test(form.password))) err.password = t("errPwRules");
    if (reset && form.confirm !== form.password) err.confirm = t("errConfirm");
    setErrors(err);
    if (!Object.keys(err).length) send();
  };

  if (sent && reset) {
    return (
      <Done icon={ShieldCheck} title={t("pwChanged")} text={t("pwChangedText")}>
        <Link href="/auth/login" className={authBtn}><Shine />{t("login")}<ArrowLeft className="size-5" aria-hidden="true" /></Link>
      </Done>
    );
  }

  if (sent) {
    return (
      <Done icon={MailCheck} title={t("checkEmail")} text={sent}>
        <p className="rounded-2xl bg-surface-2 px-4 py-3 font-mono text-sm text-ink-2 ring-1 ring-line" dir="ltr">{form.email}</p>
        <button type="button" onClick={send} disabled={wait > 0 || busy} className="w-full rounded-2xl py-3 text-sm font-bold text-blue-600 ring-1 ring-line transition hover:bg-surface-2 disabled:text-ink-muted disabled:hover:bg-transparent dark:text-cyan-300">
          {busy ? t("sending") : wait > 0 ? <>{t("resendIn")}<span className="font-mono">{wait}</span>{t("seconds")}</> : t("resend")}
        </button>
        <p className="text-xs leading-6 text-ink-muted">{t("spam")}</p>
        <BackLink />
      </Done>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="space-y-5">
      <AuthField label={t("email")} icon={Mail} type="email" value={form.email} onChange={set("email")} autoComplete="email" dir="ltr" placeholder="you@mail.com" error={errors.email} readOnly={reset && !!params.get("email")} />
      {reset && (
        <>
          <div>
            <AuthField label={t("newPw")} icon={Lock} type={show ? "text" : "password"} value={form.password} onChange={set("password")} autoComplete="new-password" dir="ltr" placeholder="••••••••" error={errors.password} end={<EyeToggle show={show} onClick={() => setShow((v) => !v)} />} />
            <PasswordRules value={form.password} />
          </div>
          <AuthField label={t("confirmPw")} icon={Lock} type={show ? "text" : "password"} value={form.confirm} onChange={set("confirm")} autoComplete="new-password" dir="ltr" placeholder="••••••••" error={errors.confirm} />
        </>
      )}
      <button type="submit" disabled={busy} className={authBtn}>
        <Shine />
        {busy ? <Loader2 className="size-5 animate-spin" aria-hidden="true" /> : reset ? <KeyRound className="size-5" aria-hidden="true" /> : <Mail className="size-5" aria-hidden="true" />}
        {reset ? t("changePw") : t("sendLink")}
      </button>
      {note && <p role="status" className="flex items-center gap-2 rounded-2xl bg-rose-500/10 p-3.5 text-sm font-semibold text-rose-700 dark:text-rose-300"><Info className="size-4 shrink-0" aria-hidden="true" />{note}</p>}
      <BackLink />
    </form>
  );
}
