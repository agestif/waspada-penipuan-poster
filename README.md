# Waspada Penipuan — Editor Poster

Website statis editor poster peringatan penipuan. Antarmuka bahasa
Indonesia, isi poster bahasa Portugis Brasil. Delapan template dibangun
ulang sebagai objek hidup yang bisa diedit (Fabric.js lokal, font lokal,
tanpa CDN). Foto diproses di perangkat pengguna.

## Template

1. Merah Kuning Peringatan, 2 foto, 1536×2048
2. Neon Hijau Hitam, 1 foto, 1536×2048
3. Vintage Dicari, 2 foto, 1536×2048
4. Peringatan Maksimal, 2 foto, 1536×2048
5. Gelap Merah Korporat, 2 foto, 1536×2048
6. Komik Cukup Penipuan, 2 foto, 1536×2048
7. Sirene Peringatan, 1 foto, 1122×1402
8. Merah Kuning Satu Foto, 1 foto, 1095×1437

## Jalankan lokal

```bash
cd ~/workspace/alerta-golpe-poster-deploy
python3 -m http.server 8917
# buka http://127.0.0.1:8917/
```

- Galeri: `#/` dengan pencarian dan filter 1 Foto / 2 Foto.
- Editor langsung: `#/editor/<id-template>` atau `?template=<id>`.
- `?template=<id>&sample=1` mengisi contoh fiktif untuk QC.
- Proyek tersimpan otomatis di browser, terpisah per template.
- Deploy: hosting statis apa pun (Vercel) menyajikan folder ini.

## Salinan deploy

Folder ini salinan deploy dari prototype, dioptimasi agar tiap file di
bawah 90.000 byte (batas upload Vercel connector): ornamen PNG jadi WebP,
thumbnail dan tekstur kertas vintage dikompres, dan Fabric.js dipecah ke
`js/fabric/part-*.txt` yang dimuat lokal oleh `js/fabric-loader.js`
(tanpa CDN). Butuh server statis, tidak jalan dari `file://` karena
chunk Fabric diambil dengan fetch. Kunci autosave `poster-v3-`.
