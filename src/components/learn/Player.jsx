"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "@/i18n/navigation";
import { Clapperboard, Expand, Lock, Shrink } from "lucide-react";
import { api } from "@/lib/api";
import { demo } from "@/data/demo/settings";
import { useTranslations } from "next-intl";

const spots = [["8%", "10%"], ["62%", "14%"], ["38%", "46%"], ["10%", "74%"], ["64%", "70%"]];

function Screen({ glyph, icon: Icon, title, text, children, tone = "text-[rgb(var(--c))]" }) {
  return (
    <div className="absolute inset-0 grid place-items-center overflow-hidden bg-[#070c18] p-6 text-center text-white">
      <div aria-hidden="true" className="absolute inset-0 bg-grid opacity-50 [--line:rgb(255_255_255/0.05)]" />
      <div aria-hidden="true" className="absolute -top-24 left-1/3 size-80 rounded-full bg-[rgb(var(--c)/0.35)] blur-[90px]" />
      <span aria-hidden="true" className="absolute right-6 bottom-2 font-mono text-[7rem] leading-none font-black text-white/[0.04] select-none" dir="ltr">{glyph}</span>
      <div className="relative max-w-sm">
        <span className={`mx-auto grid size-16 place-items-center rounded-2xl bg-white/[0.06] ring-1 ring-white/10 backdrop-blur ${tone}`}><Icon className="size-7" aria-hidden="true" /></span>
        <p className="mt-5 text-lg font-extrabold">{title}</p>
        {text && <p className="mt-2 text-sm leading-7 text-slate-400">{text}</p>}
        {children && <div className="mt-6 flex justify-center">{children}</div>}
      </div>
    </div>
  );
}

export default function Player({ lesson, glyph, slug, device, heartbeat = 15, onProgress, onEnded }) {
  const t = useTranslations("Learn");
  const wrap = useRef(null);
  const video = useRef(null);
  const pos = useRef({ seconds: 0, at: 0, duration: 0 });
  const [spot, setSpot] = useState(0);
  const [full, setFull] = useState(false);
  const [me, setMe] = useState(null);

  useEffect(() => {
    api("/auth/session").then((r) => setMe(r.data)).catch(() => null);
  }, []);

  const kind = lesson.locked ? "locked" : lesson.hasVideo ? "ready" : "empty";
  // Where to resume is read once per lesson; later progress updates must not seek the video.
  const resumeAt = useRef(0);
  useEffect(() => {
    pos.current = { seconds: 0, at: 0, duration: 0 };
    resumeAt.current = lesson.completed ? 0 : lesson.seconds || 0;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lesson.id]);

  // Progress is reported every `heartbeat` seconds while the video plays, and once more when it ends.
  const report = useCallback(async () => {
    try {
      const r = await api("/learn/heartbeat", { method: "POST", body: { device, lesson: lesson.id, seconds: pos.current.seconds, duration: pos.current.duration } });
      onProgress?.(lesson.id, r.data);
    } catch {}
  }, [device, lesson.id, onProgress]);

  useEffect(() => {
    if (kind !== "ready") return;
    const t = setInterval(() => Date.now() - pos.current.at < (heartbeat + 5) * 1000 && report(), heartbeat * 1000);
    return () => clearInterval(t);
  }, [kind, heartbeat, report]);

  useEffect(() => {
    if (kind !== "ready") return;
    const t = setInterval(() => setSpot((s) => (s + 1 + Math.floor(Math.random() * (spots.length - 1))) % spots.length), 7000);
    return () => clearInterval(t);
  }, [kind]);

  useEffect(() => {
    const on = () => setFull(document.fullscreenElement === wrap.current);
    document.addEventListener("fullscreenchange", on);
    return () => document.removeEventListener("fullscreenchange", on);
  }, []);

  // The wrapper (not the video) goes fullscreen so the watermark stays on top.
  const toggleFull = () => (document.fullscreenElement ? document.exitFullscreen() : wrap.current?.requestFullscreen?.());

  return (
    <div ref={wrap} className={`group/player relative overflow-hidden bg-[#070c18] shadow-[0_40px_80px_-40px_rgb(0_0_0/0.8)] ring-1 ring-line ${full ? "grid place-items-center" : "aspect-video rounded-3xl"}`}>
      {kind === "ready" && (
        <>
          <video
            ref={video}
            key={lesson.id}
            src={demo.video}
            controls
            playsInline
            preload="metadata"
            controlsList="nodownload"
            onContextMenu={(e) => e.preventDefault()}
            onLoadedMetadata={(e) => { if (resumeAt.current > 5) e.currentTarget.currentTime = resumeAt.current; }}
            onTimeUpdate={(e) => { pos.current = { seconds: Math.floor(e.currentTarget.currentTime), at: Date.now(), duration: Math.floor(e.currentTarget.duration || 0) }; }}
            onEnded={() => { pos.current.seconds = pos.current.duration; report(); onEnded?.(); }}
            className={full ? "aspect-video max-h-full w-full bg-black" : "absolute inset-0 size-full bg-black"}
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute z-10 rounded-md bg-black/10 px-2 py-1 font-mono text-[11px] leading-tight font-bold text-white/40 [text-shadow:0_1px_2px_rgb(0_0_0/0.6)] transition-all duration-[2000ms] ease-in-out select-none"
            style={{ left: spots[spot][0], top: spots[spot][1] }}
            dir="ltr"
          >
            {me?.email ?? "skillora.dev"}<br />{me ? `#${String(me.id).padStart(4, "0")}` : "demo"}
          </span>
          <button type="button" onClick={toggleFull} aria-label={full ? t("exitFs") : t("fs")} className="absolute top-3 left-3 z-20 grid size-9 place-items-center rounded-xl bg-black/50 text-white opacity-0 ring-1 ring-white/10 backdrop-blur transition group-hover/player:opacity-100 focus-visible:opacity-100">
            {full ? <Shrink className="size-4" /> : <Expand className="size-4" />}
          </button>
        </>
      )}

      {kind === "empty" && <Screen glyph={glyph} icon={Clapperboard} title={t("processing")} text={t("processingText")} />}
      {kind === "locked" && (
        <Screen glyph={glyph} icon={Lock} title={t("subscribers")} text={t("subscribersText")}>
          <Link href={`/checkout/${slug}`} className="inline-flex h-11 items-center gap-2 rounded-xl bg-brand-gradient px-6 text-sm font-extrabold text-white shadow-glow transition hover:brightness-110">{t("enroll")}</Link>
        </Screen>
      )}
    </div>
  );
}
