import { getTranslations, setRequestLocale } from "next-intl/server";
import PageHero from "@/components/page/PageHero";
import CourseExplorer from "@/components/page/CourseExplorer";
import JsonLd from "@/components/ui/JsonLd";
import { getCourses, getTracks, levels } from "@/lib/catalog";
import { pageMeta } from "@/lib/meta";
import { site } from "@/lib/site";

export const generateMetadata = ({ params }) => pageMeta(params, "CoursesPage", "/courses");

export default async function CoursesPage({ params }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("CoursesPage");
  const [courses, tracks] = await Promise.all([getCourses(locale), getTracks(locale)]);
  const schema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: t("schemaName"),
    itemListElement: courses.map((c, i) => ({ "@type": "ListItem", position: i + 1, url: `${site.url}${locale === "en" ? "/en" : ""}/courses/${c.slug}` })),
  };

  return (
    <>
      <JsonLd data={schema} />
      <PageHero
        crumbs={[{ name: t("crumb"), href: "/courses" }]}
        eyebrow={t("eyebrow", { n: courses.length })}
        title={t("heading")}
        text={t("text")}
      />
      <section aria-label={t("listLabel")} className="mx-auto max-w-7xl px-5 pb-28">
        <CourseExplorer courses={courses} levels={levels} tracks={tracks.map(({ id, title }) => ({ id, title }))} />
      </section>
    </>
  );
}
