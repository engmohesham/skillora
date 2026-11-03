// Mock content for phase 1 — replaced by the Laravel API later.

export const stack = ["C++", "Python", "JavaScript", "Data Structures", "Algorithms", "OOP", "Git & GitHub", "SQL", "Problem Solving", "React", "Node.js", "Linux"];

export const tracks = [
  {
    id: "fundamentals", icon: "Sprout", tone: "emerald",
    title: "بادئ من الصفر", lead: "عمرك ما كتبت كود، وعايز بداية صح من غير ما تتوه.",
    badge: "مسار الأساسيات", heading: "من أول سطر كود لحد ما تفكّر زي المبرمج.",
    stat: "3", statLabel: "شهور وتكتب برامج كاملة بنفسك",
    learn: ["أساسيات البرمجة بـ C++‎ خطوة بخطوة", "التفكير المنطقي وحل المشاكل", "البرمجة الكائنية (OOP) بأمثلة عملية", "مشروع تخرّج بيتراجع مع مدرّب"],
    note: "مش محتاج أي خبرة سابقة. لو بتعرف تستخدم الكمبيوتر، تقدر تبدأ النهارده.",
  },
  {
    id: "dsa", icon: "Binary", tone: "brand",
    title: "عايز تقوّي مستواك", lead: "بتكتب كود، ومحتاج طريقة تفكير أقوى.",
    badge: "Data Structures و Algorithms", heading: "تحل مسائل المقابلات بثقة، مش بالحفظ.",
    stat: "+150", statLabel: "مسألة محلولة ومشروحة",
    learn: ["Arrays و Linked Lists و Trees", "Sorting و Searching و Graphs", "Dynamic Programming خطوة بخطوة", "تحضير عملي لمقابلات الشغل"],
    note: "كل مسألة معاها فيديو شرح، وأكتر من طريقة حل، وتحليل للـ complexity.",
  },
  {
    id: "web", icon: "Globe", tone: "violet",
    title: "عايز تبقى Web Developer", lead: "هدفك شغل أو فريلانس، ومحتاج portfolio يتشاف.",
    badge: "مسار Full-Stack", heading: "من أول صفحة HTML لحد ما تنشر موقع حقيقي.",
    stat: "3", statLabel: "مشاريع حقيقية في الـ portfolio",
    learn: ["HTML و CSS و JavaScript", "React وبناء واجهات احترافية", "Node.js و APIs وقواعد البيانات", "نشر المشروع وتجهيز الـ CV"],
    note: "المشاريع بتتراجع بنفس طريقة الشركات: pull requests وتعليقات على الكود.",
  },
  {
    id: "data", icon: "Database", tone: "amber",
    title: "مهتم بالداتا", lead: "Python وتحليل البيانات، وأول خطوة في الـ AI.",
    badge: "مسار Python والبيانات", heading: "تحوّل الأرقام لقرارات واضحة.",
    stat: "12", statLabel: "dataset حقيقية هتشتغل عليها",
    learn: ["Python من الصفر", "Pandas و NumPy", "تمثيل البيانات بالرسوم", "مقدمة في Machine Learning"],
    note: "مناسب لطلاب التجارة والهندسة، ولأي حد شغال على Excel وعايز ينقل لمستوى أعلى.",
  },
  {
    id: "college", icon: "GraduationCap", tone: "rose", wide: true,
    title: "طالب في الكلية", lead: "مواد البرمجة في الكلية بشرح يخليك فاهم بجد.",
    badge: "دعم طلاب الجامعة", heading: "تعدّي مواد البرمجة وإنت فاهم، مش حافظ.",
    stat: "8", statLabel: "مواد جامعية بنغطّيها",
    learn: ["Programming 1 و 2", "Data Structures للكلية", "OOP و Java", "مراجعات قبل الامتحانات"],
    note: "سيشنز مراجعة لايف قبل الميدترم والفاينال، وحلول امتحانات السنين اللي فاتت.",
  },
];

export const courses = [
  { slug: "cpp-fundamentals", title: "أساسيات البرمجة بـ C++‎", glyph: "C++", tone: "brand", level: "مبتدئ", lessons: 48, hours: 22, rating: 4.9, reviews: 312, price: 1200, salePrice: 850, instructor: "م. أحمد سمير", badge: "الأكثر مبيعًا" },
  { slug: "data-structures", title: "Data Structures من الصفر", glyph: "{ }", tone: "violet", level: "متوسط", lessons: 56, hours: 28, rating: 4.8, reviews: 204, price: 1500, salePrice: null, instructor: "م. منة الله خالد", badge: "جديد" },
  { slug: "algorithms", title: "Algorithms و Problem Solving", glyph: "O(n)", tone: "amber", level: "متوسط", lessons: 40, hours: 20, rating: 4.9, reviews: 167, price: 1400, salePrice: 1100, instructor: "م. أحمد سمير" },
  { slug: "python-basics", title: "Python للمبتدئين", glyph: "py", tone: "emerald", level: "مبتدئ", lessons: 36, hours: 15, rating: 4.7, reviews: 389, price: 900, salePrice: 650, instructor: "م. يوسف علي" },
  { slug: "javascript-modern", title: "JavaScript الحديثة", glyph: "JS", tone: "amber", level: "مبتدئ", lessons: 52, hours: 24, rating: 4.8, reviews: 241, price: 1300, salePrice: null, instructor: "م. سارة محمود" },
  { slug: "react-pro", title: "React من الأساس للاحتراف", glyph: "</>", tone: "sky", level: "متقدم", lessons: 60, hours: 31, rating: 4.9, reviews: 158, price: 1800, salePrice: 1400, instructor: "م. سارة محمود", badge: "مشاريع حقيقية" },
];

export const features = [
  { icon: "PlayCircle", tone: "brand", tag: "كله في مكان واحد", title: "مشغّل معمول للتعلّم", text: "الدروس جنبك، وتقدّمك محفوظ لحد الثانية، والتمارين جوه الدرس نفسه. وتكمّل من أي جهاز من نفس النقطة.", big: true },
  { icon: "MessageCircleQuestion", tone: "cyan", tag: "خلال 24 ساعة", title: "كل سؤال ليه رد", text: "مدرّب بيرد على أسئلتك ويراجع كودك في نفس اليوم." },
  { icon: "Code2", tone: "violet", tag: "تطبيق عملي", title: "تمارين ومشاريع", text: "ورا كل درس تمرين بيتصحّح تلقائي، وورا كل وحدة مشروع." },
  { icon: "BadgeCheck", tone: "emerald", tag: "قابلة للتحقق", title: "شهادة ليها قيمة", text: "كل شهادة ليها لينك عام تقدر تحطه في الـ CV و LinkedIn." },
  { icon: "Radio", tone: "rose", tag: "كل أسبوع", title: "سيشنز لايف", text: "لقاء أسبوعي مع المدرّب نحل فيه ونراجع سوا." },
  { icon: "Users", tone: "amber", tag: "مجتمع نشط", title: "مجتمع بيساعدك", text: "جروب للطلاب، ومسابقة Problem Solving كل أسبوع." },
  { icon: "Infinity", tone: "sky", tag: "وصول دائم", title: "الكورس ملكك", text: "مفيش تاريخ انتهاء، وأي تحديث للمحتوى بيوصلك من غير تكلفة.", half: true },
  { icon: "Briefcase", tone: "brand", tag: "بعد ما تخلّص", title: "تجهيز لسوق الشغل", text: "مراجعة الـ CV و LinkedIn، ومقابلات تجريبية مع مهندسين شغالين في السوق.", half: true },
];

export const playerLessons = [
  { t: "مقدمة: البرنامج بيشتغل إزاي", d: "08:12", s: "done" },
  { t: "المتغيرات وأنواع البيانات", d: "14:40", s: "done" },
  { t: "الشروط: if و switch", d: "11:05", s: "now" },
];

export const studentViews = [
  { id: "player", icon: "PlayCircle", tone: "brand", title: "مشغّل الدروس", text: "الفيديو بيظبط جودته على سرعة النت، وبيكمّل من نفس الثانية على أي جهاز.", chips: ["حتى 1080p", "سرعة ×2", "ترجمة"] },
  { id: "practice", icon: "ListChecks", tone: "violet", title: "تمارين تفاعلية", text: "سؤال سريع بعد كل جزء، وتصحيح فوري بيشرحلك غلطتك فين.", chips: ["تصحيح فوري", "شرح الإجابة", "نقاط"] },
  { id: "certificate", icon: "BadgeCheck", tone: "emerald", title: "شهادة موثّقة", text: "شهادة برقم مميز ولينك تحقّق عام، تشاركها على LinkedIn بضغطة.", chips: ["لينك تحقّق", "PDF", "LinkedIn"] },
];

export const steps = [
  { title: "اعمل حسابك", text: "اسمك وإيميلك بس، والموضوع مش هياخد دقيقة.", meta: "دقيقة", ui: "form" },
  { title: "جاوب على 3 أسئلة", text: "مستواك، وهدفك، والوقت المتاح ليك في الأسبوع.", meta: "دقيقة", ui: "chips" },
  { title: "ابدأ أول درس", text: "مسارك بيبقى جاهز، وأول درس مجاني من غير بطاقة.", meta: "على طول", ui: "chart" },
];

export const trust = [
  { icon: "ShieldCheck", title: "استرجاع خلال 7 أيام", text: "لو الكورس مناسبكش، فلوسك بترجع كاملة طالما مخلّصتش أكتر من 20% منه." },
  { icon: "BadgeCheck", title: "شهادة قابلة للتحقق", text: "أي شركة تقدر تتأكد من شهادتك برقمها في ثواني." },
  { icon: "RefreshCw", title: "محتوى بيتحدّث", text: "بنراجع الكورسات كل 6 شهور عشان تفضل مواكبة للسوق." },
  { icon: "Lock", title: "دفع آمن", text: "كارت أو محفظة أو فوري عن طريق بوابات معتمدة، وبيانات الدفع مش بتتخزن عندنا." },
];

export const stats = [
  { value: "+1,200", label: "طالب اتعلّموا معانا" },
  { value: "+40", label: "كورس ومسار" },
  { value: "4.9", label: "متوسط التقييم" },
  { value: "+300", label: "مشروع اتسلّم" },
];

export const testimonials = [
  { name: "ياسمين حسن", role: "طالبة هندسة", text: "أول مرة أفهم الـ pointers بجد. الشرح بالمصري وبأمثلة من الحياة فرق معايا جدًا.", rating: 5 },
  { name: "عمر خالد", role: "Junior Developer", text: "كورس الـ Data Structures هو اللي عدّاني المقابلة. المسائل كانت قريبة جدًا من اللي اتسألتها.", rating: 5 },
  { name: "محمد طارق", role: "فريلانسر", text: "مراجعة المدرّب لكودي خلّتني أكتب كود نضيف، والمشاريع دخلت الـ portfolio على طول.", rating: 5 },
];

export const faqs = [
  { q: "معرفش أي حاجة في البرمجة، أبدأ منين؟", a: "ابدأ بكورس أساسيات البرمجة بـ C++‎. معمول مخصوص للي بيبدأ من الصفر، وأول درس فيه مجاني." },
  { q: "الكورسات أونلاين ولا حضوري؟", a: "أونلاين بالكامل. بتذاكر في الوقت اللي يناسبك، ومعاك سيشن لايف كل أسبوع مع المدرّب." },
  { q: "هاخد شهادة في الآخر؟", a: "أيوه. بعد ما تخلّص الكورس وتسلّم المشروع النهائي، بتاخد شهادة ليها لينك تحقّق عام." },
  { q: "إيه طرق الدفع المتاحة؟", a: "فيزا وماستركارد، والمحافظ الإلكترونية، وفوري، وInstaPay، والتحويل البنكي. وفي العروض بيبقى فيه أكواد خصم." },
  { q: "لو الكورس مناسبنيش؟", a: "تقدر تسترجع فلوسك كاملة خلال 7 أيام، طالما مخلّصتش أكتر من 20% من الكورس." },
  { q: "الكورس ليه مدة وبيخلص؟", a: "لأ. الوصول دائم، وأي تحديث للمحتوى بيوصلك من غير ما تدفع حاجة زيادة." },
];
