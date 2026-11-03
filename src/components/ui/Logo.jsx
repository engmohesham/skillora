import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";

export function LogoMark({ className = "size-9" }) {
  return (
    <svg viewBox="0 0 64 64" className={`${className} shrink-0 drop-shadow-[0_8px_18px_rgb(37_99_235/0.45)]`} aria-hidden="true">
      <defs>
        <linearGradient id="sk-logo" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="rgb(var(--brand))" />
          <stop offset="1" stopColor="rgb(var(--brand-2))" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="16" fill="url(#sk-logo)" />
      <path d="M32 15 9 26l23 11 18-8.6V40h5V26z" fill="#fff" />
      <path d="M19 34v8c0 4 6 8 13 8s13-4 13-8v-8l-13 6.2z" fill="#fff" opacity=".85" />
    </svg>
  );
}

export default function Logo({ dark = false }) {
  const t = useTranslations("Misc");
  return (
    <Link href="/" aria-label={t("logo")} className="flex items-center gap-2.5">
      <LogoMark />
      <span className="leading-none" dir="ltr">
        <span className={`block text-[17px] font-black tracking-tight ${dark ? "text-white" : "text-ink"}`}>
          SKILL<span className="text-gradient">ORA</span>
        </span>
        <span className={`mt-0.5 block text-[9px] font-bold tracking-[0.35em] ${dark ? "text-slate-400" : "text-ink-muted"}`}>ACADEMY</span>
      </span>
    </Link>
  );
}
