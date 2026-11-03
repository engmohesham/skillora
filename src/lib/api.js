const API = process.env.NEXT_PUBLIC_API_URL || "";

const en = () => typeof document !== "undefined" && document.documentElement.lang === "en";
export const lang = () => (en() ? "en" : "ar");
export const netMsg = {
  generic: () => (en() ? "Something went wrong. Try again." : "حصلت مشكلة. جرّب تاني."),
  offline: () => (en() ? "We can't reach the server. Check your connection and try again." : "مش قادرين نوصل للسيرفر. اتأكد من النت وجرّب تاني."),
};

export class ApiError extends Error {
  constructor(status, body) {
    super(body?.message || netMsg.generic());
    this.status = status;
    this.errors = body?.errors || {};
  }
}

export async function csrfHeaders() {
  return {};
}

export const API_URL = API;
// The demo has no PDF service: certificates open their own page, which prints cleanly.
export const certificatePdf = (code, locale) => `${locale === "en" ? "/en" : ""}/certificates/${encodeURIComponent(code)}?print=1`;

export async function api(path, { method = "GET", body } = {}) {
  const { handle, DemoError } = await import("@/lib/demo");
  try {
    return await handle(method, path, body);
  } catch (e) {
    if (e instanceof DemoError) throw new ApiError(e.status, e.body);
    throw e;
  }
}

// Builds the file in the browser (invoices are simple HTML documents in the demo) and saves it.
export async function download(path, filename) {
  const id = path.split("/")[2];
  const r = await api(`/orders/${id}`);
  const o = r.data;
  const html = `<!doctype html><meta charset="utf-8"><title>${o.ref}</title><body style="font-family:system-ui;max-width:640px;margin:40px auto">
<h1>Skillora — Invoice ${o.ref}</h1><p>${new Date(o.createdAt).toLocaleString()}</p>
<table style="width:100%;border-collapse:collapse"><tr><td>${o.course.title}</td><td style="text-align:end">${o.subtotal} ${o.currency}</td></tr>
${o.discount ? `<tr><td>Discount ${o.coupon ?? ""}</td><td style="text-align:end">-${o.discount} ${o.currency}</td></tr>` : ""}
<tr><th style="text-align:start;border-top:1px solid #ccc">Total</th><th style="text-align:end;border-top:1px solid #ccc">${o.total} ${o.currency}</th></tr></table></body>`;
  const url = URL.createObjectURL(new Blob([html], { type: "text/html" }));
  Object.assign(document.createElement("a"), { href: url, download: filename.replace(/\.pdf$/, ".html") }).click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

// Only same-site relative paths, so ?next= can't be abused as an open redirect.
export const safeNext = (next) => (typeof next === "string" && /^\/(?![/\\])/.test(next) ? next : "/");
