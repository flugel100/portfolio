# Portfolio — Ali Torihin (flugel100)

![CI](https://github.com/flugel100/portfolio/actions/workflows/ci.yml/badge.svg)
![Version](https://img.shields.io/badge/version-0.1.0-blue)
![Next.js](https://img.shields.io/badge/Next.js-16-black)

Situs portofolio Ali Torihin, studio **flugel100**. Next.js dengan
static export penuh, dua bahasa (Indonesia dan Inggris), tanpa server
dan tanpa pustaka animasi.

> Status: repo publik. Domain lama situs ini sudah tidak berfungsi
> sejak Desember 2026, jadi situsnya saat ini tidak live di alamat
> lama. Kode dan isi portofolio tetap utuh di repo ini, menunggu
> keputusan domain atau hosting baru. Beberapa berkas konfigurasi
> dan skrip deploy masih menyebut domain lama dan belum diubah,
> supaya tidak ada klaim alamat baru yang belum diputuskan.

Current version: **0.1.0**.

## Kegunaan

Menampilkan karya dan cara kerja flugel100 dalam dua bahasa:
hero, tentang, layanan, proses, tumpukan teknologi, galeri karya,
dan kontak. Lima proyek ditampilkan dari satu sumber data
(`content/projects.ts`), termasuk demo Jagoan Medis yang bisa
dicoba langsung di peramban.

## Kemampuan

| Kemampuan | Keterangan |
| --- | --- |
| Dua bahasa penuh | Route `/[lang]` (`/id`, `/en`), kamus TypeScript di `content/i18n/`; versi Inggris ditulis ulang, bukan terjemahan kata per kata |
| Static export | `output: "export"` menghasilkan berkas statis murni, dilayani web server apa adanya tanpa proses Node |
| Scroll reveal murni CSS | `animation-timeline: view()` di dalam `@supports`; tanpa JavaScript isi tetap tampil |
| Tema terang/gelap | Pilihan eksplisit dan preferensi sistem, sapuan lingkaran saat berganti |
| Command palette | Navigasi cepat antarbagian dan proyek |
| SEO | Data terstruktur schema.org, sitemap dua bahasa, robots, Open Graph |
| QA terukur | Skrip tangkapan per-viewport dan pemeriksaan kontras dua tema plus `prefers-reduced-motion` |

## Kenapa dibangun seperti ini

Beberapa keputusan diambil karena pengukuran, bukan preferensi.
Penalaran lengkap ada di komentar kode dan
[`docs/session-log.md`](docs/session-log.md).

Static export dipilih karena isi situs jarang berubah. Server hanya
menambah hal yang bisa rusak, sedangkan berkas statis praktis tidak
bisa down dan nol biaya operasional.

Scroll reveal murni CSS dipilih sesudah dua pendekatan gagal.
Animasi JavaScript yang mulai dari opacity 0 ikut tertulis ke HTML
hasil export, sehingga pengunjung tanpa JavaScript melihat halaman
kosong di bawah hero. IntersectionObserver rapuh terhadap gulir
cepat: diukur langsung, 25 dari 32 elemen tetap tersembunyi.
`animation-timeline: view()` menghitung posisi dari gulir, bukan
dari kejadian yang bisa terlewat; diuji lompat langsung ke dasar
halaman, 0 dari 32 tersembunyi. Sesudah reveal pindah ke CSS,
pustaka animasi tidak lagi dibutuhkan. Dependensi runtime tinggal
empat: `next`, `react`, `react-dom`, `lucide-react`.

i18n tanpa dependensi: route `/[lang]`, `generateStaticParams`, dan
kamus TypeScript biasa. Tipe kamus diturunkan dari versi Indonesia
sebagai kontrak bentuk, jadi kunci yang tertinggal ketahuan saat
build.

Isi yang tidak dikarang: tidak ada testimonial, jumlah pengguna,
klien, atau penghargaan. Angka yang tampil diverifikasi ke
sumbernya saat ditulis. Proyek yang repositorinya privat ditulis
apa adanya sebagai repositori privat, bukan menautkan halaman 404.

## Menjalankan

```bash
npm ci
npm run dev            # http://localhost:3000 -> dialihkan ke /id/
npm run lint
npm run build          # menghasilkan out/
```

## QA

```bash
node tools/qa/tangkap.mjs <base> <keluar> <path> <skema> <lebar> <tinggi>
node tools/qa/periksa.mjs http://localhost:3000
```

`tangkap.mjs` menangkap per-viewport pada posisi gulir nyata, bukan
`fullPage`, karena `animation-timeline: view()` dihitung dari
tinggi viewport. Tangkapan `fullPage` membuat seluruh reveal
terbaca belum masuk rentang dan halaman tampak kosong: artefak
alat, bukan keadaan yang dilihat pengguna.

`periksa.mjs` mengukur kontras di kedua tema dan memastikan
`prefers-reduced-motion` benar-benar mematikan animasi.

## Deploy

```bash
./tools/deploy.sh
```

Lint, build, cadangkan situs hidup, sinkronkan, lalu verifikasi
URL hidup. Dua hal dijaga khusus: `.well-known/` tidak pernah
dihapus (jalur ACME, menghapusnya memutus perpanjangan sertifikat)
dan `docs/` tidak pernah ikut terbit.

Perhatian: skrip deploy dan konfigurasi situs masih menunjuk
domain lama yang sudah tidak berfungsi. Jangan jalankan deploy
sebelum domain atau hosting baru diputuskan dan konfigurasi
diperbarui menyeluruh.

## Struktur

```
app/[lang]/          halaman & metadata per bahasa
components/          section + primitif UI
content/projects.ts  SATU sumber data proyek
content/i18n/        kamus id & en
tools/deploy.sh      deploy + verifikasi
tools/qa/            tangkapan layar & pemeriksaan kontras
```

## Keamanan dan batasan

Repo publik tanpa kredensial: tidak ada API key, token, atau kata
sandi di tree repo. Kontak yang tampil di situs adalah kontak
publik yang memang diterbitkan pemiliknya.

Batasan jujur: situs belum live lagi sesudah domain lama mati,
angka dan status proyek di isi portofolio adalah keadaan saat
terakhir diukur Agustus 2026 dan perlu diukur ulang sebelum
diterbitkan kembali, dan belum ada lisensi yang dipilih pemilik
untuk repo ini.
