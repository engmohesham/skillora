import { Link } from "@/i18n/navigation";
import { Instagram, Mail } from "lucide-react";
import Logo from "@/components/ui/Logo";
import { useTranslations } from "next-intl";
import { site } from "@/lib/site";

const groups = [
  { title: "coursesTitle", links: [["cpp", "/courses/cpp-fundamentals"], [null, "/courses/data-structures", "Data Structures"], [null, "/courses/algorithms", "Algorithms"], ["allCourses", "/courses"]] },
  { title: "academy", links: [["about", "/about"], ["instructors", "/instructors"], ["blog", "/blog"], ["verify", "/certificates"]] },
  { title: "help", links: [["faq", "/#faq"], ["contact", "/contact"], ["refund", "/refund-policy"], ["terms", "/terms"], ["privacy", "/privacy"]] },
];

export default function Footer() {
  const t = useTranslations("Footer");
  return (
    <footer className="border-t border-white/10 bg-[#050810] text-slate-400">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-[1.4fr_repeat(3,1fr)]">
        <div>
          <Logo dark />
          <p className="mt-5 max-w-xs leading-7">{t("tagline")}</p>
          <div className="mt-6 flex gap-2">
            <a href={site.instagram} target="_blank" rel="noopener noreferrer" aria-label={t("instagram")} className="grid size-10 place-items-center rounded-lg bg-white/[0.05] transition hover:bg-white/10 hover:text-white">
              <Instagram className="size-[18px]" strokeWidth={1.6} aria-hidden="true" />
            </a>
            <a href="mailto:hello@skillora.dev" aria-label={t("email")} className="grid size-10 place-items-center rounded-lg bg-white/[0.05] transition hover:bg-white/10 hover:text-white">
              <Mail className="size-[18px]" strokeWidth={1.6} aria-hidden="true" />
            </a>
          </div>
        </div>
        {groups.map((g) => (
          <nav key={g.title} aria-label={t(g.title)}>
            <h2 className="text-sm font-bold text-white">{t(g.title)}</h2>
            <ul className="mt-4 space-y-3 text-sm">
              {g.links.map(([key, href, raw]) => (
                <li key={href}>
                  <Link href={href} className="transition hover:text-white">{key ? t(key) : raw}</Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="border-t border-white/[0.06]">
        <p className="mx-auto max-w-7xl px-5 py-6 text-xs">© {new Date().getFullYear()} Skillora Academy. {t("rights")}</p>
      </div>
    </footer>
  );
}
