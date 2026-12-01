# Jasa Pembuatan Website — Meyzel Jhofany Yuana

[![Live](https://img.shields.io/badge/Live-jhofany.my.id-157347?style=for-the-badge)](https://jhofany.my.id/)
[![HTTPS](https://img.shields.io/badge/HTTPS-Aktif-157347?style=for-the-badge)](https://jhofany.my.id/)
[![SEO](https://img.shields.io/badge/SEO-JSON--LD_%2B_Sitemap-111214?style=for-the-badge)](https://jhofany.my.id/sitemap.xml)
[![WhatsApp](https://img.shields.io/badge/Order-WhatsApp-25D366?style=for-the-badge&logo=whatsapp)](https://wa.me/6281339432717)

Website jasa pembuatan website untuk UMKM di Yogyakarta — daftar paket dan harga yang transparan, kalkulator estimasi budget, dan contoh kerja yang semuanya live dan bisa dicoba langsung.

**🌐 Live: https://jhofany.my.id/**

## Paket & Harga

| Paket | Mulai dari | Cocok untuk | Estimasi |
| --- | --- | --- | --- |
| Landing Page | Rp300rb | Promo satu produk, launching, event, pendaftaran | 3–5 hari kerja |
| Company Profile ⭐ | Rp500rb | Toko, bengkel, salon, klinik, dan usaha jasa | 5–10 hari kerja |
| Web App Kasir / Stok | Rp2jt | Usaha yang butuh sistem: kasir, stok, transaksi, laporan | 2–4 minggu |

> Harga di atas adalah titik awal yang jujur — harga final selalu disepakati di awal setelah konsultasi, tanpa biaya siluman di tengah jalan. Biaya domain dan server dibayar langsung oleh Anda ke penyedia (transparan, atas nama Anda sendiri).

## Yang Ada di Website Ini

- **Kalkulator estimasi budget** — pilih jenis website, jumlah halaman, dan fitur tambahan, lalu kirim rencananya langsung ke WhatsApp
- **Contoh kerja live** — semua proyek di halaman ini sudah online dan bisa dibuka dari HP: Toko Jam Jhofan's (company profile), StockFlow (manajemen stok), KasirKu (aplikasi kasir)
- **Cara order 4 langkah** — semuanya lewat WhatsApp, tanpa perlu paham teknis
- **FAQ** — domain & hosting, lama pengerjaan, revisi, sampai cara pembayaran
- **Tombol WhatsApp di setiap paket** — sekali klik, langsung chat dengan pesan yang sudah terisi
- **Responsif HP & PC** — dicek di lebar 360–1440px, tanpa overflow
- **HTTPS aktif** — sertifikat Let's Encrypt, HTTP otomatis dialihkan ke HTTPS

## SEO

Halaman ini dioptimasi supaya mudah ditemukan Google saat orang mencari jasa pembuatan website di Yogyakarta:

- Title dan H1 mengandung kata kunci "Jasa Pembuatan Website Yogyakarta"
- JSON-LD `ProfessionalService` (nama, telepon, email, wilayah layanan Yogyakarta, kisaran harga)
- JSON-LD `FAQPage` dari 6 pertanyaan FAQ di halaman
- Open Graph lengkap — saat link dibagikan ke WhatsApp tampil kartu dengan judul, deskripsi, dan foto
- `sitemap.xml` + `robots.txt`, dan properti sudah terverifikasi di Google Search Console

## Teknologi

Website statis satu file — tanpa framework, tanpa build step, tanpa database. Sekali tulis, bisa di-host di server mana saja.

| Bagian | Teknologi |
| --- | --- |
| Halaman | HTML + CSS + JavaScript (satu file) |
| Hosting | VPS (Nginx) + Let's Encrypt |
| SEO | JSON-LD, sitemap.xml, robots.txt, Google Search Console |

## Struktur File

```
.
├── index.html      # seluruh halaman (paket, kalkulator, contoh kerja, FAQ)
├── sitemap.xml     # peta situs untuk Google
└── robots.txt      # petunjuk untuk crawler Google
```

## Menjalankan & Deploy

Buka `index.html` langsung di browser, atau sajikan sebagai file statis dari server web mana saja. Versi live di-deploy ke `/var/www/jhofany/` di VPS (Nginx + HTTPS).

## Kontak

- **WhatsApp:** [0813-3943-2717](https://wa.me/6281339432717)
- **Email:** yjhofan@gmail.com
- **Portofolio:** [meyzel.my.id](https://meyzel.my.id/)
- **GitHub:** [@Jhofanny](https://github.com/Jhofanny)

Berbasis di Yogyakarta.
