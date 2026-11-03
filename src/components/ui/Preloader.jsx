// Pure CSS intro: it fades itself out, so it never needs JS and never blocks crawlers.
export default function Preloader() {
  return (
    <div className="preloader" aria-hidden="true">
      <div className="preloader-glow" />
      <div className="preloader-stage">
        <svg viewBox="0 0 64 64" className="preloader-mark">
          <defs>
            <linearGradient id="pl-g" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#2563eb" />
              <stop offset="1" stopColor="#22d3ee" />
            </linearGradient>
          </defs>
          <rect className="pl-box" x="2" y="2" width="60" height="60" rx="16" fill="url(#pl-g)" />
          <path className="pl-stroke pl-l" d="M24 22 14 32l10 10" />
          <path className="pl-stroke pl-s" d="M35.5 18 28.5 46" />
          <path className="pl-stroke pl-r" d="M40 22l10 10-10 10" />
        </svg>
        <p className="preloader-word" dir="ltr">
          {"SKILLORA".split("").map((ch, i) => (
            <span key={i} style={{ animationDelay: `${0.45 + i * 0.045}s` }} className={i > 3 ? "pl-accent" : undefined}>{ch}</span>
          ))}
        </p>
        <div className="preloader-bar"><span /></div>
      </div>
    </div>
  );
}
