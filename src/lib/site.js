export const site = {
  name: "Skillora Academy",
  nameAr: "سكيلورا أكاديمي",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://skillora.dev").replace(/\/$/, ""),
  title: "Skillora Academy — اتعلم البرمجة صح، من الأساس للاحتراف",
  description:
    "كورسات برمجة عملية بالعربي المصري: أساسيات البرمجة بـ C++، و Data Structures، و Algorithms، وتطوير الويب. مشاريع حقيقية، ومتابعة مع مدرّب، وشهادة قابلة للتحقق.",
  locale: "ar_EG",
  instagram: "https://www.instagram.com/skillora.academy/",
};

export const nav = [
  { href: "/courses", key: "courses" },
  { href: "/#tracks", key: "tracks" },
  { href: "/instructors", key: "instructors" },
  { href: "/pricing", key: "pricing" },
  { href: "/blog", key: "blog" },
];

// The "Pages" mega menu: every page the template ships, grouped like a real site map.
export const pagesMenu = [
  {
    key: "company",
    items: [
      { href: "/about", key: "about" },
      { href: "/instructors", key: "instructors" },
      { href: "/teach", key: "teach" },
      { href: "/pricing", key: "pricing" },
      { href: "/testimonials", key: "testimonials" },
      { href: "/blog", key: "blog" },
    ],
  },
  {
    key: "support",
    items: [
      { href: "/contact", key: "contact" },
      { href: "/faq", key: "faq" },
      { href: "/certificates", key: "verify" },
      { href: "/refund-policy", key: "refund" },
      { href: "/privacy", key: "privacy" },
      { href: "/terms", key: "terms" },
      { href: "/elements", key: "elements" },
    ],
  },
  {
    key: "account",
    items: [
      { href: "/dashboard", key: "dashboard" },
      { href: "/dashboard/orders", key: "orders" },
      { href: "/auth/login", key: "login" },
      { href: "/auth/register", key: "register" },
      { href: "/auth/forgot-password", key: "forgot" },
      { href: "/coming-soon", key: "comingSoon" },
      { href: "/maintenance", key: "maintenance" },
      { href: "/this-page-does-not-exist", key: "notFound" },
    ],
  },
];
