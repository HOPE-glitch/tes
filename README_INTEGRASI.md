# FoliOpus Connected Final v3

Versi ini menyatukan dua project yang awalnya sama-sama berdiri sebagai landing page.

## Struktur baru

- `index.html` = landing page utama untuk guest.
- `login.html` = gerbang login admin/demo.
- `admin/index.html` = admin page yang berasal dari project landing page lama dan sudah diubah menjadi dashboard admin.
- `template-1/`, `template-2/`, `template-3/` = template preview landing page utama.

## Login admin

Buka `login.html`, lalu gunakan salah satu:

- Username: `admin`
- Password: `admin123`

atau:

- Email: `admin@gmail.com`
- Password: `admin123`

Jika input bukan admin, user dianggap guest/demo dan diarahkan ke `index.html`.

## Fitur admin

Admin page sudah memiliki:

- Edit konten hero landing page.
- Edit CTA landing page.
- Edit nama paket, harga, dan deskripsi Starter/Pro/Premium.
- Preview hasil landing page.
- Tambah transaksi penjualan manual.
- Hitung total pendapatan paid.
- Hitung potensi pendapatan paid + pending.
- Hitung total transaksi dan pending order.
- Ubah status transaksi.
- Hapus transaksi.
- Isi data contoh.
- Export CSV.

## Batasan prototype

Sistem ini masih frontend-only berbasis `localStorage/sessionStorage`, cocok untuk demo deadline atau presentasi. Untuk produksi asli, login dan data transaksi wajib dipindah ke backend/database.
