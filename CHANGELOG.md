# Changelog

Semua perubahan penting Portfolio dicatat di sini. Format mengikuti
Keep a Changelog, versi mengikuti Semantic Versioning.

## [Belum rilis]

### Diubah

- Profil repo dirapikan 18 Desember 2026: README standar dengan
  badge CI dan versi, bagian Kegunaan dan tabel kemampuan,
  CHANGELOG ini, CI lint dan build, serta deskripsi repo tanpa
  domain lama. Domain lama situs sudah tidak berfungsi sejak
  Desember 2026; isi portofolio dan konfigurasi deploy belum
  diubah, menunggu keputusan domain atau hosting baru.

## [0.1.0] - 2026-08-26

### Ditambahkan

- Situs portofolio Next.js static export dua bahasa (Indonesia
  dan Inggris) dengan route `/[lang]`, kamus TypeScript, dan
  lima proyek dari satu sumber data, termasuk demo Jagoan Medis.
- Scroll reveal murni CSS `animation-timeline: view()`, tema
  terang/gelap dengan sapuan lingkaran, command palette, galeri
  geser, dan data terstruktur schema.org.
- SEO: sitemap dua bahasa, robots, Open Graph, verifikasi Google
  Search Console, dan pemberitahuan IndexNow saat deploy.
- Perkakas QA: tangkapan layar per-viewport dan pemeriksaan
  kontras dua tema plus `prefers-reduced-motion`.
- Skrip deploy dengan cadangan situs hidup, perlindungan
  `.well-known/`, dan verifikasi URL hidup.

### Diperbaiki

- Ganti bahasa yang melemparkan layar ke dasar halaman.
- Rongga raksasa hero pada viewport tinggi.
- Tag SDK CrazyGames dibuang di skrip deploy, bukan manual.

### Diubah

- Hero: urutan pembuka bertingkat dan standar kerja menggantikan
  pil menerima proyek baru.
- Isi dikurasi ulang: daftar teknologi, galeri, dan penghapusan
  proyek LLM Router dari portofolio.
