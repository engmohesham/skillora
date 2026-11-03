import { Plus } from "lucide-react";
import JsonLd from "@/components/ui/JsonLd";
import { useLocale } from "next-intl";
import { homeContent } from "@/data/content";

export default function Faq() {
  const { faqs } = homeContent(useLocale());
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <div className="mt-12 space-y-3">
      <JsonLd data={schema} />
      {faqs.map((f, i) => (
        <details key={f.q} name="faq" style={{ "--d": `${i * 60}ms` }} className="reveal group rounded-2xl bg-surface ring-1 ring-line transition open:shadow-card">
          <summary className="flex cursor-pointer items-center justify-between gap-4 p-5 font-bold text-ink">
            {f.q}
            <Plus className="size-5 shrink-0 text-ink-muted transition-transform duration-300 group-open:rotate-45" aria-hidden="true" />
          </summary>
          <p className="px-5 pb-5 leading-8 text-ink-muted">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
