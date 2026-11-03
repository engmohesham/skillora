import { Input } from "@/components/ui/form";

export const authBtn = "group/btn relative inline-flex h-[52px] w-full items-center justify-center gap-2 overflow-hidden rounded-2xl bg-brand-gradient font-extrabold text-white shadow-glow transition duration-300 hover:-translate-y-0.5 hover:brightness-110 active:translate-y-0 disabled:pointer-events-none disabled:opacity-70";

export function Shine() {
  return <span aria-hidden="true" className="absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-white/25 blur-md transition-[left] duration-700 group-hover/btn:left-[120%]" />;
}

export default function AuthField({ label, icon, error, aside, end, ...input }) {
  return (
    <label className="block">
      <span className="mb-2 flex items-center justify-between text-sm font-bold text-ink-2">{label}{aside}</span>
      <Input icon={icon} error={error} end={end} wrapClassName="h-[52px]" {...input} />
      <span className={`grid transition-[grid-template-rows] duration-300 ${error ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
        <span className="overflow-hidden"><span className="block pt-1.5 text-xs font-bold text-rose-500" role={error ? "alert" : undefined}>{error}</span></span>
      </span>
    </label>
  );
}
