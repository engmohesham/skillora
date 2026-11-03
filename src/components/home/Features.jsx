import { CheckCircle2, Play } from "lucide-react";
import Icon from "@/components/ui/Icon";
import { toneVar } from "@/components/ui/tones";
import { useLocale, useTranslations } from "next-intl";
import { homeContent } from "@/data/content";

function Card({ f, className = "", children, i }) {
  return (
    <div style={{ ...toneVar(f.tone), "--d": `${(i % 3) * 80}ms` }} className={`reveal tone-card h-full rounded-2xl p-7 ${className}`}>
      <Icon name={f.icon} className="tone-ghost -bottom-8 -left-6 size-40" />
      <div className="flex items-center justify-between gap-3">
        <span className="tone-icon size-12 rounded-lg"><Icon name={f.icon} className="size-6" /></span>
        <span className="tone-tag rounded-md px-2 py-1 text-[11px] font-bold">{f.tag}</span>
      </div>
      <h3 className={`mt-6 font-extrabold text-ink ${f.big ? "text-2xl sm:text-3xl" : "text-lg"}`}>{f.title}</h3>
      <p className={`mt-2 leading-7 text-ink-muted ${f.big ? "max-w-md" : "text-sm"}`}>{f.text}</p>
      {children}
    </div>
  );
}

export default function Features() {
  const t = useTranslations("Home");
  const { features, playerLessons } = homeContent(useLocale());
  const [big, ...rest] = features;
  const spans = ["md:col-span-5", "md:col-span-5", "md:col-span-4", "md:col-span-4", "md:col-span-4", "md:col-span-6", "md:col-span-6"];

  return (
    <div className="mt-14 grid gap-4 md:grid-cols-12">
      <div className="md:col-span-7 md:row-span-2">
        <Card f={big} i={0}>
          <div className="mt-8 space-y-2.5">
            {playerLessons.map((l) => (
              <div key={l.t} className={`flex items-center gap-3 rounded-2xl border px-4 py-3 text-sm ${l.s === "now" ? "border-blue-500/30 bg-blue-500/[0.06]" : "border-line bg-surface-2"}`}>
                {l.s === "done" ? <CheckCircle2 className="size-4 text-emerald-500" aria-hidden="true" /> : <Play className="size-4 fill-current text-blue-500" aria-hidden="true" />}
                <span className="flex-1 text-ink-2">{l.t}</span>
                <span className="font-mono text-xs text-ink-muted" dir="ltr">{l.d}</span>
              </div>
            ))}
            <div className="flex items-center justify-between rounded-2xl rtl:bg-gradient-to-l ltr:bg-gradient-to-r from-blue-500/15 to-cyan-400/10 px-4 py-3.5">
              <span className="text-sm text-ink-2">{t("unitProgress")}</span>
              <span className="text-lg font-black text-ink" dir="ltr">68%</span>
            </div>
          </div>
        </Card>
      </div>
      {rest.map((f, i) => (
        <div key={f.title} className={spans[i]}>
          <Card f={f} i={i + 1} />
        </div>
      ))}
    </div>
  );
}
