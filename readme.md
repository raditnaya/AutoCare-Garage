# AutoCare Garage — Website Promo & Booking Servis Mobil

Website company profile + landing page konversi untuk **AutoCare Garage**, bengkel spesialis servis berkala mobil. Dibangun murni dengan **HTML5, CSS3, dan Vanilla JavaScript** — tanpa framework, tanpa build step, tanpa dependency eksternal.

Fokus utama: **mengarahkan pengunjung ke WhatsApp** sebagai kanal konversi tunggal (booking servis, konsultasi paket, dan klaim promo).

---

## Daftar Isi

- [Fitur Utama](#fitur-utama)
- [Tech Stack](#tech-stack)
- [Struktur Proyek](#struktur-proyek)
- [Halaman & Fungsinya](#halaman--fungsinya)
- [Konfigurasi Cepat](#konfigurasi-cepat)
- [Cara Menjalankan](#cara-menjalankan)
- [Panduan Kustomisasi](#panduan-kustomisasi)
- [Skema Warna](#skema-warna)
- [Performa & Optimasi](#performa--optimasi)
- [Aksesibilitas](#aksesibilitas)
- [SEO & Meta Tag](#seo--meta-tag)
- [Browser Support](#browser-support)
- [Troubleshooting](#troubleshooting)
- [Lisensi](#lisensi)

---

## Fitur Utama

### Konversi
- **Floating WhatsApp button** yang selalu terlihat saat scroll
- **Auto-format pesan WhatsApp** — setiap tombol CTA mengirim pesan berbeda sesuai konteks halaman & paket
- **Form booking → WhatsApp** di halaman kontak (tanpa server, tanpa database)
- **Countdown timer** promo harian (reset otomatis tiap tengah malam)
- **Efek pulse** pada CTA utama untuk menarik perhatian

### Konten & Struktur
- **5 halaman** dengan navigasi konsisten
- **Funnel konversi** lengkap: Hero → Problem → Offer → Trust → Testimoni → FAQ → Closing CTA
- **Pricing table** 3 paket (Basic, Premium, Ultimate) dengan highlight "Paling Populer"
- **Galeri berfilter** (Workshop / Pengerjaan / Hasil Akhir)
- **Google Maps embed** di halaman kontak dengan tombol "Buka Peta" & "Petunjuk Arah"

### Teknis
- **Mobile-first** — dioptimalkan untuk trafik Instagram/TikTok/Facebook Ads
- **Tanpa framework** — total < 60KB (sebelum gambar), load super cepat
- **SVG sprite inline** untuk semua ikon (tanpa request tambahan)
- **Vanilla JS** — semua interaksi jalan tanpa jQuery/library
- **`prefers-reduced-motion`** — animasi dimatikan untuk pengguna yang sensitif

---

## Tech Stack

| Layer | Teknologi |
|---|---|
| Markup | HTML5 semantik (`<header>`, `<main>`, `<section>`, `<article>`, `<footer>`) |
| Styling | CSS3 — Flexbox, Grid, Custom Properties (CSS variables), Media Queries |
| Interaksi | Vanilla JavaScript (ES5-compatible, IIFE-scoped) |
| Ikon | Inline SVG sprite (`<symbol>` + `<use>`) |
| Gambar | Unsplash (placeholder — ganti dengan foto asli bengkel) |
| Maps | Google Maps Embed (iframe, tanpa API key) |

**Tidak ada**: Bootstrap, Tailwind, React, Vue, jQuery, GSAP, font eksternal, CDN.

---

## Struktur Proyek
