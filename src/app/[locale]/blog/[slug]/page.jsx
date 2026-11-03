import { Link } from "@/i18n/navigation";
import { notFound } from "next/navigation";
import { Clock } from "lucide-react";
import Breadcrumbs from "@/components/page/Breadcrumbs";
import Button from "@/components/ui/Button";
import JsonLd from "@/components/ui/JsonLd";
import { toneVar } from "@/components/ui/tones";
import { getPost, getPosts } from "@/lib/catalog";
import { site } from "@/lib/site";
import { fmtDate } from "@/lib/format";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { localized } from "@/lib/meta";

export async function generateStaticParams() {
  return (await getPosts()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug, locale } = await params;
  const p = await getPost(slug, locale);
  if (!p) return {};
  return {
    title: p.title,
    description: p.excerpt,
    alternates: localized(locale, `/blog/${p.slug}`),
    openGraph: { type: "article", url: localized(locale, `/blog/${p.slug}`).canonical, title: p.title, description: p.excerpt, publishedTime: p.date },
  };
}

function Block({ type, value }) {
  if (type === "h2") return <h2 className="mt-12 text-2xl font-extrabold text-ink">{value}</h2>;
  if (type === "ul") return <ul className="mt-5 space-y-3">{value.map((v) => <li key={v} className="flex items-start gap-3 leading-8"><span className="mt-3 size-1.5 shrink-0 rounded-full bg-[rgb(var(--c))]" />{v}</li>)}</ul>;
  return <p className="mt-5 leading-9">{value}</p>;
}

export default async function PostPage({ params }) {
  const { slug, locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Blog");
  const p = await getPost(slug, locale);
  if (!p) notFound();
  const others = (await getPosts(locale)).filter((x) => x.slug !== p.slug).slice(0, 4);

  const schema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: p.title,
    description: p.excerpt,
    datePublished: p.date,
    dateModified: p.date,
    inLanguage: "ar",
    articleSection: p.category,
    mainEntityOfPage: `${site.url}${locale === "en" ? "/en" : ""}/blog/${p.slug}`,
    author: { "@type": "Organization", name: site.name, url: site.url },
    publisher: { "@type": "Organization", name: site.name, logo: { "@type": "ImageObject", url: `${site.url}/logo.png` } },
  };

  return (
    <article style={toneVar(p.tone)}>
      <JsonLd data={schema} />
      <header className="relative isolate overflow-hidden pt-32 pb-12 lg:pt-40">
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-grid mask-fade-b opacity-60" />
        <div aria-hidden="true" className="absolute -top-40 right-[-10%] -z-10 size-[480px] rounded-full bg-[rgb(var(--c)/0.18)] blur-[110px]" />
        <div className="mx-auto max-w-3xl px-5">
          <Breadcrumbs items={[{ name: t("title"), href: "/blog" }, { name: p.title, href: `/blog/${p.slug}` }]} />
          <span className="tone-tag rounded-md px-2.5 py-1 text-xs font-bold">{p.category}</span>
          <h1 className="mt-5 text-title font-black text-balance text-ink">{p.title}</h1>
          <p className="mt-4 text-lg leading-8 text-ink-muted">{p.excerpt}</p>
          <p className="mt-6 flex items-center gap-3 text-sm text-ink-muted"><time dateTime={p.date}>{fmtDate(p.date, locale)}</time><span>·</span><span className="flex items-center gap-1"><Clock className="size-4" aria-hidden="true" />{t("readMin", { n: p.read })}</span></p>
        </div>
      </header>

      <div className="mx-auto max-w-3xl px-5 pb-20 text-lg text-ink-2">
        {p.body.map(([type, value], i) => <Block key={i} type={type} value={value} />)}

        <aside className="mt-14 rounded-3xl border border-line bg-surface p-7 text-center shadow-card">
          <p className="text-xl font-extrabold text-ink">{t("ctaTitle")}</p>
          <p className="mt-2 text-base text-ink-muted">{t("ctaText")}</p>
          <Button href="/courses" className="mt-5" arrow>{t("seeCourses")}</Button>
        </aside>
      </div>

      <section aria-labelledby="more-title" className="border-t border-line bg-surface-2 py-16">
        <div className="mx-auto max-w-3xl px-5">
          <h2 id="more-title" className="text-xl font-extrabold text-ink">{t("more")}</h2>
          <ul className="mt-6 space-y-3">
            {others.map((o) => (
              <li key={o.slug}><Link href={`/blog/${o.slug}`} className="block rounded-2xl border border-line bg-surface p-5 transition hover:-translate-y-0.5 hover:shadow-card"><span className="font-bold text-ink">{o.title}</span><span className="mt-1 block text-sm text-ink-muted">{o.category} · {t("min", { n: o.read })}</span></Link></li>
            ))}
          </ul>
        </div>
      </section>
    </article>
  );
}
