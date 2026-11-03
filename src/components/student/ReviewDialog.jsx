"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Loader2, Star, X } from "lucide-react";
import { Textarea } from "@/components/ui/form";
import { api } from "@/lib/api";
import { useTranslations } from "next-intl";


export default function ReviewDialog({ course, onClose, onSaved }) {
  const t = useTranslations("Student");
  const labels = t.raw("stars");
  const [rating, setRating] = useState(course.review?.rating ?? 0);
  const [hover, setHover] = useState(0);
  const [body, setBody] = useState(course.review?.body ?? "");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  const save = async (e) => {
    e.preventDefault();
    if (!rating) return setError(t("pickStars"));
    setBusy(true);
    try {
      const r = await api("/me/reviews", { method: "POST", body: { course: course.slug, rating, body } });
      onSaved(r.data);
    } catch (ex) {
      setError(ex.errors.body?.[0] || ex.message);
      setBusy(false);
    }
  };

  const shown = hover || rating;
  return createPortal(
    <div className="fixed inset-0 z-[70] grid place-items-center p-4" role="dialog" aria-modal="true" aria-labelledby="review-title">
      <button type="button" aria-label={t("close")} onClick={onClose} className="absolute inset-0 animate-[fade-in_.2s] bg-black/50 backdrop-blur-sm" />
      <form onSubmit={save} className="relative w-full max-w-md animate-[pop-in_.35s_cubic-bezier(.34,1.56,.64,1)] rounded-[2rem] bg-surface p-7 shadow-float ring-1 ring-line">
        <button type="button" onClick={onClose} aria-label={t("close")} className="absolute top-4 left-4 grid size-9 place-items-center rounded-xl text-ink-muted hover:bg-surface-2"><X className="size-4" /></button>
        <p id="review-title" className="text-xl font-black text-ink">{t("reviewTitle")}</p>
        <p className="mt-1 text-sm text-ink-muted">{course.title}</p>
        <div className="mt-6 flex flex-col items-center gap-2">
          <div className="flex gap-1" role="radiogroup" aria-label={t("rating")} onMouseLeave={() => setHover(0)}>
            {[1, 2, 3, 4, 5].map((n) => (
              <button key={n} type="button" role="radio" aria-checked={rating === n} aria-label={t("outOf5", { n })} onMouseEnter={() => setHover(n)} onClick={() => { setRating(n); setError(""); }}
                className="grid size-11 place-items-center rounded-xl transition hover:scale-110 active:scale-95">
                <Star className={`size-8 transition-all duration-300 ${n <= shown ? "scale-110 fill-amber-400 text-amber-400" : "text-ink-muted/40"}`} style={{ transitionDelay: `${n * 30}ms` }} />
              </button>
            ))}
          </div>
          <span className="h-5 text-sm font-bold text-amber-600 dark:text-amber-400">{labels[shown]}</span>
        </div>
        <label className="mt-4 block">
          <span className="mb-2 block text-sm font-bold text-ink-2">{t("tellMore")}<span className="font-normal text-ink-muted">{t("optional")}</span></span>
          <Textarea value={body} onChange={(e) => setBody(e.target.value)} maxLength={1000} rows={4} placeholder={t("reviewPh")} className="text-sm" />
        </label>
        {error && <p role="alert" className="mt-2 text-xs font-bold text-rose-500">{error}</p>}
        <button type="submit" disabled={busy} className="mt-5 inline-flex h-12 w-full items-center justify-center gap-2 rounded-2xl bg-brand-gradient font-extrabold text-white shadow-glow transition hover:brightness-110 disabled:opacity-70">
          {busy && <Loader2 className="size-4 animate-spin" aria-hidden="true" />}{course.review ? t("updateReview") : t("sendReview")}
        </button>
      </form>
    </div>,
    document.body
  );
}
