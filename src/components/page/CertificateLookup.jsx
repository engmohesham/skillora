"use client";

import { useState } from "react";
import { useRouter } from "@/i18n/navigation";
import { ScanSearch } from "lucide-react";
import { Input } from "@/components/ui/form";
import { useTranslations } from "next-intl";

export default function CertificateLookup() {
  const router = useRouter();
  const t = useTranslations("Certificates");
  const [code, setCode] = useState("");
  const [error, setError] = useState("");

  const submit = (e) => {
    e.preventDefault();
    const c = code.trim().toUpperCase();
    if (!/^CG-[A-Z0-9]{4}-[A-Z0-9]{2,4}$/.test(c)) return setError(t("format"));
    router.push(`/certificates/${c}`);
  };

  return (
    <form onSubmit={submit} className="mx-auto mt-10 max-w-xl">
      <div className="flex gap-2 rounded-2xl border border-line bg-surface p-2 shadow-float">
        <label className="flex-1">
          <span className="sr-only">{t("code")}</span>
          <Input bare wrapClassName="h-12" value={code} onChange={(e) => { setCode(e.target.value); setError(""); }} placeholder="SK-7F3K-92" dir="ltr" className="font-mono text-lg uppercase" error={error} />
        </label>
        <button type="submit" className="inline-flex items-center gap-2 rounded-xl bg-brand-gradient px-6 font-extrabold text-white shadow-glow transition hover:brightness-110">
          <ScanSearch className="size-5" aria-hidden="true" />{t("verify")}
        </button>
      </div>
      {error && <p role="alert" className="mt-3 text-sm font-bold text-rose-500">{error}</p>}
      <p className="mt-3 text-sm text-ink-muted">{t("try")}<button type="button" onClick={() => setCode("SK-7F3K-92")} className="font-mono font-bold text-blue-600 hover:underline dark:text-cyan-300" dir="ltr">SK-7F3K-92</button></p>
    </form>
  );
}
