/* =========================================================
   FoliOpus Premium — Template Data
   Edit this file to customize the entire portfolio.
   ========================================================= */
window.PORTFOLIO_DATA = {
  meta: {
    title: "Alexander Ren — Senior Product Designer & Engineer",
    description: "Portfolio premium Alexander Ren. Senior product designer & engineer dengan fokus pada produk SaaS, fintech, dan sistem desain skala enterprise."
  },
  profile: {
    name: "Alexander Ren",
    initial: "A",
    location: "Jakarta · Remote worldwide",
    tagline: "Membentuk produk digital yang terasa premium sejak detik pertama dibuka.",
    available: true,
    availabilityNote: "Membuka 2 slot proyek untuk Q3 2026.",
    // Animated rotating role
    roles: [
      "Senior Product Designer",
      "Frontend Engineer",
      "Design Systems Lead",
      "Creative Technologist"
    ],
    achievements: [
      { kpi: "+42%", label: "Peningkatan retensi pengguna" },
      { kpi: "120k", label: "Pengguna aktif terlayani" },
      { kpi: "9 produk", label: "Live di production" }
    ]
  },
  about: {
    title: "Tentang",
    eyebrow: "01 — About",
    paragraphs: [
      "Saya Alexander, seorang senior product designer dan frontend engineer yang sudah hampir delapan tahun membentuk produk digital di lintas industri—mulai dari fintech, SaaS B2B, hingga marketplace berskala regional.",
      "Pendekatan saya sederhana: mendengarkan masalah pengguna lebih dulu, lalu menerjemahkannya menjadi interface yang terasa intuitif dan estetis tanpa mengorbankan performa. Saya bekerja paling baik ketika diberikan kebebasan untuk memimpin desain end-to-end—dari diskusi strategi sampai handoff ke engineering.",
      "Saat ini saya fokus pada produk SaaS enterprise dan sistem desain skala besar. Saya membuka kolaborasi remote untuk klien dan studio di seluruh dunia."
    ]
  },
  signatureWork: [
    {
      title: "Halcyon Banking",
      category: "Fintech · Mobile App",
      year: "2025",
      resultMetric: "+38% activation",
      description: "Redesign aplikasi mobile banking untuk bank digital regional. Fokus pada onboarding 60 detik dan visual hierarchy yang menenangkan.",
      stack: ["Figma", "SwiftUI", "Lottie"],
      link: "#",
      details: {
        client: "Halcyon Bank · APAC",
        scope: "Discovery, design system, mobile UI design, handoff engineering",
        outcome: "Activation rate naik dari 41% ke 79% dalam 3 bulan pertama setelah rilis. Skor NPS naik 28 poin."
      }
    },
    {
      title: "Vento Analytics",
      category: "SaaS B2B · Dashboard",
      year: "2024",
      resultMetric: "−54% time-to-insight",
      description: "Membangun dashboard analytics enterprise yang menyatukan 14 data source dengan layout responsif dan komponen modular.",
      stack: ["React", "TypeScript", "D3", "Tailwind"],
      link: "#",
      details: {
        client: "Vento Cloud · Singapore",
        scope: "Design system, frontend architecture, performance optimization",
        outcome: "Waktu rata-rata user menemukan insight turun dari 7 menit ke 3.2 menit. First contentful paint < 1s."
      }
    },
    {
      title: "Nori Marketplace",
      category: "E-commerce · Web",
      year: "2024",
      resultMetric: "+22% conversion",
      description: "Platform marketplace UMKM dengan checkout 2-langkah dan rekomendasi produk berbasis preferensi visual.",
      stack: ["Next.js", "Stripe", "Figma"],
      link: "#",
      details: {
        client: "Nori Group · Indonesia",
        scope: "Product design, frontend lead, checkout flow",
        outcome: "Konversi naik 22% dalam 6 minggu. Cart abandonment turun dari 68% ke 49%."
      }
    },
    {
      title: "Lumen DS",
      category: "Design System · Internal",
      year: "2023",
      resultMetric: "9 produk live",
      description: "Sistem desain lintas-produk untuk 9 aplikasi internal. Termasuk dokumentasi token, komponen, dan accessibility audit.",
      stack: ["Figma", "Storybook", "Style Dictionary"],
      link: "#",
      details: {
        client: "Internal · Multi-team",
        scope: "Design tokens, component library, governance, onboarding",
        outcome: "Cycle desain baru turun dari 4 minggu ke 9 hari. 100% komponen lulus WCAG AA."
      }
    }
  ],
  caseStudy: {
    eyebrow: "02 — Case Study Highlight",
    title: "Halcyon Banking · Membangun ulang pengalaman mobile banking dari nol.",
    client: "Halcyon Bank · APAC",
    year: "2025",
    role: "Lead Product Designer",
    duration: "5 bulan",
    challenge: "Bank digital regional dengan 2 juta pengguna mengalami activation rate stagnan di 41% dan komplain bahwa onboarding terlalu panjang. Tim ingin pengalaman yang terasa premium tapi tetap aman.",
    approach: "Saya memimpin discovery selama 3 minggu, melakukan 22 wawancara pengguna, dan menyederhanakan onboarding dari 14 langkah menjadi 6. Saya membangun design language baru—lebih lapang, lebih hangat—dan menyusun sistem motion yang menenangkan untuk setiap state kritis (sukses, gagal, loading).",
    outcome: "Setelah rilis, activation rate naik ke 79% dan NPS naik 28 poin. Waktu onboarding rata-rata turun dari 4 menit 12 detik menjadi 58 detik. Tim engineering mengadopsi design system baru untuk seluruh produk Halcyon.",
    metrics: [
      { value: "+38%", label: "Activation rate" },
      { value: "+28", label: "Poin NPS" },
      { value: "−72%", label: "Waktu onboarding" },
      { value: "2M+", label: "Pengguna aktif" }
    ]
  },
  experience: [
    { year: "2024 — Kini", role: "Senior Product Designer & Engineer", company: "Independent Studio", note: "Memimpin proyek desain untuk klien fintech, SaaS, dan marketplace di APAC dan US." },
    { year: "2022 — 2024", role: "Product Design Lead", company: "Vento Cloud · Singapore", note: "Mengelola tim 4 designer. Membangun design system Lumen DS yang sekarang dipakai 9 produk internal." },
    { year: "2020 — 2022", role: "Senior Product Designer", company: "Halcyon Bank · Jakarta", note: "Memimpin redesign mobile banking. Activation rate naik 38 poin dalam kuartal pertama." },
    { year: "2018 — 2020", role: "Product Designer", company: "Trifoli Studio", note: "Mendesain 18+ produk klien dari startup early-stage hingga korporat." },
    { year: "2017 — 2018", role: "UI Designer (Junior)", company: "Kanvas Digital", note: "Memulai karier sebagai UI designer dan belajar dasar frontend." }
  ],
  metrics: [
    { value: 47, suffix: "+", label: "Produk dikirim ke production" },
    { value: 8, suffix: "", label: "Tahun pengalaman desain & engineering" },
    { value: 120, suffix: "k+", label: "Pengguna terlayani secara aktif" },
    { value: 14, suffix: "", label: "Industri berbeda telah dikerjakan" }
  ],
  skills: {
    "Design": ["Product Design", "UX Research", "Interaction Design", "Design Systems", "Prototyping", "Motion Design"],
    "Engineering": ["React", "TypeScript", "Next.js", "Tailwind", "Framer Motion", "GSAP"],
    "Tools": ["Figma", "Linear", "Notion", "Storybook", "Cursor", "Vercel"],
    "Strategy": ["Product Discovery", "Workshop Facilitation", "Stakeholder Alignment", "Design Critique"]
  },
  contact: {
    intro: "Mari bicara soal proyek yang ingin Anda bawa ke level berikutnya. Saya merespon dalam 1×24 jam.",
    email: "hello@alexanderren.studio",
    linkedin: "https://linkedin.com",
    github: "https://github.com",
    whatsapp: "https://wa.me/6281234567890",
    calendly: "https://calendly.com"
  }
};
