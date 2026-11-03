"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import Button from "@/components/ui/Button";

// Prices for the Pro plan per billing period; the single-course and team cards show text from messages.
const PRO = { monthly: 399, yearly: 3350 };

export default function PricingPlans({ plans, labels }) {
  const [period, setPeriod] = useState("yearly");
  const cards = [
    { id: "single", href: "/courses", ...plans.single, price: plans.single.price, unit: labels.once },
    { id: "pro", href: "/auth/register", featured: true, ...plans.pro, price: PRO[period].toLocaleString("en-US"), unit: period === "monthly" ? labels.perMonth : labels.perYear },
    { id: "team", href: "/contact?topic=general", ...plans.team, price: plans.team.price },
  ];

  return (
    <div>
      <div className="mx-auto flex w-fit items-center gap-1 rounded-full bg-surface p-1 shadow-card ring-1 ring-line" role="tablist">
        {["monthly", "yearly"].map((p) => (
          <button
            key={p}
            type="button"
            role="tab"
            aria-selected={period === p}
            onClick={() => setPeriod(p)}
            className={`flex h-10 items-center gap-2 rounded-full px-5 text-sm font-bold transition ${period === p ? "bg-brand-gradient text-white shadow-glow" : "text-ink-2 hover:text-ink"}`}
          >
            {labels[p]}
            {p === "yearly" && <span className={`rounded-full px-2 py-0.5 text-[11px] ${period === p ? "bg-white/20" : "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"}`}>{labels.save}</span>}
          </button>
        ))}
      </div>

      <div className="mt-12 grid items-stretch gap-6 lg:grid-cols-3">
        {cards.map((c) => (
          <div
            key={c.id}
            className={`relative flex flex-col rounded-[2rem] p-8 ${
              c.featured ? "bg-night text-white shadow-[0_40px_80px_-40px_rgb(37_99_235/0.8)] ring-2 ring-blue-500 lg:-my-4 lg:py-12" : "bg-surface shadow-card ring-1 ring-line"
            }`}
            data-theme={c.featured ? "dark" : undefined}
          >
            {c.featured && (
              <span className="absolute -top-3.5 start-1/2 -translate-x-1/2 rounded-full bg-brand-gradient px-4 py-1 text-xs font-black text-white shadow-glow rtl:translate-x-1/2">{labels.popular}</span>
            )}
            <h3 className="text-lg font-black text-ink">{c.name}</h3>
            <p className="mt-1 text-sm text-ink-muted">{c.text}</p>
            <p className="mt-7 flex items-baseline gap-2">
              <span className="text-4xl font-black text-ink" dir="ltr">{c.price}</span>
              {c.id !== "team" && <span className="text-sm font-bold text-ink-muted">{labels.currency} {c.unit}</span>}
            </p>
            <ul className="mt-7 flex-1 space-y-3">
              {c.features.map((f) => (
                <li key={f} className="flex items-start gap-3 text-sm text-ink-2">
                  <span className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-full ${c.featured ? "bg-blue-500 text-white" : "bg-blue-500/10 text-blue-600 dark:text-cyan-300"}`}>
                    <Check className="size-3" strokeWidth={3} aria-hidden="true" />
                  </span>
                  {f}
                </li>
              ))}
            </ul>
            <Button href={c.href} variant={c.featured ? "primary" : "light"} className="mt-8 w-full">{c.cta}</Button>
          </div>
        ))}
      </div>
    </div>
  );
}
