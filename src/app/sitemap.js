import { site } from "@/lib/site";
import { getCourses, getInstructors, getPosts, getTracks } from "@/lib/catalog";

// Only public, indexable routes. Auth, checkout, learn and certificate results are excluded on purpose.
export default async function sitemap() {
  const [courses, instructors, posts, tracks] = await Promise.all([getCourses(), getInstructors(), getPosts(), getTracks()]);
  const now = new Date();
  // Arabic is canonical at "/", English mirrors every page under "/en"; both are listed with hreflang alternates.
  const en = (path) => `${site.url}/en${path === "/" ? "" : path}`;
  const page = (path, priority, changeFrequency = "monthly", lastModified = now) => ({
    url: `${site.url}${path}`, lastModified, changeFrequency, priority,
    alternates: { languages: { ar: `${site.url}${path}`, en: en(path) } },
  });

  const pages = [
    page("/", 1, "weekly"),
    page("/courses", 0.9, "weekly"),
    ...courses.map((c) => page(`/courses/${c.slug}`, 0.9, "weekly")),
    ...tracks.map((t) => page(`/tracks/${t.id}`, 0.8)),
    page("/instructors", 0.6),
    ...instructors.map((i) => page(`/instructors/${i.slug}`, 0.5)),
    page("/blog", 0.7, "weekly"),
    ...posts.map((p) => page(`/blog/${p.slug}`, 0.7, "monthly", new Date(p.date))),
    page("/about", 0.5),
    page("/pricing", 0.7),
    page("/faq", 0.5),
    page("/testimonials", 0.5),
    page("/teach", 0.5),
    page("/elements", 0.3),
    page("/contact", 0.5),
    page("/certificates", 0.4),
    page("/refund-policy", 0.3, "yearly"),
    page("/privacy", 0.2, "yearly"),
    page("/terms", 0.2, "yearly"),
  ];
  return [...pages, ...pages.map((p) => ({ ...p, url: p.alternates.languages.en }))];
}
