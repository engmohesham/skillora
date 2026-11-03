import { Headset, Wrench } from "lucide-react";
import { Link } from "@/i18n/navigation";
import Logo from "@/components/ui/Logo";
import { getTranslations, setRequestLocale } from "next-intl/server";

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Maintenance" });
  return { title: t("title"), description: t("description"), robots: { index: false } };
}

export default async function MaintenancePage({ params }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Maintenance");

  return (
    <section className="relative isolate grid min-h-dvh place-items-center overflow-hidden px-5 py-16">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-grid mask-fade-b opacity-60" />
      <div aria-hidden="true" className="absolute -top-32 start-1/3 -z-10 size-[460px] animate-drift-a rounded-full bg-amber-400/20 blur-[120px]" />
      <div className="absolute top-6 start-6"><Logo /></div>

      <div className="w-full max-w-xl text-center">
        <span className="relative mx-auto grid size-24 place-items-center">
          <span aria-hidden="true" className="absolute inset-0 animate-ping rounded-3xl bg-amber-400/20 [animation-duration:2.4s]" />
          <span className="relative grid size-24 place-items-center rounded-3xl bg-gradient-to-br from-amber-400 to-orange-500 text-white shadow-[0_24px_50px_-20px_rgb(245_158_11)]">
            <Wrench className="size-11 animate-[spin_6s_linear_infinite]" aria-hidden="true" />
          </span>
        </span>
        <p className="mt-8 text-sm font-black tracking-widest text-amber-600 uppercase dark:text-amber-400">{t("tag")}</p>
        <h1 className="mt-3 text-3xl leading-tight font-black text-balance text-ink sm:text-5xl sm:leading-tight">{t("heading")}</h1>
        <p className="mx-auto mt-5 max-w-lg leading-8 text-ink-muted">{t("text")}</p>

        <div className="mt-10 rounded-3xl bg-surface p-6 text-start shadow-card ring-1 ring-line">
          <div className="flex items-center justify-between text-sm">
            <span className="font-bold text-ink">{t("progress")}</span>
            <span className="font-mono font-bold text-ink" dir="ltr">72%</span>
          </div>
          <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-surface-2">
            <div className="h-full w-[72%] rounded-full bg-gradient-to-r from-amber-400 to-orange-500 bg-[length:200%_100%] animate-[ticker_3s_linear_infinite]" />
          </div>
          <p className="mt-4 flex justify-between text-sm text-ink-muted"><span>{t("eta")}</span><b className="text-ink">{t("etaValue")}</b></p>
          <p className="mt-6 text-xs font-black tracking-widest text-ink-muted uppercase">{t("status")}</p>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {t.raw("services").map(([name, state], i) => (
              <li key={name} className="flex items-center justify-between rounded-xl bg-surface-2 px-4 py-3 text-sm">
                <span className="text-ink-2">{name}</span>
                <span className={`flex items-center gap-1.5 font-bold ${i < 2 ? "text-amber-600 dark:text-amber-400" : "text-emerald-600 dark:text-emerald-400"}`}>
                  <span className={`size-2 rounded-full ${i < 2 ? "bg-amber-500" : "bg-emerald-500"}`} />
                  {state}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <p className="mt-8 text-sm text-ink-muted">
          {t("contact")}{" "}
          <Link href="/contact" className="inline-flex items-center gap-1 font-bold text-blue-600 hover:underline dark:text-cyan-300"><Headset className="size-4" aria-hidden="true" />{t("contactCta")}</Link>
        </p>
      </div>
    </section>
  );
}
