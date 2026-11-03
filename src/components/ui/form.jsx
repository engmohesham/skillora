"use client";

import { forwardRef, useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Check, ChevronDown } from "lucide-react";
import { useTranslations } from "next-intl";

const ring = (error) => (error ? "ring-rose-500/60 focus-within:ring-2 focus-within:ring-rose-500/60" : "ring-line hover:ring-ink-muted/30 focus-within:ring-2 focus-within:ring-blue-500/50");

/** Text-like input. `bare` drops the frame for inputs that live inside a bigger control. Native events pass through. */
export const Input = forwardRef(function Input({ icon: Icon, end, error, bare = false, className = "", wrapClassName = "", ...props }, ref) {
  return (
    <span className={`group/f relative flex items-center ${bare ? "" : `h-12 rounded-2xl bg-surface-2 ring-1 transition focus-within:bg-surface focus-within:shadow-[0_0_0_5px_rgb(37_99_235/0.08)] ${ring(error)}`} ${wrapClassName}`}>
      {Icon && <Icon className={`pointer-events-none absolute right-4 size-[18px] transition-colors ${error ? "text-rose-500" : "text-ink-muted group-focus-within/f:text-blue-600 dark:group-focus-within/f:text-cyan-300"}`} aria-hidden="true" />}
      <input ref={ref} aria-invalid={!!error || undefined} {...props}
        className={`h-full w-full min-w-0 bg-transparent text-ink outline-none placeholder:text-ink-muted/70 ${Icon ? "pr-12" : "pr-4"} ${end ? "pl-12" : "pl-4"} ${className}`} />
      {end && <span className="absolute left-2">{end}</span>}
    </span>
  );
});

/** Auto-growing textarea with an optional counter. `bare` drops the frame (chat composers); `maxHeight` caps growth. */
export const Textarea = forwardRef(function Textarea({ error, className = "", maxLength, value, rows = 4, bare = false, maxHeight, counter = !bare, ...props }, outer) {
  const ref = useRef(null);
  useEffect(() => {
    if (!ref.current) return;
    ref.current.style.height = "auto";
    ref.current.style.height = `${Math.min(ref.current.scrollHeight + 2, maxHeight ?? Infinity)}px`;
  }, [value, maxHeight]);
  const setRef = (el) => {
    ref.current = el;
    if (typeof outer === "function") outer(el);
    else if (outer) outer.current = el;
  };
  const area = (
    <textarea ref={setRef} rows={rows} value={value} maxLength={maxLength} aria-invalid={!!error || undefined} {...props}
      className={`block w-full resize-none bg-transparent text-ink outline-none placeholder:text-ink-muted/70 ${bare ? "" : `px-4 py-3 leading-7 ${maxLength && counter ? "pb-6" : ""}`} ${className}`} />
  );
  if (bare) return area;
  return (
    <span className={`relative block rounded-2xl bg-surface-2 ring-1 transition focus-within:bg-surface focus-within:shadow-[0_0_0_5px_rgb(37_99_235/0.08)] ${ring(error)}`}>
      {area}
      {maxLength && counter && <span className="pointer-events-none absolute bottom-2 left-4 font-mono text-[10px] text-ink-muted" dir="ltr">{String(value ?? "").length}/{maxLength}</span>}
    </span>
  );
});

/** Listbox replacing <select>. onChange(value). Popover is portaled so sheets and sticky bars never clip it. */
export function Select({ value, onChange, options, ariaLabel, placeholder, className = "", size = "md" }) {
  const t = useTranslations("Misc");
  placeholder ??= t("choose");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [pos, setPos] = useState(null);
  const btn = useRef(null);
  const list = useRef(null);
  const id = useId();
  const current = options.find((o) => o.value === value);

  const place = useCallback(() => {
    const r = btn.current?.getBoundingClientRect();
    if (!r) return;
    const up = window.innerHeight - r.bottom < 260 && r.top > window.innerHeight - r.bottom;
    setPos({ left: r.left, width: r.width, top: up ? undefined : r.bottom + 8, bottom: up ? window.innerHeight - r.top + 8 : undefined });
  }, []);
  useLayoutEffect(() => { if (open) place(); }, [open, place]);

  useEffect(() => {
    if (!open) return;
    setActive(Math.max(0, options.findIndex((o) => o.value === value)));
    const onDown = (e) => !btn.current?.contains(e.target) && !list.current?.contains(e.target) && setOpen(false);
    document.addEventListener("pointerdown", onDown);
    window.addEventListener("resize", place);
    window.addEventListener("scroll", place, true);
    return () => { document.removeEventListener("pointerdown", onDown); window.removeEventListener("resize", place); window.removeEventListener("scroll", place, true); };
  }, [open, options, value, place]);

  const pick = (o) => { onChange(o.value); setOpen(false); btn.current?.focus(); };
  const onKey = (e) => {
    if (!open && ["ArrowDown", "ArrowUp", "Enter", " "].includes(e.key)) { e.preventDefault(); setOpen(true); return; }
    if (!open) return;
    if (e.key === "Escape" || e.key === "Tab") setOpen(false);
    else if (e.key === "ArrowDown") { e.preventDefault(); setActive((i) => Math.min(options.length - 1, i + 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setActive((i) => Math.max(0, i - 1)); }
    else if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(options[active]); }
  };

  return (
    <>
      <button ref={btn} type="button" role="combobox" aria-haspopup="listbox" aria-expanded={open} aria-controls={id} aria-label={ariaLabel} onClick={() => setOpen((v) => !v)} onKeyDown={onKey}
        className={`flex w-full items-center gap-2 rounded-2xl bg-surface-2 px-4 text-start font-bold text-ink ring-1 transition outline-none ${size === "sm" ? "h-10 text-sm" : "h-12 text-sm"} ${open ? "bg-surface ring-2 ring-blue-500/50" : "ring-line hover:ring-ink-muted/30 focus-visible:ring-2 focus-visible:ring-blue-500/50"} ${className}`}>
        <span className={`min-w-0 flex-1 truncate ${current ? "" : "font-normal text-ink-muted"}`}>{current?.label ?? placeholder}</span>
        <ChevronDown className={`size-4 shrink-0 text-ink-muted transition-transform duration-300 ${open ? "rotate-180" : ""}`} aria-hidden="true" />
      </button>
      {open && pos && createPortal(
        <ul ref={list} id={id} role="listbox" aria-label={ariaLabel}
          style={{ position: "fixed", left: pos.left, width: Math.max(pos.width, 200), top: pos.top, bottom: pos.bottom }}
          className="z-[90] max-h-72 animate-[pop-in_.25s_cubic-bezier(.22,1,.36,1)] overflow-y-auto rounded-2xl bg-surface p-1.5 shadow-float ring-1 ring-line">
          {options.map((o, i) => {
            const sel = o.value === value;
            return (
              <li key={String(o.value)} role="option" aria-selected={sel} onPointerEnter={() => setActive(i)} onClick={() => pick(o)}
                className={`flex cursor-pointer items-center gap-2 rounded-xl px-3 py-2.5 text-sm transition ${i === active ? "bg-surface-2 text-ink" : "text-ink-2"} ${sel ? "font-bold" : ""}`}>
                <span className="min-w-0 flex-1 truncate">{o.label}</span>
                {sel && <Check className="size-4 shrink-0 text-blue-600 dark:text-cyan-300" aria-hidden="true" />}
              </li>
            );
          })}
        </ul>,
        document.body
      )}
    </>
  );
}

/** Range slider. onChange(value: number). Track runs left→right like a number line. */
export function Slider({ value, onChange, min = 0, max = 100, step = 1, ariaLabel, valueText }) {
  const track = useRef(null);
  const pct = ((value - min) / (max - min)) * 100;
  const snap = (v) => Math.min(max, Math.max(min, Math.round((v - min) / step) * step + min));
  const fromX = (x) => { const r = track.current.getBoundingClientRect(); onChange(snap(min + ((x - r.left) / r.width) * (max - min))); };
  const onKey = (e) => {
    const d = { ArrowRight: step, ArrowUp: step, ArrowLeft: -step, ArrowDown: -step, PageUp: step * 5, PageDown: -step * 5 }[e.key];
    if (d != null) { e.preventDefault(); onChange(snap(value + d)); }
    if (e.key === "Home") { e.preventDefault(); onChange(min); }
    if (e.key === "End") { e.preventDefault(); onChange(max); }
  };
  return (
    <div dir="ltr" className="py-2">
      <div ref={track} onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); fromX(e.clientX); }} onPointerMove={(e) => e.buttons === 1 && fromX(e.clientX)}
        className="relative h-2 cursor-pointer touch-none rounded-full bg-surface-2 ring-1 ring-line">
        <div className="absolute inset-y-0 left-0 rounded-full bg-brand-gradient" style={{ width: `${pct}%` }} />
        <span role="slider" tabIndex={0} aria-label={ariaLabel} aria-valuemin={min} aria-valuemax={max} aria-valuenow={value} aria-valuetext={valueText} onKeyDown={onKey}
          className="absolute top-1/2 grid size-6 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white shadow-card ring-4 ring-blue-500/25 transition-shadow outline-none hover:ring-blue-500/40 focus-visible:ring-blue-500/60"
          style={{ left: `${pct}%` }}>
          <span className="size-2.5 rounded-full bg-blue-600" />
        </span>
      </div>
    </div>
  );
}

/** Checkbox. onChange(checked). Label content can include links. */
export function Checkbox({ checked, onChange, children, error }) {
  return (
    <label className="flex cursor-pointer items-start gap-3 text-sm text-ink-2 select-none">
      <button type="button" role="checkbox" aria-checked={checked} onClick={() => onChange(!checked)}
        className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-md transition outline-none focus-visible:ring-2 focus-visible:ring-blue-500/50 ${checked ? "bg-blue-600 shadow-[0_6px_14px_-6px_rgb(37_99_235)]" : `bg-surface-2 ring-1 ${error ? "ring-rose-500/60" : "ring-line"}`}`}>
        <Check className={`size-3.5 text-white transition ${checked ? "scale-100 opacity-100" : "scale-50 opacity-0"}`} strokeWidth={3.5} aria-hidden="true" />
      </button>
      <span>{children}</span>
    </label>
  );
}
