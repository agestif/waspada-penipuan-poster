'use strict';
/* Template: merah kuning ATENÇÃO 1 foto potret besar.
   Saudara atencao-2foto, kanvas 1095x1437. Isi poster Portugis Brasil,
   semua objek hidup editable. */
(window.POSTER_TEMPLATES = window.POSTER_TEMPLATES || {})['atencao-1foto'] = {
  id: 'atencao-1foto',
  name: 'Merah Kuning Satu Foto',
  desc: 'Satu foto potret besar, gaya peringatan keras merah kuning',
  keywords: 'merah kuning atencao peringatan satu foto potret',
  photos: 1, w: 1095, h: 1437, bg: '#050505',
  modoDefault: 'Solicitando dinheiro com histórias falsas',
  async build(api) {
    const { W, H, text, rect, brush, add, loadImg, createSlot, namePlate, shadow } = api;
    const RED = '#f40000', RED2 = '#e10600', YELLOW = '#ffee00', BLACK = '#050505';

    add(rect({ left: 0, top: 0, width: W, height: H, fill: BLACK, selectable: false, evented: false }), { role: 'bg' });
    add(rect({ left: 0, top: 0, width: W, height: 240, fill: RED }), { role: 'header', nome: 'Pita atas' });
    add(rect({ left: 0, top: 232, width: W, height: 8, fill: YELLOW, selectable: false, evented: false }), { role: 'header-line' });

    const tri = await loadImg('assets/img/triangulo.webp');
    tri.set({ left: 26, top: 10, scaleX: 0.62, scaleY: 0.62 });
    add(tri, { role: 'ornamento', nome: 'Segitiga peringatan' });

    add(text('ATENÇÃO!', {
      left: 248, top: 30, width: 838, fontFamily: 'Anton', fontSize: 132, skewX: -3, scaleX: 1.28, fill: YELLOW,
      stroke: '#000', strokeWidth: 10, charSpacing: -6, shadow: shadow('rgba(0,0,0,.85)', 0, 5, 5),
    }), { role: 'titulo' });

    add(text('ESTA PESSOA É SUSPEITA DE GOLPE!', {
      left: 14, top: 158, width: 1067, textAlign: 'center',
      fontFamily: 'Barlow Condensed', fontWeight: 700, fontStyle: 'italic', fontSize: 79,
      fill: '#fff', stroke: '#000', strokeWidth: 6, shadow: shadow('rgba(0,0,0,.9)', 0, 3, 3),
    }), { role: 'subtitulo' });

    /* foto potret besar kiri: isi x30..515, y271..1005 */
    createSlot('foto1', 30, 271, 486, 729, 'FOTO DA PESSOA', {
      inset: 18, borderInset: 9, radius: 30, innerRadius: 18,
      frameStrokeWidth: 9, borderStrokeWidth: 4, labelSize: 40,
    });

    /* plat nama ramping di dalam bawah foto, di atas stiker GOLPISTA */
    namePlate(58, 902, 430, {
      h: 68, rx: 12, strokeWidth: 4, nameSize: 36, citySize: 22,
      fill: 'rgba(5,5,5,.94)', stroke: YELLOW, nameFill: YELLOW, cityFill: '#fff',
    });

    const stickerBg = rect({ left: 0, top: 0, width: 460, height: 116, rx: 20, ry: 20, fill: RED, stroke: '#fff', strokeWidth: 6 });
    const stickerTx = text('GOLPISTA', {
      left: -35, top: 8, width: 460, textAlign: 'center', fontFamily: 'Anton', fontSize: 96, scaleX: 1.15,
      fill: '#fff', stroke: '#000', strokeWidth: 5,
    });
    const sticker = new fabric.Group([stickerBg, stickerTx], { left: 42, top: 870, angle: -7 });
    add(sticker, { role: 'adesivo', nome: 'Stiker GOLPISTA', bawah: 14 });

    /* banner dipertinggi dan teks diperkecil supaya dua baris utuh
       di dalam sapuan kuning, tidak terpotong tepi sobek brush */
    add(brush(540, 244, 545, 190, YELLOW, 11), { role: 'banner', nome: 'Banner kuning' });
    add(text('CUIDADO COM', {
      left: 492, top: 260, width: 530, textAlign: 'center', fontFamily: 'Anton', fontSize: 64, skewX: -3, scaleX: 1.22, fill: '#000',
    }), { role: 'texto' });
    add(text('FRAUDES!', {
      left: 497, top: 324, width: 530, textAlign: 'center', fontFamily: 'Anton', fontSize: 96, skewX: -3, scaleX: 1.2,
      fill: RED2, stroke: '#7a0000', strokeWidth: 2,
    }), { role: 'texto' });
    add(text('Esta pessoa pode estar:', {
      left: 560, top: 438, width: 520, fontFamily: 'Barlow Condensed', fontWeight: 700, fontStyle: 'italic',
      fontSize: 54, fill: '#fff',
    }), { role: 'texto' });

    const check = await loadImg('assets/img/check.webp');
    const items = [
      { y: 498, txt: 'Solicitando dinheiro\ncom histórias falsas', role: 'modo' },
      { y: 590, txt: 'Usando dados pessoais\npara aplicar golpes', role: 'texto' },
      { y: 682, txt: 'Prometendo empregos,\nbenefícios ou prêmios\ninexistentes', role: 'texto' },
    ];
    for (const it of items) {
      const c = await new Promise((r) => check.clone(r));
      c.set({ left: 558, top: it.y, scaleX: 82 / c.width, scaleY: 82 / c.height });
      add(c, { role: 'ornamento', nome: 'Ikon centang' });
      add(text(it.txt, {
        left: 654, top: it.y - 4, width: 428, fontFamily: 'Barlow Condensed', fontWeight: 600, fontStyle: 'italic',
        fontSize: 44, fill: '#fff', lineHeight: 0.98,
      }), { role: it.role });
    }

    add(brush(540, 838, 545, 186, RED, 23), { role: 'banner', nome: 'Banner merah' });
    add(text('NÃO FAÇA PAGAMENTOS.', {
      left: 550, top: 842, width: 530, textAlign: 'center', fontFamily: 'Barlow Condensed',
      fontWeight: 700, fontStyle: 'italic', fontSize: 56, fill: '#fff',
      stroke: '#000', strokeWidth: 4,
    }), { role: 'texto' });
    add(text('NÃO COMPARTILHE', {
      left: 513, top: 912, width: 530, textAlign: 'center', fontFamily: 'Anton', fontSize: 62, scaleX: 1.14,
      fill: YELLOW, stroke: '#000', strokeWidth: 5,
    }), { role: 'texto' });
    add(text('SEUS DADOS!', {
      left: 513, top: 966, width: 530, textAlign: 'center', fontFamily: 'Anton', fontSize: 62, scaleX: 1.14,
      fill: YELLOW, stroke: '#000', strokeWidth: 5,
    }), { role: 'texto' });

    const shield = await loadImg('assets/img/escudo.webp');
    shield.set({ left: 20, top: 1034, scaleX: 0.62, scaleY: 0.62 });
    add(shield, { role: 'ornamento', nome: 'Perisai' });
    add(text('PROTEJA-SE!', {
      left: 192, top: 1046, width: 705, textAlign: 'center', fontFamily: 'Archivo Black',
      fontSize: 96, fill: '#fff', charSpacing: -7,
    }), { role: 'texto' });
    add(text('Desconfie, denuncie e\najude a evitar novos golpes.', {
      left: 216, top: 1150, width: 660, textAlign: 'center', fontFamily: 'Barlow',
      fontWeight: 600, fontStyle: 'italic', fontSize: 40, fill: '#fff', lineHeight: 1.12,
    }), { role: 'texto' });
    const mega = await loadImg('assets/img/megafone.webp');
    mega.set({ left: 902, top: 1030, scaleX: 0.72, scaleY: 0.72 });
    add(mega, { role: 'ornamento', nome: 'Megafon' });

    add(brush(10, 1242, 1075, 152, YELLOW, 37), { role: 'banner', nome: 'Banner bawah' });
    add(text('DENUNCIE FRAUDES!', {
      left: -53, top: 1252, width: 1035, textAlign: 'center', fontFamily: 'Anton', fontSize: 118, skewX: -3, scaleX: 1.16,
      fill: '#000', charSpacing: -4,
    }), { role: 'texto' });
    add(rect({
      left: 92, top: 1364, width: 912, height: 12, rx: 6, ry: 6, fill: RED, angle: -0.7,
    }), { role: 'linha', nome: 'Garis bawah' });
    add(rect({
      left: 0, top: 1402, width: W, height: 35, fill: '#8f0000', selectable: false, evented: false,
    }), { role: 'linha', nome: 'Pita bawah' });
  },
};
