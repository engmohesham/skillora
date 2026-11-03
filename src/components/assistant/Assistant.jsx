"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "@/i18n/navigation";
import { ArrowUp, Loader2, Phone, ShieldCheck, Sparkles, SquarePen, Square, ThumbsDown, ThumbsUp, User, X } from "lucide-react";
import Markdown from "@/components/assistant/Markdown";
import { Input, Textarea } from "@/components/ui/form";
import { openPathFinder } from "@/components/pathfinder/PathFinder";
import { api } from "@/lib/api";
import { streamChat } from "@/lib/ai";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

const LEAD = "cg-ai-lead";
const store = {
  get: (k) => { try { return localStorage.getItem(k); } catch { return null; } },
  set: (k, v) => { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch {} },
};

function where(pathname) {
  pathname = pathname.replace(/^\/en(?=\/|$)/, "") || "/";
  const course = /^\/(?:courses|learn)\/([a-z0-9-]+)/.exec(pathname)?.[1] ?? null;
  const learning = pathname.startsWith("/learn/");
  const lesson = learning && typeof window !== "undefined" ? Number(new URLSearchParams(window.location.search).get("lesson")) || null : null;
  const mode = pathname.startsWith("/dashboard") ? "drawer" : "float";
  const kind = learning ? "lesson" : course ? "course" : pathname.startsWith("/dashboard") ? "student" : "public";
  return { course, lesson, mode, kind, key: course ? `course:${course}` : kind };
}

function Logo({ className = "" }) {
  return <span className={`grid place-items-center rounded-2xl bg-brand-gradient font-mono font-semibold text-white ${className}`} dir="ltr">&lt;/&gt;</span>;
}

function LeadForm({ onDone }) {
  const t = useTranslations("Assistant");
  const [f, setF] = useState({ name: "", phone: "" });
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);
  const submit = async (e) => {
    e.preventDefault();
    const err = {};
    if (f.name.trim().length < 2) err.name = t("errName");
    if (f.phone.replace(/\D/g, "").length < 10) err.phone = t("errPhone");
    setErrors(err);
    if (Object.keys(err).length) return;
    setBusy(true);
    try {
      const r = await api("/ai/leads", { method: "POST", body: { ...f, source: window.location.pathname } });
      store.set(LEAD, r.data.token);
      onDone();
    } catch (ex) {
      setErrors(Object.fromEntries(Object.entries(ex.errors).map(([k, v]) => [k, v[0]])));
      if (!Object.keys(ex.errors).length) setErrors({ phone: ex.message });
      setBusy(false);
    }
  };
  const field = (k, label, Icon, props) => (
    <label className="block">
      <span className="mb-1.5 block text-xs font-bold text-ink-2">{label}</span>
      <Input icon={Icon} value={f[k]} onChange={(e) => setF((x) => ({ ...x, [k]: e.target.value }))} error={errors[k]} className="text-sm" {...props} />
      {errors[k] && <span className="mt-1 block text-[11px] font-bold text-rose-500">{errors[k]}</span>}
    </label>
  );
  return (
    <form onSubmit={submit} className="flex flex-1 flex-col justify-center gap-4 p-5">
      <div className="text-center">
        <Logo className="mx-auto size-14 text-base shadow-glow" />
        <p className="mt-4 text-lg font-black text-ink">{t("leadTitle")}</p>
        <p className="mt-1 text-sm leading-6 text-ink-muted">{t("leadText")}</p>
      </div>
      {field("name", t("name"), User, { autoComplete: "name", placeholder: t("namePh") })}
      {field("phone", t("phone"), Phone, { autoComplete: "tel", inputMode: "tel", dir: "ltr", placeholder: "01xxxxxxxxx" })}
      <button type="submit" disabled={busy} className="flex h-12 items-center justify-center gap-2 rounded-2xl bg-brand-gradient text-sm font-extrabold text-white shadow-glow transition hover:brightness-110 disabled:opacity-70">
        {busy ? <Loader2 className="size-4 animate-spin" aria-hidden="true" /> : <Sparkles className="size-4" aria-hidden="true" />}{t("start")}
      </button>
      <p className="flex items-center justify-center gap-1.5 text-[11px] text-ink-muted"><ShieldCheck className="size-3.5 text-emerald-500" aria-hidden="true" />{t("private")}<Link href="/privacy" className="underline">{t("privacy")}</Link></p>
    </form>
  );
}

export default function Assistant() {
  const t = useTranslations("Assistant");
  const locale = useLocale();
  const pathname = usePathname();
  const ctx = where(pathname);
  const [open, setOpen] = useState(false);
  const [closing, setClosing] = useState(false);
  const [me, setMe] = useState(undefined);
  const [lead, setLead] = useState(null);
  const [msgs, setMsgs] = useState([]);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const panel = useRef(null);
  const fab = useRef(null);
  const list = useRef(null);
  const input = useRef(null);
  const abort = useRef(null);
  const pending = useRef(null);
  const convKey = `cg-ai-conv:${ctx.key}`;
  const drawer = ctx.mode === "drawer";

  const close = useCallback(() => {
    setClosing(true);
    setTimeout(() => { setOpen(false); setClosing(false); }, 260);
  }, []);

  // Identity is checked lazily on first open, then cached.
  useEffect(() => {
    if (!open || me !== undefined) return;
    setLead(store.get(LEAD));
    api("/auth/session").then((r) => setMe(r.data)).catch(() => setMe(null));
  }, [open, me]);

  // Restore the conversation for this page context.
  useEffect(() => {
    if (!open || me === undefined || (!me && !lead)) return;
    const id = store.get(convKey);
    setMsgs([]);
    if (!id) return;
    api(`/ai/conversations/${id}${me ? "" : `?lead_token=${encodeURIComponent(lead)}`}`)
      .then((r) => setMsgs(r.data))
      .catch(() => store.set(convKey, null));
  }, [open, me, lead, convKey]);

  useEffect(() => {
    if (!open) return;
    const onDown = (e) => !panel.current?.contains(e.target) && !fab.current?.contains(e.target) && close();
    const onKey = (e) => e.key === "Escape" && close();
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    setTimeout(() => input.current?.focus(), 300);
    return () => { document.removeEventListener("pointerdown", onDown); document.removeEventListener("keydown", onKey); };
  }, [open, close]);

  useEffect(() => { list.current?.scrollTo({ top: list.current.scrollHeight, behavior: "smooth" }); }, [msgs]);

  const send = useCallback(async (raw) => {
    const message = raw.trim();
    if (!message || busy) return;
    setText("");
    setError("");
    setBusy(true);
    setMsgs((m) => [...m, { id: `u${Date.now()}`, role: "user", content: message }, { id: "live", role: "assistant", content: "", live: true }]);
    abort.current = new AbortController();
    const here = where(window.location.pathname);
    await streamChat(
      { message, conversation: store.get(convKey), lead_token: me ? undefined : lead, course: here.course, lesson: here.lesson, locale },
      {
        signal: abort.current.signal,
        onMeta: ({ conversation }) => store.set(convKey, conversation),
        onDelta: (t) => setMsgs((m) => m.map((x) => (x.id === "live" ? { ...x, content: x.content + t } : x))),
        onDone: ({ id }) => setMsgs((m) => m.map((x) => (x.id === "live" ? { ...x, id, live: false } : x))),
        onError: (e) => {
          if (e.code === "lead_required") { store.set(LEAD, null); setLead(null); }
          setError(e.message);
          setMsgs((m) => m.filter((x) => x.id !== "live" || x.content));
        },
      }
    );
    setMsgs((m) => m.map((x) => (x.id === "live" ? { ...x, id: `a${Date.now()}`, live: false } : x)));
    setBusy(false);
  }, [busy, convKey, lead, me]);

  // Other parts of the site can open the assistant with a ready question.
  useEffect(() => {
    const onAsk = (e) => { setOpen(true); pending.current = e.detail?.prompt || null; };
    window.addEventListener("cg:assistant", onAsk);
    return () => window.removeEventListener("cg:assistant", onAsk);
  }, []);
  useEffect(() => {
    if (pending.current && open && me !== undefined && (me || lead)) {
      const p = pending.current;
      pending.current = null;
      send(p);
    }
  }, [open, me, lead, send]);

  const rate = async (id, rating) => {
    setMsgs((m) => m.map((x) => (x.id === id ? { ...x, rating } : x)));
    await api(`/ai/messages/${id}/rate`, { method: "POST", body: { rating, lead_token: me ? undefined : lead } }).catch(() => null);
  };

  const fresh = () => { store.set(convKey, null); setMsgs([]); setError(""); input.current?.focus(); };

  const ready = me !== undefined;
  const needLead = ready && !me && !lead;

  return (
    <>
      <button ref={fab} type="button" onClick={() => (open ? close() : setOpen(true))} aria-label={open ? t("closeAssistant") : t("openAssistant")} aria-expanded={open}
        className={`ai-fab group fixed bottom-5 left-5 z-[65] grid size-16 place-items-center rounded-full transition duration-500 ease-[cubic-bezier(.34,1.56,.64,1)] hover:scale-110 active:scale-95 ${open && !closing ? (drawer ? "pointer-events-none scale-50 opacity-0" : "rotate-90 max-sm:pointer-events-none max-sm:opacity-0") : ""}`}>
        <span aria-hidden="true" className="ai-ring absolute inset-0 rounded-full" />
        <span aria-hidden="true" className="absolute inset-[3px] rounded-full bg-surface" />
        <span aria-hidden="true" className="absolute -inset-2 animate-pulse-ring rounded-full bg-blue-500/25" />
        <span className="relative grid size-12 place-items-center rounded-full bg-brand-gradient text-white shadow-glow">
          {open && !closing ? <X className="size-5 -rotate-90" aria-hidden="true" /> : <span className="font-mono text-sm font-semibold" dir="ltr">&lt;/&gt;</span>}
        </span>
        {!open && <span aria-hidden="true" className="absolute -top-1 -right-1 grid size-5 place-items-center rounded-full bg-emerald-700 text-[9px] font-black text-white ring-2 ring-surface">AI</span>}
      </button>

      {open && (
        <div ref={panel} role="dialog" aria-modal="false" aria-label={t("title")}
          className={`fixed z-[64] flex flex-col overflow-hidden bg-surface shadow-float ring-1 ring-line ${closing ? "ai-out" : "ai-in"} ${
            drawer ? "inset-y-0 left-0 w-full origin-left sm:w-[420px] sm:rounded-e-[2rem]" : "inset-0 origin-bottom-left sm:inset-auto sm:bottom-24 sm:left-5 sm:h-[min(640px,calc(100dvh-8rem))] sm:w-[400px] sm:rounded-[2rem]"
          }`}>
          <header className="relative flex items-center gap-3 overflow-hidden border-b border-line px-4 py-3.5">
            <div aria-hidden="true" className="absolute -top-16 -left-10 size-40 rounded-full bg-blue-500/15 blur-[50px]" />
            <span className="relative"><Logo className="size-11 text-sm" /><span className="absolute -right-0.5 -bottom-0.5 size-3.5 rounded-full bg-emerald-500 ring-2 ring-surface" /></span>
            <div className="relative min-w-0 flex-1">
              <p className="font-extrabold text-ink">{t("title")}</p>
              <p className="truncate text-[11px] text-ink-muted">{ctx.kind === "lesson" ? t("inLesson") : ctx.kind === "course" ? t("knowsCourse") : ctx.kind === "student" ? t("helloStudent", { name: me?.name?.split(" ")[0] ?? "" }) : t("fast")}</p>
            </div>
            {(me || lead) && <button type="button" onClick={fresh} aria-label={t("newChat")} className="relative grid size-9 place-items-center rounded-xl text-ink-muted transition hover:bg-surface-2 hover:text-ink"><SquarePen className="size-4" /></button>}
            <button type="button" onClick={close} aria-label={t("close")} className="relative grid size-9 place-items-center rounded-xl text-ink-muted transition hover:rotate-90 hover:bg-surface-2 hover:text-ink"><X className="size-4" /></button>
          </header>

          {!ready ? (
            <div className="grid flex-1 place-items-center"><Loader2 className="size-6 animate-spin text-ink-muted" aria-label={t("wait")} /></div>
          ) : needLead ? (
            <LeadForm onDone={() => setLead(store.get(LEAD))} />
          ) : (
            <>
              <div ref={list} className="flex-1 space-y-4 overflow-y-auto p-4" aria-live="polite">
                {!msgs.length && (
                  <div className="ai-step pt-4 text-center">
                    <Logo className="mx-auto size-16 text-lg shadow-glow" />
                    <p className="mt-4 text-lg font-black text-ink">{me ? t("helloName", { name: me.name.split(" ")[0] }) : t("helloGuest")}</p>
                    <p className="mt-1 text-sm text-ink-muted">{t("emptyText")}</p>
                    <div className="mt-6 flex flex-col gap-2">
                      {ctx.kind === "public" && (
                        <button type="button" onClick={() => { close(); openPathFinder(); }} className="flex items-center gap-2 rounded-2xl bg-brand-gradient p-3 text-start text-sm font-bold text-white shadow-glow transition hover:brightness-110">
                          <Sparkles className="size-4 shrink-0" aria-hidden="true" />{t("pathfinder")}
                        </button>
                      )}
                      {t.raw(`prompts.${ctx.kind}`).map((p, i) => (
                        <button key={p} type="button" onClick={() => send(p)} style={{ animationDelay: `${120 + i * 70}ms` }}
                          className="ai-step rounded-2xl bg-surface-2/70 p-3 text-start text-sm font-semibold text-ink-2 ring-1 ring-line transition hover:bg-surface hover:ring-blue-500/40">{p}</button>
                      ))}
                    </div>
                  </div>
                )}
                {msgs.map((m) => (m.role === "user" ? (
                  <div key={m.id} className="ai-step flex justify-start"><p className="max-w-[85%] rounded-3xl rounded-tr-md bg-brand-gradient px-4 py-2.5 text-sm leading-7 whitespace-pre-wrap text-white">{m.content}</p></div>
                ) : (
                  <div key={m.id} className="ai-step flex gap-2.5">
                    <Logo className="mt-1 size-8 shrink-0 rounded-xl text-[10px]" />
                    <div className="min-w-0 max-w-[88%]">
                      <div className="rounded-3xl rounded-tl-md bg-surface-2 px-4 py-3 text-sm text-ink-2 ring-1 ring-line">
                        {m.content ? <Markdown text={m.content} /> : <span className="flex gap-1 py-2" aria-label={t("typing")}>{[0, 1, 2].map((i) => <span key={i} className="size-2 animate-bounce rounded-full bg-ink-muted/60" style={{ animationDelay: `${i * 0.15}s` }} />)}</span>}
                        {m.live && m.content && <span className="ms-0.5 inline-block h-4 w-[7px] translate-y-0.5 animate-caret bg-blue-500" />}
                      </div>
                      {!m.live && typeof m.id === "number" && (
                        <div className="mt-1 flex gap-1 ps-2">
                          {[[1, ThumbsUp, t("helpful")], [-1, ThumbsDown, t("notHelpful")]].map(([v, I, label]) => (
                            <button key={v} type="button" onClick={() => rate(m.id, v)} aria-label={label} aria-pressed={m.rating === v}
                              className={`grid size-7 place-items-center rounded-lg transition ${m.rating === v ? (v > 0 ? "bg-emerald-500/10 text-emerald-600" : "bg-rose-500/10 text-rose-600") : "text-ink-muted hover:bg-surface-2"}`}>
                              <I className="size-3.5" />
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                )))}
                {error && <p role="alert" className="rounded-2xl bg-rose-500/10 p-3 text-center text-xs font-bold text-rose-700 dark:text-rose-300">{error}</p>}
              </div>

              <form onSubmit={(e) => { e.preventDefault(); send(text); }} className="border-t border-line p-3">
                <div className="flex items-end gap-2 rounded-3xl bg-surface-2 p-1.5 ring-1 ring-line transition focus-within:bg-surface focus-within:ring-2 focus-within:ring-blue-500/40">
                  <Textarea bare ref={input} value={text} rows={1} maxLength={2000} maxHeight={140} placeholder={t("inputPh")} aria-label={t("inputLabel")}
                    onChange={(e) => setText(e.target.value)}
                    onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(text); } }}
                    className="min-h-10 flex-1 px-3 py-2 text-sm leading-6" />
                  {busy ? (
                    <button type="button" onClick={() => abort.current?.abort()} aria-label={t("stop")} className="grid size-10 shrink-0 place-items-center rounded-full bg-ink text-surface"><Square className="size-3.5 fill-current" /></button>
                  ) : (
                    <button type="submit" disabled={!text.trim()} aria-label={t("send")} className="grid size-10 shrink-0 place-items-center rounded-full bg-brand-gradient text-white shadow-glow transition enabled:hover:scale-105 disabled:opacity-40"><ArrowUp className="size-5" /></button>
                  )}
                </div>
                <p className="mt-2 text-center text-[10px] text-ink-muted">{t("disclaimer")}</p>
              </form>
            </>
          )}
        </div>
      )}
    </>
  );
}
