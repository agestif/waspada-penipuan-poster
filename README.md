# Waspada Penipuan: Editor Poster

Website statis untuk membuat poster peringatan penipuan. Antarmuka bahasa
Indonesia, isi poster bahasa Portugis Brasil atau Melayu. Fabric.js dan font
disimpan lokal, tanpa CDN dan tanpa proses build. Foto diproses di perangkat
pengguna dan tidak diunggah.

## Template

Ada 8 desain, masing-masing dalam 2 jenis (total 16):

- **Tinggal tambah foto** (`asli-*`): pengguna cuma memasukkan foto. Versi
  Portugis memakai gambar jadi dengan teks menyatu. Versi Melayu memakai
  template hidup dari desain yang sama, tanpa plat nama.
- **Bisa isi nama**: semua elemen hidup dan bisa diedit.

| Desain | ID | Foto | Ukuran jenis "Bisa isi nama" |
|---|---|---|---|
| Merah Kuning Peringatan | `atencao-2foto` | 2 | 1536×2048 |
| Neon Hijau Hitam | `neon` | 1 | 1536×2048 |
| Vintage Dicari | `vintage` | 2 | 1536×2048 |
| Peringatan Maksimal | `alerta-maximo` | 2 | 1536×2048 |
| Gelap Merah Korporat | `korporat` | 2 | 1536×2048 |
| Komik Cukup Penipuan | `komik` | 2 | 1536×2048 |
| Sirene Peringatan | `sirene` | 1 | 1122×1402 |
| Merah Kuning Satu Foto | `atencao-1foto` | 1 | 1095×1437 |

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

- `js/app.js`: slot foto, teks, simpan otomatis, galeri, editor, unduh
- `js/gestures.js`: cubit, ketuk dua kali, roda mouse, seret-lepas file
- `js/lang-ms.js`: teks poster bahasa Melayu
- `js/templates/*.js`: definisi tiap desain, teksnya bahasa Portugis
- `js/fabric-loader.js`: menggabungkan `js/fabric/part-*.txt`, lalu memuat skrip lain

## Mengubah atau menambah bahasa poster

Teks Portugis di `js/templates/` adalah kuncinya. `js/lang-ms.js` berisi
pasangan "teks Portugis persis" ke terjemahan, ditambah `highlight` untuk kata
yang diberi warna. Teks tanpa pasangan tampil dalam bahasa Portugis, dan huruf
mengecil sendiri bila terjemahannya lebih panjang.

Untuk bahasa baru: buat `js/lang-<kode>.js` yang mengisi
`window.POSTER_LANGS.<kode>`, daftarkan di `js/fabric-loader.js` dan
`LANG_NAMES` di `js/app.js`, tambahkan kodenya di pola alamat dalam `route()`,
tambahkan tombol `data-lang` di `index.html`, lalu buat thumbnail
`assets/img/thumb-<kode>-<id>.jpg` untuk ke-16 template.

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
