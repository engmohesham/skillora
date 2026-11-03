import Link from "next/link";
import "./globals.css";

// Only reached for paths the locale proxy never matched.
export default function GlobalNotFound() {
  return (
    <html lang="ar" dir="rtl">
      <body className="grid min-h-dvh place-items-center bg-[#060a14] text-center text-white">
        <div>
          <p className="font-mono text-7xl font-semibold" dir="ltr">404</p>
          <Link href="/" className="mt-6 inline-block rounded-xl bg-white px-5 py-2.5 font-bold text-slate-900">الرئيسية · Home</Link>
        </div>
      </body>
    </html>
  );
}
