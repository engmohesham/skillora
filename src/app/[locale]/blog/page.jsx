import { Link } from "@/i18n/navigation";
import { ArrowLeft, Clock } from "lucide-react";
import PageHero from "@/components/page/PageHero";
import { toneVar } from "@/components/ui/tones";
import { getPosts } from "@/lib/catalog";
import { fmtDate } from "@/lib/format";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { pageMeta } from "@/lib/meta";

export const generateMetadata = ({ params }) => pageMeta(params, "Blog", "/blog");

export default async function BlogPage({ params }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Blog");
  const posts = await getPosts(locale);
  const [featured, ...rest] = posts;

  return (
    <>
      <PageHero crumbs={[{ name: t("title"), href: "/blog" }]} eyebrow={t("title")} title={t("heading")} text={t("text")} />
      <section aria-label={t("listLabel")} className="mx-auto max-w-7xl px-5 pb-28">
        <Link href={`/blog/${featured.slug}`} style={toneVar(featured.tone)} className="reveal tone-card group grid overflow-hidden rounded-3xl md:grid-cols-[1.1fr_1fr]">
          <div className="relative grid min-h-64 place-items-center overflow-hidden bg-[#0b1220]">
            <div aria-hidden="true" className="absolute inset-0 bg-grid opacity-60 [--line:rgb(255_255_255/0.05)]" />
            <div aria-hidden="true" className="absolute -top-16 -right-10 size-72 rounded-full bg-[rgb(var(--c)/0.5)] blur-[80px] transition duration-700 group-hover:scale-125" />
            <span className="relative rounded-xl bg-white/10 px-4 py-2 text-sm font-bold text-white ring-1 ring-white/15 backdrop-blur">{t("featured")}</span>
          </div>
          <div className="flex flex-col justify-center p-8">
            <span className="tone-tag self-start rounded-md px-2.5 py-1 text-xs font-bold">{featured.category}</span>
            <h2 className="mt-4 text-2xl leading-[1.5] font-extrabold text-ink group-hover:underline">{featured.title}</h2>
            <p className="mt-3 leading-8 text-ink-muted">{featured.excerpt}</p>
            <p className="mt-6 flex items-center gap-3 text-sm text-ink-muted"><time dateTime={featured.date}>{fmtDate(featured.date, locale)}</time><span>·</span><span className="flex items-center gap-1"><Clock className="size-4" aria-hidden="true" />{t("readMin", { n: featured.read })}</span></p>
          </div>
        </Link>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {rest.map((p, i) => (
            <Link key={p.slug} href={`/blog/${p.slug}`} style={{ ...toneVar(p.tone), "--d": `${i * 90}ms` }} className="reveal tone-card group flex flex-col rounded-3xl p-7">
              <span className="tone-tag self-start rounded-md px-2.5 py-1 text-xs font-bold">{p.category}</span>
              <h2 className="mt-4 text-xl leading-[1.5] font-extrabold text-ink group-hover:underline">{p.title}</h2>
              <p className="mt-3 flex-1 leading-7 text-ink-muted">{p.excerpt}</p>
              <p className="mt-6 flex items-center justify-between text-sm text-ink-muted">
                <span><time dateTime={p.date}>{fmtDate(p.date, locale)}</time> · {t("min", { n: p.read })}</span>
                <ArrowLeft className="size-5 text-[rgb(var(--c))] transition rtl:group-hover:-translate-x-1 ltr:group-hover:translate-x-1" aria-hidden="true" />
              </p>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
