'use strict';
/* Template 1: merah kuning ATENÇÃO 2 foto (sudah disetujui Adna).
   Isi poster Portugis Brasil, semua objek hidup editable. */
(window.POSTER_TEMPLATES = window.POSTER_TEMPLATES || {})['atencao-2foto'] = {
  id: 'atencao-2foto',
  name: 'Merah Kuning Peringatan',
  desc: 'Dua foto, gaya peringatan keras merah kuning',
  keywords: 'merah kuning atencao peringatan dua foto',
  photos: 2, w: 1536, h: 2048, bg: '#050505',
  modoDefault: 'Solicitando dinheiro com histórias falsas',
  async build(api) {
    const { W, H, text, rect, brush, add, loadImg, createSlot, namePlate, shadow } = api;
    const RED = '#f40000', RED2 = '#e10600', YELLOW = '#ffee00', BLACK = '#050505';

    add(rect({ left: 0, top: 0, width: W, height: H, fill: BLACK, selectable: false, evented: false }), { role: 'bg' });
    add(rect({ left: 0, top: 0, width: W, height: 332, fill: RED }), { role: 'header', nome: 'Pita atas' });
    add(rect({ left: 0, top: 332, width: W, height: 10, fill: YELLOW, selectable: false, evented: false }), { role: 'header-line' });

    const tri = await loadImg('assets/img/triangulo.webp');
    tri.set({ left: 30, top: 16 });
    add(tri, { role: 'ornamento', nome: 'Segitiga peringatan' });

    add(text('ATENÇÃO!', {
      left: 366, top: 54, width: 1156, fontFamily: 'Anton', fontSize: 194, skewX: -3, fill: YELLOW,
      stroke: '#000', strokeWidth: 13, charSpacing: -8, shadow: shadow('rgba(0,0,0,.85)', 0, 7, 7),
    }), { role: 'titulo' });

    add(text('ESTA PESSOA É SUSPEITA DE GOLPE!', {
      left: 20, top: 238, width: 1496, textAlign: 'center',
      fontFamily: 'Barlow Condensed', fontWeight: 700, fontStyle: 'italic', fontSize: 90,
      fill: '#fff', stroke: '#000', strokeWidth: 7, shadow: shadow('rgba(0,0,0,.9)', 0, 4, 4),
    }), { role: 'subtitulo' });

    /* frame orang vertikal kiri, frame bukti horizontal kanan atas */
    createSlot('foto1', 42, 387, 650, 975, 'FOTO DA PESSOA');
    createSlot('foto2', 801, 387, 693, 462, 'FOTO DA PROVA');

    const stickerBg = rect({ left: 0, top: 0, width: 562, height: 142, rx: 26, ry: 26, fill: RED, stroke: '#fff', strokeWidth: 7 });
    const stickerTx = text('GOLPISTA', {
      left: 0, top: 14, width: 562, textAlign: 'center', fontFamily: 'Anton', fontSize: 106,
      fill: '#fff', stroke: '#000', strokeWidth: 6,
    });
    const sticker = new fabric.Group([stickerBg, stickerTx], { left: 60, top: 1106, angle: -7 });
    add(sticker, { role: 'adesivo', nome: 'Stiker GOLPISTA', bawah: 40 });
    const provaBg = rect({ left: 0, top: 0, width: 300, height: 92, rx: 18, ry: 18, fill: YELLOW, stroke: '#000', strokeWidth: 6 });
    const provaTx = text('PROVA', { left: 0, top: 12, width: 300, textAlign: 'center', fontFamily: 'Anton', fontSize: 66, fill: '#000' });
    add(new fabric.Group([provaBg, provaTx], { left: 812, top: 396, angle: -4 }), { role: 'adesivo', nome: 'Label PROVA' });

    add(brush(795, 872, 705, 160, YELLOW, 11), { role: 'banner', nome: 'Banner kuning' });
    add(text('CUIDADO COM', {
      left: 812, top: 880, width: 670, textAlign: 'center', fontFamily: 'Anton', fontSize: 62, skewX: -3, fill: '#000',
    }), { role: 'texto' });
    add(text('FRAUDES!', {
      left: 812, top: 940, width: 670, textAlign: 'center', fontFamily: 'Anton', fontSize: 96, skewX: -3,
      fill: RED2, stroke: '#7a0000', strokeWidth: 2,
    }), { role: 'texto' });
    add(text('Esta pessoa pode estar:', {
      left: 806, top: 1040, width: 688, fontFamily: 'Barlow', fontWeight: 700, fontStyle: 'italic',
      fontSize: 46, fill: '#fff',
    }), { role: 'texto' });

    const check = await loadImg('assets/img/check.webp');
    const items = [
      { y: 1096, txt: 'Solicitando dinheiro com histórias falsas', role: 'modo' },
      { y: 1177, txt: 'Usando dados pessoais para aplicar golpes', role: 'texto' },
      { y: 1258, txt: 'Prometendo empregos, benefícios ou prêmios inexistentes', role: 'texto' },
    ];
    for (const it of items) {
      const c = await new Promise((r) => check.clone(r));
      c.set({ left: 804, top: it.y, scaleX: 76 / c.width, scaleY: 76 / c.height });
      add(c, { role: 'ornamento', nome: 'Ikon centang' });
      add(text(it.txt, {
        left: 896, top: it.y + 2, width: 598, fontFamily: 'Barlow', fontWeight: 600, fontStyle: 'italic',
        fontSize: 38, fill: '#fff', lineHeight: 1.08,
      }), { role: it.role });
    }

    add(brush(795, 1344, 705, 104, RED, 23), { role: 'banner', nome: 'Banner merah' });
    add(text('NÃO FAÇA PAGAMENTOS!\nNÃO COMPARTILHE SEUS DADOS!', {
      left: 812, top: 1349, width: 670, textAlign: 'center', fontFamily: 'Barlow Condensed',
      fontWeight: 700, fontStyle: 'italic', fontSize: 46, fill: '#fff', lineHeight: 1.05,
      stroke: '#000', strokeWidth: 5,
    }), { role: 'texto' });

    namePlate(66, 1252, 602, { fill: 'rgba(5,5,5,.94)', stroke: YELLOW, nameFill: YELLOW, cityFill: '#fff' });

    const shield = await loadImg('assets/img/escudo.webp');
    shield.set({ left: 22, top: 1458 });
    add(shield, { role: 'ornamento', nome: 'Perisai' });
    add(text('PROTEJA-SE!', {
      left: 300, top: 1482, width: 940, textAlign: 'center', fontFamily: 'Archivo Black',
      fontSize: 122, fill: '#fff', charSpacing: -10,
    }), { role: 'texto' });
    add(text('Desconfie, denuncie e\najude a evitar novos golpes.', {
      left: 330, top: 1612, width: 880, textAlign: 'center', fontFamily: 'Barlow',
      fontWeight: 600, fontStyle: 'italic', fontSize: 57, fill: '#fff', lineHeight: 1.12,
    }), { role: 'texto' });
    const mega = await loadImg('assets/img/megafone.webp');
    mega.set({ left: 1266, top: 1458, scaleX: 0.95, scaleY: 0.95 });
    add(mega, { role: 'ornamento', nome: 'Megafon' });

    add(brush(16, 1784, 1504, 226, YELLOW, 37), { role: 'banner', nome: 'Banner bawah' });
    add(text('DENUNCIE FRAUDES!', {
      left: 44, top: 1814, width: 1448, textAlign: 'center', fontFamily: 'Anton', fontSize: 148, skewX: -3,
      fill: '#000', charSpacing: -6,
    }), { role: 'texto' });
    add(rect({
      left: 130, top: 1966, width: 1276, height: 17, rx: 8, ry: 8, fill: RED, angle: -0.7,
    }), { role: 'linha', nome: 'Garis bawah' });
  },
};
