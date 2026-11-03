import catalog from "@/data/demo/catalog.json";

const KEY = "skillora:assistant";
const has = (q, words) => words.some((w) => q.includes(w));
const money = (n, en) => `${Number(n).toLocaleString("en-US")} ${en ? "EGP" : "ج.م"}`;

export function reply(message, locale, courseSlug) {
  const en = locale === "en";
  const q = message.toLowerCase();
  const { courses } = catalog[en ? "en" : "ar"];
  const here = courses.find((c) => c.slug === courseSlug);
  const list = (items) => items.map((c) => `- **${c.title}** — ${c.level}, ${c.lessons} ${en ? "lessons" : "درس"}, ${money(c.salePrice ?? c.price, en)}`).join("\n");

  if (here && has(q, ["this course", "الكورس ده", "about", "عن"])) {
    return en
      ? `**${here.title}** — ${here.summary}\n\nYou will:\n${here.learn.slice(0, 4).map((x) => `- ${x}`).join("\n")}`
      : `**${here.title}**: ${here.summary}\n\nهتتعلم:\n${here.learn.slice(0, 4).map((x) => `- ${x}`).join("\n")}`;
  }
  if (has(q, ["price", "cost", "سعر", "بكام", "تكلفة", "discount", "خصم", "coupon", "كوبون"])) {
    return en ? `Current prices:\n${list(courses)}\n\nTry the code **SAVE20** at checkout for 20% off.` : `الأسعار دلوقتي:\n${list(courses)}\n\nجرّب كود **SAVE20** في الدفع وخد خصم 20%.`;
  }
  if (has(q, ["start", "begin", "beginner", "ابدأ", "مبتدئ", "أبدأ", "منين"])) {
    const first = courses.filter((c) => c.levelKey === "beginner" || c.level === "مبتدئ").slice(0, 3);
    return en ? `Start here:\n${list(first)}\n\nNot sure? Take the 4-question **Path Finder** from the menu.` : `ابدأ من هنا:\n${list(first)}\n\nمش متأكد؟ جرّب اختبار **حدد مسارك** (4 أسئلة) من القائمة.`;
  }
  if (has(q, ["certificate", "شهادة"])) {
    return en ? "Finish every lesson of a course and claim your certificate from the dashboard. Each one has a public link anyone can verify." : "خلّص كل دروس الكورس واطلب الشهادة من لوحة التحكم. كل شهادة ليها لينك يقدر أي حد يتأكد منه.";
  }
  if (has(q, ["refund", "استرداد", "فلوسي"])) {
    return en ? "Full refund within 14 days if you have watched less than 30% of the course. Details are on the refund policy page." : "تقدر تسترد فلوسك كاملة خلال 14 يوم لو اتفرجت على أقل من 30% من الكورس. التفاصيل في صفحة سياسة الاسترداد.";
  }
  return en
    ? `I'm the Skillora demo assistant. Ask me about **courses**, **prices**, **where to start** or **certificates**.\n\nCourses right now:\n${list(courses.slice(0, 3))}`
    : `أنا مساعد Skillora التجريبي. اسألني عن **الكورسات** أو **الأسعار** أو **أبدأ منين** أو **الشهادات**.\n\nكورسات متاحة:\n${list(courses.slice(0, 3))}`;
}

const read = () => {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || {};
  } catch {
    return {};
  }
};

export function remember(conversation, question, answer, id) {
  const all = read();
  all[conversation] = [...(all[conversation] ?? []), { id: `u${Date.now()}`, role: "user", content: question }, { id, role: "assistant", content: answer }];
  try {
    localStorage.setItem(KEY, JSON.stringify(all));
  } catch {}
}

export const conversation = (id) => read()[id] ?? null;
