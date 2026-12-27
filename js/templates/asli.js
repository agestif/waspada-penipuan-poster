'use strict';
/* Kelompok Paling Simpel: gambar asli kiriman Adna utuh sebagai latar,
   pengguna cuma tambah foto ke kotak abu-abu, lalu simpan. Tanpa edit teks.
   Latar dipecah 6 potongan WebP agar tiap file deploy di bawah 90KB,
   disusun kembali tanpa celah pada dimensi asli. */
(function () {
  const R = (window.POSTER_TEMPLATES = window.POSTER_TEMPLATES || {});

  function define(cfg) {
    R[cfg.id] = {
      id: cfg.id, name: cfg.name, desc: cfg.desc, keywords: cfg.keywords,
      photos: cfg.slots.length, w: cfg.w, h: cfg.h, bg: cfg.bg,
      group: 'asli', mode: 'foto', thumb: 'assets/img/thumb-asli-' + cfg.asset + '.jpg',
      clipPolygons: cfg.clipPolygons || null,
      modoDefault: '',
      async build(api) {
        const { add, rect, text, loadImg, createRawSlot } = api;
        add(rect({ left: 0, top: 0, width: cfg.w, height: cfg.h, fill: cfg.bg, selectable: false, evented: false }), { role: 'bg' });
        const n = 6;
        for (let i = 0; i < n; i++) {
          const y0 = Math.floor(cfg.h * i / n);
          const y1 = Math.floor(cfg.h * (i + 1) / n);
          const img = await loadImg('assets/asli/' + cfg.asset + '-' + (i + 1) + '.webp');
          img.set({ left: 0, top: y0, scaleX: cfg.w / img.width, scaleY: (y1 - y0) / img.height, selectable: false, evented: false });
          add(img, { role: 'bg', nome: 'Gambar asli' });
        }
        cfg.slots.forEach((s, i) => {
          createRawSlot(i === 0 ? 'foto1' : 'foto2', s[0], s[1], s[2], s[3], s[4] || 0, s[5] == null ? 20 : s[5], s[6] || null);
        });
        /* stiker asli hasil ekstrak dari gambar kiriman, posisi persis aslinya,
           pekat menimpa foto tanpa bayangan ganda */
        for (const st of cfg.stickers || []) {
          const img = await loadImg('assets/asli/' + st.img + '.webp');
          img.set({ left: st.left, top: st.top });
          add(img, { role: 'adesivo', nome: 'Stiker ' + st.label });
        }
        void text;
      },
    };
  }

  define({
    id: 'asli-atencao-2foto', asset: 'atencao-2foto', name: 'Merah Kuning 2 Foto',
    desc: 'Template asli, tinggal tambah foto orang dan bukti',
    keywords: 'asli simpel merah kuning atencao dua foto',
    w: 1536, h: 2048, bg: '#050505',
    slots: [[42, 387, 680, 488, 0, 24], [42, 946, 680, 488, 0, 24]],
    stickers: [{ label: 'GOLPISTA', img: 'stiker-atencao-2foto', left: 85, top: 715 }],
  });
  define({
    id: 'asli-neon', asset: 'neon', name: 'Neon Hijau Hitam',
    desc: 'Template asli, tinggal tambah satu foto lebar',
    keywords: 'asli simpel neon hijau hitam satu foto',
    w: 1536, h: 2048, bg: '#050505',
    slots: [[151, 520, 1234, 487, 0, 8]],
  });
  define({
    id: 'asli-vintage', asset: 'vintage', name: 'Vintage Dicari',
    desc: 'Template asli, tinggal tambah foto orang dan bukti',
    keywords: 'asli simpel vintage procura-se dicari dua foto',
    w: 1536, h: 2048, bg: '#f3ead6',
    slots: [[148, 677, 561, 459, 0, 0], [148, 1214, 561, 461, 0, 0]],
    stickers: [{ label: 'GOLPISTA', img: 'stiker-vintage', left: 150, top: 1000 }],
  });
  define({
    id: 'asli-alerta-maximo', asset: 'alerta-maximo', name: 'Peringatan Maksimal',
    desc: 'Template asli, tinggal tambah foto orang dan bukti',
    keywords: 'asli simpel alerta maximo peringatan maksimal dua foto',
    w: 1536, h: 2048, bg: '#050505',
    slots: [[42, 569, 680, 395, 0, 24], [42, 1033, 680, 400, 0, 24]],
    stickers: [{ label: 'GOLPISTA', img: 'stiker-alerta-maximo', left: 85, top: 905 }],
  });
  define({
    id: 'asli-korporat', asset: 'korporat', name: 'Gelap Merah Korporat',
    desc: 'Template asli, tinggal tambah foto orang dan bukti',
    keywords: 'asli simpel korporat gelap merah dua foto',
    w: 1536, h: 2048, bg: '#0a0f1a',
    slots: [[76, 653, 644, 435, 0, 0], [77, 1162, 643, 434, 0, 0]],
    stickers: [{ label: 'GOLPISTA', img: 'stiker-korporat', left: 70, top: 1000 }],
  });
  define({
    id: 'asli-komik', asset: 'komik', name: 'Komik Cukup Penipuan',
    desc: 'Template asli, tinggal tambah foto orang dan bukti',
    keywords: 'asli simpel komik chega golpes dua foto miring',
    w: 1536, h: 2048, bg: '#f1e8cf',
    /* polygon persis area abu-abu di dalam frame miring asli, diukur dari gambar kiriman */
    slots: [
      [145, 771, 542, 355, 0, 0, [[145, 803], [669, 772], [687, 1094], [159, 1125]]],
      [150, 1213, 543, 355, 0, 0, [[150, 1244], [674, 1214], [693, 1535], [164, 1567]]],
    ],
    clipPolygons: {
      foto1: [[145, 803], [669, 772], [687, 1094], [159, 1125]],
      foto2: [[150, 1244], [674, 1214], [693, 1535], [164, 1567]],
    },
    stickers: [
      { label: 'GOLPISTA', img: 'stiker-komik-golpista', left: 70, top: 720 },
      { label: 'PROVA', img: 'stiker-komik-prova', left: 70, top: 1160 },
    ],
  });
  define({
    id: 'asli-sirene', asset: 'sirene', name: 'Sirene Peringatan',
    desc: 'Template asli, tinggal tambah satu foto',
    keywords: 'asli simpel sirene alerta golpe satu foto',
    w: 1122, h: 1402, bg: '#1a0505',
    slots: [[42, 354, 503, 597, 0, 24]],
  });
  define({
    id: 'asli-atencao-1foto', asset: 'atencao-1foto', name: 'Merah Kuning 1 Foto',
    desc: 'Template asli, tinggal tambah satu foto',
    keywords: 'asli simpel merah kuning atencao satu foto',
    w: 1095, h: 1437, bg: '#050505',
    slots: [[31, 271, 484, 734, 0, 24]],
    stickers: [{ label: 'GOLPISTA', img: 'stiker-atencao-1foto', left: 25, top: 865 }],
  });
})();
