// Catalog reads for server components. The theme ships the catalog as static JSON (src/data/demo/catalog.json,
// Arabic + English); to use a real back end, make these functions fetch it instead — pages only see the
// shapes returned here.
import data from "@/data/demo/catalog.json";
import { homeContent } from "@/data/content";

const pick = (locale) => data[locale === "en" ? "en" : "ar"];

const toCourse = (c) => ({
  ...c,
  instructor: c.instructor?.name ?? "",
  instructorSlug: c.instructor?.slug,
  instructorPhoto: c.instructor?.photo ?? null,
  ...(c.sections && { sections: c.sections.map((s) => ({ title: s.title, lessons: s.lessons.map((l) => ({ t: l.title, min: l.minutes, free: l.free })) })) }),
});

export async function getCourses(locale) {
  return pick(locale).courses.map(toCourse);
}

export async function getCourse(slug, locale) {
  const c = pick(locale).courses.find((x) => x.slug === slug);
  return c ? toCourse(c) : null;
}

export async function getInstructors(locale) {
  return pick(locale).instructors;
}

export async function getInstructor(slug, locale) {
  const i = pick(locale).instructors.find((x) => x.slug === slug);
  return i ? { ...i, courses: (i.courses ?? []).map(toCourse) } : null;
}

export async function getTracks(locale) {
  const courses = await getCourses(locale);
  return homeContent(locale).tracks.map((t) => ({ ...t, courses: courses.filter((c) => c.track === t.id) }));
}

export async function getTrack(id, locale) {
  return (await getTracks(locale)).find((t) => t.id === id) ?? null;
}

export async function getPosts(locale) {
  return pick(locale).posts;
}

export async function getPost(slug, locale) {
  return pick(locale).posts.find((p) => p.slug === slug) ?? null;
}

export async function getCourseReviews(slug) {
  return data.reviews[slug] ?? { items: [], total: 0, distribution: {} };
}

export const levels = ["مبتدئ", "متوسط", "متقدم"];
