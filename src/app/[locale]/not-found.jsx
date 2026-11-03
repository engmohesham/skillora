import { Compass } from "lucide-react";
import Button from "@/components/ui/Button";
import { useTranslations } from "next-intl";

export default function NotFound() {
  const t = useTranslations("NotFound");
  return (
    <>
    <title>{t("title")}</title>
    <meta name="robots" content="noindex" />
    <section className="relative isolate grid min-h-dvh place-items-center overflow-hidden px-5 pt-24 text-center">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-grid mask-fade-b opacity-60" />
      <div aria-hidden="true" className="absolute top-1/4 left-1/2 -z-10 size-[460px] -translate-x-1/2 animate-drift-a rounded-full bg-blue-500/20 blur-[110px]" />
      <div>
        <p className="font-mono text-[7rem] leading-none font-semibold text-gradient sm:text-[10rem]" dir="ltr">404</p>
        <p className="mt-2 font-mono text-sm text-ink-muted" dir="ltr">Error: page not found at runtime</p>
        <h1 className="mt-6 text-3xl font-black text-ink">{t("heading")}</h1>
        <p className="mt-3 text-ink-muted">{t("text")}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button href="/" arrow>{t("home")}</Button>
          <Button href="/courses" variant="light"><span className="flex items-center gap-2"><Compass className="size-4" aria-hidden="true" />{t("allCourses")}</span></Button>
        </div>
      </div>
    </section>
    </>
  );
}
