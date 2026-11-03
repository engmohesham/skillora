"use client";

import { Moon, Sun } from "lucide-react";
import { useTranslations } from "next-intl";

// The new theme is revealed by a circle that grows from the button until it covers the page.
function switchTheme(next, origin) {
  const root = document.documentElement;
  const apply = () => {
    root.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch {}
  };

  if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) return apply();

  const r = origin.getBoundingClientRect();
  const x = r.left + r.width / 2;
  const y = r.top + r.height / 2;
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));

  document.startViewTransition(apply).ready.then(() => {
    root.animate(
      { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
      { duration: 700, easing: "cubic-bezier(0.65, 0, 0.35, 1)", pseudoElement: "::view-transition-new(root)" }
    );
  });
}

export default function ThemeToggle() {
  const t = useTranslations("Misc");
  const toggle = (e) => switchTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark", e.currentTarget);

  return (
    <button type="button" onClick={toggle} aria-label={t("theme")} className="grid size-9 place-items-center rounded-lg text-ink-2 ring-1 ring-line transition hover:bg-surface-2">
      <Moon className="size-4 animate-[spin-in_0.5s_cubic-bezier(.22,1,.36,1)] [:root[data-theme=dark]_&]:hidden" strokeWidth={1.8} aria-hidden="true" />
      <Sun className="hidden size-4 animate-[spin-in_0.5s_cubic-bezier(.22,1,.36,1)] [:root[data-theme=dark]_&]:block" strokeWidth={1.8} aria-hidden="true" />
    </button>
  );
}
