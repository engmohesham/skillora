import PageHero from "@/components/page/PageHero";
import ElementsKit from "@/components/pages/ElementsKit";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { getCourses } from "@/lib/catalog";
import { pageMeta } from "@/lib/meta";

export const generateMetadata = ({ params }) => pageMeta(params, "Elements", "/elements");

export default async function ElementsPage({ params }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Elements");
  const [course] = await getCourses(locale);
  return (
    <>
      <PageHero crumbs={[{ name: t("crumb"), href: "/elements" }]} eyebrow={t("eyebrow")} title={t("heading")} text={t("intro")} />
      <ElementsKit course={course} />
    </>
  );
}
