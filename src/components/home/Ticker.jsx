import { stack } from "@/data/home";
import { useTranslations } from "next-intl";

export default function Ticker() {
  const t = useTranslations("Home");
  const items = [...stack, ...stack];
  return (
    <div className="relative overflow-hidden border-y border-line bg-surface/60 py-5 mask-fade-x" aria-label={t("tickerLabel")}>
      <ul className="flex w-max animate-ticker gap-10 hover:[animation-play-state:paused]">
        {items.map((s, i) => (
          <li key={i} aria-hidden={i >= stack.length} className="flex items-center gap-3 font-mono text-sm whitespace-nowrap text-ink-muted" dir="ltr">
            <span className="size-1.5 rounded-full bg-brand-gradient" />
            {s}
          </li>
        ))}
      </ul>
    </div>
  );
}
