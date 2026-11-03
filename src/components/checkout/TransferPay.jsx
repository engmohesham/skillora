"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, CircleAlert, Clock, Copy, ImageUp, Info, Landmark, Loader2, Send, Smartphone, Trash2, UserRound, Zap } from "lucide-react";
import { authBtn, Shine } from "@/components/page/AuthField";
import { Input } from "@/components/ui/form";
import { api } from "@/lib/api";
import { useTranslations } from "next-intl";

const egp = (n) => Number(n).toLocaleString("en-US", { maximumFractionDigits: 2 });
const MAX = 5 * 1024 * 1024;

const META = {
  instapay: { icon: Zap, ph: "01xxxxxxxxx" },
  wallet: { icon: Smartphone, ph: "01xxxxxxxxx" },
  bank: { icon: Landmark, ph: "EG38 0019 0005 …" },
};

function CopyField({ label, value, big }) {
  const t = useTranslations("Transfer");
  const [ok, setOk] = useState(false);
  if (!value) return null;
  return (
    <div className="flex items-center justify-between gap-3 rounded-2xl bg-white/[0.05] px-4 py-3 ring-1 ring-white/10">
      <span className="min-w-0">
        <span className="block text-[11px] text-slate-400">{label}</span>
        <span className={`block truncate font-mono font-bold text-white ${big ? "text-xl" : "text-sm"}`} dir="ltr">{value}</span>
      </span>
      <button type="button" onClick={() => { navigator.clipboard?.writeText(value); setOk(true); setTimeout(() => setOk(false), 1500); }}
        className={`flex shrink-0 items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold transition ${ok ? "bg-emerald-500 text-white" : "bg-white/10 text-white hover:bg-white/20"}`}>
        {ok ? <Check className="size-3.5" aria-hidden="true" /> : <Copy className="size-3.5" aria-hidden="true" />}{ok ? t("copied") : t("copy")}
      </button>
    </div>
  );
}

function left(iso, t) {
  const ms = new Date(iso) - Date.now();
  if (ms <= 0) return t("expired");
  const h = Math.floor(ms / 3.6e6);
  return h >= 1 ? t("hours", { n: h }) : t("minutes", { n: Math.max(1, Math.round(ms / 6e4)) });
}

export default function TransferPay({ order, transfer, onSubmitted }) {
  const t = useTranslations("Transfer");
  const methods = transfer.methods;
  const [method, setMethod] = useState(methods[0]?.id);
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [drag, setDrag] = useState(false);
  const [name, setName] = useState("");
  const [account, setAccount] = useState("");
  const [errors, setErrors] = useState({});
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const input = useRef(null);
  const acc = methods.find((m) => m.id === method);
  const meta = { ...META[method], account: t(`meta.${method}.account`), hint: t(`meta.${method}.hint`) };

  useEffect(() => () => preview && URL.revokeObjectURL(preview), [preview]);

  const pick = (f) => {
    if (!f) return;
    if (!/^image\/(png|jpe?g|webp)$/.test(f.type)) return setErrors((e) => ({ ...e, proof: [t("errImage")] }));
    if (f.size > MAX) return setErrors((e) => ({ ...e, proof: [t("errSize")] }));
    setErrors((e) => ({ ...e, proof: undefined }));
    setFile(f);
    setPreview(URL.createObjectURL(f));
  };

  const words = name.trim().split(/\s+/).filter(Boolean).length;

  const submit = async (e) => {
    e.preventDefault();
    const local = {};
    if (!file) local.proof = [t("errProof")];
    if (words < 3) local.name = [t("errName")];
    if (!account.trim()) local.account = [t("errAccount")];
    if (Object.keys(local).length) return setErrors(local);

    setBusy(true);
    setError("");
    setErrors({});
    try {
      // The receipt image stays in the browser in the demo; a real back end receives it as multipart form data.
      const data = await api(`/orders/${encodeURIComponent(order.id)}/proof`, { method: "POST", body: { method, name, account, proof: file?.name } });
      onSubmitted(data.data);
    } catch (e) {
      setErrors(e.errors || {});
      setError(e.status === 429 ? t("errRate") : Object.keys(e.errors || {}).length ? "" : e.message || t("errNetwork"));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="mx-auto w-full max-w-5xl">
      {order.rejectReason && (
        <div role="alert" className="mb-5 flex items-start gap-3 rounded-[1.5rem] border border-rose-500/30 bg-rose-500/[0.07] p-5">
          <CircleAlert className="mt-0.5 size-5 shrink-0 text-rose-500" aria-hidden="true" />
          <div>
            <p className="font-extrabold text-ink">{t("rejectedTitle")}</p>
            <p className="mt-1 text-sm leading-7 text-ink-2">{t("rejectedText", { reason: order.rejectReason })}</p>
          </div>
        </div>
      )}

      <div className="grid items-start gap-5 lg:grid-cols-[1fr_1.1fr]">
        <section data-theme="dark" className="relative isolate min-w-0 overflow-hidden rounded-[2rem] bg-night p-6 text-white sm:p-8">
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-grid opacity-50 [--line:rgb(255_255_255/0.05)]" />
          <div aria-hidden="true" className="absolute -top-24 -left-20 -z-10 size-80 rounded-full bg-[rgb(var(--c)/0.45)] blur-[90px]" />

          <p className="flex items-center gap-2 text-xs font-bold text-slate-400"><span className="grid size-6 place-items-center rounded-full bg-white/10 font-mono text-[11px] text-white">1</span>{t("step1")}</p>
          <p className="mt-3 font-mono text-5xl font-black tracking-tight" dir="ltr">{egp(order.total)} <span className="text-xl text-slate-400">EGP</span></p>
          <p className="mt-2 text-sm text-slate-400">{t("orderOf", { course: order.course?.title })}<span className="font-mono text-slate-200" dir="ltr">#{order.ref}</span></p>

          {methods.length > 1 && (
            <div role="tablist" aria-label={t("methodLabel")} className="mt-7 grid gap-1 rounded-2xl bg-white/[0.05] p-1 ring-1 ring-white/10" style={{ gridTemplateColumns: `repeat(${methods.length}, minmax(0, 1fr))` }}>
              {methods.map((m) => {
                const M = META[m.id];
                return (
                  <button key={m.id} type="button" role="tab" aria-selected={method === m.id} onClick={() => { setMethod(m.id); setErrors((e) => ({ ...e, account: undefined })); }}
                    className={`flex items-center justify-center gap-1.5 rounded-xl px-2 py-2.5 text-xs font-bold transition sm:text-sm ${method === m.id ? "bg-white text-slate-900 shadow-lg" : "text-slate-300 hover:text-white"}`}>
                    <M.icon className="size-4 shrink-0" aria-hidden="true" /><span className="truncate">{t(`meta.${m.id}.label`)}</span>
                  </button>
                );
              })}
            </div>
          )}

          <div key={method} className="mt-4 animate-[panel-in_.35s_ease] space-y-2">
            {method === "instapay" && <>
              <CopyField label={t("instapayAddress")} value={acc.address} big />
              <CopyField label={t("orPhone")} value={acc.phone} />
            </>}
            {method === "wallet" && <CopyField label={t("walletNumber")} value={acc.phone} big />}
            {method === "bank" && <>
              <CopyField label={t("accountNumber")} value={acc.account} big />
              <CopyField label="IBAN" value={acc.iban} />
            </>}
            {(acc.name || acc.bank) && (
              <p className="flex items-center gap-2 px-1 pt-1 text-sm text-slate-300"><UserRound className="size-4 text-slate-500" aria-hidden="true" />{t("inName")}<b className="text-white">{acc.name}</b>{acc.bank && <> · {acc.bank}</>}</p>
            )}
            {method === "instapay" && acc.link && (
              <a href={acc.link} target="_blank" rel="noopener noreferrer" className="mt-2 flex items-center justify-center gap-2 rounded-2xl bg-white py-3 text-sm font-extrabold text-slate-900 transition hover:bg-slate-100">
                {t("openInstapay")}<ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            )}
          </div>

          <ul className="mt-7 space-y-2 border-t border-white/10 pt-5 text-xs leading-6 text-slate-400">
            <li className="flex gap-2"><Info className="mt-1 size-3.5 shrink-0" aria-hidden="true" />{t("noteRef")}<span className="font-mono text-slate-200" dir="ltr">{order.ref}</span>.</li>
            {order.expiresAt && <li className="flex gap-2"><Clock className="mt-1 size-3.5 shrink-0" aria-hidden="true" />{t("held", { time: left(order.expiresAt, t) })}</li>}
            {transfer.note && <li className="flex gap-2"><Info className="mt-1 size-3.5 shrink-0" aria-hidden="true" />{transfer.note}</li>}
          </ul>
        </section>

        <form onSubmit={submit} noValidate className="min-w-0 rounded-[2rem] border border-line bg-surface p-6 shadow-float sm:p-8">
          <p className="flex items-center gap-2 text-xs font-bold text-ink-muted"><span className="grid size-6 place-items-center rounded-full bg-surface-2 font-mono text-[11px] text-ink ring-1 ring-line">2</span>{t("step2")}</p>
          <h2 className="mt-3 text-xl font-black text-ink">{t("uploadTitle")}</h2>

          <div
            onDragOver={(e) => { e.preventDefault(); setDrag(true); }}
            onDragLeave={() => setDrag(false)}
            onDrop={(e) => { e.preventDefault(); setDrag(false); pick(e.dataTransfer.files?.[0]); }}
            className={`relative mt-5 overflow-hidden rounded-[1.5rem] border-2 border-dashed transition ${drag ? "border-[rgb(var(--c))] bg-[rgb(var(--c)/0.06)]" : errors.proof ? "border-rose-400 bg-rose-500/[0.04]" : "border-line bg-surface-2/50"}`}
          >
            {preview ? (
              <div className="flex items-center gap-4 p-3">
                <img src={preview} alt={t("previewAlt")} className="h-28 w-20 shrink-0 rounded-xl object-cover ring-1 ring-line" />
                <div className="min-w-0 flex-1">
                  <p className="flex items-center gap-1.5 text-sm font-extrabold text-ink"><Check className="size-4 text-emerald-500" aria-hidden="true" />{t("ready")}</p>
                  <p className="mt-1 truncate text-xs text-ink-muted" dir="ltr">{file.name} · {(file.size / 1024 / 1024).toFixed(1)}MB</p>
                  <div className="mt-3 flex gap-2">
                    <button type="button" onClick={() => input.current?.click()} className="rounded-lg px-3 py-1.5 text-xs font-bold text-ink-2 ring-1 ring-line hover:bg-surface">{t("change")}</button>
                    <button type="button" onClick={() => { setFile(null); setPreview(null); }} aria-label={t("removeImage")} className="grid size-8 place-items-center rounded-lg text-ink-muted ring-1 ring-line hover:text-rose-500"><Trash2 className="size-3.5" /></button>
                  </div>
                </div>
              </div>
            ) : (
              <button type="button" onClick={() => input.current?.click()} className="flex w-full flex-col items-center gap-2 px-4 py-8 text-center">
                <span className="tone-icon grid size-14 place-items-center rounded-2xl"><ImageUp className="size-6" aria-hidden="true" /></span>
                <span className="mt-1 text-sm font-extrabold text-ink">{t("dropTitle")}</span>
                <span className="text-xs text-ink-muted">{t("dropHint")}</span>
              </button>
            )}
            <input ref={input} type="file" accept="image/png,image/jpeg,image/webp" className="sr-only" tabIndex={-1} aria-label={t("proofLabel")} onChange={(e) => { pick(e.target.files?.[0]); e.target.value = ""; }} />
          </div>
          {errors.proof && <p role="alert" className="mt-2 text-xs font-bold text-rose-500">{errors.proof[0]}</p>}

          <div className="mt-5 space-y-4">
            <div>
              <label htmlFor="payer-name" className="mb-2 flex items-center justify-between text-sm font-bold text-ink-2">
                {t("nameLabel")}
                <span className={`flex gap-1 ${words >= 3 ? "text-emerald-500" : "text-ink-muted"}`} aria-hidden="true">
                  {[0, 1, 2].map((i) => <span key={i} className={`h-1.5 w-4 rounded-full transition ${i < words ? "bg-current" : "bg-line"}`} />)}
                </span>
              </label>
              <Input id="payer-name" value={name} onChange={(e) => setName(e.target.value)} placeholder={t("namePh")} autoComplete="name" error={errors.name?.[0]} />
              {errors.name && <p role="alert" className="mt-2 text-xs font-bold text-rose-500">{errors.name[0]}</p>}
            </div>
            <div>
              <label htmlFor="payer-account" className="mb-2 block text-sm font-bold text-ink-2">{meta.account}</label>
              <Input id="payer-account" value={account} onChange={(e) => setAccount(e.target.value)} placeholder={meta.ph} dir="ltr" inputMode={method === "bank" ? "text" : "tel"} autoComplete={method === "bank" ? "off" : "tel"} error={errors.account?.[0]} className="font-mono" />
              <p className={`mt-2 text-xs ${errors.account ? "font-bold text-rose-500" : "text-ink-muted"}`} role={errors.account ? "alert" : undefined}>{errors.account?.[0] ?? meta.hint}</p>
            </div>
          </div>

          <button type="submit" disabled={busy} className={`${authBtn} mt-6`}>
            <Shine />{busy ? <Loader2 className="size-5 animate-spin" aria-hidden="true" /> : <Send className="size-4" aria-hidden="true" />}
            {busy ? t("uploading") : t("submit")}
          </button>
          {(error || errors.method) && <p role="alert" className="mt-3 rounded-2xl bg-rose-500/10 p-3 text-sm font-semibold text-rose-700 dark:text-rose-300">{error || errors.method[0]}</p>}
          <p className="mt-4 flex items-center gap-2 text-xs text-ink-muted"><span className="grid size-6 place-items-center rounded-full bg-surface-2 font-mono text-[11px] text-ink ring-1 ring-line">3</span>{t("step3")}</p>
        </form>
      </div>
    </div>
  );
}
