import LearnApp from "@/components/learn/LearnApp";
import { setRequestLocale } from "next-intl/server";
import { privateMeta } from "@/lib/meta";

export const generateMetadata = ({ params }) => privateMeta(params, "Learn");

export default async function LearnPage({ params }) {
  const { slug, locale } = await params;
  setRequestLocale(locale);
  return <LearnApp slug={slug} />;
}
