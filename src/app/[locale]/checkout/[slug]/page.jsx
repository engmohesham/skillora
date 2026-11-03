import { notFound } from "next/navigation";
import CheckoutPanel from "@/components/checkout/CheckoutPanel";
import { getCourse } from "@/lib/catalog";
import { setRequestLocale } from "next-intl/server";
import { privateMeta } from "@/lib/meta";

export const generateMetadata = ({ params }) => privateMeta(params, "Checkout");

export default async function CheckoutPage({ params }) {
  const { slug, locale } = await params;
  setRequestLocale(locale);
  const c = await getCourse(slug, locale);
  if (!c) notFound();

  const course = {
    slug: c.slug, title: c.title, tone: c.tone, glyph: c.glyph, file: c.file, level: c.level,
    lessons: c.lessons, hours: c.hours, rating: c.rating, instructor: c.instructor, learn: c.learn.slice(0, 4),
  };
  return <CheckoutPanel course={course} />;
}
