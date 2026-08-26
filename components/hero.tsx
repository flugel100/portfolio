import { ArrowDown, ArrowUpRight } from "lucide-react";
import type { CSSProperties } from "react";
import type { Dict } from "@/content/i18n";
import { waLink } from "@/content/site";
import { Container } from "./section";

/** Jeda tahapan dinyatakan sekali di sini, bukan disebar sebagai angka ajaib
 *  di tengah markup. Urutannya = urutan mata membaca, dari atas ke bawah. */
const tunda = (ms: number) => ({ "--terbit-tunda": `${ms}ms` }) as CSSProperties;

export function Hero({ t }: { t: Dict }) {
  return (
    /*
      Tinggi minimum DIBATASI (`min(78svh, 42rem)`), bukan 78svh telanjang.
      Pada viewport yang tinggi -- HP dalam mode "Situs desktop" melaporkan
      sekitar 980x2178 -- 78svh menjadi 1699px, dan `items-center` menyisakan
      634px kosong di atas serta 666px di bawah. Terlihat di tangkapan layar
      HP Tor sebagai halaman yang seolah gagal memuat.

      Batas 42rem tidak mengubah apa pun di viewport lazim (1280x800 -> 624px,
      375x812 -> 633px, dua-duanya di bawah batas); ia hanya memotong kasus
      ekstrem. Diukur, bukan dikira-kira.
    */
    <section className="relative flex min-h-[min(78svh,42rem)] items-center pt-8 pb-16">
      <Container>
        <div className="max-w-4xl">
          {/*
            `Reveal` SENGAJA tidak dipakai di hero -- lihat penjelasan panjang
            di app/globals.css. Ringkasnya: Reveal berjalan di linimasa gulir,
            dan hero sudah terlihat penuh pada gulir nol, jadi animasinya
            selesai sebelum sempat terlihat. Hero butuh linimasa waktu.
          */}
          <p
            data-terbit=""
            className="inline-flex items-center gap-2.5 rounded-full border border-line px-3.5 py-1.5 text-xs text-fg-muted"
          >
            <span className="relative grid size-2 place-items-center">
              <span className="denyut absolute size-2 rounded-full bg-accent" />
              <span className="size-1.5 rounded-full bg-accent" />
            </span>
            {t.hero.status}
          </p>

          {/*
            Dua baris judul, masing-masing di dalam tepi yang memotong. Tidak
            perlu <br> lagi -- pembungkusnya sudah blok. Baris kedua tetap
            fg-muted seperti sebelumnya.
          */}
          <h1 className="mt-8 text-display font-semibold text-balance">
            <span className="terbit-mask">
              <span style={tunda(90)}>{t.hero.headline[0]}</span>
            </span>
            <span className="terbit-mask text-fg-muted">
              <span style={tunda(190)}>{t.hero.headline[1]}</span>
            </span>
          </h1>

          <p
            data-terbit=""
            style={tunda(420)}
            className="mt-8 max-w-2xl text-lead text-fg-muted text-pretty"
          >
            {t.hero.lead}
          </p>

          <div
            data-terbit=""
            style={tunda(540)}
            className="mt-11 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <a
              href="#work"
              className="group inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-fg px-6 text-sm font-medium text-bg transition-opacity hover:opacity-88"
            >
              {t.hero.ctaPrimary}
              <ArrowDown
                size={16}
                strokeWidth={2}
                className="transition-transform duration-300 group-hover:translate-y-0.5"
              />
            </a>
            <a
              href={waLink(t.contact.waMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-line px-6 text-sm font-medium transition-colors hover:border-line-strong hover:bg-bg-subtle"
            >
              {t.hero.ctaSecondary}
              <ArrowUpRight
                size={16}
                strokeWidth={2}
                className="text-fg-faint transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          </div>
        </div>
      </Container>

      {/*
        Penanda gulir. Teksnya sudah lama ada di kamus (`hero.scrollHint`,
        dua bahasa) tapi belum pernah dirender di mana pun.

        Disembunyikan di bawah `lg` bukan karena estetika: di layar sempit
        kolom hero tumbuh ke bawah sampai menyentuh area ini. Diukur, lalu
        dibatasi ke lebar yang memang punya ruang.
      */}
      <div
        data-terbit=""
        style={tunda(900)}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 hidden lg:block"
      >
        <Container>
          <div className="flex flex-col gap-3">
            <span className="font-mono text-[0.625rem] uppercase tracking-[0.2em] text-fg-faint">
              {t.hero.scrollHint}
            </span>
            {/* Rel statis; segmen aksen yang menuruninya. Kalau animasinya
                dimatikan, yang tersisa tetap penanda -- bukan ruang kosong. */}
            <span className="relative block h-10 w-px overflow-hidden bg-line">
              <span className="jejak absolute inset-x-0 top-0 block h-2.5 bg-accent" />
            </span>
          </div>
        </Container>
      </div>
    </section>
  );
}
