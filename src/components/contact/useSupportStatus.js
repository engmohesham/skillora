"use client";

import { useEffect, useState } from "react";

export const OPEN_HOUR = 10;
export const CLOSE_HOUR = 20;
export const week = ["Sat", "Sun", "Mon", "Tue", "Wed", "Thu", "Fri"];

function cairoNow() {
  const p = Object.fromEntries(new Intl.DateTimeFormat("en-US", { timeZone: "Africa/Cairo", weekday: "short", hour: "numeric", hour12: false }).formatToParts(new Date()).map((x) => [x.type, x.value]));
  return { day: p.weekday, hour: Number(p.hour) % 24 };
}

// Support hours are Cairo time, so a visitor abroad still sees the right state. Client-only to avoid hydration drift.
export default function useSupportStatus() {
  const [s, setS] = useState(null);
  useEffect(() => {
    const tick = () => {
      const { day, hour } = cairoNow();
      const workday = day !== "Fri";
      const open = workday && hour >= OPEN_HOUR && hour < CLOSE_HOUR;
      const nextDay = week[(week.indexOf(day) + 1) % 7];
      // A key into Support.next.
      const next = workday && hour < OPEN_HOUR ? "today" : nextDay === "Fri" || day === "Fri" ? "sat" : "tomorrow";
      setS({ day, open, next });
    };
    tick();
    const id = setInterval(tick, 60_000);
    return () => clearInterval(id);
  }, []);
  return s;
}
