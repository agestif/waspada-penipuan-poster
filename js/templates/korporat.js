'use strict';
/* Template: korporat gelap navy merah, 2 foto.
   Isi poster Portugis Brasil, semua objek hidup editable. */
(window.POSTER_TEMPLATES = window.POSTER_TEMPLATES || {})['korporat'] = {
  id: 'korporat',
  name: 'Gelap Merah Korporat',
  desc: 'Dua foto, gaya korporat bersih navy gelap dan merah',
  keywords: 'korporat gelap navy merah bersih formal dua foto',
  photos: 2, w: 1536, h: 2048, bg: '#0a0f1a',
  modoDefault: 'Exige dinheiro com histórias falsas ou urgências',
  async build(api) {
    const { W, H, text, rect, add, createSlot, namePlate, stickerGroup, polygon, group } = api;
    const NAVY = '#0a0f1a', SLATE = '#1d2738', PANEL = '#0d1420', RED = '#c8102e';
    const WHITE = '#ffffff', GREY = '#c7cedb', MUTED = '#aeb8c6';

    add(rect({ left: 0, top: 0, width: W, height: H, fill: NAVY, selectable: false, evented: false }), { role: 'bg' });

    const gridLines = [];
    for (let x = 64; x < W; x += 368) {
      gridLines.push(rect({ left: x, top: 0, width: 2, height: H, fill: 'rgba(130,150,180,.16)' }));
    }
    for (let y = 64; y < H; y += 256) {
      gridLines.push(rect({ left: 0, top: y, width: W, height: 2, fill: 'rgba(130,150,180,.16)' }));
    }
    add(group(gridLines, { selectable: false, evented: false }), { role: 'bg', nome: 'Grid latar' });

    /* pita merah atas */
    add(rect({ left: 64, top: 64, width: 1408, height: 256, fill: RED }), { role: 'header', nome: 'Pita atas' });
    const tri = polygon(
      [{ x: 82, y: 0 }, { x: 164, y: 142 }, { x: 0, y: 142 }],
      { left: 0, top: 0, fill: WHITE },
    );
    const bang = text('!', {
      left: 52, top: 44, width: 60, textAlign: 'center',
      fontFamily: 'Archivo Black', fontSize: 92, fill: RED,
    });
    add(group([tri, bang], { left: 102, top: 122 }), { role: 'ornamento', nome: 'Segitiga peringatan' });
    add(text('ALERTA MÁXIMO!', {
      left: 292, top: 108, width: 1164, fontFamily: 'Oswald', fontWeight: 700,
      fontSize: 162, fill: WHITE, charSpacing: -4,
    }), { role: 'titulo' });

    /* subjudul */
    add(rect({ left: 64, top: 320, width: 1408, height: 248, fill: SLATE }), { role: 'header', nome: 'Panel subjudul' });
    add(text('ESTA PESSOA É SUSPEITA DE EXTORSÃO\nE ROUBO DE DINHEIRO', {
      left: 64, top: 366, width: 1408, textAlign: 'center',
      fontFamily: 'Oswald', fontWeight: 700, fontSize: 72, fill: GREY, lineHeight: 1.18,
    }), { role: 'subtitulo' });

    const slotOpts = {
      inset: 13, borderInset: 0, radius: 0, innerRadius: 0,
      frameFill: WHITE, frameStroke: WHITE, frameStrokeWidth: 2,
      borderStroke: WHITE, borderStrokeWidth: 0,
      placeholderFill: '#d7dbe2', placeholderTextFill: '#8a93a3', labelSize: 48,
    };
    /* frame orang vertikal kiri, frame bukti horizontal kanan atas */
    createSlot('foto1', 77, 654, 600, 900, 'FOTO DA PESSOA', slotOpts);
    createSlot('foto2', 736, 654, 723, 482, 'FOTO DA PROVA', slotOpts);

    add(stickerGroup('GOLPISTA', 284, 66, {
      left: 77, top: 1372, angle: 0, rx: 0, fill: RED, stroke: RED, strokeWidth: 0,
      font: 'Oswald', fontSize: 48, textFill: WHITE, textStroke: RED, textStrokeWidth: 0,
    }), { role: 'adesivo', nome: 'Label GOLPISTA', bawah: 0 });

    add(stickerGroup('PROVA', 220, 62, {
      left: 736, top: 654, angle: 0, rx: 0, fill: WHITE, stroke: WHITE, strokeWidth: 0,
      font: 'Oswald', fontSize: 44, textFill: RED, textStroke: WHITE, textStrokeWidth: 0,
    }), { role: 'adesivo', nome: 'Label PROVA' });

    /* panel kanan bawah */
    add(rect({
      left: 723, top: 1172, width: 749, height: 436, fill: PANEL,
      stroke: WHITE, strokeWidth: 4,
    }), { role: 'panel', nome: 'Panel kanan' });
    add(rect({ left: 725, top: 1174, width: 745, height: 76, fill: RED }), { role: 'panel', nome: 'Kepala panel' });
    add(text('CUIDADO COM GOLPISTA!', {
      left: 731, top: 1188, width: 733, textAlign: 'center',
      fontFamily: 'Oswald', fontWeight: 700, fontSize: 54, fill: WHITE,
    }), { role: 'texto' });
    add(text('Esta pessoa pode estar:', {
      left: 756, top: 1258, width: 690, fontFamily: 'Barlow', fontWeight: 700,
      fontSize: 46, fill: WHITE,
    }), { role: 'texto' });

    const items = [
      { y: 1318, txt: 'Exige dinheiro com histórias falsas', role: 'modo' },
      { y: 1390, txt: 'Engana vítimas, limpa contas e economias', role: 'texto' },
      { y: 1462, txt: 'Bloqueia e desaparece após o pagamento', role: 'texto' },
    ];
    for (const it of items) {
      add(rect({ left: 758, top: it.y + 14, width: 18, height: 18, fill: RED }),
        { role: 'ornamento', nome: 'Bullet kotak' });
      add(text(it.txt, {
        left: 796, top: it.y, width: 656, fontFamily: 'Barlow', fontWeight: 500,
        fontSize: 38, fill: '#eef1f6', lineHeight: 1.12,
      }), { role: it.role });
    }

    add(rect({ left: 750, top: 1532, width: 696, height: 62, fill: RED }),
      { role: 'banner', nome: 'Kotak peringatan' });
    add(text('NÃO FAÇA TRANSFERÊNCIAS! NÃO CAIA NESSA!', {
      left: 756, top: 1544, width: 684, textAlign: 'center',
      fontFamily: 'Oswald', fontWeight: 700, fontSize: 33, fill: WHITE, lineHeight: 1.12,
    }), { role: 'texto' });

    namePlate(90, 1452, 574, {
      h: 86, rx: 4, fill: 'rgba(10,15,26,.94)', stroke: RED, strokeWidth: 4,
      nameFill: WHITE, cityFill: '#ff8095', font: 'Oswald', cityFont: 'Barlow',
      nameSize: 44, citySize: 30,
    });

    /* footer */
    add(rect({ left: 64, top: 1648, width: 1408, height: 8, fill: RED, selectable: false, evented: false }),
      { role: 'linha', nome: 'Garis merah' });
    add(rect({ left: 64, top: 1656, width: 1408, height: 200, fill: SLATE }),
      { role: 'footer', nome: 'Panel bawah' });
    const shieldOuter = polygon(
      [{ x: 55, y: 0 }, { x: 110, y: 18 }, { x: 110, y: 68 }, { x: 55, y: 126 }, { x: 0, y: 68 }, { x: 0, y: 18 }],
      { fill: 'rgba(0,0,0,0)', stroke: WHITE, strokeWidth: 7 },
    );
    const shieldInner = polygon(
      [{ x: 55, y: 16 }, { x: 94, y: 29 }, { x: 94, y: 66 }, { x: 55, y: 108 }, { x: 16, y: 66 }, { x: 16, y: 29 }],
      { fill: WHITE },
    );
    add(group([shieldOuter, shieldInner], { left: 104, top: 1694 }),
      { role: 'ornamento', nome: 'Perisai' });
    add(text('PROTEJA-SE!', {
      left: 250, top: 1696, width: 1100, fontFamily: 'Oswald', fontWeight: 700,
      fontSize: 64, fill: WHITE,
    }), { role: 'texto' });
    add(text('Desconfie, denuncie e ajude a evitar novos golpes.', {
      left: 250, top: 1784, width: 1180, fontFamily: 'Barlow', fontWeight: 500,
      fontSize: 46, fill: MUTED,
    }), { role: 'texto' });

    add(rect({ left: 64, top: 1888, width: 1408, height: 160, fill: WHITE }),
      { role: 'banner', nome: 'Pita bawah' });
    add(text('DENUNCIE FRAUDES!', {
      left: 84, top: 1922, width: 1368, textAlign: 'center',
      fontFamily: 'Oswald', fontWeight: 700, fontSize: 88, fill: '#101827',
    }), { role: 'texto' });
  },
};
