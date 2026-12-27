'use strict';
/* Template neon: hitam grid hijau neon, blok kuning-hijau, 1 foto lebar.
   Isi poster Portugis Brasil, semua objek hidup editable. */
(window.POSTER_TEMPLATES = window.POSTER_TEMPLATES || {})['neon'] = {
  id: 'neon',
  name: 'Neon Hijau Hitam',
  tema: 'keuangan', desc: 'Satu foto lebar, gaya neon hijau di atas hitam',
  keywords: 'neon hijau hitam alerta golpe grid hazard satu foto',
  photos: 1, w: 1536, h: 2048, bg: '#050505',
  modoDefault: 'Usa histórias falsas para pedir dinheiro',
  async build(api) {
    const { W, H, fabric, text, rect, add, loadImg, createSlot, namePlate, line, polygon, circle, group } = api;
    const NEON = '#d9ff00', BLACK = '#050505', WHITE = '#ffffff';

    add(rect({ left: 0, top: 0, width: W, height: H, fill: BLACK, selectable: false, evented: false }), { role: 'bg' });

    /* grid tipis neon */
    const gridLines = [];
    for (let x = 86; x < W; x += 86) gridLines.push(line([x, 0, x, H], { stroke: 'rgba(190,225,0,.30)', strokeWidth: 1 }));
    for (let y = 86; y < H; y += 86) gridLines.push(line([0, y, W, y], { stroke: 'rgba(190,225,0,.30)', strokeWidth: 1 }));
    add(group(gridLines, { selectable: false, evented: false }), { role: 'ornamento', nome: 'Grid latar' });

    /* strip hazard diagonal di sisi-sisi */
    const hazard = await loadImg('assets/img/neon-hazard.png');
    const hazardSpots = [
      { left: 62, top: 440, w: 30, h: 305 },     // kiri atas, sempit
      { left: 1446, top: 635, w: 90, h: 300 },   // kanan tengah, lebar
      { left: 0, top: 1185, w: 62, h: 305 },     // kiri bawah
      { left: 1446, top: 1360, w: 28, h: 265 },  // kanan bawah, sempit
      { left: 205, top: 452, w: 185, h: 26 },    // kecil di atas foto
    ];
    for (const s of hazardSpots) {
      const hz = await new Promise((r) => hazard.clone(r));
      hz.set({ left: s.left, top: s.top, width: s.w, height: s.h, cropX: 40, cropY: 60 });
      add(hz, { role: 'ornamento', nome: 'Strip hazard' });
    }

    /* bingkai garis neon luar */
    add(rect({
      left: 62, top: 62, width: 1412, height: 1924, fill: 'rgba(0,0,0,0)',
      stroke: NEON, strokeWidth: 3, selectable: false, evented: false,
    }), { role: 'ornamento', nome: 'Bingkai neon' });

    /* blok kuning-hijau atas + segitiga peringatan */
    add(rect({ left: 88, top: 88, width: 1360, height: 237, fill: NEON }), { role: 'header', nome: 'Blok judul' });
    const tri = polygon(
      [{ x: 205, y: 130 }, { x: 284, y: 270 }, { x: 126, y: 270 }],
      { fill: BLACK, stroke: BLACK, strokeWidth: 10, strokeLineJoin: 'round' }
    );
    const bang = text('!', {
      left: 180, top: 168, width: 50, textAlign: 'center',
      fontFamily: 'Anton', fontSize: 92, fill: NEON,
    });
    add(group([tri, bang]), { role: 'ornamento', nome: 'Segitiga peringatan' });
    /* lebar teks terukur 1072px pada 165px, muat utuh di blok 88..1448 */
    add(text('ALERTA DE GOLPE!', {
      left: 300, top: 122, width: 1130, fontFamily: 'Anton', fontSize: 165,
      fill: BLACK, scaleX: 1.02,
    }), { role: 'titulo' });

    /* pita hitam subjudul */
    add(rect({ left: 88, top: 325, width: 1360, height: 115, fill: BLACK }), { role: 'header', nome: 'Pita subjudul' });
    add(text('FRAUDE FINANCEIRA, SCAM E ROUBO DE DINHEIRO', {
      left: 88, top: 356, width: 1360, textAlign: 'center',
      fontFamily: 'Oswald', fontWeight: 600, fontSize: 64, fill: WHITE,
    }), { role: 'subtitulo' });

    /* tanda kurung sudut di luar area foto */
    const brackets = [];
    const bx1 = 100, bx2 = 852, by1 = 480, by2 = 1560, bl = 46;
    const corners = [
      [bx1, by1, 1, 1], [bx2, by1, -1, 1], [bx1, by2, 1, -1], [bx2, by2, -1, -1],
    ];
    for (const [cx, cy, sx, sy] of corners) {
      brackets.push(line([cx, cy, cx + bl * sx, cy], { stroke: NEON, strokeWidth: 4 }));
      brackets.push(line([cx, cy, cx, cy + bl * sy], { stroke: NEON, strokeWidth: 4 }));
    }
    add(group(brackets, { selectable: false, evented: false }), { role: 'ornamento', nome: 'Kurung sudut foto' });

    /* foto portrait 4x6 */
    createSlot('foto1', 146, 525, 660, 990, 'FOTO DA PESSOA', {
      inset: 24, borderInset: 24, radius: 0, innerRadius: 0,
      frameFill: BLACK, frameStroke: NEON, frameStrokeWidth: 4,
      borderStroke: 'rgba(0,0,0,0)', borderStrokeWidth: 0,
      placeholderFill: '#d8d8d8', placeholderTextFill: '#8a8a8a', labelSize: 54,
    });

    /* tanda + di sudut dalam foto */
    const plus = [];
    for (const [cx, cy] of [[188, 567], [764, 567], [188, 1473], [764, 1473]]) {
      plus.push(line([cx - 23, cy, cx + 23, cy], { stroke: '#8fa300', strokeWidth: 3 }));
      plus.push(line([cx, cy - 23, cx, cy + 23], { stroke: '#8fa300', strokeWidth: 3 }));
    }
    add(group(plus, { selectable: false, evented: false }), { role: 'ornamento', nome: 'Tanda plus sudut' });

    /* plat nama ramping overlay bawah foto */
    namePlate(176, 1404, 600, {
      h: 78, rx: 4, fill: 'rgba(0,0,0,.92)', stroke: NEON, strokeWidth: 3,
      nameFill: NEON, cityFill: WHITE, nameSize: 40, citySize: 25,
    });

    /* kotak kanan atas: modo de ação */
    add(rect({
      left: 886, top: 480, width: 562, height: 524, fill: BLACK,
      stroke: WHITE, strokeWidth: 3,
    }), { role: 'caixa', nome: 'Kotak modus' });
    add(text('MODO DE AÇÃO:', {
      left: 922, top: 506, width: 500, fontFamily: 'Oswald', fontWeight: 700,
      fontSize: 58, fill: NEON, charSpacing: 40,
    }), { role: 'texto' });
    const items = [
      { y: 602, txt: 'Usa histórias falsas para\npedir dinheiro', role: 'modo' },
      { y: 732, txt: 'Engana vítimas com\nfalsas urgências', role: 'texto' },
      { y: 862, txt: 'Some e bloqueia após o\npagamento', role: 'texto' },
    ];
    for (const it of items) {
      add(rect({ left: 924, top: it.y + 16, width: 15, height: 15, fill: NEON }),
        { role: 'ornamento', nome: 'Penanda daftar' });
      add(text(it.txt, {
        left: 958, top: it.y, width: 474, fontFamily: 'Barlow', fontWeight: 500,
        fontSize: 46, fill: WHITE, lineHeight: 1.12,
      }), { role: it.role });
    }

    /* kotak kanan bawah kuning-hijau */
    add(rect({
      left: 886, top: 1036, width: 562, height: 524, fill: BLACK,
      stroke: WHITE, strokeWidth: 3,
    }), { role: 'caixa', nome: 'Kotak peringatan' });
    add(rect({ left: 910, top: 1060, width: 514, height: 476, fill: NEON }),
      { role: 'caixa', nome: 'Isi kotak peringatan' });
    const warn = [
      { y: 1130, txt: 'NÃO TRANSFIRA!' },
      { y: 1290, txt: 'NÃO COMPARTILHE' },
      { y: 1376, txt: 'SEUS DADOS!' },
    ];
    for (const wn of warn) {
      add(text(wn.txt, {
        left: 910, top: wn.y, width: 514, textAlign: 'center',
        fontFamily: 'Oswald', fontWeight: 700, fontSize: 60, fill: BLACK,
      }), { role: 'texto' });
    }

    /* ikon gembok */
    const lockParts = [
      circle({ left: 18, top: 0, radius: 30, fill: 'rgba(0,0,0,0)', stroke: WHITE, strokeWidth: 7 }),
      rect({ left: 0, top: 48, width: 96, height: 80, rx: 12, ry: 12, fill: BLACK, stroke: WHITE, strokeWidth: 7 }),
      circle({ left: 39, top: 74, radius: 9, fill: WHITE }),
      rect({ left: 44, top: 84, width: 8, height: 20, fill: WHITE }),
    ];
    add(group(lockParts, { left: 132, top: 1642 }), { role: 'ornamento', nome: 'Ikon gembok' });
    add(text('PROTEJA-SE!', {
      left: 258, top: 1636, width: 700, fontFamily: 'Oswald', fontWeight: 700,
      fontSize: 64, fill: WHITE,
    }), { role: 'texto' });
    add(text('Desconfie, denuncie e evite novos golpes.', {
      left: 258, top: 1722, width: 900, fontFamily: 'Barlow', fontWeight: 500,
      fontSize: 44, fill: WHITE,
    }), { role: 'texto' });
    const deco = [
      line([1090, 1688, 1448, 1688], { stroke: 'rgba(217,255,0,.75)', strokeWidth: 2 }),
      line([1090, 1748, 1448, 1748], { stroke: 'rgba(217,255,0,.75)', strokeWidth: 2 }),
    ];
    add(group(deco, { selectable: false, evented: false }), { role: 'ornamento', nome: 'Garis hias' });

    /* footer pita putih */
    add(rect({ left: 88, top: 1828, width: 1360, height: 148, fill: WHITE }),
      { role: 'banner', nome: 'Pita bawah' });
    /* scaleX mengembang dari kiri, jadi left digeser agar teks tetap
       di tengah pita 88..1448 dengan ruang aman dua sisi */
    add(text('DENUNCIE FRAUDES!', {
      left: 8, top: 1842, width: 1360, textAlign: 'center',
      fontFamily: 'Anton', fontSize: 128, fill: BLACK, scaleX: 1.12,
    }), { role: 'texto' });
  },
};
