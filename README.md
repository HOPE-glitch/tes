# FoliOpus — Premium Portfolio Platform

> Platform portfolio premium berbahasa Indonesia untuk software engineer, kreator, freelancer, dan profesional yang ingin tampil standout secara online.

FoliOpus adalah produk portfolio dengan landing page editorial gelap, mode demo autentikasi, dan **3 template portofolio yang siap pakai dan visually distinct**: Starter, Pro, dan Premium.

Semua dibangun dengan **HTML, CSS, dan JavaScript native**—tanpa framework, tanpa build step, tanpa dependency. Siap deploy ke Vercel hanya dengan push ke GitHub.

---

## ✨ Highlight

- **Landing page premium** dengan hero cinematic, 8 feature cards, 4 pricing tier, FAQ jujur, dan testimoni yang ditandai sebagai simulasi.
- **3 template portofolio** yang visually berbeda—bukan sekadar warna ganti:
  - **Starter (Rp149.000)** — single-page bersih, ideal untuk junior dev / fresh grad.
  - **Pro (Rp299.000)** — multi-section dengan timeline, work showcase, stats, dan contact modal.
  - **Premium (Rp499.000)** — cinematic editorial dengan rotating role, case study highlight, project detail modal, tilt interactions, dan animated counters.
- **Mode demo autentikasi** dengan disclaimer eksplisit (localStorage, bukan production auth).
- **Responsive penuh** dari 360px sampai desktop wide.
- **Aksesibilitas**: semantic HTML, ARIA labels, focus management, `prefers-reduced-motion` dihormati di semua animasi.
- **Aman**: semua data user dirender via `textContent` / `createElement`, tidak pernah `innerHTML` untuk konten dinamis.
- **Zero dependency**: hanya Google Fonts (Fraunces + Inter). Tidak ada build process.

---

## 📦 Paket & Harga

| Paket | Harga | Cocok untuk |
|---|---|---|
| **Starter** | Rp 149.000 | Junior dev, fresh grad, portfolio sederhana |
| **Professional** | Rp 299.000 | Mid-level developer, designer, freelancer aktif |
| **Signature (Premium)** | Rp 499.000 | Senior profesional, konsultan, tech leader |
| **Full-Service Add-on** | + Rp 199.000 | Setup, customization, dan deploy dikerjakan tim kami |

---

## 🗂 Struktur Folder

```
foliopus/
├── index.html              # Landing page utama
├── style.css               # Global stylesheet (landing + auth)
├── script.js               # Global JS (nav, reveal, toast)
├── login.html              # Demo login (localStorage)
├── register.html           # Demo register
├── README.md
│
├── template-1/             # STARTER
│   ├── index.html
│   ├── style.css
│   ├── script.js
│   └── data.js            ← edit ini untuk customize konten
│
├── template-2/             # PRO
│   ├── index.html
│   ├── style.css
│   ├── script.js
│   └── data.js
│
└── template-3/             # PREMIUM
    ├── index.html
    ├── style.css
    ├── script.js
    └── data.js
```

---

## 🚀 Menjalankan Secara Lokal

Karena project ini static murni, ada 2 cara:

**Cara 1 — Buka langsung:**
```bash
# Klik dua kali index.html, atau:
open index.html        # macOS
xdg-open index.html    # Linux
start index.html       # Windows
```

**Cara 2 — Local server (recommended supaya path antar-template berjalan mulus):**
```bash
# Python 3
python3 -m http.server 8000

# Node (kalau punya)
npx serve .
```
Lalu buka `http://localhost:8000`.

---

## 🎨 Cara Customize Template

Setiap template memiliki file **`data.js`** yang berisi seluruh konten portofolio. Tidak perlu menyentuh HTML / CSS / JS untuk mengganti nama, role, project, dll.

**Contoh — edit `template-3/data.js`:**
```js
window.PORTFOLIO_DATA = {
  meta: {
    title: "Nama Anda — Role Anda",
    description: "Deskripsi singkat untuk SEO."
  },
  profile: {
    name: "Nama Anda",
    initial: "N",
    location: "Kota, Negara",
    tagline: "Tagline singkat yang menggambarkan Anda.",
    roles: ["Role 1", "Role 2", "Role 3"],  // akan berotasi otomatis
    // ...
  },
  signatureWork: [
    {
      title: "Project Anda",
      category: "Kategori · Tipe",
      year: "2025",
      resultMetric: "+50% growth",
      description: "Deskripsi singkat project.",
      stack: ["React", "Tailwind"],
      details: {
        client: "Nama klien",
        scope: "Apa yang Anda kerjakan",
        outcome: "Hasil terukur dari project"
      }
    }
    // ...
  ],
  // dst
};
```

Save → refresh browser → konten langsung berubah. Tidak perlu rebuild.

---

## 🌐 Deploy ke Vercel

1. Push repo ini ke GitHub Anda.
2. Buka [vercel.com](https://vercel.com) → **Add New Project** → Import repo.
3. Framework Preset: **Other** (atau biarkan auto-detect).
4. Build Command: kosongkan.
5. Output Directory: kosongkan (root saja).
6. Klik **Deploy**.

Selesai dalam ±20 detik. Vercel akan auto-deploy setiap kali Anda push perubahan.

Alternatif gratis: **Netlify**, **GitHub Pages**, **Cloudflare Pages**—semuanya bekerja tanpa konfigurasi tambahan.

---

## 🔐 Tentang Sistem Login

⚠️ **PENTING:** Login dan register di FoliOpus adalah **demo prototype**, bukan sistem autentikasi production.

Apa yang dilakukan demo ini:
- Menyimpan data akun di `localStorage` browser.
- Tidak ada backend, tidak ada hashing password, tidak ada server.
- Data akan hilang jika Anda clear browser data.
- Tidak aman untuk menyimpan password yang Anda pakai di tempat lain.

Untuk production auth, integrasikan dengan: **Supabase Auth**, **Firebase Auth**, **Clerk**, **Auth0**, atau backend custom.

---

## 🧪 Status Fitur (Transparan)

| Fitur | Status |
|---|---|
| Landing page + 3 template | ✅ Production-ready static |
| Demo login/register | ⚠️ Demo localStorage (jelas dilabel) |
| Contact form di template | ⚠️ Static demo (tidak terhubung ke email server) |
| Testimoni di landing | ⚠️ Simulasi (dilabel jelas) |
| Responsive | ✅ 360px → desktop wide |
| Accessibility | ✅ Semantic + ARIA + reduced-motion |
| SEO | ✅ Meta tags + OG + theme-color |

Kami sengaja **tidak menutupi** keterbatasan. Jika fitur belum production, dilabel dengan jelas. Itu bagian dari standar FoliOpus.

---

## 🛠 Tech Stack

- HTML5 semantic
- CSS3 (custom properties, grid, flexbox, backdrop-filter)
- Vanilla JavaScript (ES6+, IntersectionObserver, requestAnimationFrame)
- Google Fonts: **Fraunces** (display serif) + **Inter** (sans)

Tidak menggunakan: React, Vue, Tailwind, jQuery, Bootstrap, atau build tool apapun.

---

## 📄 Lisensi & Pemakaian

Setelah pembelian, Anda berhak:
- ✅ Memakai untuk portfolio pribadi atau klien Anda.
- ✅ Memodifikasi sepenuhnya (kode, desain, konten).
- ✅ Deploy di domain Anda sendiri.

Yang tidak diizinkan:
- ❌ Menjual ulang template ini sebagai produk Anda sendiri.
- ❌ Mendistribusikan kode mentah ke pihak lain.

---

## 💬 Kontak & Support

Pertanyaan, kustomisasi, atau full-service setup:

- Landing demo: [foliopus.vercel.app](https://foliopus.vercel.app)
- Repository: [github.com/Rokurakun/FoliOpus](https://github.com/Rokurakun/FoliOpus)

---

**Crafted with intent.** © FoliOpus.
