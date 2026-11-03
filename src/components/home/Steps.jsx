import { useLocale, useTranslations } from "next-intl";
import { homeContent } from "@/data/content";

function FormUi() {
  const t = useTranslations("Home");
  return (
    <div className="space-y-2" aria-hidden="true">
      <div className="flex items-center justify-between rounded-lg border border-line bg-surface px-3 py-2 text-xs"><span className="text-ink-muted">{t("stepName")}</span><span className="font-bold text-ink">{t("app.certName")}</span></div>
      <div className="flex items-center justify-between rounded-lg border border-line bg-surface px-3 py-2 text-xs"><span className="text-ink-muted">{t("stepEmail")}</span><span className="font-mono text-ink" dir="ltr">yasmin@mail.com</span></div>
      <div className="rounded-lg bg-brand-gradient px-3 py-2 text-center text-xs font-bold text-white">{t("stepCreate")}</div>
    </div>
  );
}

function ChipsUi() {
  const chips = useTranslations("Home").raw("stepChips");
  return (
    <div className="flex flex-wrap gap-1.5" aria-hidden="true">
      {chips.map(([c, on]) => (
        <span key={c} className={`rounded-md border px-2.5 py-1 text-[11px] font-bold ${on ? "border-blue-500/40 bg-blue-500/10 text-blue-600 dark:text-blue-300" : "border-line bg-surface text-ink-muted"}`}>{c}</span>
      ))}
    </div>
  );
}

function ChartUi() {
  const bars = [35, 55, 42, 70, 60, 85, 48];
  return (
    <div className="flex h-16 items-end gap-1.5 rounded-lg border border-line bg-surface p-2" aria-hidden="true">
      {bars.map((h, i) => <span key={i} style={{ height: `${h}%` }} className="flex-1 rounded-sm bg-gradient-to-t from-violet-500/50 to-violet-400" />)}
    </div>
  );
}

const ui = { form: FormUi, chips: ChipsUi, chart: ChartUi };
const tints = ["from-emerald-500/[0.07]", "from-blue-500/[0.07]", "from-violet-500/[0.07]"];
const metaTone = ["text-emerald-600 dark:text-emerald-400 border-emerald-500/30 bg-emerald-500/5", "text-blue-600 dark:text-blue-300 border-blue-500/30 bg-blue-500/5", "text-violet-600 dark:text-violet-300 border-violet-500/30 bg-violet-500/5"];

export default function Steps() {
  const { steps } = homeContent(useLocale());
  return (
    <>
      <ol className="relative mx-auto mt-14 flex max-w-4xl items-center justify-between" aria-hidden="true">
        <span className="absolute inset-x-6 top-1/2 h-px rtl:bg-gradient-to-l ltr:bg-gradient-to-r from-emerald-400/50 via-blue-500/50 to-violet-500/50" />
        {[1, 2, 3].map((n, i) => (
          <li key={n} style={{ "--d": `${i * 120}ms` }} className={`reveal relative grid size-11 place-items-center rounded-xl border bg-surface text-sm font-black text-ink shadow-card ${i === 1 ? "border-blue-500/50 shadow-glow" : "border-line"}`}>{n}</li>
        ))}
      </ol>
      <ol className="mt-8 grid gap-5 md:grid-cols-3">
        {steps.map((s, i) => {
          const Ui = ui[s.ui];
          return (
            <li key={s.title} style={{ "--d": `${i * 120}ms` }} className={`reveal flex flex-col rounded-2xl border border-line bg-gradient-to-b ${tints[i]} to-transparent bg-surface p-5 transition duration-500 hover:-translate-y-1 hover:shadow-card`}>
              <span className={`self-start rounded-md border px-2 py-0.5 text-[11px] font-bold ${metaTone[i]}`}>{s.meta}</span>
              <div className="my-5"><Ui /></div>
              <h3 className="mt-auto text-lg font-extrabold text-ink">{s.title}</h3>
              <p className="mt-1.5 text-sm leading-6 text-ink-muted">{s.text}</p>
            </li>
          );
        })}
      </ol>
    </>
  );
}
