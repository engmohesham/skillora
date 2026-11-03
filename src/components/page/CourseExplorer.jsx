"use client";

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { BadgePercent, Check, Filter, RotateCcw, Search, SearchX, Star, X } from "lucide-react";
import CourseCard from "@/components/home/CourseCard";
import { Input, Select, Slider } from "@/components/ui/form";
import { useTranslations } from "next-intl";

const sorts = {
  popular: (a, b) => b.students - a.students,
  rating: (a, b) => b.rating - a.rating,
  price: (a, b) => price(a) - price(b),
  short: (a, b) => a.hours - b.hours,
};
const durations = [["short", (h) => h < 18], ["mid", (h) => h >= 18 && h <= 25], ["long", (h) => h > 25]];
const ratings = [4.8, 4.5];
const price = (c) => c.salePrice ?? c.price;
const empty = { q: "", level: [], track: [], dur: [], ins: [], rating: 0, max: 0, sale: false, sort: "popular" };
const csv = ["level", "track", "dur", "ins"];

function fromUrl() {
  const p = new URLSearchParams(window.location.search);
  const s = { ...empty };
  csv.forEach((k) => p.get(k) && (s[k] = p.get(k).split(",")));
  if (p.get("q")) s.q = p.get("q");
  if (Number(p.get("rating"))) s.rating = Number(p.get("rating"));
  if (Number(p.get("max"))) s.max = Number(p.get("max"));
  if (p.get("sale") === "1") s.sale = true;
  if (sorts[p.get("sort")]) s.sort = p.get("sort");
  return s;
}

function toUrl(s) {
  const p = new URLSearchParams();
  if (s.q) p.set("q", s.q);
  csv.forEach((k) => s[k].length && p.set(k, s[k].join(",")));
  if (s.rating) p.set("rating", s.rating);
  if (s.max) p.set("max", s.max);
  if (s.sale) p.set("sale", "1");
  if (s.sort !== "popular") p.set("sort", s.sort);
  const qs = p.toString();
  window.history.replaceState(null, "", qs ? `?${qs}` : window.location.pathname);
}

const tests = {
  q: (c, s) => { const t = s.q.trim().toLowerCase(); return !t || [c.title, c.summary, c.instructor, c.file].some((v) => v.toLowerCase().includes(t)); },
  level: (c, s) => !s.level.length || s.level.includes(c.level),
  track: (c, s) => !s.track.length || s.track.includes(c.track),
  dur: (c, s) => !s.dur.length || durations.some(([id, f]) => s.dur.includes(id) && f(c.hours)),
  ins: (c, s) => !s.ins.length || s.ins.includes(c.instructorSlug),
  rating: (c, s) => !s.rating || c.rating >= s.rating,
  max: (c, s) => !s.max || price(c) <= s.max,
  sale: (c, s) => !s.sale || !!c.salePrice,
};
const match = (c, s) => Object.values(tests).every((t) => t(c, s));

function Group({ title, children }) {
  return (
    <fieldset className="border-b border-line py-5 first:pt-0 last:border-0 last:pb-0">
      <legend className="mb-3 text-xs font-extrabold tracking-wide text-ink-muted">{title}</legend>
      <div className="space-y-1">{children}</div>
    </fieldset>
  );
}

function Option({ on, onClick, count, children, radio }) {
  const off = count === 0 && !on;
  return (
    <button type="button" role={radio ? "radio" : "checkbox"} aria-checked={on} onClick={onClick} disabled={off}
      className={`group flex w-full items-center gap-3 rounded-xl px-2.5 py-2 text-start text-sm transition ${on ? "bg-blue-600/[0.07] font-bold text-ink dark:bg-cyan-400/10" : "text-ink-2 hover:bg-surface-2"} disabled:cursor-not-allowed disabled:opacity-40`}>
      <span className={`grid size-5 shrink-0 place-items-center ${radio ? "rounded-full" : "rounded-md"} transition ${on ? "bg-blue-600 text-white dark:bg-cyan-400 dark:text-slate-900" : "ring-1 ring-line group-hover:ring-ink-muted/40"}`}>
        {on && (radio ? <span className="size-2 rounded-full bg-current" /> : <Check className="size-3.5" strokeWidth={3.5} />)}
      </span>
      <span className="min-w-0 flex-1 truncate">{children}</span>
      {count != null && <span className="rounded-md bg-surface-2 px-1.5 py-0.5 font-mono text-[10px] text-ink-muted">{count}</span>}
    </button>
  );
}

export default function CourseExplorer({ courses, levels, tracks }) {
  const t = useTranslations("Explorer");
  const lv = useTranslations("Common.level");
  const sortOptions = Object.keys(sorts).map((value) => ({ value, label: t(`sorts.${value}`) }));
  const [s, setS] = useState(empty);
  const [sheet, setSheet] = useState(false);
  const searchRef = useRef(null);
  const cards = useRef(new Map());
  const rects = useRef(new Map());
  const ready = useRef(false);

  const top = useMemo(() => Math.max(...courses.map(price)), [courses]);
  const instructors = useMemo(() => [...new Map(courses.map((c) => [c.instructorSlug, c.instructor])).entries()], [courses]);

  useEffect(() => {
    setS(fromUrl());
    ready.current = true;
  }, []);
  useEffect(() => { if (ready.current) toUrl(s); }, [s]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "/" && !/input|textarea|select/i.test(document.activeElement?.tagName)) { e.preventDefault(); searchRef.current?.focus(); }
      if (e.key === "Escape") setSheet(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = sheet ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [sheet]);

  const list = useMemo(() => courses.filter((c) => match(c, s)).sort(sorts[s.sort]), [courses, s]);
  // "How many would I get if I picked this?" — the option replaces its facet's current selection.
  const count = (patch) => courses.filter((c) => match(c, { ...s, ...patch })).length;

  // FLIP: cards glide from their old slot to the new one when filters reorder the grid.
  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    cards.current.forEach((el, slug) => {
      const prev = rects.current.get(slug);
      const now = el.getBoundingClientRect();
      if (prev && (prev.left !== now.left || prev.top !== now.top)) {
        el.animate([{ transform: `translate(${prev.left - now.left}px, ${prev.top - now.top}px)` }, { transform: "none" }], { duration: 550, easing: "cubic-bezier(.22,1,.36,1)" });
      }
    });
  }, [list]);
  const snapshot = () => cards.current.forEach((el, slug) => rects.current.set(slug, el.getBoundingClientRect()));

  const set = (patch) => { snapshot(); setS((p) => ({ ...p, ...patch })); };
  const toggle = (k, v) => set({ [k]: s[k].includes(v) ? s[k].filter((x) => x !== v) : [...s[k], v] });
  const reset = () => set({ ...empty, sort: s.sort });

  const chips = [
    ...s.level.map((v) => [lv.has(v) ? lv(v) : v, () => toggle("level", v)]),
    ...s.track.map((v) => [tracks.find((t) => t.id === v)?.title ?? v, () => toggle("track", v)]),
    ...s.dur.map((v) => [t(`durs.${v}`), () => toggle("dur", v)]),
    ...s.ins.map((v) => [instructors.find(([k]) => k === v)?.[1] ?? v, () => toggle("ins", v)]),
    ...(s.rating ? [[t("chipRating", { n: s.rating }), () => set({ rating: 0 })]] : []),
    ...(s.max ? [[t("chipMax", { n: s.max.toLocaleString("en-US") }), () => set({ max: 0 })]] : []),
    ...(s.sale ? [[t("onSale"), () => set({ sale: false })]] : []),
    ...(s.q ? [[`"${s.q}"`, () => set({ q: "" })]] : []),
  ];

  const panel = (
    <div>
      <button type="button" role="switch" aria-checked={s.sale} onClick={() => set({ sale: !s.sale })}
        className={`mb-5 flex w-full items-center gap-3 rounded-2xl p-3 text-start ring-1 transition ${s.sale ? "bg-rose-500/[0.07] ring-rose-500/30" : "ring-line hover:bg-surface-2"}`}>
        <span className="grid size-9 place-items-center rounded-xl bg-rose-500/10 text-rose-500"><BadgePercent className="size-5" aria-hidden="true" /></span>
        <span className="flex-1"><span className="block text-sm font-bold text-ink">{t("saleNow")}</span><span className="text-[11px] text-ink-muted">{t("courseCount", { n: count({ sale: true }) })}</span></span>
        <span className={`relative h-6 w-11 rounded-full transition ${s.sale ? "bg-rose-500" : "bg-surface-2 ring-1 ring-line"}`}><span className={`absolute top-1 size-4 rounded-full bg-white shadow transition-all duration-300 ${s.sale ? "right-6" : "right-1"}`} /></span>
      </button>

      <Group title={t("level")}>
        {levels.map((l) => <Option key={l} on={s.level.includes(l)} onClick={() => toggle("level", l)} count={count({ level: [l] })}>{lv.has(l) ? lv(l) : l}</Option>)}
      </Group>
      <Group title={t("track")}>
        {tracks.map((t) => <Option key={t.id} on={s.track.includes(t.id)} onClick={() => toggle("track", t.id)} count={count({ track: [t.id] })}>{t.title}</Option>)}
      </Group>
      <Group title={t("price")}>
        <div className="px-1">
          <div className="mb-3 flex items-baseline justify-between text-sm">
            <span className="text-ink-muted">{t("upTo")}</span>
            <b className="font-mono text-ink" dir="ltr">{(s.max || top).toLocaleString("en-US")} EGP</b>
          </div>
          <Slider value={s.max || top} onChange={(v) => set({ max: v >= top ? 0 : v })} min={500} max={top} step={50} ariaLabel={t("maxPrice")} valueText={t("egpN", { n: (s.max || top).toLocaleString("en-US") })} />
          <div className="mt-1 flex justify-between font-mono text-[10px] text-ink-muted" dir="ltr"><span>500</span><span>{top.toLocaleString("en-US")}</span></div>
        </div>
      </Group>
      <Group title={t("duration")}>
        {durations.map(([id]) => <Option key={id} on={s.dur.includes(id)} onClick={() => toggle("dur", id)} count={count({ dur: [id] })}>{t(`durs.${id}`)}</Option>)}
      </Group>
      <Group title={t("rating")}>
        {ratings.map((v) => { const label = t("ratingMin", { n: v }); return (
          <Option key={v} radio on={s.rating === v} onClick={() => set({ rating: s.rating === v ? 0 : v })} count={count({ rating: v })}>
            <span className="flex items-center gap-1.5"><Star className="size-3.5 fill-amber-400 text-amber-400" aria-hidden="true" />{label}</span>
          </Option>
        ); })}
      </Group>
      <Group title={t("instructor")}>
        {instructors.map(([slug, name]) => (
          <Option key={slug} on={s.ins.includes(slug)} onClick={() => toggle("ins", slug)} count={count({ ins: [slug] })}>
            <span className="flex items-center gap-2"><span className="grid size-6 place-items-center rounded-full bg-brand-gradient text-[10px] font-black text-white">{name.replace(/^(م\.|Eng\.)\s*/, "")[0]}</span>{name}</span>
          </Option>
        ))}
      </Group>
    </div>
  );

  return (
    <div className="grid gap-8 lg:grid-cols-[280px_minmax(0,1fr)]">
      <aside className="hidden lg:block" aria-label={t("filters")}>
        <div className="sticky top-28 max-h-[calc(100dvh-8rem)] overflow-y-auto rounded-3xl border border-line bg-surface p-5 shadow-card">
          <div className="mb-5 flex items-center justify-between">
            <p className="flex items-center gap-2 font-extrabold text-ink"><Filter className="size-4 text-blue-600 dark:text-cyan-300" aria-hidden="true" />{t("filters")}</p>
            {chips.length > 0 && <button type="button" onClick={reset} className="flex items-center gap-1 text-xs font-bold text-ink-muted hover:text-ink"><RotateCcw className="size-3.5" aria-hidden="true" />{t("clear")}</button>}
          </div>
          {panel}
        </div>
      </aside>

      <div className="min-w-0">
        <div className="sticky top-[84px] z-30 -mx-1 mb-4 flex gap-2 rounded-3xl border border-line bg-surface/85 p-2.5 shadow-card backdrop-blur-xl">
          <Input ref={searchRef} type="search" icon={Search} value={s.q} onChange={(e) => set({ q: e.target.value })} placeholder={t("searchPh")} aria-label={t("searchLabel")}
            wrapClassName="min-w-0 flex-1" end={<kbd className="pointer-events-none me-1 hidden rounded-md bg-surface px-2 py-0.5 font-mono text-xs text-ink-muted ring-1 ring-line sm:block">/</kbd>} />
          <div className="hidden w-44 sm:block"><Select value={s.sort} onChange={(sort) => set({ sort })} ariaLabel={t("sort")} options={sortOptions} /></div>
          <button type="button" onClick={() => setSheet(true)} className="relative flex h-12 shrink-0 items-center gap-2 rounded-2xl bg-surface-2 px-4 text-sm font-bold text-ink lg:hidden">
            <Filter className="size-4" aria-hidden="true" />{t("filtersBtn")}
            {chips.length > 0 && <span className="grid size-5 place-items-center rounded-full bg-blue-600 text-[10px] text-white">{chips.length}</span>}
          </button>
        </div>

        <div className="mb-6 flex min-h-8 flex-wrap items-center gap-2" aria-live="polite">
          <p className="me-2 text-sm text-ink-muted"><b className="font-mono text-ink">{list.length}</b> {t("resultOf", { n: courses.length })}</p>
          {chips.map(([label, remove]) => (
            <button key={label} type="button" onClick={remove} className="flex animate-[pop-in_.3s_cubic-bezier(.34,1.56,.64,1)] items-center gap-1.5 rounded-full bg-blue-600/[0.08] py-1 ps-3 pe-1.5 text-xs font-bold text-blue-700 ring-1 ring-blue-600/20 transition hover:bg-blue-600/15 dark:text-cyan-300">
              {label}<span className="grid size-5 place-items-center rounded-full bg-blue-600/10"><X className="size-3" aria-label={t("remove")} /></span>
            </button>
          ))}
          {chips.length > 1 && <button type="button" onClick={reset} className="text-xs font-bold text-ink-muted underline-offset-4 hover:text-ink hover:underline">{t("clearAll")}</button>}
        </div>

        {list.length ? (
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {list.map((c, i) => (
              <div key={c.slug} ref={(el) => (el ? cards.current.set(c.slug, el) : cards.current.delete(c.slug))} className="animate-[panel-in_0.6s_cubic-bezier(.22,1,.36,1)_both]" style={{ animationDelay: `${i * 50}ms` }}>
                <CourseCard course={c} index={i} reveal={false} />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid place-items-center rounded-3xl border border-dashed border-line bg-surface py-20 text-center">
            <SearchX className="size-10 text-ink-muted" strokeWidth={1.5} aria-hidden="true" />
            <p className="mt-4 text-lg font-extrabold text-ink">{t("emptyTitle")}</p>
            <p className="mt-1 text-ink-muted">{t("emptyText")}</p>
            <button type="button" onClick={reset} className="mt-5 rounded-xl bg-surface-2 px-5 py-2.5 text-sm font-bold text-ink ring-1 ring-line hover:ring-blue-500/40">{t("clearFilters")}</button>
          </div>
        )}
      </div>

      <div className={`fixed inset-0 z-[60] lg:hidden ${sheet ? "" : "pointer-events-none"}`} aria-hidden={!sheet}>
        <button type="button" tabIndex={-1} aria-label={t("close")} onClick={() => setSheet(false)} className={`absolute inset-0 bg-black/50 transition-opacity duration-300 ${sheet ? "opacity-100" : "opacity-0"}`} />
        <div role="dialog" aria-modal="true" aria-label={t("filters")} inert={!sheet}
          className={`absolute inset-x-0 bottom-0 flex max-h-[88dvh] flex-col rounded-t-[2rem] bg-surface shadow-float transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] ${sheet ? "translate-y-0" : "translate-y-full"}`}>
          <span aria-hidden="true" className="mx-auto mt-3 h-1.5 w-12 rounded-full bg-line" />
          <div className="flex items-center justify-between px-5 pt-3 pb-2">
            <p className="font-extrabold text-ink">{t("filters")}</p>
            <button type="button" onClick={() => setSheet(false)} aria-label={t("close")} className="grid size-9 place-items-center rounded-xl text-ink-muted hover:bg-surface-2"><X className="size-4" /></button>
          </div>
          <div className="flex-1 overflow-y-auto px-5 pb-4">
            <div className="mb-5">
              <span className="mb-2 block text-xs font-extrabold text-ink-muted">{t("sort")}</span>
              <Select value={s.sort} onChange={(sort) => set({ sort })} ariaLabel={t("sort")} options={sortOptions} />
            </div>
            {panel}
          </div>
          <div className="flex gap-2 border-t border-line p-4">
            <button type="button" onClick={reset} className="h-12 rounded-2xl px-5 text-sm font-bold text-ink-2 ring-1 ring-line">{t("clear")}</button>
            <button type="button" onClick={() => setSheet(false)} className="h-12 flex-1 rounded-2xl bg-brand-gradient text-sm font-extrabold text-white shadow-glow">{t("show", { n: list.length })}</button>
          </div>
        </div>
      </div>
    </div>
  );
}
