import { CheckCircle2 } from "lucide-react";
import Button from "@/components/ui/Button";
import PathFinderButton from "@/components/pathfinder/PathFinderButton";
import { Eyebrow } from "@/components/ui/SectionHeading";
import HeroShowcase from "./HeroShowcase";
import { useTranslations } from "next-intl";

export default function Hero() {
  const t = useTranslations("Home");
  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-hidden pt-32 pb-16 lg:flex lg:min-h-[100dvh] lg:items-center lg:pt-28 lg:pb-24">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-grid mask-fade-b opacity-70" />
      <div aria-hidden="true" className="absolute -top-40 right-[-10%] -z-10 size-[560px] animate-drift-a rounded-full bg-blue-500/20 blur-[120px]" />
      <div aria-hidden="true" className="absolute top-40 left-[-10%] -z-10 size-[460px] animate-drift-b rounded-full bg-cyan-400/20 blur-[120px]" />

      <div className="mx-auto grid w-full max-w-7xl items-center gap-16 px-5 lg:grid-cols-[1.05fr_1fr]">
        <div>
          <Eyebrow>{t("heroEyebrow")}</Eyebrow>

          <h1 id="hero-title" className="text-display font-black text-ink">
            {t("heroTitle1")}
            <br />
            <span className="text-gradient">{t("heroTitle2")}</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-9 text-ink-muted">
            {t("heroText")}
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <Button href="/auth/register" size="lg" arrow>{t("heroCta")}</Button>
            <PathFinderButton />
          </div>

          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink-muted">
            {t.raw("heroTrust").map((item) => (
              <li key={item} className="flex items-center gap-1.5">
                <CheckCircle2 className="size-4 text-emerald-500" strokeWidth={2} aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="hero-stage mx-auto w-full max-w-[540px]" aria-hidden="true">
          <div className="hero-tilt">
            <div className="animate-float-y"><HeroShowcase /></div>
          </div>
        </div>
      </div>
    </section>
  );
}
