export function Eyebrow({ children, dark = false }) {
  return (
    <p className={`mb-5 inline-flex items-center gap-2 rounded-md border px-3.5 py-1.5 text-[11px] font-bold tracking-wide ${dark ? "border-white/10 bg-white/[0.04] text-slate-300" : "border-line bg-surface text-ink-2 shadow-sm"}`}>
      <span className="size-1.5 rounded-full bg-cyan-400 shadow-[0_0_10px_2px_rgba(34,211,238,0.7)]" />
      {children}
    </p>
  );
}

export default function SectionHeading({ eyebrow, title, text, center = false, dark = false, id, wide = false }) {
  return (
    <div className={`reveal ${wide ? "max-w-3xl" : "max-w-2xl"} ${center ? "mx-auto text-center" : ""}`}>
      {eyebrow && <Eyebrow dark={dark}>{eyebrow}</Eyebrow>}
      <h2 id={id} className={`text-title font-extrabold text-balance ${dark ? "text-white" : "text-ink"}`}>{title}</h2>
      {text && <p className={`mt-4 text-lg leading-8 text-pretty ${dark ? "text-slate-400" : "text-ink-muted"}`}>{text}</p>}
    </div>
  );
}
