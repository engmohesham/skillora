import { Link } from "@/i18n/navigation";
import { ArrowLeft } from "lucide-react";

const base = "group inline-flex shrink-0 items-center justify-center rounded-lg font-extrabold whitespace-nowrap transition duration-300 active:scale-[0.98]";

const variants = {
  primary: "bg-brand-gradient text-white shadow-glow hover:-translate-y-0.5 hover:brightness-110",
  light: "bg-surface text-ink ring-1 ring-line shadow-card hover:-translate-y-0.5",
  ghost: "text-ink-2 hover:bg-surface-2",
  dark: "bg-white text-slate-900 hover:-translate-y-0.5",
};

// Text sits on the start (right) side; the arrow chip on the end side gets a tight inset.
const sizes = {
  sm: { plain: "h-9 px-5 text-sm gap-2", arrow: "h-9 ps-4 pe-1 text-sm gap-3", chip: "size-7" },
  md: { plain: "h-12 px-7 text-[15px] gap-2", arrow: "h-12 ps-6 pe-1.5 text-[15px] gap-4", chip: "size-9" },
  lg: { plain: "h-14 px-8 text-base gap-2", arrow: "h-14 ps-7 pe-2 text-base gap-5", chip: "size-10" },
};

const chipTone = { primary: "bg-white/20", light: "bg-surface-2", ghost: "bg-surface-2", dark: "bg-slate-900/[0.07]" };

export default function Button({ href, variant = "primary", size = "md", arrow = false, className = "", children, ...props }) {
  const s = sizes[size];
  const cls = `${base} ${variants[variant]} ${arrow ? s.arrow : s.plain} ${className}`;
  const content = (
    <>
      <span>{children}</span>
      {arrow && (
        <span className={`grid ${s.chip} place-items-center rounded-md ${chipTone[variant]} transition-transform duration-300 group-hover:-translate-x-1`}>
          <ArrowLeft className="size-4" strokeWidth={2.2} aria-hidden="true" />
        </span>
      )}
    </>
  );
  if (href) return <Link href={href} className={cls} {...props}>{content}</Link>;
  return <button className={cls} {...props}>{content}</button>;
}
