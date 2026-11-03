// Mock catalog for phase 3 — replaced by the Laravel API later.
import { courses as baseCourses, tracks as baseTracks } from "./home";

export const instructors = [
  { slug: "ahmed-samir", name: "م. أحمد سمير", title: "Senior Software Engineer", tone: "brand", years: 10, students: 2100, rating: 4.9,
    bio: "10 سنين في تطوير الأنظمة بـ C++ والـ backend في شركات ناشئة وعالمية. بيحب يبسّط الأساسيات لحد ما تبان سهلة، وشرح لأكتر من 2,000 طالب.",
    skills: ["C++", "Algorithms", "System Design", "Linux"] },
  { slug: "menna-khaled", name: "م. منة الله خالد", title: "Competitive Programmer · ICPC Finalist", tone: "violet", years: 6, students: 900, rating: 4.8,
    bio: "وصلت لنهائيات ICPC، ومتخصصة في Data Structures والـ Algorithms. بتدرّب الطلاب على التفكير في المسائل مش حفظ الحلول.",
    skills: ["Data Structures", "Problem Solving", "C++", "Python"] },
  { slug: "sara-mahmoud", name: "م. سارة محمود", title: "Frontend Lead", tone: "cyan", years: 8, students: 1300, rating: 4.9,
    bio: "بتبني واجهات لمنتجات في مصر والخليج من 8 سنين. بتركّز على الكود النضيف والمشاريع اللي تتحط في الـ portfolio.",
    skills: ["JavaScript", "React", "TypeScript", "UI Engineering"] },
  { slug: "youssef-ali", name: "م. يوسف علي", title: "Data Engineer", tone: "emerald", years: 7, students: 1100, rating: 4.7,
    bio: "شغال في هندسة البيانات وبناء الـ pipelines. بيعلّم Python للمبتدئين بأمثلة من شغل حقيقي.",
    skills: ["Python", "SQL", "Pandas", "Data Pipelines"] },
];

const byName = Object.fromEntries(instructors.map((i) => [i.name, i.slug]));

const details = {
  "cpp-fundamentals": {
    file: "main.cpp", students: 412, updated: "أكتوبر 2026", track: "fundamentals",
    summary: "أول كورس ليك في البرمجة. هتفهم البرنامج بيشتغل إزاي من جوه، وتكتب برامج حقيقية بـ C++ من أول أسبوع.",
    learn: ["تكتب برامج كاملة بـ C++ من الصفر", "تفهم المتغيرات والشروط والـ loops بجد", "تقسّم مشكلة كبيرة لخطوات صغيرة", "تستخدم الـ functions والـ arrays صح", "تفهم الـ pointers والذاكرة من غير خوف", "تبني مشروع صغير تتراجع عليه"],
    requirements: ["كمبيوتر أو لابتوب (أي مواصفات)", "مش محتاج أي خبرة برمجة قبل كده"],
    sections: [
      ["البداية", ["البرنامج بيشتغل إزاي", "تجهيز بيئة العمل", "أول برنامج ليك"]],
      ["الأساسيات", ["المتغيرات وأنواع البيانات", "العمليات الحسابية", "الإدخال والإخراج"]],
      ["التحكم في البرنامج", ["الشروط: if و switch", "الـ Loops", "تمارين على الشروط والتكرار"]],
      ["الـ Functions والـ Arrays", ["الـ Functions", "الـ Arrays", "الـ Strings"]],
      ["الذاكرة", ["الـ Pointers", "الـ References", "الذاكرة الديناميكية"]],
      ["المشروع النهائي", ["تخطيط المشروع", "التنفيذ", "المراجعة مع المدرّب"]],
    ],
  },
  "data-structures": {
    file: "linked_list.cpp", students: 268, updated: "سبتمبر 2026", track: "dsa",
    summary: "هياكل البيانات بالشرح والرسم والكود. هتعرف إمتى تستخدم كل هيكل وليه، وتحل مسائل المقابلات بثقة.",
    learn: ["تفهم الـ complexity وتقيس كفاءة الكود", "تبني Linked Lists و Stacks و Queues بنفسك", "تشتغل على Trees و Heaps", "تستخدم Hash Tables صح", "تختار الهيكل المناسب لكل مسألة", "تحل أكتر من 80 مسألة متدرّجة"],
    requirements: ["أساسيات أي لغة برمجة", "يفضّل كورس الأساسيات أو ما يعادله"],
    sections: [
      ["مقدمة", ["ليه Data Structures", "Big O بالأمثلة", "تحليل الكود"]],
      ["الهياكل الخطية", ["Arrays بعمق", "Linked Lists", "Stacks و Queues"]],
      ["الـ Hashing", ["Hash Tables", "التعامل مع الـ collisions", "مسائل تطبيقية"]],
      ["الأشجار", ["Binary Trees", "Binary Search Trees", "Heaps"]],
      ["الـ Graphs", ["تمثيل الـ Graph", "BFS و DFS", "مسائل مقابلات"]],
    ],
  },
  algorithms: {
    file: "binary_search.py", students: 196, updated: "أكتوبر 2026", track: "dsa",
    summary: "طرق التفكير في حل المسائل: من الـ sorting لحد الـ Dynamic Programming، بأسلوب بيخليك تفهم مش تحفظ.",
    learn: ["تطبّق Sorting و Searching بأكتر من طريقة", "تستخدم Two Pointers و Sliding Window", "تفهم الـ Recursion والـ Backtracking", "تحل مسائل Dynamic Programming", "تحلل حلك وتحسّنه", "تتعامل مع مسائل المقابلات بخطة"],
    requirements: ["كورس Data Structures أو معرفة مكافئة"],
    sections: [
      ["التفكير في المسألة", ["قراءة المسألة صح", "الحل الأولي ثم التحسين", "Edge cases"]],
      ["البحث والترتيب", ["Binary Search", "Sorting Algorithms", "مسائل تطبيقية"]],
      ["تقنيات شائعة", ["Two Pointers", "Sliding Window", "Prefix Sums"]],
      ["الـ Recursion", ["Recursion", "Backtracking", "Divide and Conquer"]],
      ["Dynamic Programming", ["المفهوم خطوة بخطوة", "مسائل كلاسيكية", "مسائل مقابلات"]],
    ],
  },
  "python-basics": {
    file: "hello.py", students: 351, updated: "أغسطس 2026", track: "data",
    summary: "Python من الصفر بأمثلة عملية من الشغل والحياة. مناسب جدًا كأول لغة، أو كبداية لطريق الداتا.",
    learn: ["تكتب برامج Python نضيفة", "تتعامل مع الملفات والبيانات", "تستخدم الـ lists والـ dictionaries", "تكتب functions قابلة لإعادة الاستخدام", "تعمل automation لمهام متكررة", "تجهز نفسك لمسار الداتا"],
    requirements: ["كمبيوتر أو لابتوب", "مش محتاج أي خبرة سابقة"],
    sections: [
      ["البداية", ["تجهيز Python", "أول برنامج", "المتغيرات"]],
      ["الأساسيات", ["الشروط", "الـ Loops", "الـ Functions"]],
      ["هياكل البيانات", ["Lists و Tuples", "Dictionaries و Sets", "تمارين"]],
      ["تطبيقات", ["التعامل مع الملفات", "Automation بسيط", "مشروع صغير"]],
    ],
  },
  "javascript-modern": {
    file: "app.js", students: 241, updated: "سبتمبر 2026", track: "web",
    summary: "JavaScript بالطريقة الحديثة: من الأساسيات لحد الـ async والتعامل مع الـ APIs. الأساس اللي هتبني عليه أي framework.",
    learn: ["تفهم JavaScript من الأساس", "تتعامل مع الـ DOM والأحداث", "تكتب كود async بثقة", "تتعامل مع الـ APIs و fetch", "تستخدم ES6+ صح", "تبني تطبيق تفاعلي كامل"],
    requirements: ["أساسيات HTML و CSS"],
    sections: [
      ["الأساسيات", ["المتغيرات والأنواع", "الشروط والـ loops", "الـ Functions"]],
      ["الـ Objects والـ Arrays", ["Objects", "Array methods", "Destructuring"]],
      ["المتصفح", ["الـ DOM", "الأحداث", "التخزين في المتصفح"]],
      ["الـ Async", ["Promises", "async و await", "fetch والـ APIs"]],
      ["المشروع", ["تخطيط التطبيق", "التنفيذ", "النشر"]],
    ],
  },
  "react-pro": {
    file: "App.jsx", students: 143, updated: "أكتوبر 2026", track: "web",
    summary: "React من أول component لحد تطبيق كامل جاهز للنشر، مع 3 مشاريع بتتراجع زي الشغل الحقيقي بالظبط.",
    learn: ["تبني واجهات بـ components نضيفة", "تدير الـ state صح", "تستخدم الـ hooks بثقة", "تتعامل مع الـ routing والـ forms", "تحسّن أداء التطبيق", "تنشر 3 مشاريع للـ portfolio"],
    requirements: ["JavaScript الحديثة", "أساسيات HTML و CSS"],
    sections: [
      ["البداية", ["ليه React", "أول component", "JSX"]],
      ["الـ State", ["useState", "الـ Props", "رفع الـ state"]],
      ["الـ Hooks", ["useEffect", "Custom hooks", "useMemo و useCallback"]],
      ["التطبيق الكامل", ["Routing", "Forms", "التعامل مع الـ APIs"]],
      ["الاحتراف", ["الأداء", "الـ Testing", "النشر"]],
      ["المشاريع", ["مشروع 1", "مشروع 2", "المشروع النهائي"]],
    ],
  },
};

export const courses = baseCourses.map((c) => {
  const d = details[c.slug];
  const perLesson = Math.round((c.hours * 60) / c.lessons);
  return {
    ...c,
    ...d,
    instructorSlug: byName[c.instructor],
    sections: d.sections.map(([title, items], si) => ({
      title,
      lessons: items.map((t, li) => ({ t, min: perLesson + ((si + li) % 4) * 2, free: si === 0 && li === 0 })),
    })),
  };
});

export const levels = ["مبتدئ", "متوسط", "متقدم"];

export const getCourse = (slug) => courses.find((c) => c.slug === slug);
export const getInstructor = (slug) => instructors.find((i) => i.slug === slug);
export const coursesBy = (instructorSlug) => courses.filter((c) => c.instructorSlug === instructorSlug);

export const tracks = baseTracks.map((t) => ({ ...t, courses: courses.filter((c) => c.track === t.id) }));
export const getTrack = (id) => tracks.find((t) => t.id === id);

export const posts = [
  {
    slug: "start-programming-from-zero", title: "إزاي تبدأ تتعلم البرمجة من الصفر في 2026", category: "للمبتدئين", date: "2026-10-20", read: 7, tone: "emerald",
    excerpt: "خطة عملية لأول 90 يوم: تبدأ بلغة إيه، وتذاكر إزاي، وتعرف منين إنك ماشي صح.",
    body: [
      ["h2", "ابدأ بالأساس مش باللغة"],
      ["p", "أغلب الناس بتضيّع أول شهرين في سؤال: أتعلم لغة إيه؟ الحقيقة إن الأهم هو إنك تفهم البرمجة نفسها: المتغيرات، والشروط، والتكرار، وتقسيم المشكلة. ده هيفضل معاك في أي لغة."],
      ["h2", "خطة أول 90 يوم"],
      ["ul", ["الشهر الأول: الأساسيات بلغة واحدة وتمرين يومي.", "الشهر التاني: Functions و Arrays ومسائل بسيطة.", "الشهر التالت: مشروع صغير كامل تراجعه مع حد أشطر منك."]],
      ["h2", "إزاي تعرف إنك ماشي صح"],
      ["p", "لو بتقدر تحل مسألة جديدة لوحدك، حتى لو بطيء، يبقى إنت ماشي صح. السرعة بتيجي بالتمرين، والفهم هو اللي بيفرق."],
    ],
  },
  {
    slug: "array-vs-linked-list", title: "الفرق بين Array و Linked List بأمثلة من الحياة", category: "Data Structures", date: "2026-10-12", read: 6, tone: "violet",
    excerpt: "إمتى تستخدم كل واحد فيهم، وليه السؤال ده بيتسأل في كل مقابلة شغل تقريبًا.",
    body: [
      ["h2", "الـ Array: صف كراسي متثبّت"],
      ["p", "تخيّل صف كراسي في سينما. توصل لأي كرسي برقمه على طول، بس لو عايز تزوّد كرسي في النص لازم تزحزح كل اللي بعده. ده بالظبط الـ Array: الوصول سريع O(1) والإضافة في النص بطيئة O(n)."],
      ["h2", "الـ Linked List: قطر عربيات"],
      ["p", "كل عربية ماسكة في اللي بعدها. تزوّد عربية في أي مكان بسهولة، بس عشان توصل للعربية العاشرة لازم تعدّي على التسعة اللي قبلها."],
      ["ul", ["محتاج وصول سريع بالترتيب؟ Array.", "بتضيف وتشيل كتير في النص؟ Linked List.", "مش متأكد؟ ابدأ بـ Array، أغلب الحالات العملية بتكون مناسبة ليه."]],
    ],
  },
  {
    slug: "10-problems-before-interview", title: "10 مسائل Problem Solving لازم تحلها قبل أي مقابلة", category: "مقابلات الشغل", date: "2026-10-01", read: 9, tone: "brand",
    excerpt: "المسائل اللي بتتكرر بأشكال مختلفة في مقابلات الشركات، ومعاها الفكرة اللي بتحلها.",
    body: [
      ["h2", "ليه المسائل دي بالذات"],
      ["p", "المقابلات مش بتختبر حفظك لحلول، بتختبر قدرتك تتعرّف على النمط. المسائل دي بتغطّي أشهر الأنماط: Two Pointers، و Sliding Window، و Hashing، والـ Recursion."],
      ["ul", ["Two Sum", "Valid Parentheses", "Merge Intervals", "Longest Substring Without Repeating", "Binary Search", "Reverse Linked List", "Level Order Traversal", "Climbing Stairs", "Number of Islands", "Top K Frequent Elements"]],
      ["h2", "إزاي تذاكرهم"],
      ["p", "حل كل مسألة بنفسك الأول لمدة 30 دقيقة، وبعدها شوف الحل، وبعد 3 أيام حلها تاني من غير ما تبص."],
    ],
  },
];

export const getPost = (slug) => posts.find((p) => p.slug === slug);
