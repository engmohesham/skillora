import { Eyebrow } from "@/components/ui/SectionHeading";
import Breadcrumbs from "./Breadcrumbs";

export default function PageHero({ crumbs, eyebrow, title, text, children, center = false }) {
  return (
    <section className="relative isolate overflow-hidden pt-32 pb-14 lg:pt-40 lg:pb-20">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-grid mask-fade-b opacity-60" />
      <div aria-hidden="true" className="absolute -top-40 right-[-10%] -z-10 size-[480px] animate-drift-a rounded-full bg-blue-500/15 blur-[110px]" />
      <div aria-hidden="true" className="absolute top-10 left-[-8%] -z-10 size-[380px] animate-drift-b rounded-full bg-cyan-400/15 blur-[110px]" />
      <div className={`mx-auto max-w-7xl px-5 ${center ? "text-center" : ""}`}>
        {crumbs && <Breadcrumbs items={crumbs} center={center} />}
        {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
        <h1 className={`text-title font-black text-balance text-ink lg:text-[3.25rem] lg:leading-[1.35] ${center ? "mx-auto max-w-3xl" : "max-w-3xl"}`}>{title}</h1>
        {text && <p className={`mt-5 text-lg leading-8 text-pretty text-ink-muted ${center ? "mx-auto max-w-2xl" : "max-w-2xl"}`}>{text}</p>}
        {children}
      </div>
    </section>
  );
}
