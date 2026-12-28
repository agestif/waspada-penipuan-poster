'use strict';
/* Template komik pop: CHEGA DE GOLPES!, 2 foto miring.
   Isi poster Portugis Brasil, semua objek hidup editable. */
(window.POSTER_TEMPLATES = window.POSTER_TEMPLATES || {})['komik'] = {
  id: 'komik',
  name: 'Komik Cukup Penipuan',
  desc: 'Gaya komik pop, foto orang vertikal dan bukti horizontal',
  keywords: 'komik pop chega golpes teal kuning merah dua foto',
  photos: 2, w: 1536, h: 2048, bg: '#f1e8cf',
  modoDefault: 'Promete lucros rápidos e some com o dinheiro',
  async build(api) {
    const { W, H, fabric, text, rect, add, shadow, loadImg, createSlot, namePlate, polygon, group } = api;
    const TEAL = '#07333d', TEAL2 = '#0b4653', YELLOW = '#ffc400', RED = '#e63329',
      CREAM = '#f7f2df', INK = '#111111';

    const panel = (pts, fill, nome) => add(polygon(pts, {
      fill, stroke: CREAM, strokeWidth: 14, strokeLineJoin: 'round', objectCaching: false,
    }), { role: 'painel', nome });
    const halftone = async (src, left, top, pts) => {
      const img = await loadImg(src);
      img.set({ left, top, selectable: false, evented: false, objectCaching: false });
      img.clipPath = new fabric.Polygon(pts, { absolutePositioned: true });
      add(img, { role: 'ornamento', nome: 'Titik halftone' });
    };
    const slash = (pts, fill) => add(polygon(pts, { fill, selectable: false, evented: false, objectCaching: false }),
      { role: 'ornamento', nome: 'Garis kecepatan' });

    /* latar krem + panel kepala teal */
    add(rect({ left: 0, top: 0, width: W, height: H, fill: '#f1e8cf', selectable: false, evented: false }), { role: 'bg' });
    const headPts = [{ x: 42, y: 42 }, { x: 1494, y: 42 }, { x: 1494, y: 655 }, { x: 42, y: 792 }];
    panel(headPts, TEAL, 'Panel kepala teal');
    await halftone('assets/img/komik-halftone-teal.png', 42, 42, headPts);

    /* garis kecepatan sudut */
    slash([{ x: 1330, y: 42 }, { x: 1494, y: 42 }, { x: 1395, y: 165 }], YELLOW);
    slash([{ x: 1330, y: 215 }, { x: 1494, y: 150 }, { x: 1494, y: 215 }, { x: 1380, y: 270 }], RED);
    slash([{ x: 42, y: 470 }, { x: 215, y: 500 }, { x: 42, y: 545 }], RED);
    slash([{ x: 42, y: 580 }, { x: 240, y: 560 }, { x: 42, y: 660 }], YELLOW);
    slash([{ x: 42, y: 300 }, { x: 190, y: 330 }, { x: 42, y: 365 }], INK);

    /* ledakan tanda seru */
    const star = [];
    for (let i = 0; i < 28; i++) {
      const a = (Math.PI * i) / 14 - Math.PI / 2;
      const r = i % 2 ? 108 : 152;
      star.push({ x: 215 + r * Math.cos(a), y: 228 + r * Math.sin(a) });
    }
    add(polygon(star, { fill: YELLOW, stroke: INK, strokeWidth: 7, strokeLineJoin: 'round', objectCaching: false }),
      { role: 'ornamento', nome: 'Ledakan tanda seru' });
    add(text('!', {
      left: 155, top: 108, width: 120, textAlign: 'center', fontFamily: 'Luckiest Guy',
      fontSize: 215, fill: INK,
    }), { role: 'ornamento', nome: 'Tanda seru' });

    /* judul */
    add(text('CHEGA DE', {
      left: 345, top: 92, width: 1120, fontFamily: 'Luckiest Guy', fontSize: 212, angle: -2,
      fill: YELLOW, stroke: INK, strokeWidth: 9, shadow: shadow('rgba(0,0,0,1)', 0, 9, 9),
    }), { role: 'titulo' });
    add(text('GOLPES!', {
      left: 228, top: 292, width: 1240, fontFamily: 'Luckiest Guy', fontSize: 302, angle: -2,
      fill: YELLOW, stroke: INK, strokeWidth: 11, shadow: shadow('rgba(0,0,0,1)', 0, 11, 11),
    }), { role: 'titulo' });

    /* pita merah miring */
    const ribbon = group([
      polygon([{ x: -52, y: 14 }, { x: 0, y: 14 }, { x: 0, y: 78 }, { x: -52, y: 78 }, { x: -24, y: 46 }],
        { fill: '#b71f18', stroke: INK, strokeWidth: 5, objectCaching: false }),
      polygon([{ x: 1180, y: 14 }, { x: 1232, y: 14 }, { x: 1204, y: 46 }, { x: 1232, y: 78 }, { x: 1180, y: 78 }],
        { fill: '#b71f18', stroke: INK, strokeWidth: 5, objectCaching: false }),
      rect({ left: 0, top: 0, width: 1180, height: 92, fill: RED, stroke: INK, strokeWidth: 6 }),
    ], { left: 205, top: 612, angle: -4.2 });
    add(ribbon, { role: 'banner', nome: 'Pita merah SCAM' });
    add(text('SCAM, DESVIO DE DINHEIRO E PREJUÍZOS', {
      left: 262, top: 630, width: 1170, textAlign: 'center', angle: -4.2,
      fontFamily: 'Barlow Condensed', fontWeight: 700, fontSize: 60, fill: CREAM,
    }), { role: 'texto' });

    /* panel tengah: merah kiri, kuning kanan */
    const redPts = [{ x: 42, y: 852 }, { x: 672, y: 768 }, { x: 652, y: 1642 }, { x: 42, y: 1622 }];
    panel(redPts, RED, 'Panel merah foto');
    await halftone('assets/img/komik-halftone-merah.png', 42, 778, redPts);
    const yelPts = [{ x: 652, y: 700 }, { x: 1494, y: 662 }, { x: 1494, y: 1732 }, { x: 612, y: 1658 }];
    panel(yelPts, YELLOW, 'Panel kuning peringatan');
    await halftone('assets/img/komik-halftone-kuning.png', 612, 662, yelPts);
    slash([{ x: 42, y: 1450 }, { x: 130, y: 1480 }, { x: 42, y: 1545 }], INK);
    slash([{ x: 1350, y: 1560 }, { x: 1494, y: 1520 }, { x: 1494, y: 1580 }, { x: 1380, y: 1600 }], INK);

    /* dua slot foto miring + bayangan teal */
    const slotOpts = {
      inset: 24, borderInset: 24, radius: 6, innerRadius: 2,
      frameFill: CREAM, frameStroke: INK, frameStrokeWidth: 6,
      borderStroke: 'rgba(0,0,0,0)', borderStrokeWidth: 0,
      placeholderFill: '#d9dde2', placeholderTextFill: '#7a7a7a', angle: -2, labelSize: 46,
    };
    const shadowFrame = (x, y, w, h) => add(rect({
      left: x + 16, top: y + 16, width: w + 48, height: h + 48,
      fill: TEAL2, stroke: INK, strokeWidth: 5, angle: -2, selectable: false, evented: false,
    }), { role: 'ornamento', nome: 'Bayangan bingkai foto' });
    /* frame orang vertikal kiri, frame bukti horizontal kanan atas */
    shadowFrame(76, 772, 540, 810);
    createSlot('foto1', 100, 796, 540, 810, 'FOTO DA PESSOA', slotOpts);
    shadowFrame(751, 702, 630, 420);
    createSlot('foto2', 775, 726, 630, 420, 'FOTO DA PROVA', slotOpts);

    /* label GOLPISTA dan PROVA */
    const label = (str, x, y, w, fill, txtFill, nome, extra) => {
      const g = group([
        rect({ left: 0, top: 0, width: w, height: 84, fill, stroke: INK, strokeWidth: 6,
          shadow: shadow('rgba(0,0,0,.45)', 0, 6, 6) }),
        text(str, {
          left: 0, top: 9, width: w, textAlign: 'center', fontFamily: 'Archivo Black',
          fontSize: 56, fill: txtFill,
        }),
      ], { left: x, top: y, angle: -7 });
      add(g, Object.assign({ role: 'adesivo', nome }, extra));
    };
    label('GOLPISTA', 66, 768, 336, RED, CREAM, 'Label GOLPISTA', { bawah: 24 });
    label('PROVA', 750, 706, 252, YELLOW, INK, 'Label PROVA');

    /* plat nama overlay bawah foto 2, ikut miring */
    namePlate(134, 1500, 484, {
      h: 80, angle: -2, fill: 'rgba(5,22,28,.94)', stroke: YELLOW, strokeWidth: 4,
      nameFill: YELLOW, cityFill: '#fff', nameSize: 40, citySize: 26, rx: 8,
    });

    /* kanan: CUIDADO COM GOLPES! */
    add(text('CUIDADO COM', {
      left: 720, top: 1178, width: 740, textAlign: 'center', fontFamily: 'Archivo Black',
      fontSize: 56, fill: INK,
    }), { role: 'texto' });
    add(text('GOLPES!', {
      left: 720, top: 1236, width: 740, textAlign: 'center', fontFamily: 'Archivo Black', fontSize: 78, fill: RED,
    }), { role: 'texto' });

    /* pita teal Atenção para: */
    const atencao = group([
      polygon([{ x: -34, y: 8 }, { x: 0, y: 8 }, { x: 0, y: 64 }, { x: -34, y: 64 }, { x: -14, y: 36 }],
        { fill: TEAL, objectCaching: false }),
      polygon([{ x: 430, y: 8 }, { x: 464, y: 8 }, { x: 444, y: 36 }, { x: 464, y: 64 }, { x: 430, y: 64 }],
        { fill: TEAL, objectCaching: false }),
      rect({ left: 0, top: 0, width: 430, height: 72, fill: TEAL }),
      text('Atenção para:', {
        left: 0, top: 7, width: 430, textAlign: 'center', fontFamily: 'Barlow',
        fontWeight: 700, fontSize: 52, fill: '#fff',
      }),
    ] , { left: 885, top: 1324, scaleX: 0.88, scaleY: 0.88 });
    add(atencao, { role: 'banner', nome: 'Pita Atenção para' });

    /* daftar bullet belah ketupat merah */
    const items = [
      { y: 1396, txt: 'Promete lucros rápidos e some', role: 'modo' },
      { y: 1470, txt: 'Abusa da confiança, pede empréstimo', role: 'texto' },
      { y: 1544, txt: 'Destrói vidas, prejuízos enormes', role: 'texto' },
    ];
    for (const it of items) {
      add(polygon([
        { x: 742, y: it.y + 8 }, { x: 760, y: it.y + 26 }, { x: 742, y: it.y + 44 }, { x: 724, y: it.y + 26 },
      ], { fill: RED, objectCaching: false }), { role: 'ornamento', nome: 'Bullet belah ketupat' });
      add(text(it.txt, {
        left: 782, top: it.y, width: 680, fontFamily: 'Barlow', fontWeight: 600,
        fontSize: 35, fill: '#151515', lineHeight: 1.08,
      }), { role: it.role });
    }

    /* kotak putih miring */
    const caixa = group([
      rect({ left: 0, top: 0, width: 612, height: 64, fill: '#fff8e8', stroke: INK, strokeWidth: 9,
        shadow: shadow('rgba(0,0,0,.4)', 0, 8, 8) }),
      text('NÃO FAÇA PAGAMENTOS! DENUNCIE!', {
        left: 18, top: 12, width: 576, textAlign: 'center', fontFamily: 'Barlow Condensed',
        fontWeight: 700, fontSize: 42, fill: RED,
      }),
    ] , { left: 776, top: 1626, angle: -3 });
    add(caixa, { role: 'banner', nome: 'Kotak DENUNCIE' });

    /* footer hitam */
    const footPts = [{ x: 42, y: 1648 }, { x: 1494, y: 1748 }, { x: 1494, y: 2006 }, { x: 42, y: 2006 }];
    panel(footPts, '#0a1418', 'Panel footer hitam');

    const shield = await loadImg('assets/img/komik-escudo.webp');
    shield.set({ left: 108, top: 1682, scaleX: 208 / shield.width, scaleY: 208 / shield.width });
    add(shield, { role: 'ornamento', nome: 'Perisai gembok' });
    add(text('PROTEJA-SE!', {
      left: 352, top: 1712, width: 640, fontFamily: 'Archivo Black', fontSize: 76, fill: YELLOW,
    }), { role: 'texto' });
    add(text('Desconfie, denuncie e\najude a evitar novos golpes.', {
      left: 356, top: 1806, width: 640, fontFamily: 'Barlow', fontWeight: 600,
      fontSize: 44, fill: '#fff', lineHeight: 1.14,
    }), { role: 'texto' });

    /* banner kuning bawah */
    add(polygon([
      { x: 262, y: 1918 }, { x: 1494, y: 1918 }, { x: 1494, y: 2006 }, { x: 208, y: 2006 },
    ], { fill: YELLOW, objectCaching: false }), { role: 'banner', nome: 'Banner bawah kuning' });
    add(text('DENUNCIE E COMPARTILHE!', {
      left: 318, top: 1924, width: 930, fontFamily: 'Barlow Condensed', fontWeight: 700,
      fontStyle: 'italic', fontSize: 86, fill: INK,
    }), { role: 'texto' });

    const mega = await loadImg('assets/img/komik-megafone.webp');
    mega.set({ left: 1124, top: 1646, scaleX: 344 / mega.width, scaleY: 344 / mega.width });
    add(mega, { role: 'ornamento', nome: 'Megafon' });

    /* bingkai luar */
    add(rect({
      left: 42, top: 42, width: W - 84, height: H - 84, fill: 'rgba(0,0,0,0)',
      stroke: INK, strokeWidth: 7, selectable: false, evented: false,
    }), { role: 'linha', nome: 'Bingkai luar' });
  },
};
