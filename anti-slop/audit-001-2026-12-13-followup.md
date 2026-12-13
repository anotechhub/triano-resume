# Audit 001 · Follow-up (2026-12-13)

Instruksi pemilik: "gas jalankan yang terbaik". Keputusan untuk nomor terbuka:
- **3**: tahun sertifikasi dihapus (tidak ada di CV).
- **4**: tombol CV disembunyikan sampai ada CV yang memuat Cloudera (`// TODO` di `experience-dark.tsx`).
- **14**: ikon Lucide dipertahankan atas keputusan pemilik (override R-04 dicatat di `DESIGN.md`).
- **11**: tidak dikerjakan. Pemilik sebelumnya meminta layout lama dipertahankan, dan variasi komposisi berarti redesign.

## Status per temuan

| # | Aturan | Status | Yang dilakukan |
|---|---|---|---|
| 1 | R-39 | Selesai | `MotionProvider` (`MotionConfig reducedMotion="user"`) membungkus seluruh halaman |
| 2 | R-26 | Selesai | Hover lift, panah, garis kiri, dan perubahan warna judul dihapus dari card experience, project, skill, pendidikan |
| 3 | R-17 | Selesai | Tahun sertifikasi dihapus |
| 4 | R-38 | Selesai | Tombol CV di hero dan experience dihapus; copy contact ditulis ulang |
| 5 | R-38 | Selesai | Title, description, JSON-LD (`jobTitle`, `worksFor` Cloudera), GitHub `Triano123` konsisten |
| 6 | R-03 | Selesai | Chip sosial, menu mobile, nav desktop, logo: minimal 44px (diukur di browser) |
| 7 | R-40 | Selesai | Ikon Threads jadi SVG inline; `priority` About dihapus; hero `fetchpriority="high"` |
| 8 | R-16 / R-15 | Selesai | Copy About, Skills, Projects, Contact ditulis ulang dengan fakta CV; CTA jadi "Contact Me", "See My Projects", "See Where I Used Them" |
| 9 | R-01 / R-29 | Sebagian | Aksen dihapus dari state hover, nomor project, border sertifikasi. Aksen tetap di tombol, kata kunci judul, ikon |
| 10 | R-19 | Sebagian | Hover lift dan animasi per butir di About dihapus. Fade per section tetap (alasan di `DESIGN.md`) |
| 11 | R-05 / R-14 | Tidak dikerjakan | Lihat keputusan di atas |
| 12 | R-11 | Selesai | Badge `rounded-md`, tombol dan chip `rounded-xl` |
| 13 | R-08 | Selesai | Semua panah dekoratif di tombol dihapus |
| 14 | R-04 | Override pemilik | Dicatat di `DESIGN.md` |
| 15 | R-37 / R-31 | Selesai | `DESIGN.md` dibuat |
| 16 | R-39 | Selesai | Footer dipindah keluar `<main>` |
| 17 | SEO | Selesai | Twitter card jadi `summary` sampai ada gambar share |
| 18 | R-23 | Terbuka | Butuh file logo master dari pemilik |
| 19 | R-38 | Selesai | Butir generik diganti judul thesis lengkap dan presentasi UTM 2018 dari CV |
| 20 | R-17 / R-36 | Selesai | 14 komponen mati dihapus (`git rm`) |

Koreksi tambahan: About sempat menulis "eight years", diganti "more than seven years at Datalabs" (Oct 2018 sampai Jan 2026).

## Bukti verifikasi (R-35)

`tsc --noEmit` dan `next build` lolos tanpa error. Klik-through di Chrome, dev server lokal:

- "Contact Me" -> scroll ke `#contact`
- "See My Projects" -> scroll ke `#projects`
- "See Where I Used Them" -> `#projects`
- "Show All 10 Projects" -> 4 jadi 10 card, `aria-expanded="true"`, label "Show Fewer Projects"; klik lagi -> kembali 4
- Semua anchor `#...` punya section tujuan (0 yang hilang)
- Mobile (lebar 500px, batas minimum jendela): tombol menu 44px, menu buka (`aria-expanded="true"`), 7 link masing-masing 44px, klik "Education" -> `#education` dan menu tertutup, tidak ada scroll horizontal
- Tidak ada elemen interaktif di bawah 44px, desktop maupun mobile
- Tidak ada em dash di teks halaman, satu `h1`, footer di luar `main`
- Console: tidak ada error saat halaman dimuat

Tidak diuji: lebar 320 sampai 390px (jendela Chrome tidak bisa lebih sempit dari 500px), pembaca layar, dan setelan `prefers-reduced-motion` di OS.
