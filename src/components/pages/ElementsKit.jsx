"use client";

import { useEffect, useState } from "react";
import { useLocale } from "next-intl";
import { AlertTriangle, Bell, BookOpen, Check, CheckCircle2, ChevronLeft, ChevronRight, Info, Mail, Plus, Search, Star, X, XCircle } from "lucide-react";
import Button from "@/components/ui/Button";
import CourseCard from "@/components/home/CourseCard";
import { Checkbox, Input, Select, Slider, Textarea } from "@/components/ui/form";
import { tones, toneVar } from "@/components/ui/tones";

// The demo copy lives here instead of messages: this page documents components, it is not site content.
const COPY = {
  ar: {
    side: "المكونات",
    sections: ["الخطوط", "الألوان", "الأزرار", "الشارات", "عناصر الفورم", "التنبيهات", "الكروت", "التقييم والتقدم", "الأكورديون", "التبويبات", "الصور الشخصية", "النوافذ والإشعارات", "التنقل"],
    intros: [
      "Cairo للعربي واللاتيني، وJetBrains Mono للكود. العناوين تقيلة والنص مريح.",
      "كل الألوان متغيرات CSS في globals.css. غيّر --brand و--brand-2 وكل الموقع يتغير.",
      "مكون Button واحد بأربع أشكال وتلت مقاسات، ومعاه سهم اختياري.",
      "لمستويات الكورسات والحالات والتصنيفات.",
      "Input وTextarea وSelect وCheckbox وSlider — كلهم بيدعموا RTL والوضع الليلي.",
      "رسايل النجاح والخطأ والتحذير والمعلومة.",
      "كارت الكورس الأساسي مع ميل ثلاثي الأبعاد عند تحريك الماوس.",
      "النجوم وشريط التقدم ومؤشر الدائرة.",
      "بيفتح سؤال واحد في المرة بحركة ناعمة.",
      "تبويبات بمؤشر بيتحرك.",
      "صور بالحروف الأولى ومجموعات متداخلة.",
      "نافذة حوار وإشعار مؤقت.",
      "مسار الصفحة والتنقل بين الصفحات.",
    ],
    h1: "اتعلم البرمجة صح", h2: "كورسات بيحبها الطلبة", h3: "ابدأ أول درس مجانًا", body: "شرح بالعربي، ومشاريع حقيقية، ومدرّب بيتابع معاك خطوة بخطوة لحد ما توصل لأول شغل.",
    primary: "ابدأ مجانًا", light: "تصفح الكورسات", ghost: "اعرف أكتر", dark: "اشترك الآن",
    levels: ["مبتدئ", "متوسط", "متقدم"], status: ["مدفوع", "قيد المراجعة", "مرفوض", "جديد"],
    name: "الاسم", email: "الإيميل", message: "رسالتك", level: "المستوى", hours: "ساعات في الأسبوع", agree: "موافق على الشروط والأحكام",
    alerts: [["success", "تم الدفع بنجاح، والكورس اتضاف لحسابك."], ["error", "الكارت اترفض. جرّب وسيلة دفع تانية."], ["warning", "باقي يومين على انتهاء الخصم."], ["info", "أول درس في كل كورس مجاني."]],
    progress: "التقدم في الكورس", tabs: ["نظرة عامة", "المنهج", "المدرّب", "التقييمات"], tabText: ["كل اللي محتاج تعرفه عن الكورس في مكان واحد.", "6 أقسام و18 درس ومشروع نهائي.", "مهندس برمجيات بخبرة 10 سنين.", "4.9 من 186 تقييم."],
    acc: [["أقدر أجرّب الأول؟", "أيوه، أول درس مجاني."], ["هاخد شهادة؟", "أيوه، بعد ما تخلّص الكورس."], ["الكورس بيفضل معايا؟", "وصول مدى الحياة."]],
    open: "افتح النافذة", toast: "اعرض إشعار", modalTitle: "تأكيد الاشتراك", modalText: "هتشترك في كورس أساسيات البرمجة بـ 750 ج.م.", confirm: "تأكيد", cancel: "إلغاء", toastText: "اتحفظ التقدم بتاعك",
    crumbs: ["الرئيسية", "الكورسات", "React"], students: "+2,000 طالب",
  },
  en: {
    side: "Components",
    sections: ["Typography", "Colors", "Buttons", "Badges & chips", "Form controls", "Alerts", "Cards", "Rating & progress", "Accordion", "Tabs", "Avatars", "Modal & toast", "Navigation"],
    intros: [
      "Cairo for Arabic and Latin, JetBrains Mono for code. Heavy headings, relaxed body copy.",
      "Every color is a CSS variable in globals.css. Change --brand and --brand-2 and the whole site follows.",
      "One Button component with four variants, three sizes and an optional arrow.",
      "For course levels, statuses and categories.",
      "Input, Textarea, Select, Checkbox and Slider — all RTL and dark-mode ready.",
      "Success, error, warning and info messages.",
      "The course card with a 3D tilt that follows the pointer.",
      "Stars, a progress bar and a progress ring.",
      "One question open at a time, with a smooth height animation.",
      "Tabs with a sliding indicator.",
      "Initials avatars and overlapping groups.",
      "A dialog and a timed toast.",
      "Breadcrumbs and pagination.",
    ],
    h1: "Learn to code the right way", h2: "Courses students love", h3: "Start the first lesson free", body: "Clear lessons, real projects and a mentor who follows up with you step by step until your first job.",
    primary: "Start free", light: "Browse courses", ghost: "Learn more", dark: "Subscribe now",
    levels: ["Beginner", "Intermediate", "Advanced"], status: ["Paid", "In review", "Rejected", "New"],
    name: "Name", email: "Email", message: "Your message", level: "Level", hours: "Hours per week", agree: "I agree to the terms and conditions",
    alerts: [["success", "Payment complete. The course is in your account."], ["error", "Your card was declined. Try another method."], ["warning", "Two days left on this discount."], ["info", "The first lesson of every course is free."]],
    progress: "Course progress", tabs: ["Overview", "Curriculum", "Instructor", "Reviews"], tabText: ["Everything about the course in one place.", "6 sections, 18 lessons and a final project.", "A software engineer with 10 years of experience.", "4.9 from 186 reviews."],
    acc: [["Can I try it first?", "Yes, the first lesson is free."], ["Do I get a certificate?", "Yes, once you finish the course."], ["Do I keep the course?", "Lifetime access."]],
    open: "Open dialog", toast: "Show toast", modalTitle: "Confirm enrollment", modalText: "You are enrolling in C++ Programming Fundamentals for 750 EGP.", confirm: "Confirm", cancel: "Cancel", toastText: "Your progress was saved",
    crumbs: ["Home", "Courses", "React"], students: "2,000+ students",
  },
};

const ALERT = {
  success: [CheckCircle2, "bg-emerald-500/10 text-emerald-700 ring-emerald-500/25 dark:text-emerald-300"],
  error: [XCircle, "bg-rose-500/10 text-rose-700 ring-rose-500/25 dark:text-rose-300"],
  warning: [AlertTriangle, "bg-amber-500/10 text-amber-700 ring-amber-500/25 dark:text-amber-300"],
  info: [Info, "bg-blue-500/10 text-blue-700 ring-blue-500/25 dark:text-cyan-300"],
};

const ids = ["typography", "colors", "buttons", "badges", "forms", "alerts", "cards", "rating", "accordion", "tabs", "avatars", "modal", "navigation"];

function Block({ id, n, title, intro, code, children }) {
  return (
    <section id={id} className="scroll-mt-28">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="font-mono text-xs font-bold text-blue-600 dark:text-cyan-300" dir="ltr">{String(n).padStart(2, "0")}</p>
          <h2 className="mt-1 text-2xl font-black text-ink">{title}</h2>
          <p className="mt-1 max-w-2xl text-ink-muted">{intro}</p>
        </div>
        {code && <code className="rounded-lg bg-surface-2 px-3 py-1.5 font-mono text-xs font-bold text-ink-2 ring-1 ring-line" dir="ltr">{code}</code>}
      </div>
      <div className="mt-6 rounded-3xl bg-surface p-6 shadow-card ring-1 ring-line sm:p-8">{children}</div>
    </section>
  );
}

export default function ElementsKit({ course }) {
  const locale = useLocale();
  const c = COPY[locale] ?? COPY.en;
  const [active, setActive] = useState(ids[0]);
  const [form, setForm] = useState({ level: "", hours: 6, agree: true });
  const [tab, setTab] = useState(0);
  const [acc, setAcc] = useState(0);
  const [modal, setModal] = useState(false);
  const [toast, setToast] = useState(false);
  const [page, setPage] = useState(2);

  useEffect(() => {
    const io = new IntersectionObserver((entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: "-30% 0px -60% 0px" });
    ids.forEach((id) => document.getElementById(id) && io.observe(document.getElementById(id)));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(false), 2600);
    return () => clearTimeout(t);
  }, [toast]);

  useEffect(() => {
    if (!modal) return;
    const onKey = (e) => e.key === "Escape" && setModal(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [modal]);

  return (
    <div className="mx-auto grid max-w-7xl gap-10 px-5 pb-28 lg:grid-cols-[14rem_1fr]">
      <aside className="hidden lg:block">
        <nav className="sticky top-28 rounded-3xl bg-surface p-3 shadow-card ring-1 ring-line" aria-label={c.side}>
          <p className="px-3 pt-2 pb-3 text-[11px] font-black tracking-[0.18em] text-ink-muted uppercase">{c.side}</p>
          <ol className="space-y-0.5">
            {ids.map((id, i) => (
              <li key={id}>
                <a href={`#${id}`} className={`flex items-center gap-3 rounded-xl px-3 py-2 text-sm transition ${active === id ? "bg-blue-500/10 font-bold text-blue-600 dark:text-cyan-300" : "text-ink-2 hover:bg-surface-2"}`}>
                  <span className="font-mono text-[11px] opacity-60" dir="ltr">{String(i + 1).padStart(2, "0")}</span>
                  {c.sections[i]}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </aside>

      <div className="min-w-0 space-y-16">
        <Block id="typography" n={1} title={c.sections[0]} intro={c.intros[0]} code="font-sans / font-mono">
          <div className="divide-y divide-line">
            {[["H1 · 52/64", <p key="1" className="text-4xl font-black text-ink sm:text-[3.25rem] sm:leading-tight">{c.h1}</p>], ["H2 · 44", <p key="2" className="text-title font-extrabold text-ink">{c.h2}</p>], ["H3 · 24", <p key="3" className="text-2xl font-black text-ink">{c.h3}</p>], ["Body · 18/32", <p key="4" className="text-lg leading-8 text-ink-muted">{c.body}</p>], ["Mono · 14", <code key="5" className="font-mono text-sm text-blue-600 dark:text-cyan-300" dir="ltr">{"const lesson = await course.next();"}</code>]].map(([label, el]) => (
              <div key={label} className="grid gap-2 py-5 first:pt-0 last:pb-0 sm:grid-cols-[8rem_1fr] sm:items-center">
                <span className="font-mono text-xs text-ink-muted" dir="ltr">{label}</span>
                {el}
              </div>
            ))}
          </div>
        </Block>

        <Block id="colors" n={2} title={c.sections[1]} intro={c.intros[1]} code="--brand / --brand-2">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            <div className="col-span-2 h-28 rounded-2xl bg-brand-gradient p-4 text-white shadow-glow"><b>Brand gradient</b><p className="font-mono text-xs opacity-80" dir="ltr">#2563EB → #22D3EE</p></div>
            {[["Ink", "bg-ink"], ["Surface", "bg-surface ring-1 ring-line"]].map(([n, cls]) => (
              <div key={n}><div className={`h-20 rounded-2xl ${cls}`} /><p className="mt-2 text-sm font-bold text-ink">{n}</p></div>
            ))}
            {Object.entries(tones).map(([n, v]) => (
              <div key={n}>
                <div className="h-20 rounded-2xl" style={{ background: `rgb(${v.c})` }} />
                <p className="mt-2 text-sm font-bold text-ink capitalize">{n}</p>
                <p className="font-mono text-[11px] text-ink-muted" dir="ltr">rgb({v.c})</p>
              </div>
            ))}
          </div>
        </Block>

        <Block id="buttons" n={3} title={c.sections[2]} intro={c.intros[2]} code="<Button variant size arrow>">
          <div className="flex flex-wrap items-center gap-3">
            <Button arrow>{c.primary}</Button>
            <Button variant="light">{c.light}</Button>
            <Button variant="ghost">{c.ghost}</Button>
            <span className="rounded-xl bg-night p-2"><Button variant="dark" size="sm">{c.dark}</Button></span>
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-line pt-6">
            <Button size="sm">Small</Button>
            <Button>Medium</Button>
            <Button size="lg" arrow>Large</Button>
            <button type="button" className="grid size-12 place-items-center rounded-xl bg-surface-2 text-ink ring-1 ring-line transition hover:text-blue-600" aria-label="Notifications"><Bell className="size-5" aria-hidden="true" /></button>
            <button type="button" disabled className="h-12 rounded-lg bg-surface-2 px-7 font-extrabold text-ink-muted">Disabled</button>
          </div>
        </Block>

        <Block id="badges" n={4} title={c.sections[3]} intro={c.intros[3]} code=".tone-tag">
          <div className="flex flex-wrap gap-2">
            {c.levels.map((l, i) => <span key={l} style={toneVar(["emerald", "amber", "rose"][i])} className="tone-tag rounded-full px-3 py-1 text-xs font-bold">{l}</span>)}
            {c.status.map((s, i) => <span key={s} className={`rounded-md px-2.5 py-1 text-xs font-bold ${["bg-emerald-500 text-white", "bg-amber-400 text-slate-900", "bg-rose-500 text-white", "bg-brand-gradient text-white"][i]}`}>{s}</span>)}
            {["C++", "Python", "React", "SQL"].map((s) => <span key={s} className="inline-flex items-center gap-1.5 rounded-full bg-surface-2 px-3 py-1 font-mono text-xs font-bold text-ink-2 ring-1 ring-line" dir="ltr">{s}<X className="size-3 text-ink-muted" aria-hidden="true" /></span>)}
          </div>
        </Block>

        <Block id="forms" n={5} title={c.sections[4]} intro={c.intros[4]} code="@/components/ui/form">
          <div className="grid gap-5 sm:grid-cols-2">
            <label><span className="mb-1.5 block text-sm font-bold text-ink-2">{c.name}</span><Input icon={Search} placeholder={c.name} /></label>
            <label><span className="mb-1.5 block text-sm font-bold text-ink-2">{c.email}</span><Input icon={Mail} type="email" dir="ltr" defaultValue="wrong@" error="!" /></label>
            <div><span className="mb-1.5 block text-sm font-bold text-ink-2">{c.level}</span><Select value={form.level} onChange={(v) => setForm((f) => ({ ...f, level: v }))} options={c.levels.map((l) => ({ value: l, label: l }))} ariaLabel={c.level} /></div>
            <div><span className="mb-3 block text-sm font-bold text-ink-2">{c.hours}: {form.hours}</span><Slider value={form.hours} onChange={(v) => setForm((f) => ({ ...f, hours: v }))} min={1} max={20} ariaLabel={c.hours} /></div>
            <label className="sm:col-span-2"><span className="mb-1.5 block text-sm font-bold text-ink-2">{c.message}</span><Textarea rows={3} maxLength={300} /></label>
            <Checkbox checked={form.agree} onChange={(v) => setForm((f) => ({ ...f, agree: v }))}>{c.agree}</Checkbox>
          </div>
        </Block>

        <Block id="alerts" n={6} title={c.sections[5]} intro={c.intros[5]}>
          <div className="space-y-3">
            {c.alerts.map(([kind, text]) => {
              const [Icon, cls] = ALERT[kind];
              return <p key={kind} role="alert" className={`flex items-start gap-3 rounded-2xl px-4 py-3.5 text-sm font-semibold ring-1 ${cls}`}><Icon className="mt-0.5 size-5 shrink-0" aria-hidden="true" />{text}</p>;
            })}
          </div>
        </Block>

        <Block id="cards" n={7} title={c.sections[6]} intro={c.intros[6]} code="<CourseCard course>">
          <div className="grid gap-6 sm:grid-cols-2">
            {course && <CourseCard course={course} reveal={false} />}
            <div style={toneVar("violet")} className="tone-card rounded-3xl p-7">
              <BookOpen className="tone-ghost -bottom-6 -end-4 size-32" aria-hidden="true" />
              <span className="tone-icon grid size-12 place-items-center rounded-xl"><BookOpen className="size-6" aria-hidden="true" /></span>
              <h3 className="mt-5 text-xl font-extrabold text-ink">.tone-card</h3>
              <p className="mt-2 leading-8 text-ink-muted">{c.body}</p>
            </div>
          </div>
        </Block>

        <Block id="rating" n={8} title={c.sections[7]} intro={c.intros[7]}>
          <div className="grid items-center gap-8 sm:grid-cols-[auto_1fr_auto]">
            <div className="flex items-center gap-2">
              <span className="flex text-amber-400">{[1, 2, 3, 4, 5].map((i) => <Star key={i} className={`size-5 ${i <= 4 ? "fill-current" : "fill-current opacity-30"}`} aria-hidden="true" />)}</span>
              <b className="text-ink">4.8</b>
            </div>
            <div>
              <p className="flex justify-between text-sm"><span className="text-ink-2">{c.progress}</span><b className="text-ink" dir="ltr">64%</b></p>
              <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-surface-2"><div className="h-full w-[64%] rounded-full bg-brand-gradient" /></div>
            </div>
            <svg viewBox="0 0 36 36" className="size-16 -rotate-90" aria-label="64%">
              <circle cx="18" cy="18" r="15.9" fill="none" className="stroke-surface-2" strokeWidth="3.5" />
              <circle cx="18" cy="18" r="15.9" fill="none" stroke="rgb(var(--brand))" strokeWidth="3.5" strokeLinecap="round" strokeDasharray="64 100" />
            </svg>
          </div>
        </Block>

        <Block id="accordion" n={9} title={c.sections[8]} intro={c.intros[8]}>
          <div className="space-y-3">
            {c.acc.map(([q, a], i) => (
              <div key={q} className={`overflow-hidden rounded-2xl border transition-colors ${acc === i ? "border-blue-500/40" : "border-line"}`}>
                <button type="button" aria-expanded={acc === i} onClick={() => setAcc(acc === i ? -1 : i)} className="flex w-full items-center justify-between gap-4 p-4 text-start font-bold text-ink">
                  {q}
                  <span className={`grid size-8 shrink-0 place-items-center rounded-full transition-all duration-500 ${acc === i ? "rotate-[135deg] bg-blue-600 text-white" : "bg-surface-2 text-ink-muted"}`}><Plus className="size-4" aria-hidden="true" /></span>
                </button>
                <div className={`grid transition-[grid-template-rows] duration-500 ${acc === i ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`} inert={acc !== i}>
                  <p className="overflow-hidden px-4 text-ink-muted"><span className="block pb-4">{a}</span></p>
                </div>
              </div>
            ))}
          </div>
        </Block>

        <Block id="tabs" n={10} title={c.sections[9]} intro={c.intros[9]}>
          <div role="tablist" className="relative grid grid-cols-4 rounded-2xl bg-surface-2 p-1">
            <span aria-hidden="true" className="absolute inset-y-1 rounded-xl bg-surface shadow-card transition-[inset-inline-start] duration-500 ease-[cubic-bezier(.22,1,.36,1)]" style={{ width: "calc((100% - 0.5rem) / 4)", insetInlineStart: `calc(0.25rem + ${tab} * (100% - 0.5rem) / 4)` }} />
            {c.tabs.map((label, i) => (
              <button key={label} type="button" role="tab" aria-selected={tab === i} onClick={() => setTab(i)} className={`relative h-11 truncate px-2 text-sm font-bold transition ${tab === i ? "text-ink" : "text-ink-muted hover:text-ink"}`}>{label}</button>
            ))}
          </div>
          <p key={tab} className="mt-5 animate-[fade-in_.4s_ease-out] text-ink-2">{c.tabText[tab]}</p>
        </Block>

        <Block id="avatars" n={11} title={c.sections[10]} intro={c.intros[10]}>
          <div className="flex flex-wrap items-center gap-8">
            <div className="flex -space-x-3 rtl:space-x-reverse">
              {["ي", "م", "ع", "ر", "س"].map((ch, i) => (
                <span key={i} style={toneVar(Object.keys(tones)[i])} className="grid size-11 place-items-center rounded-full bg-[rgb(var(--c))] font-black text-white ring-4 ring-surface">{ch}</span>
              ))}
              <span className="grid size-11 place-items-center rounded-full bg-surface-2 text-xs font-black text-ink ring-4 ring-surface">+2k</span>
            </div>
            <span className="text-sm font-bold text-ink-2">{c.students}</span>
            <span className="relative"><span className="grid size-14 place-items-center rounded-2xl bg-brand-gradient text-xl font-black text-white">YH</span><span className="absolute -end-1 -bottom-1 size-4 rounded-full bg-emerald-500 ring-4 ring-surface" /></span>
          </div>
        </Block>

        <Block id="modal" n={12} title={c.sections[11]} intro={c.intros[11]}>
          <div className="flex flex-wrap gap-3">
            <Button onClick={() => setModal(true)}>{c.open}</Button>
            <Button variant="light" onClick={() => setToast(true)}>{c.toast}</Button>
          </div>
        </Block>

        <Block id="navigation" n={13} title={c.sections[12]} intro={c.intros[12]}>
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-1.5 text-sm">
              {c.crumbs.map((cr, i) => (
                <li key={cr} className="flex items-center gap-1.5">
                  <span className={i === c.crumbs.length - 1 ? "font-bold text-ink" : "text-ink-muted"}>{cr}</span>
                  {i < c.crumbs.length - 1 && <ChevronLeft className="size-4 text-ink-muted ltr:rotate-180" aria-hidden="true" />}
                </li>
              ))}
            </ol>
          </nav>
          <div className="mt-6 flex items-center gap-1.5" dir="ltr">
            <button type="button" onClick={() => setPage((p) => Math.max(1, p - 1))} className="grid size-10 place-items-center rounded-xl ring-1 ring-line hover:bg-surface-2" aria-label="Previous"><ChevronLeft className="size-4" aria-hidden="true" /></button>
            {[1, 2, 3, 4, 5].map((p) => (
              <button key={p} type="button" onClick={() => setPage(p)} className={`size-10 rounded-xl text-sm font-bold transition ${page === p ? "bg-brand-gradient text-white shadow-glow" : "text-ink-2 ring-1 ring-line hover:bg-surface-2"}`}>{p}</button>
            ))}
            <button type="button" onClick={() => setPage((p) => Math.min(5, p + 1))} className="grid size-10 place-items-center rounded-xl ring-1 ring-line hover:bg-surface-2" aria-label="Next"><ChevronRight className="size-4" aria-hidden="true" /></button>
          </div>
        </Block>
      </div>

      {modal && (
        <div className="fixed inset-0 z-[70] grid animate-[fade-in_.2s_ease-out] place-items-center bg-black/50 p-5 backdrop-blur-sm" onClick={() => setModal(false)}>
          <div role="dialog" aria-modal="true" aria-labelledby="demo-modal" onClick={(e) => e.stopPropagation()} className="w-full max-w-md animate-[pop-in_.35s_ease-out] rounded-3xl bg-surface p-7 shadow-float ring-1 ring-line">
            <span className="grid size-12 place-items-center rounded-2xl bg-blue-500/10 text-blue-600 dark:text-cyan-300"><Check className="size-6" aria-hidden="true" /></span>
            <h3 id="demo-modal" className="mt-4 text-xl font-black text-ink">{c.modalTitle}</h3>
            <p className="mt-2 text-ink-muted">{c.modalText}</p>
            <div className="mt-6 flex gap-3">
              <Button className="flex-1" onClick={() => { setModal(false); setToast(true); }}>{c.confirm}</Button>
              <Button variant="light" className="flex-1" onClick={() => setModal(false)}>{c.cancel}</Button>
            </div>
          </div>
        </div>
      )}

      <div aria-live="polite" className={`fixed bottom-6 start-1/2 z-[80] -translate-x-1/2 transition-all duration-500 rtl:translate-x-1/2 ${toast ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"}`}>
        <p className="flex items-center gap-2 rounded-2xl bg-night px-5 py-3.5 text-sm font-bold text-white shadow-float"><CheckCircle2 className="size-5 text-emerald-400" aria-hidden="true" />{c.toastText}</p>
      </div>
    </div>
  );
}
