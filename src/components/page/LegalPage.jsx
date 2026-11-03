import PageHero from "./PageHero";
import { useTranslations } from "next-intl";

// sections: [[heading, [paragraph, ...]], ...]
export default function LegalPage({ path, name, title, intro, updated, sections }) {
  const t = useTranslations("Legal");
  return (
    <>
      <PageHero crumbs={[{ name, href: path }]} eyebrow={t("updated", { date: updated })} title={title} text={intro} />
      <div className="mx-auto grid max-w-7xl gap-10 px-5 pb-28 lg:grid-cols-[240px_1fr]">
        <nav aria-label={t("contentLabel")} className="hidden lg:block">
          <ol className="sticky top-28 space-y-1 border-s border-line ps-4 text-sm">
            {sections.map(([h], i) => <li key={h}><a href={`#s${i + 1}`} className="block rounded-lg px-3 py-2 text-ink-muted transition hover:bg-surface-2 hover:text-ink">{h}</a></li>)}
          </ol>
        </nav>
        <div className="max-w-3xl space-y-6">
          {sections.map(([h, ps], i) => (
            <section key={h} id={`s${i + 1}`} className="scroll-mt-28 rounded-3xl border border-line bg-surface p-6 sm:p-8">
              <h2 className="flex items-center gap-3 text-xl font-extrabold text-ink"><span className="grid size-8 place-items-center rounded-lg bg-blue-500/10 font-mono text-sm text-blue-600 dark:text-cyan-300">{i + 1}</span>{h}</h2>
              {ps.map((p) => <p key={p} className="mt-4 leading-8 text-ink-2">{p}</p>)}
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
