"use client";

import { useEffect, useState } from "react";

// Each snippet: lines of [text, colorClass] tokens, plus the terminal output shown once it's typed.
const snippets = [
  {
    file: "main.cpp",
    out: "Hello, Developer 🚀",
    lines: [
      [["#include", "text-violet-600 dark:text-violet-400"], [" <iostream>", "text-amber-600 dark:text-amber-300"]],
      [["int", "text-sky-600 dark:text-sky-400"], [" main", "text-cyan-700 dark:text-cyan-300"], ["() {", "text-slate-700 dark:text-slate-300"]],
      [["  string", "text-sky-600 dark:text-sky-400"], [" dream = ", "text-slate-700 dark:text-slate-300"], ['"Developer"', "text-emerald-700 dark:text-emerald-300"], [";", "text-slate-700 dark:text-slate-300"]],
      [["  cout", "text-slate-700 dark:text-slate-300"], [" << ", "text-violet-600 dark:text-violet-400"], ['"Hello, "', "text-emerald-700 dark:text-emerald-300"], [" << dream;", "text-slate-700 dark:text-slate-300"]],
      [["}", "text-slate-700 dark:text-slate-300"]],
    ],
  },
  {
    file: "two_sum.py",
    out: "[0, 1]  ✓ 5/5 tests passed",
    lines: [
      [["def", "text-violet-600 dark:text-violet-400"], [" two_sum", "text-cyan-700 dark:text-cyan-300"], ["(nums, target):", "text-slate-700 dark:text-slate-300"]],
      [["    seen", "text-slate-700 dark:text-slate-300"], [" = {}", "text-slate-700 dark:text-slate-300"]],
      [["    for", "text-violet-600 dark:text-violet-400"], [" i, n ", "text-slate-700 dark:text-slate-300"], ["in", "text-violet-600 dark:text-violet-400"], [" enumerate", "text-cyan-700 dark:text-cyan-300"], ["(nums):", "text-slate-700 dark:text-slate-300"]],
      [["        if", "text-violet-600 dark:text-violet-400"], [" target - n ", "text-slate-700 dark:text-slate-300"], ["in", "text-violet-600 dark:text-violet-400"], [" seen:", "text-slate-700 dark:text-slate-300"]],
      [["            return", "text-violet-600 dark:text-violet-400"], [" [seen[target - n], i]", "text-slate-700 dark:text-slate-300"]],
      [["        seen[n] = i", "text-slate-700 dark:text-slate-300"]],
    ],
  },
  {
    file: "app.js",
    out: "Server running on :3000",
    lines: [
      [["const", "text-violet-600 dark:text-violet-400"], [" express", "text-slate-700 dark:text-slate-300"], [" = ", "text-slate-700 dark:text-slate-300"], ["require", "text-cyan-700 dark:text-cyan-300"], ["(", "text-slate-700 dark:text-slate-300"], ['"express"', "text-emerald-700 dark:text-emerald-300"], [");", "text-slate-700 dark:text-slate-300"]],
      [["const", "text-violet-600 dark:text-violet-400"], [" app", "text-slate-700 dark:text-slate-300"], [" = ", "text-slate-700 dark:text-slate-300"], ["express", "text-cyan-700 dark:text-cyan-300"], ["();", "text-slate-700 dark:text-slate-300"]],
      [["app", "text-slate-700 dark:text-slate-300"], [".get", "text-cyan-700 dark:text-cyan-300"], ["(", "text-slate-700 dark:text-slate-300"], ['"/"', "text-emerald-700 dark:text-emerald-300"], [", (req, res) => ", "text-slate-700 dark:text-slate-300"]],
      [["  res", "text-slate-700 dark:text-slate-300"], [".send", "text-cyan-700 dark:text-cyan-300"], ["(", "text-slate-700 dark:text-slate-300"], ['"Hello Skillora"', "text-emerald-700 dark:text-emerald-300"], ["));", "text-slate-700 dark:text-slate-300"]],
      [["app", "text-slate-700 dark:text-slate-300"], [".listen", "text-cyan-700 dark:text-cyan-300"], ["(", "text-slate-700 dark:text-slate-300"], ["3000", "text-amber-600 dark:text-amber-300"], [");", "text-slate-700 dark:text-slate-300"]],
    ],
  },
];

const lengthOf = (s) => s.lines.reduce((n, l) => n + l.reduce((m, [t]) => m + t.length, 0) + 1, 0);

export default function HeroCode({ start = 0, loop = true }) {
  const [idx, setIdx] = useState(start);
  const [count, setCount] = useState(() => lengthOf(snippets[start]));
  const [phase, setPhase] = useState("done");
  const snip = snippets[idx];
  const total = lengthOf(snip);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setCount(0);
    setPhase("typing");
  }, []);

  // typing → done (hold, output visible) → erasing → next snippet → typing …
  useEffect(() => {
    if (phase === "typing") {
      if (count >= total) { setPhase("done"); return; }
      const t = setTimeout(() => setCount((c) => Math.min(total, c + 2)), 32);
      return () => clearTimeout(t);
    }
    if (phase === "done") {
      if (!loop || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const t = setTimeout(() => setPhase("erasing"), 2600);
      return () => clearTimeout(t);
    }
    if (phase === "erasing") {
      if (count <= 0) {
        setIdx((i) => (i + 1) % snippets.length);
        setPhase("typing");
        return;
      }
      const t = setTimeout(() => setCount((c) => Math.max(0, c - 6)), 14);
      return () => clearTimeout(t);
    }
  }, [phase, count, total, loop]);

  let caretLine = snip.lines.length - 1;
  for (let i = 0, rest = count; i < snip.lines.length; i++) {
    const len = snip.lines[i].reduce((m, [t]) => m + t.length, 0);
    if (rest <= len) { caretLine = i; break; }
    rest -= len + 1;
  }

  let left = count;
  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-1.5 px-3 py-2.5" dir="ltr">
        <span className="size-2.5 rounded-full bg-rose-400/80" />
        <span className="size-2.5 rounded-full bg-amber-400/80" />
        <span className="size-2.5 rounded-full bg-emerald-400/80" />
        <span className="ms-3 rounded-md bg-surface-2 px-2.5 py-0.5 font-mono text-[11px] text-ink-muted">{snip.file}</span>
      </div>
      <pre dir="ltr" className="min-h-0 flex-1 overflow-hidden rounded-t-xl bg-slate-50 dark:bg-[#070c18] px-4 pt-3 font-mono text-[12px] leading-6 [font-variant-ligatures:none]">
        {snip.lines.map((line, i) => {
          const parts = line.map(([text, cls], j) => {
            const shown = text.slice(0, Math.max(0, left));
            left -= text.length;
            return shown ? <span key={j} className={cls}>{shown}</span> : null;
          });
          left -= 1;
          const caretHere = i === caretLine;
          return (
            <div key={i} className="whitespace-pre">
              <span className="me-4 inline-block w-3 select-none text-end text-slate-400 dark:text-slate-600">{i + 1}</span>
              {parts}
              {caretHere && <span className="ms-px inline-block h-4 w-[7px] translate-y-0.5 animate-caret bg-cyan-500 dark:bg-cyan-300" />}
            </div>
          );
        })}
      </pre>
      <div className="flex items-center gap-2 rounded-b-xl border-t border-line bg-slate-100 dark:bg-[#050913] px-4 py-2 font-mono text-[11px]" dir="ltr">
        <span className="text-emerald-400">❯</span>
        <span className={`text-slate-700 dark:text-slate-300 transition-opacity duration-300 ${phase === "done" ? "opacity-100" : "opacity-0"}`}>{snip.out}</span>
      </div>
    </div>
  );
}
