"use client";

import { useState } from "react";
import { Check, Loader2, Lock, User } from "lucide-react";
import AuthField from "@/components/page/AuthField";
import { Input } from "@/components/ui/form";
import { EyeToggle, PasswordRules, serverErrors } from "@/components/page/AuthForm";
import { useMe } from "@/components/student/StudentShell";
import { api } from "@/lib/api";
import { useTranslations } from "next-intl";

function Card({ title, text, children }) {
  return (
    <section className="rounded-3xl border border-line bg-surface p-6 sm:p-8">
      <h2 className="text-lg font-extrabold text-ink">{title}</h2>
      <p className="mt-1 mb-6 text-sm text-ink-muted">{text}</p>
      {children}
    </section>
  );
}

function Save({ busy, done, children }) {
  const t = useTranslations("Student");
  return (
    <button type="submit" disabled={busy} className="inline-flex h-11 items-center gap-2 rounded-xl bg-ink px-6 text-sm font-extrabold text-surface transition hover:opacity-90 disabled:opacity-60">
      {busy ? <Loader2 className="size-4 animate-spin" aria-hidden="true" /> : done ? <Check className="size-4" aria-hidden="true" /> : null}{done ? t("saved") : children}
    </button>
  );
}

export default function MySettings() {
  const t = useTranslations("Student");
  const { me, setMe } = useMe();
  const [name, setName] = useState(null);
  const [nameState, setNameState] = useState({});
  const [pw, setPw] = useState({ current_password: "", password: "", password_confirmation: "" });
  const [pwState, setPwState] = useState({});
  const [show, setShow] = useState(false);
  const value = name ?? me?.name ?? "";

  const saveName = async (e) => {
    e.preventDefault();
    setNameState({ busy: true });
    try {
      const r = await api("/me", { method: "PATCH", body: { name: value } });
      setMe(r.data);
      setNameState({ done: true });
      setTimeout(() => setNameState({}), 1800);
    } catch (ex) {
      setNameState({ error: ex.errors.name?.[0] || ex.message });
    }
  };

  const savePw = async (e) => {
    e.preventDefault();
    setPwState({ busy: true });
    try {
      const r = await api("/me/password", { method: "PUT", body: pw });
      setPw({ current_password: "", password: "", password_confirmation: "" });
      setPwState({ done: true, note: r.message });
    } catch (ex) {
      setPwState({ errors: serverErrors(ex), note: Object.keys(ex.errors).length ? "" : ex.message });
    }
  };

  const setP = (k) => (e) => setPw((p) => ({ ...p, [k]: e.target.value }));
  const errs = pwState.errors || {};

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-[1.75rem] font-black text-ink">{t("settingsTitle")}</h1>
        <p className="mt-1 text-sm text-ink-muted">{t("settingsText")}</p>
      </div>

      <Card title={t("details")} text={t("detailsHint")}>
        <form onSubmit={saveName} className="max-w-md space-y-5">
          <AuthField label={t("name")} icon={User} value={value} onChange={(e) => setName(e.target.value)} autoComplete="name" error={nameState.error} />
          <label className="block">
            <span className="mb-2 block text-sm font-bold text-ink-2">{t("email")}</span>
            <Input value={me?.email ?? ""} readOnly dir="ltr" wrapClassName="h-[52px] opacity-70" className="font-mono text-sm" />
          </label>
          <Save busy={nameState.busy} done={nameState.done}>{t("save")}</Save>
        </form>
      </Card>

      <Card title={t("password")} text={t("passwordHint")}>
        <form onSubmit={savePw} className="max-w-md space-y-5">
          <AuthField label={t("currentPw")} icon={Lock} type={show ? "text" : "password"} value={pw.current_password} onChange={setP("current_password")} autoComplete="current-password" dir="ltr" error={errs.current_password} end={<EyeToggle show={show} onClick={() => setShow((v) => !v)} />} />
          <div>
            <AuthField label={t("newPw")} icon={Lock} type={show ? "text" : "password"} value={pw.password} onChange={setP("password")} autoComplete="new-password" dir="ltr" error={errs.password} />
            {pw.password && <PasswordRules value={pw.password} />}
          </div>
          <AuthField label={t("confirmPw")} icon={Lock} type={show ? "text" : "password"} value={pw.password_confirmation} onChange={setP("password_confirmation")} autoComplete="new-password" dir="ltr" error={errs.confirm} />
          <Save busy={pwState.busy} done={pwState.done}>{t("changePw")}</Save>
          {pwState.note && <p role="status" className={`text-sm font-bold ${pwState.done ? "text-emerald-600 dark:text-emerald-400" : "text-rose-500"}`}>{pwState.note}</p>}
        </form>
      </Card>
    </div>
  );
}
