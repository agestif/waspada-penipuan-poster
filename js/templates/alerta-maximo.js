'use strict';
/* Template: ALERTA MÁXIMO merah kuning, 2 foto.
   Isi poster Portugis Brasil, semua objek hidup editable. */
(window.POSTER_TEMPLATES = window.POSTER_TEMPLATES || {})['alerta-maximo'] = {
  id: 'alerta-maximo',
  name: 'Peringatan Maksimal',
  desc: 'Dua foto, peringatan maksimal merah kuning soal pemerasan',
  keywords: 'merah kuning alerta maximo peringatan maksimal pemerasan dua foto',
  photos: 2, w: 1536, h: 2048, bg: '#050505',
  modoDefault: 'Exige dinheiro com histórias falsas ou urgências',
  async build(api) {
    const { W, H, text, rect, brush, add, loadImg, createSlot, namePlate, shadow } = api;
    const RED = '#f40000', RED2 = '#e10600', YELLOW = '#ffee00', BLACK = '#050505';

    add(rect({ left: 0, top: 0, width: W, height: H, fill: BLACK, selectable: false, evented: false }), { role: 'bg' });
    add(rect({ left: 0, top: 0, width: W, height: 462, fill: RED }), { role: 'header', nome: 'Pita atas' });
    add(rect({ left: 0, top: 462, width: W, height: 10, fill: YELLOW, selectable: false, evented: false }), { role: 'header-line' });

    const tri = await loadImg('assets/img/triangulo.webp');
    tri.set({ left: 34, top: 34, scaleX: 0.92, scaleY: 0.92 });
    add(tri, { role: 'ornamento', nome: 'Segitiga peringatan' });

    add(text('ALERTA MÁXIMO!', {
      left: 352, top: 52, width: 1172, fontFamily: 'Anton', fontSize: 158, skewX: -3, fill: YELLOW,
      stroke: '#000', strokeWidth: 12, charSpacing: -6, shadow: shadow('rgba(0,0,0,.85)', 0, 7, 7),
    }), { role: 'titulo' });

    add(text('ESTA PESSOA É SUSPEITA DE\nEXTORSÃO E ROUBO DE DINHEIRO', {
      left: 20, top: 236, width: 1496, textAlign: 'center',
      fontFamily: 'Barlow Condensed', fontWeight: 700, fontStyle: 'italic', fontSize: 104,
      fill: '#fff', stroke: '#000', strokeWidth: 8, lineHeight: 1.04,
      shadow: shadow('rgba(0,0,0,.9)', 0, 4, 4),
    }), { role: 'subtitulo' });

    /* frame orang vertikal kiri, frame bukti horizontal kanan atas */
    createSlot('foto1', 42, 516, 620, 930, 'FOTO DA PESSOA');
    createSlot('foto2', 792, 516, 702, 468, 'FOTO DA PROVA');

    const stickerBg = rect({ left: 0, top: 0, width: 562, height: 142, rx: 26, ry: 26, fill: RED, stroke: '#fff', strokeWidth: 7 });
    const stickerTx = text('GOLPISTA', {
      left: 0, top: 14, width: 562, textAlign: 'center', fontFamily: 'Anton', fontSize: 106,
      fill: '#fff', stroke: '#000', strokeWidth: 6,
    });
    const sticker = new fabric.Group([stickerBg, stickerTx], { left: 40, top: 1182, angle: -7 });
    add(sticker, { role: 'adesivo', nome: 'Stiker GOLPISTA', bawah: 12 });
    const provaBg = rect({ left: 0, top: 0, width: 300, height: 92, rx: 18, ry: 18, fill: YELLOW, stroke: '#000', strokeWidth: 6 });
    const provaTx = text('PROVA', { left: 0, top: 12, width: 300, textAlign: 'center', fontFamily: 'Anton', fontSize: 66, fill: '#000' });
    add(new fabric.Group([provaBg, provaTx], { left: 804, top: 524, angle: -4 }), { role: 'adesivo', nome: 'Label PROVA' });

    add(brush(786, 1008, 714, 148, YELLOW, 11), { role: 'banner', nome: 'Banner kuning' });
    add(text('CUIDADO COM', {
      left: 804, top: 1014, width: 678, textAlign: 'center', fontFamily: 'Anton', fontSize: 56, skewX: -3, fill: '#000',
    }), { role: 'texto' });
    add(text('GOLPISTA!', {
      left: 804, top: 1072, width: 678, textAlign: 'center', fontFamily: 'Anton', fontSize: 84, skewX: -3,
      fill: RED2, stroke: '#7a0000', strokeWidth: 2,
    }), { role: 'texto' });
    add(text('Esta pessoa pode estar:', {
      left: 798, top: 1160, width: 696, fontFamily: 'Barlow', fontWeight: 700, fontStyle: 'italic',
      fontSize: 48, fill: '#fff',
    }), { role: 'texto' });

    const check = await loadImg('assets/img/check.webp');
    const items = [
      { y: 1218, txt: 'Exige dinheiro com histórias falsas', role: 'modo' },
      { y: 1290, txt: 'Engana vítimas, limpa contas e economias', role: 'texto' },
      { y: 1362, txt: 'Bloqueia e desaparece após o pagamento', role: 'texto' },
    ];
    for (const it of items) {
      const c = await new Promise((r) => check.clone(r));
      c.set({ left: 796, top: it.y, scaleX: 64 / c.width, scaleY: 64 / c.height });
      add(c, { role: 'ornamento', nome: 'Ikon centang' });
      add(text(it.txt, {
        left: 876, top: it.y + 2, width: 618, fontFamily: 'Barlow', fontWeight: 600,
        fontSize: 38, fill: '#fff', lineHeight: 1.08,
      }), { role: it.role });
    }

    add(brush(786, 1430, 714, 50, RED, 23), { role: 'banner', nome: 'Banner merah' });
    add(text('NÃO FAÇA TRANSFERÊNCIAS! NÃO CAIA NESSA!', {
      left: 796, top: 1437, width: 694, textAlign: 'center', fontFamily: 'Barlow Condensed',
      fontWeight: 700, fontStyle: 'italic', fontSize: 38, fill: '#fff',
      stroke: '#000', strokeWidth: 5,
    }), { role: 'texto' });

    namePlate(66, 1328, 572, { fill: 'rgba(5,5,5,.94)', stroke: YELLOW, nameFill: YELLOW, cityFill: '#fff' });

    const shield = await loadImg('assets/img/escudo.webp');
    shield.set({ left: 22, top: 1472 });
    add(shield, { role: 'ornamento', nome: 'Perisai' });
    add(text('PROTEJA-SE!', {
      left: 300, top: 1494, width: 940, textAlign: 'center', fontFamily: 'Archivo Black',
      fontSize: 122, fill: '#fff', charSpacing: -10,
    }), { role: 'texto' });
    add(text('Desconfie, denuncie e\najude a evitar novos golpes.', {
      left: 330, top: 1624, width: 880, textAlign: 'center', fontFamily: 'Barlow',
      fontWeight: 600, fontStyle: 'italic', fontSize: 57, fill: '#fff', lineHeight: 1.12,
    }), { role: 'texto' });
    const mega = await loadImg('assets/img/megafone.webp');
    mega.set({ left: 1266, top: 1472, scaleX: 0.95, scaleY: 0.95 });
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
