"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import Icon from "@/components/ui/Icon";
import Button from "@/components/ui/Button";
import { toneVar } from "@/components/ui/tones";
import { homeContent } from "@/data/content";
import { useLocale, useTranslations } from "next-intl";

export default function Tracks() {
  const t = useTranslations("Home");
  const { tracks } = homeContent(useLocale());
  const [active, setActive] = useState(tracks[0].id);
  const track = tracks.find((t) => t.id === active);

  return (
    <div className="mt-14 grid gap-5 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <div role="tablist" aria-label={t("chooseTrack")} className="grid h-full auto-rows-fr grid-cols-2 gap-3">
        {tracks.map((t, i) => {
          const on = t.id === active;
          return (
            <div key={t.id} style={{ "--d": `${i * 70}ms` }} className={`reveal ${t.wide ? "col-span-2" : ""}`}>
            <button
              role="tab"
              id={`tab-${t.id}`}
              aria-selected={on}
              aria-controls="track-panel"
              onClick={() => setActive(t.id)}
              style={toneVar(t.tone)}
              className={`tone-card flex h-full w-full flex-col gap-3 rounded-3xl p-4 text-start ${
                on ? "!border-[rgb(var(--c)/0.45)] shadow-[0_24px_60px_-34px_rgb(var(--c)/0.9)]" : "opacity-80 hover:opacity-100"
              }`}
            >
              <Icon name={t.icon} className="tone-ghost -bottom-5 -left-4 size-24" />
              <span className={`grid size-11 place-items-center rounded-2xl transition ${on ? "tone-icon" : "bg-surface-2 text-ink-muted"}`}>
                <Icon name={t.icon} className="size-5" />
              </span>
              <span>
                <span className="block text-sm font-bold text-ink">{t.title}</span>
                <span className="mt-1 block text-xs leading-5 text-ink-muted">{t.lead}</span>
              </span>
            </button>
            </div>
          );
        })}
      </div>

      <div
        key={track.id}
        id="track-panel"
        role="tabpanel"
        aria-labelledby={`tab-${track.id}`}
        style={toneVar(track.tone)}
        className="tone-card flex h-full animate-[panel-in_0.5s_cubic-bezier(.22,1,.36,1)] flex-col rounded-xl p-6 hover:!translate-y-0 sm:p-8"
      >
        <Icon name={track.icon} className="tone-ghost -bottom-10 -left-8 size-64" />
        <div className="flex flex-wrap items-start justify-between gap-6">
          <div className="max-w-md">
            <span className="tone-tag inline-flex items-center gap-2 rounded-md px-3 py-1 text-[11px] font-bold">
              <Icon name={track.icon} className="size-3.5" />
              {track.badge}
            </span>
            <h3 className="mt-4 text-2xl leading-[1.5] font-extrabold text-ink">{track.heading}</h3>
          </div>
          <div className="rounded-2xl border border-[rgb(var(--c)/0.25)] bg-surface/70 p-4 text-center backdrop-blur">
            <p className="text-4xl font-black text-[rgb(var(--c))]" dir="ltr">{track.stat}</p>
            <p className="mx-auto mt-1 max-w-[7.5rem] text-[11px] leading-4 text-ink-muted">{track.statLabel}</p>
          </div>
        </div>

        <div className="mt-8">
          <p className="mb-3 text-xs font-bold text-ink-muted">{t("youLearn")}</p>
          <ul className="grid gap-3 sm:grid-cols-2">
            {track.learn.map((l) => (
              <li key={l} className="flex items-center gap-2.5 rounded-lg border border-line bg-surface/70 p-3 text-sm text-ink-2 backdrop-blur">
                <span className="tone-icon grid size-5 shrink-0 place-items-center rounded-full"><Check className="size-3" strokeWidth={3} aria-hidden="true" /></span>
                {l}
              </li>
            ))}
          </ul>
        </div>

        <p className="mt-5 rounded-2xl border border-line bg-surface-2 p-4 text-sm leading-7 text-ink-muted">{track.note}</p>

        <div className="mt-auto pt-6">
          <Button href={`/tracks/${track.id}`} arrow>{t("startTrack")}</Button>
        </div>
      </div>
    </div>
  );
}
