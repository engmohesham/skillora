// Minimal, XSS-safe markdown for assistant replies: builds React nodes, never raw HTML.
import { Fragment } from "react";

function inline(text, key) {
  const parts = [];
  const re = /(`[^`]+`)|(\*\*[^*]+\*\*)|\[([^\]]+)\]\(((?:https:\/\/|\/)[^\s)]+)\)/g;
  let last = 0;
  let m;
  while ((m = re.exec(text))) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    if (m[1]) parts.push(<code key={`${key}-${m.index}`} className="rounded-md bg-surface-2 px-1.5 py-0.5 font-mono text-[0.85em] text-ink" dir="ltr">{m[1].slice(1, -1)}</code>);
    else if (m[2]) parts.push(<strong key={`${key}-${m.index}`} className="font-extrabold text-ink">{m[2].slice(2, -2)}</strong>);
    else parts.push(<a key={`${key}-${m.index}`} href={m[4]} className="font-bold text-blue-600 underline underline-offset-2 dark:text-cyan-300" {...(m[4].startsWith("https") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{m[3]}</a>);
    last = re.lastIndex;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

function blocks(text, key) {
  const out = [];
  let list = null;
  const flush = () => { if (list) { out.push(list); list = null; } };
  text.split("\n").forEach((line, i) => {
    const k = `${key}-${i}`;
    const bullet = /^\s*(?:[-*•]|\d+[.)])\s+(.*)$/.exec(line);
    if (bullet) {
      const ordered = /^\s*\d/.test(line);
      if (!list || list.ordered !== ordered) { flush(); list = { ordered, items: [] }; }
      list.items.push(<li key={k}>{inline(bullet[1], k)}</li>);
      return;
    }
    flush();
    if (!line.trim()) return;
    const h = /^#{1,4}\s+(.*)$/.exec(line);
    out.push(h ? <p key={k} className="mt-1 font-extrabold text-ink">{inline(h[1], k)}</p> : <p key={k}>{inline(line, k)}</p>);
  });
  flush();
  return out.map((b, i) => (b.items ? (b.ordered
    ? <ol key={`${key}-l${i}`} className="list-decimal space-y-1 ps-5">{b.items}</ol>
    : <ul key={`${key}-l${i}`} className="list-disc space-y-1 ps-5">{b.items}</ul>) : b));
}

export default function Markdown({ text }) {
  const chunks = text.split(/```(\w*)\n?([\s\S]*?)(?:```|$)/);
  const nodes = [];
  for (let i = 0; i < chunks.length; i += 3) {
    if (chunks[i]) nodes.push(<Fragment key={`t${i}`}>{blocks(chunks[i], `t${i}`)}</Fragment>);
    if (chunks[i + 2] !== undefined) {
      nodes.push(
        <pre key={`c${i}`} dir="ltr" className="overflow-x-auto rounded-xl bg-[#0b1220] p-3 text-start font-mono text-[12px] leading-6 text-slate-200">
          {chunks[i + 1] && <span className="mb-1 block text-[10px] tracking-wide text-slate-500 uppercase">{chunks[i + 1]}</span>}
          <code>{chunks[i + 2].replace(/\n$/, "")}</code>
        </pre>
      );
    }
  }
  return <div className="space-y-2 leading-7">{nodes}</div>;
}
