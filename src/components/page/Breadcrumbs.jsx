import { Link } from "@/i18n/navigation";
import { ChevronLeft } from "lucide-react";
import JsonLd from "@/components/ui/JsonLd";
import { site } from "@/lib/site";
import { useLocale, useTranslations } from "next-intl";

// items: [{ name, href }] — the last one is the current page.
export default function Breadcrumbs({ items, center = false, dark = false }) {
  const t = useTranslations("Breadcrumbs");
  const prefix = useLocale() === "en" ? "/en" : "";
  const all = [{ name: t("home"), href: "/" }, ...items];
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: all.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name.replace(/‎/g, ""), item: `${site.url}${prefix}${c.href === "/" && prefix ? "" : c.href}` })),
  };

  return (
    <nav aria-label={t("label")} className={`mb-6 ${center ? "flex justify-center" : ""}`}>
      <JsonLd data={schema} />
      <ol className={`flex flex-wrap items-center gap-1.5 text-sm ${dark ? "text-slate-400" : "text-ink-muted"}`}>
        {all.map((c, i) => (
          <li key={c.href} className="flex items-center gap-1.5">
            {i > 0 && <ChevronLeft className="size-3.5 opacity-50" aria-hidden="true" />}
            {i === all.length - 1 ? (
              <span aria-current="page" className={`font-bold ${dark ? "text-white" : "text-ink"}`}>{c.name}</span>
            ) : (
              <Link href={c.href} className={`transition ${dark ? "hover:text-white" : "hover:text-ink"}`}>{c.name}</Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
