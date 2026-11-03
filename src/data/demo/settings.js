// Everything the in-browser demo back end (src/lib/demo.js) needs. Edit freely.
export const demo = {
  // Signs in on /auth/login. Shown on the login page while `showLogin` is true.
  student: { name: { ar: "ياسمين حسن", en: "Yasmine Hassan" }, email: "student@skillora.dev", password: "skillora123" },
  showLogin: true,
  certificate: "SK-7F3K-92",
  currency: "EGP",
  // Fake network delay, so loading states are visible in the demo.
  latency: 350,
  // Gateways shown at checkout; "transfer" opens the manual transfer + receipt flow.
  methods: ["paymob", "kashier", "fawry", "transfer"],
  coupons: {
    SAVE20: { type: "percent", value: 20 },
    FREE100: { type: "percent", value: 100 },
  },
  transfer: {
    methods: [
      { id: "instapay", address: "skillora@instapay", phone: "01000000000", name: "Skillora Academy", link: "https://ipn.eg/" },
      { id: "wallet", phone: "01000000000", name: "Skillora Academy" },
      { id: "bank", bank: "Demo Bank", name: "Skillora Academy", account: "0000 1234 5678", iban: "EG00 0000 0000 0000 1234 5678 900" },
    ],
    note: "",
  },
  // Every lesson plays this file in the demo player. Point it at your own MP4 (or swap the player for your video host).
  video: "/media/demo-lesson.mp4",
};
