"use client";

import { useEffect, useRef, useState } from "react";
import { Link } from "@/i18n/navigation";
import { AtSign, BookOpen, Building2, Check, Copy, CreditCard, Hash, Lightbulb, Loader2, Phone, RotateCcw, Send, User } from "lucide-react";
import { Input, Textarea } from "@/components/ui/form";
import { api } from "@/lib/api";
import { useTranslations } from "next-intl";

const topics = [
  { id: "course", icon: BookOpen, c: "37 99 235" },
  { id: "payment", icon: CreditCard, c: "244 63 94", tip: true },
  { id: "business", icon: Building2, c: "16 185 129", tip: true },
  { id: "feedback", icon: Lightbulb, c: "245 158 11" },
];

function useTopics() {
  const t = useTranslations("ContactForm.topics");
  return topics.map((x) => ({ ...x, label: t(`${x.id}.label`), hint: t(`${x.id}.hint`), ph: t(`${x.id}.ph`), tip: x.tip ? t(`${x.id}.tip`) : null }));
}

const DRAFT = "cg:contact-draft";
const blank = { name: "", email: "", phone: "", order_ref: "", message: "", website: "" };
const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());
const phoneOk = (v) => /^(\+?20|0)?1[0125]\d{8}$/.test(v.replace(/[\s-]/g, ""));

function Field({ label, optional, error, children, className = "" }) {
  const t = useTranslations("ContactForm");
  return (
    <label className={`ct-in block ${className}`}>
      <span className="mb-2 flex items-center justify-between text-sm font-bold text-ink-2">
        {label}
        {optional && <span className="text-xs font-medium text-ink-muted">{t("optional")}</span>}
      </span>
      {children}
      {error && <span role="alert" className="mt-1.5 block text-xs font-bold text-rose-500">{error}</span>}
    </label>
  );
}

function Sent({ ref_, name, email, topic, onReset }) {
  const t = useTranslations("ContactForm");
  const [copied, setCopied] = useState(false);
  const steps = [
    [t("s1"), t("now")],
    [t("s2"), t("workHours")],
    [t("s3"), email],
  ];
  return (
    <div role="status" className="ct-in relative isolate overflow-hidden rounded-[2rem] border border-line bg-surface p-6 text-center shadow-float sm:p-10">
      <div aria-hidden="true" className="absolute -top-24 left-1/2 -z-10 size-72 -translate-x-1/2 rounded-full bg-emerald-400/20 blur-[80px]" />
      <svg viewBox="0 0 52 52" className="ct-check mx-auto size-20 text-emerald-500" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="26" cy="26" r="23" pathLength="1" />
        <path d="M15 27l7 7 15-16" pathLength="1" />
      </svg>
      <p className="mt-5 text-2xl font-black text-ink">{t("thanks", { name: name.trim().split(/\s+/)[0] })}</p>
      <p className="mt-2 text-ink-muted">{t("subject")}<b className="text-ink-2">{topic.label}</b></p>

      {ref_ && (
        <button type="button" onClick={() => { navigator.clipboard?.writeText(ref_).then(() => setCopied(true)).catch(() => {}); }} className="mx-auto mt-5 flex items-center gap-2 rounded-xl bg-surface-2 px-4 py-2.5 ring-1 ring-line transition hover:ring-blue-500/40">
          <span className="text-xs text-ink-muted">{t("trackRef")}</span>
          <b className="font-mono text-sm text-ink" dir="ltr">{ref_}</b>
          {copied ? <Check className="size-4 text-emerald-500" aria-hidden="true" /> : <Copy className="size-4 text-ink-muted" aria-hidden="true" />}
          <span className="sr-only">{copied ? t("copied") : t("copyRef")}</span>
        </button>
      )}

      <ol className="mx-auto mt-8 max-w-sm space-y-0 text-start">
        {steps.map(([t, d], i) => (
          <li key={t} className="ct-in relative flex gap-4 pb-6 last:pb-0" style={{ animationDelay: `${600 + i * 150}ms` }}>
            {i < steps.length - 1 && <span aria-hidden="true" className="absolute top-8 bottom-0 start-[15px] w-px bg-line" />}
            <span className={`grid size-8 shrink-0 place-items-center rounded-full text-xs font-black ${i === 0 ? "bg-emerald-500 text-white" : "bg-surface-2 text-ink-muted ring-1 ring-line"}`}>{i === 0 ? <Check className="size-4" aria-hidden="true" /> : i + 1}</span>
            <span className="min-w-0 pt-1"><span className="block font-bold text-ink">{t}</span><span className="block truncate text-xs text-ink-muted" dir="auto">{d}</span></span>
          </li>
        ))}
      </ol>

      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <button type="button" onClick={onReset} className="inline-flex h-11 items-center gap-2 rounded-xl px-5 text-sm font-bold text-ink-2 ring-1 ring-line transition hover:bg-surface-2"><RotateCcw className="size-4" aria-hidden="true" />{t("another")}</button>
        <Link href="/courses" className="inline-flex h-11 items-center rounded-xl bg-brand-gradient px-5 text-sm font-extrabold text-white shadow-glow transition hover:brightness-110">{t("browse")}</Link>
      </div>
    </div>
  );
}

export default function ContactForm() {
  const t = useTranslations("ContactForm");
  const topics = useTopics();
  const [topicId, setTopicId] = useState("course");
  const [form, setForm] = useState(blank);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [serverError, setServerError] = useState("");
  const [ref_, setRef] = useState(null);
  const [me, setMe] = useState(null);
  const formRef = useRef(null);
  const topic = topics.find((t) => t.id === topicId);

  useEffect(() => {
    try {
      const d = JSON.parse(localStorage.getItem(DRAFT) || "null");
      if (d) { setForm((f) => ({ ...f, message: d.message || "", order_ref: d.order_ref || "" })); if (topics.some((t) => t.id === d.topic)) setTopicId(d.topic); }
    } catch {}
    const q = new URLSearchParams(window.location.search).get("topic");
    if (topics.some((t) => t.id === q)) setTopicId(q);
    api("/auth/session").then((r) => { if (!r.data) return; setMe(r.data); setForm((f) => ({ ...f, name: f.name || r.data.name || "", email: f.email || r.data.email || "" })); }).catch(() => {});
    const onTopic = (e) => topics.some((t) => t.id === e.detail?.topic) && setTopicId(e.detail.topic);
    window.addEventListener("cg:contact-topic", onTopic);
    return () => window.removeEventListener("cg:contact-topic", onTopic);
  }, []);

  useEffect(() => {
    if (status === "sent") return;
    const id = setTimeout(() => {
      try {
        if (form.message || form.order_ref) localStorage.setItem(DRAFT, JSON.stringify({ topic: topicId, message: form.message, order_ref: form.order_ref }));
        else localStorage.removeItem(DRAFT);
      } catch {}
    }, 400);
    return () => clearTimeout(id);
  }, [form.message, form.order_ref, topicId, status]);

  const set = (k) => (e) => { const v = e.target.value; setForm((f) => ({ ...f, [k]: v })); if (errors[k]) setErrors((x) => ({ ...x, [k]: undefined })); };

  const checks = [form.name.trim().length >= 2, emailOk(form.email), form.message.trim().length >= 10, topicId !== "business" || phoneOk(form.phone)];
  const done = checks.filter(Boolean).length;
  const ready = done === checks.length;

  const validate = () => {
    const err = {};
    if (form.name.trim().length < 2) err.name = t("errName");
    if (!emailOk(form.email)) err.email = t("errEmail");
    if (topicId === "business" ? !phoneOk(form.phone) : form.phone && !phoneOk(form.phone)) err.phone = t("errPhone");
    if (form.message.trim().length < 10) err.message = t("errMessage");
    return err;
  };

  const submit = async (e) => {
    e.preventDefault();
    if (status === "sending") return;
    const err = validate();
    setErrors(err);
    setServerError("");
    if (Object.keys(err).length) {
      formRef.current?.querySelector(`[name="${Object.keys(err)[0]}"]`)?.focus();
      return;
    }
    setStatus("sending");
    try {
      const body = { topic: topicId, name: form.name.trim(), email: form.email.trim(), message: form.message.trim(), website: form.website };
      if (form.phone.trim()) body.phone = form.phone.trim();
      if (topicId === "payment" && form.order_ref.trim()) body.order_ref = form.order_ref.trim();
      const r = await api("/contact", { method: "POST", body });
      setRef(r?.ref ?? null);
      setStatus("sent");
      try { localStorage.removeItem(DRAFT); } catch {}
      formRef.current?.closest("section")?.scrollIntoView({ behavior: "smooth", block: "start" });
    } catch (x) {
      setStatus("idle");
      if (x.status === 422) setErrors(Object.fromEntries(Object.entries(x.errors).map(([k, v]) => [k, v[0]])));
      else if (x.status === 429) setServerError(t("errRate"));
      else setServerError(x.message);
    }
  };

  const reset = () => { setForm((f) => ({ ...blank, name: f.name, email: f.email })); setErrors({}); setStatus("idle"); setRef(null); };

  if (status === "sent") return <Sent ref_={ref_} name={form.name} email={form.email} topic={topic} onReset={reset} />;

  return (
    <form
      id="contact-form"
      ref={formRef}
      onSubmit={submit}
      onKeyDown={(e) => { if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) { e.preventDefault(); formRef.current?.requestSubmit(); } }}
      noValidate
      aria-busy={status === "sending"}
      className="relative min-w-0 scroll-mt-28 rounded-[2rem] border border-line bg-surface/95 p-5 shadow-float backdrop-blur-xl sm:p-8"
    >
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-black text-ink">{t("formTitle")}</h2>
          <p className="mt-1 text-sm text-ink-muted">{me ? <>{t("asAccount")}<b className="text-ink-2">{me.name}</b></> : t("humans")}</p>
        </div>
        <div className="flex shrink-0 items-center gap-2" aria-hidden="true">
          <span className="font-mono text-xs font-bold text-ink-muted" dir="ltr">{done}/{checks.length}</span>
          <span className="flex gap-1">
            {checks.map((ok, i) => <span key={i} className={`h-1.5 w-5 rounded-full transition-colors duration-500 ${ok ? "bg-emerald-500" : "bg-surface-2 ring-1 ring-line"}`} />)}
          </span>
        </div>
      </div>

      <fieldset className="mt-6">
        <legend className="mb-3 text-sm font-bold text-ink-2">{t("topicLabel")}</legend>
        <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
          {topics.map((t) => (
            <label key={t.id} style={{ "--c": t.c }} className="group relative cursor-pointer rounded-2xl border border-line bg-surface p-3.5 transition duration-300 hover:-translate-y-0.5 hover:border-[rgb(var(--c)/0.4)] has-[:checked]:border-[rgb(var(--c))] has-[:checked]:bg-[rgb(var(--c)/0.07)] has-[:checked]:shadow-[0_14px_34px_-18px_rgb(var(--c))] has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-[rgb(var(--c))] sm:p-4">
              <input type="radio" name="topic" value={t.id} checked={topicId === t.id} onChange={() => setTopicId(t.id)} className="sr-only" />
              <span className="grid size-10 place-items-center rounded-xl bg-[rgb(var(--c)/0.1)] text-[rgb(var(--c))] transition duration-300 group-has-[:checked]:scale-110 group-has-[:checked]:bg-[rgb(var(--c))] group-has-[:checked]:text-white">
                <t.icon className="size-5" strokeWidth={1.8} aria-hidden="true" />
              </span>
              <span className="mt-3 block text-sm font-extrabold text-ink">{t.label}</span>
              <span className="mt-0.5 block text-[11px] leading-5 text-ink-muted">{t.hint}</span>
              <span aria-hidden="true" className="absolute top-3 left-3 grid size-5 scale-50 place-items-center rounded-full bg-[rgb(var(--c))] text-white opacity-0 transition duration-300 group-has-[:checked]:scale-100 group-has-[:checked]:opacity-100"><Check className="size-3" strokeWidth={3} /></span>
            </label>
          ))}
        </div>
      </fieldset>

      {topic.tip && (
        <p key={topic.id} style={{ "--c": topic.c }} className="ct-in mt-4 flex gap-3 rounded-2xl bg-[rgb(var(--c)/0.07)] p-4 text-sm leading-7 text-ink-2 ring-1 ring-[rgb(var(--c)/0.2)]">
          <topic.icon className="mt-1 size-4 shrink-0 text-[rgb(var(--c))]" aria-hidden="true" />
          {topic.tip}
        </p>
      )}

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <Field label={t("name")} error={errors.name}>
          <Input name="name" icon={User} value={form.name} onChange={set("name")} placeholder={t("namePh")} autoComplete="name" error={errors.name} maxLength={80} />
        </Field>
        <Field label={t("email")} error={errors.email}>
          <Input name="email" icon={AtSign} type="email" value={form.email} onChange={set("email")} placeholder="you@mail.com" autoComplete="email" dir="ltr" error={errors.email} maxLength={190} />
        </Field>
        {topicId === "payment" && (
          <Field key="order" label={t("orderRef")} optional error={errors.order_ref} className="sm:col-span-2">
            <Input name="order_ref" icon={Hash} value={form.order_ref} onChange={set("order_ref")} placeholder={t("orderPh")} dir="ltr" error={errors.order_ref} maxLength={40} />
          </Field>
        )}
        {(topicId === "business" || topicId === "payment") && (
          <Field key={`phone-${topicId}`} label={t("phone")} optional={topicId !== "business"} error={errors.phone} className="sm:col-span-2">
            <Input name="phone" icon={Phone} type="tel" inputMode="tel" value={form.phone} onChange={set("phone")} placeholder="01012345678" autoComplete="tel" dir="ltr" error={errors.phone} maxLength={20} />
          </Field>
        )}
        <Field label={t("message")} error={errors.message} className="sm:col-span-2">
          <Textarea name="message" rows={5} value={form.message} onChange={set("message")} placeholder={topic.ph} error={errors.message} maxLength={2000} />
        </Field>
      </div>

      <div aria-hidden="true" className="sr-only">
        <label>Website<input name="website" tabIndex={-1} autoComplete="off" value={form.website} onChange={set("website")} /></label>
      </div>

      {serverError && <p role="alert" className="ct-in mt-4 rounded-xl bg-rose-500/10 p-3 text-sm font-bold text-rose-600 dark:text-rose-300">{serverError}</p>}

      <div className="mt-6 flex flex-col-reverse items-stretch gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-center text-xs text-ink-muted sm:text-start">
          {form.message ? t("draftSaved") : <>{t("agree")} <Link href="/privacy" className="font-bold text-ink-2 underline-offset-4 hover:underline">{t("privacy")}</Link>.</>}
          <span className="ms-2 hidden lg:inline"><kbd className="rounded border border-line px-1 font-mono text-[10px]">Ctrl</kbd> + <kbd className="rounded border border-line px-1 font-mono text-[10px]">Enter</kbd> {t("toSend")}</span>
        </p>
        <button type="submit" disabled={status === "sending"} className={`group relative inline-flex h-12 shrink-0 items-center justify-center gap-2 overflow-hidden rounded-xl px-7 font-extrabold text-white transition duration-300 disabled:cursor-wait ${ready ? "bg-brand-gradient shadow-glow hover:brightness-110" : "bg-slate-700 hover:bg-slate-600 dark:bg-slate-600"}`}>
          {status === "sending" ? <><Loader2 className="size-4 animate-spin" aria-hidden="true" />{t("sending")}</> : <>{t("send")} <Send className="size-4 transition duration-300 rtl:group-hover:-translate-x-1 ltr:group-hover:translate-x-1 group-hover:-translate-y-0.5" aria-hidden="true" /></>}
        </button>
      </div>
    </form>
  );
}
