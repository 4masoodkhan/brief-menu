window.BRAND = {
  name: "BRIEF",
  langs: ["ar", "en"],
  defaultLang: "ar",
  baseLang: "ar",
  currency: { ar: "ر.س", en: "SAR", symbol: "sar", decimals: 2 },
  colors: { bg: "#f6f1e8", fg: "#173f38", ink: "#173f38", muted: "#75695a", accent: "#1b5047", accent2: "#eadfce", line: "rgba(27,80,71,.12)" },
  fonts: {},
  fontFace: [
    { family: "Cairo", file: "Cairo-Regular.ttf", weight: 400, role: "both" },
    { family: "Cairo", file: "Cairo-SemiBold.ttf", weight: 600 },
    { family: "Cairo", file: "Cairo-Bold.ttf", weight: 700 },
    { family: "Cairo", file: "Cairo-ExtraBold.ttf", weight: 800 }
  ],

  contact: {
    instagram: "brief_sa",
    tiktok: "brief_sa",
    phone: "+966 55 468 5935",
    address: { ar: "شارع محمد بن عبدالوهاب، حي طيبة، الدمام 32275", en: "Muhammad Ibn Abdulwahhab St, Taybah, Dammam 32275" },
    mapsUrl: "https://maps.google.com/?cid=8922770313207312782",
    rating: { score: "4.4", count: 298 },
    hours: {
      ar: [["السبت – الخميس", "4:00 ص – 2:00 ص"], ["الجمعة", "12:00 م – 2:00 ص"]],
      en: [["Sat – Thu", "4:00 AM – 2:00 AM"], ["Fri", "12:00 PM – 2:00 AM"]]
    }
  },

  menu: {
    "drinks": [
      ["قهوة اليوم كبير", 7.75, "Today's Coffee · Large", "coffee.webp", { ar: "حار أو بارد", en: "Hot or cold" }, "5-7"],
      ["قهوة اليوم صغير", 5.75, "Today's Coffee · Small", "coffee.webp", { ar: "حار أو بارد", en: "Hot or cold" }, "5-7"],
      ["V60", 10, "V60", "v60.webp", { ar: "قهوة مقطّرة", en: "Pour-over coffee" }, 7],
      ["كركديه", 7.75, "Hibiscus", "hibiscus.webp", null, 80],
      ["بوكس القهوة", 30, "Coffee Box", "coffee-box.webp"],
      ["ماء", 1, "Water", "water.webp", null, 0]
    ],
    "croissant": [
      ["كرواسون زعتر", 7.75, "Zaatar Croissant", "zaatar.webp", null, 280],
      ["كرواسون جبن عكاوي", 7.75, "Akkawi Cheese Croissant", "akkawi.webp", null, 370],
      ["كرواسون لبنة زعتر", 7.75, "Labneh Zaatar Croissant", "labneh-zaatar.webp", null, 310],
      ["كرواسون لوز", 7.75, "Almond Croissant", "almond.webp", null, 300]
    ],
    "danish": [
      ["دانيش طحينية وقشطة", 7.75, "Tahini & Cream Danish", "tahini-cream.webp", null, 330],
      ["دانيش جبن وعسل", 7.75, "Cheese & Honey Danish", "cheese-honey.webp", null, 350],
      ["دانيش تشيز كيك", 7.75, "Cheesecake Danish", "cheesecake-danish.webp", null, 350]
    ],
    "desserts": [
      ["بانز التوت", 9.75, "Blueberry Buns", "berry-bun.webp", null, 330],
      ["بانز الكراميل", 9.75, "Caramel Buns", "caramel-bun.webp", null, 330],
      ["كلاسيك كوكيز", 5.75, "Classic Cookies", "classic-cookie.webp", null, 225],
      ["دبل شوكليت كوكيز", 5.75, "Double Chocolate Cookies", "double-choc.webp", null, 225],
      ["ماجيك بار", 5.75, "Magic Bar", "magic-bar.webp", null, 90]
    ]
  },

  qr: {
    theme: "clean",
    feedback: {},
    defaultView: "list",
    hideCount: true,
    imgDir: "sq/", thumbDir: "sq/t/",
    cover: "cover.webp",
    coverRatio: "861/873",
    logo: "logo.webp",
    title: { ar: "بريف", en: "BRIEF" },
    subtitle: { ar: "قهوة ومخبوزات · الدمام، حي طيبة", en: "Coffee & Bakery · Taybah, Dammam" },
    note: { ar: "تصميم تجريبي غير رسمي", en: "Unofficial concept design" },
    cats: [
      { ar: "المشروبات", en: "Drinks", from: ["drinks"], icon: "v60.webp" },
      { ar: "الكرواسون", en: "Croissants", from: ["croissant"], icon: "akkawi.webp" },
      { ar: "الدانيش", en: "Danish", from: ["danish"], icon: "cheesecake-danish.webp" },
      { ar: "الحلى", en: "Desserts", from: ["desserts"], icon: "berry-bun.webp" }
    ]
  },
  footerNote: "Konsept çalışma — markayla resmi bağlantısı yoktur."
};
