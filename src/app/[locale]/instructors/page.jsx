import { Link } from "@/i18n/navigation";
import { ArrowLeft, Star, Users } from "lucide-react";
import PageHero from "@/components/page/PageHero";
import { toneVar } from "@/components/ui/tones";
import { getInstructors } from "@/lib/catalog";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { pageMeta } from "@/lib/meta";

export const generateMetadata = ({ params }) => pageMeta(params, "Instructors", "/instructors");

export default async function InstructorsPage({ params }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Instructors");
  const instructors = await getInstructors(locale);
  return (
    <>
      <PageHero
        crumbs={[{ name: t("title"), href: "/instructors" }]}
        eyebrow={t("eyebrow")}
        title={t("heading")}
        text={t("text")}
      />
      <section aria-label={t("listLabel")} className="mx-auto grid max-w-7xl gap-6 px-5 pb-28 sm:grid-cols-2 lg:grid-cols-4">
        {instructors.map((ins, i) => (
          <Link key={ins.slug} href={`/instructors/${ins.slug}`} style={{ ...toneVar(ins.tone), "--d": `${i * 90}ms` }} className="reveal tone-card group flex flex-col rounded-3xl p-6">
            <span className="tone-icon grid size-16 place-items-center rounded-2xl text-2xl font-black transition duration-500 group-hover:scale-110 group-hover:rotate-[-6deg]">{ins.name.replace(/^(م\.|Eng\.)\s*/, "")[0]}</span>
            <h2 className="mt-5 text-lg font-extrabold text-ink">{ins.name}</h2>
            <p className="text-sm text-ink-muted" dir="auto">{ins.title}</p>
            <p className="mt-4 line-clamp-3 flex-1 text-sm leading-7 text-ink-2">{ins.bio}</p>
            <div className="mt-5 flex items-center justify-between border-t border-line pt-4 text-sm text-ink-muted">
              <span className="flex items-center gap-3">
                <span className="flex items-center gap-1"><Star className="size-4 fill-amber-400 text-amber-400" aria-hidden="true" /><b className="text-ink">{ins.rating}</b></span>
                <span className="flex items-center gap-1"><Users className="size-4" aria-hidden="true" />{ins.students.toLocaleString("en-US")}</span>
              </span>
              <span>{t("courseN", { n: ins.coursesCount ?? ins.courses?.length ?? 0 })}</span>
            </div>
            <ArrowLeft className="absolute top-6 end-6 size-5 text-[rgb(var(--c))] opacity-0 transition duration-500 rtl:group-hover:-translate-x-1 ltr:group-hover:translate-x-1 group-hover:opacity-100" aria-hidden="true" />
          </Link>
        ))}
      </section>
    </>
  );
}
