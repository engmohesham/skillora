// Skillora ships as a front-end template, so every API call is answered here, in the browser, from the demo
// catalog and a small state object kept in localStorage. The responses have the same shape a real back end
// should return (see documentation → "Connect your API"): swap `api()` in lib/api.js for real fetch calls
// and nothing else has to change.
import catalog from "@/data/demo/catalog.json";
import { demo } from "@/data/demo/settings";

const KEY = "skillora:demo:v1";
const now = () => new Date().toISOString();
const daysAgo = (n) => new Date(Date.now() - n * 864e5).toISOString();
const uid = () => (crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(16).slice(2)}`);

export class DemoError extends Error {
  constructor(status, message, errors = {}) {
    super(message);
    this.status = status;
    this.body = { message, errors };
  }
}

const en = () => typeof document !== "undefined" && document.documentElement.lang === "en";
const say = (ar, english) => (en() ? english : ar);
const invalid = (field, ar, english) => new DemoError(422, say(ar, english), { [field]: [say(ar, english)] });

const courses = () => catalog[en() ? "en" : "ar"].courses;
const course = (slug) => courses().find((c) => c.slug === slug);
const lessonsOf = (c) => c.sections.flatMap((s) => s.lessons);

function seed() {
  const student = { id: 1, ...demo.student, name: say(demo.student.name.ar, demo.student.name.en), roles: ["student"], email_verified: true, created_at: daysAgo(40) };
  const progress = (slug, done) => {
    const c = catalog.ar.courses.find((x) => x.slug === slug);
    return Object.fromEntries(lessonsOf(c).slice(0, done).map((l) => [l.id, { seconds: l.durationSeconds, completed: true, at: daysAgo(done % 5) }]));
  };
  return {
    users: [student],
    session: null,
    enrollments: {
      1: {
        "cpp-fundamentals": { lessons: progress("cpp-fundamentals", 99), at: daysAgo(12) },
        "python-basics": { lessons: progress("python-basics", 5), at: daysAgo(1) },
        "javascript-modern": { lessons: progress("javascript-modern", 2), at: daysAgo(0) },
      },
    },
    certificates: { 1: { "cpp-fundamentals": { code: demo.certificate, issuedAt: daysAgo(3) } } },
    reviews: { 1: { "cpp-fundamentals": { rating: 5, body: say("أول مرة أفهم الـ pointers بجد. الشرح بأمثلة فرق معايا جدًا.", "Pointers finally clicked. The everyday examples made all the difference.") } } },
    orders: [],
    nextUser: 2,
    nextRef: 1,
  };
}

let memory = null;
function load() {
  if (memory) return memory;
  try {
    memory = JSON.parse(localStorage.getItem(KEY)) || seed();
  } catch {
    memory = seed();
  }
  return memory;
}
function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(memory));
  } catch {}
}

/** Wipes the demo state (the demo student, enrollments, orders). Exposed for the docs and the dev console. */
export function resetDemo() {
  memory = seed();
  save();
}

const publicUser = (u) => u && { id: u.id, name: u.name, email: u.email, email_verified: u.email_verified, roles: u.roles, two_factor: false, two_factor_required: false };
const current = (s) => s.users.find((u) => u.id === s.session);
const requireUser = (s) => current(s) ?? (() => { throw new DemoError(401, say("سجّل دخولك الأول.", "Please sign in first.")); })();

function courseSummary(c) {
  return { slug: c.slug, title: c.title, tone: c.tone, glyph: c.glyph };
}

function learnPayload(s, user, c) {
  const mine = s.enrollments[user?.id]?.[c.slug];
  const all = lessonsOf(c);
  const sections = c.sections.map((sec) => ({
    id: sec.id,
    title: sec.title,
    lessons: sec.lessons.map((l) => {
      const p = mine?.lessons[l.id];
      return { id: l.id, title: l.title, minutes: l.minutes, free: l.free, locked: !mine && !l.free, hasVideo: true, seconds: p?.seconds ?? 0, completed: !!p?.completed };
    }),
  }));
  const done = sections.flatMap((x) => x.lessons).filter((l) => l.completed).length;
  const resume = all.find((l) => !mine?.lessons[l.id]?.completed) ?? all[0];
  return {
    course: { ...courseSummary(c), instructor: c.instructor.name },
    enrolled: !!mine,
    progress: { done, total: all.length, percent: Math.round((done / all.length) * 100) },
    resumeLessonId: resume.id,
    heartbeat: 15,
    sections,
  };
}

function quote(s, user, body) {
  const c = course(body.course);
  if (!c) throw invalid("course", "الكورس ده مش موجود.", "This course does not exist.");
  const subtotal = c.salePrice ?? c.price;
  let discount = 0;
  let coupon = null;
  if (body.coupon) {
    const found = demo.coupons[String(body.coupon).trim().toUpperCase()];
    if (!found) throw invalid("coupon", "الكود ده مش موجود.", "This code does not exist.");
    coupon = { code: String(body.coupon).trim().toUpperCase(), ...found };
    discount = Math.min(subtotal, found.type === "percent" ? Math.round((subtotal * found.value) / 100) : found.value);
  }
  return {
    subtotal,
    discount,
    total: subtotal - discount,
    currency: demo.currency,
    coupon,
    enrolled: !!(user && s.enrollments[user.id]?.[c.slug]),
    inReview: user ? (s.orders.find((o) => o.userId === user.id && o.course.slug === c.slug && o.status === "review")?.id ?? null) : null,
    methods: demo.methods,
  };
}

function enroll(s, userId, slug) {
  s.enrollments[userId] ??= {};
  s.enrollments[userId][slug] ??= { lessons: {}, at: now() };
}

function presentOrder(o) {
  const c = course(o.course.slug);
  return { ...o, course: c ? courseSummary(c) : o.course, userId: undefined };
}

function dashboard(s, user) {
  const mine = s.enrollments[user.id] ?? {};
  const list = Object.entries(mine)
    .map(([slug, e]) => {
      const c = course(slug);
      if (!c) return null;
      const all = lessonsOf(c);
      const done = all.filter((l) => e.lessons[l.id]?.completed).length;
      const next = all.find((l) => !e.lessons[l.id]?.completed);
      const last = Object.values(e.lessons).map((l) => l.at).sort().pop() ?? e.at;
      return {
        ...courseSummary(c),
        file: c.file,
        instructor: c.instructor.name,
        level: c.level,
        lessons: all.length,
        done,
        percent: Math.round((done / all.length) * 100),
        next: next ? { id: next.id, title: next.title } : null,
        lastActivity: last,
        certificate: s.certificates[user.id]?.[slug]?.code ?? null,
        review: s.reviews[user.id]?.[slug] ?? null,
      };
    })
    .filter(Boolean)
    .sort((a, b) => b.lastActivity.localeCompare(a.lastActivity));
  const seconds = list.reduce((sum, c) => sum + Object.values(mine[c.slug].lessons).reduce((x, l) => x + (l.seconds || 0), 0), 0);
  const activeDays = new Set(Object.values(mine).flatMap((e) => Object.values(e.lessons).map((l) => l.at.slice(0, 10))));
  const week = Array.from({ length: 7 }, (_, i) => {
    const date = new Date(Date.now() - (6 - i) * 864e5).toISOString().slice(0, 10);
    return { date, active: activeDays.has(date) };
  });
  return {
    user: publicUser(user),
    stats: {
      courses: list.length,
      completedLessons: list.reduce((n, c) => n + c.done, 0),
      hours: Math.round((seconds / 3600) * 10) / 10,
      certificates: Object.keys(s.certificates[user.id] ?? {}).length,
    },
    week,
    courses: list,
  };
}

function certificatesOf(s, user) {
  return Object.entries(s.certificates[user.id] ?? {}).map(([slug, cert]) => ({
    code: cert.code,
    name: user.name,
    course: course(slug)?.title ?? slug,
    courseSlug: slug,
    issuedAt: cert.issuedAt,
  }));
}

/** Looks a certificate up by code across every demo account (the public /certificates/[code] page). */
export function findCertificate(code) {
  const s = load();
  for (const user of s.users) {
    const hit = certificatesOf(s, user).find((c) => c.code.toUpperCase() === String(code).toUpperCase());
    if (hit) return { ...hit, instructor: course(hit.courseSlug)?.instructor.name };
  }
  return null;
}

const ROUTES = [
  ["GET", /^\/auth\/session$/, (s) => ({ data: publicUser(current(s)) ?? null })],
  ["GET", /^\/auth\/me$/, (s) => ({ data: publicUser(requireUser(s)) })],
  [
    "POST",
    /^\/auth\/login$/,
    (s, b) => {
      const user = s.users.find((u) => u.email.toLowerCase() === String(b.email).trim().toLowerCase());
      if (!user || user.password !== b.password) throw invalid("email", "الإيميل أو كلمة السر مش صح.", "These credentials do not match our records.");
      s.session = user.id;
      return { data: publicUser(user) };
    },
  ],
  [
    "POST",
    /^\/auth\/register$/,
    (s, b) => {
      const errors = {};
      if (!b.name?.trim()) errors.name = [say("اكتب اسمك.", "Enter your name.")];
      if (!/^\S+@\S+\.\S+$/.test(b.email ?? "")) errors.email = [say("اكتب إيميل صحيح.", "Enter a valid email.")];
      else if (s.users.some((u) => u.email.toLowerCase() === b.email.toLowerCase())) errors.email = [say("الإيميل ده مستخدم قبل كده.", "This email is already registered.")];
      if ((b.password ?? "").length < 8) errors.password = [say("كلمة السر لازم 8 حروف على الأقل.", "The password must be at least 8 characters.")];
      else if (b.password !== b.password_confirmation) errors.password = [say("كلمتين السر مش زي بعض.", "The passwords do not match.")];
      if (Object.keys(errors).length) throw new DemoError(422, Object.values(errors)[0][0], errors);
      const user = { id: s.nextUser++, name: b.name.trim(), email: b.email.trim(), password: b.password, roles: ["student"], email_verified: true, created_at: now() };
      s.users.push(user);
      s.session = user.id;
      return { data: publicUser(user) };
    },
  ],
  ["POST", /^\/auth\/logout$/, (s) => ((s.session = null), null)],
  ["POST", /^\/auth\/forgot-password$/, () => ({ message: say("لو الإيميل مسجّل عندنا، هيوصلك لينك تغيير كلمة السر.", "If that email is registered, a reset link is on its way.") })],
  ["POST", /^\/auth\/reset-password$/, () => ({ message: say("كلمة السر اتغيرت. سجّل دخولك.", "Your password has been reset. Sign in.") })],
  ["POST", /^\/auth\/email\/resend$/, () => ({ message: say("بعتنالك لينك تأكيد جديد.", "A new verification link has been sent.") })],
  ["POST", /^\/auth\/2fa\/challenge$/, (s) => ({ data: publicUser(current(s)) })],

  ["GET", /^\/me\/dashboard$/, (s) => ({ data: dashboard(s, requireUser(s)) })],
  ["GET", /^\/me\/orders$/, (s) => {
    const user = requireUser(s);
    return { data: s.orders.filter((o) => o.userId === user.id).map(presentOrder).reverse() };
  }],
  ["GET", /^\/me\/certificates$/, (s) => ({ data: certificatesOf(s, requireUser(s)) })],
  [
    "POST",
    /^\/me\/certificates\/([\w-]+)$/,
    (s, b, [slug]) => {
      const user = requireUser(s);
      const d = dashboard(s, user).courses.find((c) => c.slug === slug);
      if (!d || d.percent < 100) throw new DemoError(422, say("خلّص الكورس الأول.", "Finish the course first."));
      s.certificates[user.id] ??= {};
      s.certificates[user.id][slug] ??= { code: `SK-${uid().slice(0, 4).toUpperCase()}-${String(user.id).padStart(2, "0")}`, issuedAt: now() };
      return { data: certificatesOf(s, user).find((c) => c.courseSlug === slug) };
    },
  ],
  [
    "POST",
    /^\/me\/reviews$/,
    (s, b) => {
      const user = requireUser(s);
      if (!(b.rating >= 1 && b.rating <= 5)) throw invalid("rating", "اختار تقييم.", "Pick a rating.");
      s.reviews[user.id] ??= {};
      s.reviews[user.id][b.course] = { rating: b.rating, body: b.body ?? "" };
      return { data: s.reviews[user.id][b.course] };
    },
  ],
  [
    "PATCH",
    /^\/me$/,
    (s, b) => {
      const user = requireUser(s);
      if (!b.name?.trim()) throw invalid("name", "اكتب اسمك.", "Enter your name.");
      user.name = b.name.trim();
      return { data: publicUser(user) };
    },
  ],
  [
    "PUT",
    /^\/me\/password$/,
    (s, b) => {
      const user = requireUser(s);
      if (b.current_password !== user.password) throw invalid("current_password", "كلمة السر الحالية مش صح.", "The current password is incorrect.");
      if ((b.password ?? "").length < 8) throw invalid("password", "كلمة السر لازم 8 حروف على الأقل.", "The password must be at least 8 characters.");
      user.password = b.password;
      return { message: say("كلمة السر اتغيرت.", "Password updated.") };
    },
  ],

  ["POST", /^\/checkout\/quote$/, (s, b) => {
    const user = requireUser(s);
    return { data: quote(s, user, b) };
  }],
  [
    "POST",
    /^\/checkout$/,
    (s, b) => {
      const user = requireUser(s);
      const q = quote(s, user, b);
      if (q.enrolled) throw new DemoError(409, say("إنت مشترك في الكورس ده بالفعل.", "You are already enrolled."));
      const manual = b.method === "transfer";
      const order = {
        id: uid(),
        ref: `SK-${String(s.nextRef++).padStart(5, "0")}`,
        gateway: q.total === 0 ? "free" : b.method,
        status: q.total === 0 || !manual ? "paid" : "pending",
        subtotal: q.subtotal,
        discount: q.discount,
        total: q.total,
        currency: q.currency,
        coupon: q.coupon?.code ?? null,
        paidAt: q.total === 0 || !manual ? now() : null,
        expiresAt: manual ? new Date(Date.now() + 48 * 36e5).toISOString() : null,
        manual,
        payer: null,
        submittedAt: null,
        rejectReason: null,
        createdAt: now(),
        course: { slug: b.course },
        userId: user.id,
      };
      s.orders.push(order);
      if (order.status === "paid") enroll(s, user.id, b.course);
      return { data: { order: presentOrder(order), checkoutUrl: null } };
    },
  ],
  [
    "GET",
    /^\/orders\/([\w-]+)$/,
    (s, b, [id]) => {
      const user = requireUser(s);
      const order = s.orders.find((o) => o.id === id && o.userId === user.id);
      if (!order) throw new DemoError(404, say("الطلب ده مش موجود.", "Order not found."));
      // The demo "reviews" a transfer a few seconds after the receipt is uploaded.
      if (order.status === "review" && Date.now() - Date.parse(order.submittedAt) > 6000) {
        Object.assign(order, { status: "paid", paidAt: now() });
        enroll(s, user.id, order.course.slug);
      }
      return { data: presentOrder(order), transfer: order.status === "pending" && order.manual ? demo.transfer : null };
    },
  ],
  [
    "POST",
    /^\/orders\/([\w-]+)\/proof$/,
    (s, b, [id]) => {
      const user = requireUser(s);
      const order = s.orders.find((o) => o.id === id && o.userId === user.id);
      if (!order) throw new DemoError(404, say("الطلب ده مش موجود.", "Order not found."));
      Object.assign(order, { status: "review", submittedAt: now(), payer: { name: b.name, account: b.account } });
      return { data: presentOrder(order) };
    },
  ],

  [
    "GET",
    /^\/learn\/([\w-]+)$/,
    (s, b, [slug]) => {
      const c = course(slug);
      if (!c) throw new DemoError(404, say("الكورس ده مش موجود.", "Course not found."));
      return { data: learnPayload(s, current(s), c) };
    },
  ],
  [
    "POST",
    /^\/learn\/lessons\/(\d+)\/complete$/,
    (s, b, [id]) => {
      const user = requireUser(s);
      const c = courses().find((x) => lessonsOf(x).some((l) => l.id === Number(id)));
      const e = s.enrollments[user.id]?.[c?.slug];
      if (!e) throw new DemoError(403, say("اشترك في الكورس الأول.", "Enroll in the course first."));
      e.lessons[id] = { ...e.lessons[id], seconds: e.lessons[id]?.seconds ?? 0, completed: true, at: now() };
      return { data: { seconds: e.lessons[id].seconds, completed: true } };
    },
  ],
  [
    "POST",
    /^\/learn\/heartbeat$/,
    (s, b) => {
      const user = requireUser(s);
      const c = courses().find((x) => lessonsOf(x).some((l) => l.id === Number(b.lesson)));
      const e = s.enrollments[user.id]?.[c?.slug];
      if (!e) return { data: { seconds: b.seconds, completed: false } };
      const lesson = lessonsOf(c).find((l) => l.id === Number(b.lesson));
      const prev = e.lessons[b.lesson] ?? {};
      const completed = prev.completed || b.seconds >= (b.duration ?? lesson.durationSeconds) * 0.9;
      e.lessons[b.lesson] = { seconds: Math.max(prev.seconds ?? 0, b.seconds), completed, at: now() };
      return { data: { seconds: e.lessons[b.lesson].seconds, completed } };
    },
  ],

  ["POST", /^\/contact$/, (s) => ({ message: say("رسالتك وصلت. هنرد عليك خلال يوم عمل.", "Message received. We will reply within one business day."), ref: `SK-${String(s.nextRef++).padStart(5, "0")}` })],
  ["POST", /^\/ai\/leads$/, (s, b) => {
    if (!b.name?.trim()) throw invalid("name", "اكتب اسمك.", "Enter your name.");
    if (!/^01[0125]\d{8}$/.test(String(b.phone ?? "").replace(/\D/g, ""))) throw invalid("phone", "اكتب رقم موبايل صحيح.", "Enter a valid mobile number.");
    return { data: { token: uid() } };
  }],
  ["GET", /^\/ai\/conversations\/([\w-]+)$/, async (s, b, [id]) => {
    const { conversation } = await import("@/lib/assistantDemo");
    const msgs = conversation(id);
    if (!msgs) throw new DemoError(404, "Not found");
    return { data: msgs };
  }],
  ["POST", /^\/ai\/messages\/([\w-]+)\/rate$/, () => null],
  ["POST", /^\/newsletter$/, () => ({ message: say("اشتركت في النشرة.", "You are subscribed.") })],
];

/** Answers one API call. Resolves with the JSON body, or throws a DemoError with `status` and `body`. */
export async function handle(method, path, body = {}) {
  await new Promise((r) => setTimeout(r, demo.latency));
  const s = load();
  const clean = path.split("?")[0];
  for (const [m, re, fn] of ROUTES) {
    const match = m === method && re.exec(clean);
    if (!match) continue;
    const res = await fn(s, body ?? {}, match.slice(1));
    save();
    return res;
  }
  throw new DemoError(404, `No demo handler for ${method} ${clean}`);
}
