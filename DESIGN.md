# Arah desain — app.flugel.my.id

Palet, skala tipografi, dan ritme vertikal **tidak** diulang di sini. Semuanya
sudah didefinisikan beserta alasannya di `app/globals.css`, dan menyalinnya ke
sini cuma menciptakan sumber kedua yang cepat basi.

Dokumen ini menampung yang belum punya rumah: **arah gerak**.

## Subjek

Ali Torihin. Tenaga IGD yang membangun aplikasi Android dan web. Tesis halaman
ini adalah kalimat heronya sendiri — *"Dibangun teliti. Diuji sebelum dipakai."*

## Gerak diturunkan dari tesis itu, bukan dari tren

Pertanyaannya bukan "animasi apa yang lagi bagus", melainkan **gerak seperti apa
yang terbaca sebagai teliti**. Jawabannya: gerak yang *mendarat*, bukan yang
melompat. Tangan yang cermat menaruh sesuatu di tempatnya; ia tidak melempar
lalu memantul.

Tiga aturan yang lahir dari situ:

| Aturan | Angka |
|---|---|
| **Nol overshoot.** Tidak ada bounce, tidak ada elastic. | `cubic-bezier(0.16, 1, 0.3, 1)` — `--ease-out-expo`, sudah ada di sistem |
| **Lambat dengan percaya diri.** Gerak cepat terbaca murah. | teks utama `1100ms`, elemen pendukung `760ms` |
| **Jarak pendek.** Yang bergerak jauh terbaca sebagai efek. | pudar-naik `10px`; hanya baris judul yang menempuh satu tinggi baris penuh |

## Urutan pembuka hero

Satu urutan yang dibaca dari atas ke bawah — persis urutan mata membaca. Bukan
sekumpulan elemen yang kebetulan muncul bersamaan.

```
   0ms  pil status        pudar + naik 10px
  90ms  judul baris 1     terbit dari balik garis  ← gerak utama
 190ms  judul baris 2     terbit dari balik garis
 420ms  paragraf          pudar + naik 10px
 540ms  dua tombol        pudar + naik 10px
 900ms  penanda gulir     pudar, lalu berdenyut pelan
```

Selesai di ~1,3 detik. Lebih lama dari itu, pengunjung menunggu; lebih cepat,
tidak ada yang terbaca sebagai disengaja.

**Baris judul tidak ikut memudar.** Ia naik dari balik garis dalam keadaan
sudah pekat penuh. Ini pembedanya: teks yang memudar terbaca sebagai transisi,
teks yang terbit dari balik tepi terbaca sebagai tipografi.

## Satu lapis gerak ambien

Sesudah urutan pembuka selesai, halaman tidak boleh mati total. Dua hal
bergerak pelan dan tidak pernah berhenti:

- **titik status** — denyut `3s` dengan jeda istirahat di akhir siklus
- **penanda gulir** — segmen aksen menuruni rel setinggi 40px, `2,6s`

Keduanya sengaja lambat. `animate-ping` bawaan Tailwind berdenyut tiap `1s` —
terbaca mendesak, dan itu bawaan alat, bukan keputusan.

## Anti-reference

Bagian yang memaksa keputusan negatif.

- **Bukan hero SaaS 2024**: nol bola gradien, nol aurora blur di belakang teks,
  nol partikel. Justru itu tanda AI-slop yang paling sering muncul.
- **Bukan halaman agensi**: tidak ada teks yang muncul huruf per huruf, tidak
  ada kursor kustom, tidak ada preloader dengan angka persen.
- **Bukan Awwwards 2015**: tidak ada bounce, tidak ada parallax pada hero.
- **Bukan `animate-*` bawaan Tailwind** dipakai apa adanya.

## Batas keras yang tidak boleh dilanggar

1. **Nol JavaScript.** Situs ini static export. Pembuka hero murni CSS, jadi ia
   tetap jalan buat pengunjung tanpa JS — beda dengan `initial={{opacity:0}}`
   milik Motion yang dulu menulis keadaan tak terlihat ke HTML dan
   meninggalkan halaman kosong (riwayatnya di `components/reveal.tsx`).
2. **Tidak ada satu pun keadaan yang bisa menyisakan isi tak terlihat.**
3. **`prefers-reduced-motion` ditangani eksplisit**, bukan menumpang aturan
   sapu-jagat.

## Kenapa hero tidak bisa memakai `Reveal` yang sudah ada

Diukur di situs hidup, 26 Agustus 2026: `reveal-in` pada `<h1>` berstatus
`running`, tapi `opacity` sudah `1` dan `transform` sudah `none` sejak frame
pertama.

Sebabnya `Reveal` berjalan di atas `animation-timeline: view()` — linimasa
**gulir**. Hero sudah sepenuhnya terlihat pada posisi gulir nol, jadi
progresnya sudah di ujung sebelum siapa pun sempat melihat. Jeda bertahap
`0.06 / 0.12 / 0.18` di hero tidak pernah sekali pun dimainkan.

`Reveal` benar untuk section di bawah dan tetap dipakai di sana. Hero butuh
linimasa **waktu**, dan itu mekanisme yang berbeda.
