"use client";

import { useState } from "react";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { useTranslations } from "next-intl";
import { Input, Textarea } from "@/components/ui/form";
import { api } from "@/lib/api";

const FIELDS = ["name", "email", "topic", "exp", "link"];

export default function TeachForm() {
  const t = useTranslations("Teach");
  const [form, setForm] = useState({ name: "", email: "", topic: "", exp: "", link: "", about: "" });
  const [errors, setErrors] = useState({});
  const [state, setState] = useState("idle");

  const submit = async (e) => {
    e.preventDefault();
    const err = Object.fromEntries(["name", "email", "topic"].filter((k) => !form[k].trim()).map((k) => [k, t("required")]));
    setErrors(err);
    if (Object.keys(err).length) return;
    setState("sending");
    await api("/contact", { method: "POST", body: { topic: "teach", ...form } }).catch(() => null);
    setState("sent");
  };

  if (state === "sent") {
    return (
      <div className="rounded-[2rem] bg-surface p-10 text-center shadow-float ring-1 ring-emerald-500/30">
        <CheckCircle2 className="mx-auto size-14 text-emerald-500" aria-hidden="true" />
        <p className="mt-4 text-lg font-extrabold text-ink">{t("sent")}</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="rounded-[2rem] bg-surface p-7 shadow-float ring-1 ring-line sm:p-10">
      <h2 className="text-2xl font-black text-ink">{t("formTitle")}</h2>
      <div className="mt-7 grid gap-5 sm:grid-cols-2">
        {FIELDS.map((k) => (
          <label key={k} className={k === "link" ? "sm:col-span-2" : undefined}>
            <span className="mb-1.5 block text-sm font-bold text-ink-2">{t(k)}</span>
            <Input
              value={form[k]}
              onChange={(e) => setForm((f) => ({ ...f, [k]: e.target.value }))}
              type={k === "email" ? "email" : k === "exp" ? "number" : k === "link" ? "url" : "text"}
              dir={["email", "link", "exp"].includes(k) ? "ltr" : undefined}
              placeholder={k === "topic" ? t("topicPh") : undefined}
              error={errors[k]}
            />
            {errors[k] && <span className="mt-1 block text-xs font-bold text-rose-500">{errors[k]}</span>}
          </label>
        ))}
        <label className="sm:col-span-2">
          <span className="mb-1.5 block text-sm font-bold text-ink-2">{t("about")}</span>
          <Textarea value={form.about} onChange={(e) => setForm((f) => ({ ...f, about: e.target.value }))} rows={4} maxLength={600} />
        </label>
      </div>
      <button type="submit" disabled={state === "sending"} className="mt-7 inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-brand-gradient font-extrabold text-white shadow-glow transition hover:brightness-110 disabled:opacity-70">
        {state === "sending" ? <Loader2 className="size-5 animate-spin" aria-hidden="true" /> : <Send className="size-4 rtl:-scale-x-100" aria-hidden="true" />}
        {t("send")}
      </button>
    </form>
  );
}
