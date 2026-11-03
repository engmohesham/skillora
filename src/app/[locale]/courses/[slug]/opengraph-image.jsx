import { ogCard, ogSize } from "@/lib/og";
import { getCourse, getCourses } from "@/lib/catalog";
import { tones } from "@/components/ui/tones";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "Skillora Academy course";

export async function generateStaticParams() {
  return (await getCourses()).map((c) => ({ slug: c.slug }));
}

export default async function Image({ params }) {
  const { slug } = await params;
  const c = await getCourse(slug);
  return ogCard({ glyph: c.glyph, label: c.file, accent: tones[c.tone].c, meta: [`${c.lessons} lessons`, "·", `${c.hours}h`, "·", `${c.rating}/5 rating`] });
}
