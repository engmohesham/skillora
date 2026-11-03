// Full class strings so Tailwind can see them at build time. `c` feeds the --c CSS var used by .tone-card.
export const tones = {
  brand: { c: "37 99 235", chip: "bg-blue-500/10 text-blue-600 dark:text-blue-300", solid: "from-blue-600 to-cyan-400", ring: "ring-blue-500/30" },
  cyan: { c: "6 182 212", chip: "bg-cyan-500/10 text-cyan-600 dark:text-cyan-300", solid: "from-cyan-500 to-sky-400", ring: "ring-cyan-500/30" },
  emerald: { c: "16 185 129", chip: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-300", solid: "from-emerald-500 to-teal-400", ring: "ring-emerald-500/30" },
  violet: { c: "139 92 246", chip: "bg-violet-500/10 text-violet-600 dark:text-violet-300", solid: "from-violet-600 to-fuchsia-400", ring: "ring-violet-500/30" },
  amber: { c: "245 158 11", chip: "bg-amber-500/10 text-amber-600 dark:text-amber-300", solid: "from-amber-500 to-orange-400", ring: "ring-amber-500/30" },
  rose: { c: "244 63 94", chip: "bg-rose-500/10 text-rose-600 dark:text-rose-300", solid: "from-rose-500 to-orange-400", ring: "ring-rose-500/30" },
  sky: { c: "14 165 233", chip: "bg-sky-500/10 text-sky-600 dark:text-sky-300", solid: "from-sky-500 to-indigo-400", ring: "ring-sky-500/30" },
};

export const toneVar = (tone) => ({ "--c": tones[tone].c });
