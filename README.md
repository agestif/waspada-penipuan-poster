# Waspada Penipuan: Editor Poster

Website statis untuk membuat poster peringatan penipuan. Antarmuka bahasa
Indonesia, isi poster bahasa Portugis Brasil atau Melayu. Fabric.js dan font
disimpan lokal, tanpa CDN dan tanpa proses build. Foto diproses di perangkat
pengguna dan tidak diunggah.

## Template

Ada 28 desain. Tiap desain otomatis punya 2 jenis dan 2 bahasa:

- **Tinggal tambah foto** (`asli-<id>`): sama persis, tanpa plat nama.
- **Bisa isi nama** (`<id>`): ada plat nama, kota, dan isian modus.

Bingkai foto orang selalu **portrait 4x6** (2:3) dan bukti selalu **landscape
6x4** (3:2). Kanvas 1536×2048, kecuali `sirene` (1122×1402) dan
`atencao-1foto` (1095×1437). `neon`, `sirene`, dan `atencao-1foto` hanya
memakai foto orang; sisanya orang dan bukti.

| Desain | ID | Tema |
|---|---|---|
| Merah Kuning Peringatan | `atencao-2foto` | penipuan |
| Neon Hijau Hitam | `neon` | keuangan |
| Vintage Dicari | `vintage` | penipuan |
| Peringatan Maksimal | `alerta-maximo` | penipuan |
| Gelap Merah Korporat | `korporat` | penipuan |
| Komik Cukup Penipuan | `komik` | penipuan |
| Sirene Peringatan | `sirene` | penipuan |
| Merah Kuning Satu Foto | `atencao-1foto` | penipuan |
| Investasi Bodong | `investimento-falso` | keuangan |
| Skema Piramida | `piramide` | keuangan |
| Kripto Palsu | `cripto` | keuangan |
| Pinjaman Palsu | `emprestimo-falso` | keuangan |
| Pinjaman Ilegal Mengancam | `agiota` | keuangan |
| Robot Trading Palsu | `robo-trader` | keuangan |
| Surat Kredit Palsu | `carta-credito` | keuangan |
| Pelunasan Utang Palsu | `divida-falsa` | keuangan |
| Bantuan Pemerintah Palsu | `auxilio-falso` | keuangan |
| Tugas Berbayar Palsu | `tarefa-falsa` | keuangan |
| Toko Online Palsu | `loja-falsa` | penipuan |
| Bukti Transfer Palsu | `comprovante-falso` | penipuan |
| Barang Tidak Dikirim | `nao-entrega` | penipuan |
| Lowongan Kerja Palsu | `emprego-falso` | penipuan |
| Hadiah Palsu | `premio-falso` | penipuan |
| Sewa Rumah Palsu | `aluguel-falso` | penipuan |
| Penipuan Asmara | `golpe-amor` | penipuan |
| Pinjam dengan Cerita Palsu | `historia-falsa` | penipuan |
| Donasi dan Arisan Palsu | `vaquinha-falsa` | penipuan |
| Keluarga Palsu di WhatsApp | `falso-parente` | penipuan |

### Menambah desain

1. Tambahkan `POSTER_KIT.define({...})` di salah satu berkas
   `js/templates/keuangan-*.js` atau `penipuan-*.js`. Isinya teks, warna, font,
   `art` (gambar dari `ART` di `kit.js`), dan `susunan`: `kiri`, `kanan`,
   `tengah`, `koran`, `dokumen`, atau `obrolan`.
2. Tambahkan ID-nya ke `DESIGNS` di `js/app.js`.
3. Tambahkan terjemahan Melayu di `js/lang-ms-2.js`.
   Stiker pada foto orang diberi `bawah` (px keluar dari dasar bingkai);
   letak dan ukurannya diatur `placeSticker()` di `js/app.js`.
4. Buat 4 thumbnail lebar 400 px di `assets/img/`: `thumb-<id>.jpg`,
   `thumb-asli-<id>.jpg`, `thumb-ms-<id>.jpg`, `thumb-ms-asli-<id>.jpg`.

`assets/asli/` tidak dipakai template lagi. Jangan dihapus: proyek lama yang
tersimpan di perangkat pengguna masih memuat gambar dari folder itu.

## Jalankan lokal

```bash
python3 -m http.server 8917
# buka http://127.0.0.1:8917/
```

Butuh server statis. Tidak jalan dari `file://` karena potongan Fabric diambil
dengan fetch.

- Galeri: `#/`
- Editor: `#/editor/<id>`, versi Melayu `#/editor/ms/<id>`
- `?template=<id>&lang=ms&sample=1` mengisi contoh fiktif untuk pengecekan.
  Mode ini tidak menyimpan apa pun.
- `?template=<id>&reset` membuka template tanpa memuat simpanan.

## Struktur

- `js/app.js`: slot foto (geser, zoom, putar 90°), teks, simpan otomatis, galeri, editor, unduh
- `js/gestures.js`: cubit, ketuk dua kali, roda mouse, seret-lepas file
- `js/lang-ms.js`, `js/lang-ms-2.js`: teks poster bahasa Melayu
- `js/templates/kit.js`: gambar, corak, dan enam susunan untuk desain bertema
- `js/templates/*.js`: definisi tiap desain, teksnya bahasa Portugis
- `js/fabric-loader.js`: menggabungkan `js/fabric/part-*.txt`, lalu memuat skrip lain

## Mengubah atau menambah bahasa poster

Teks Portugis di `js/templates/` adalah kuncinya. `js/lang-ms*.js` berisi
pasangan "teks Portugis persis" ke terjemahan, ditambah `highlight` untuk kata
yang diberi warna. Teks tanpa pasangan tampil dalam bahasa Portugis, dan huruf
mengecil sendiri bila terjemahannya lebih panjang.

Untuk bahasa baru: buat `js/lang-<kode>.js` yang mengisi
`window.POSTER_LANGS.<kode>`, daftarkan di `js/fabric-loader.js` dan
`LANG_NAMES` di `js/app.js`, tambahkan kodenya di pola alamat dalam `route()`,
tambahkan tombol `data-lang` di `index.html`, lalu buat thumbnail
`assets/img/thumb-<kode>-<id>.jpg` untuk semua template.

Terjemahan Melayu perlu dibaca penutur asli sebelum poster disebar luas.

## Penyimpanan

Proyek tersimpan otomatis di IndexedDB (`waspada-penipuan`), terpisah per
template dan bahasa: kunci `<id>` untuk Portugis dan `ms:<id>` untuk Melayu.
Kalau IndexedDB tidak tersedia, dipakai localStorage `poster-v5-*`. Isi dari
versi lama `poster-v4-*` masih dibaca.

## Deploy

Hosting statis apa pun bisa menyajikan folder ini. Tiap file dijaga di bawah
90.000 byte (batas upload Vercel connector), karena itu Fabric.js dipecah dan
gambar dikompres.
