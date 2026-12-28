'use strict';
/* Template vintage: kertas krem tua, bingkai klasik, PROCURA-SE marun, 2 foto.
   Isi poster Portugis Brasil, semua objek hidup editable. */
(window.POSTER_TEMPLATES = window.POSTER_TEMPLATES || {})['vintage'] = {
  id: 'vintage',
  name: 'Vintage Dicari',
  desc: 'Dua foto, gaya poster dicari kertas tua marun',
  keywords: 'vintage dicari procura-se kertas tua marun klasik dua foto',
  photos: 2, w: 1536, h: 2048, bg: '#f3ead6',
  modoDefault: 'Pedindo dinheiro emprestado sem pagar',
  async build(api) {
    const { W, H, fabric, text, rect, add, loadImg, createSlot, namePlate, line, polygon, group } = api;
    const MAROON = '#7d1220', INK = '#232323', CREAM = '#f7f1de';

    add(rect({ left: 0, top: 0, width: W, height: H, fill: '#f3ead6', selectable: false, evented: false }), { role: 'bg' });
    const paper = await loadImg('assets/img/vintage-paper.webp');
    paper.set({ left: 0, top: 0, scaleX: W / paper.width, scaleY: H / paper.height, selectable: false, evented: false });
    add(paper, { role: 'bg', nome: 'Kertas tua' });

    /* bingkai garis ganda klasik + belah ketupat sudut */
    add(rect({
      left: 62, top: 62, width: 1412, height: 1924, fill: 'rgba(0,0,0,0)',
      stroke: INK, strokeWidth: 4, selectable: false, evented: false,
    }), { role: 'ornamento', nome: 'Bingkai luar' });
    const inner = [];
    const ix1 = 82, ix2 = 1454, iy1 = 82, iy2 = 1966, cut = 44;
    inner.push(line([ix1 + cut, iy1, ix2 - cut, iy1], { stroke: INK, strokeWidth: 2 }));
    inner.push(line([ix1 + cut, iy2, ix2 - cut, iy2], { stroke: INK, strokeWidth: 2 }));
    inner.push(line([ix1, iy1 + cut, ix1, iy2 - cut], { stroke: INK, strokeWidth: 2 }));
    inner.push(line([ix2, iy1 + cut, ix2, iy2 - cut], { stroke: INK, strokeWidth: 2 }));
    const arc = (d) => new fabric.Path(d, { fill: 'rgba(0,0,0,0)', stroke: INK, strokeWidth: 2 });
    inner.push(arc(`M ${ix1} ${iy1 + cut} Q ${ix1} ${iy1} ${ix1 + cut} ${iy1}`));
    inner.push(arc(`M ${ix2 - cut} ${iy1} Q ${ix2} ${iy1} ${ix2} ${iy1 + cut}`));
    inner.push(arc(`M ${ix1} ${iy2 - cut} Q ${ix1} ${iy2} ${ix1 + cut} ${iy2}`));
    inner.push(arc(`M ${ix2 - cut} ${iy2} Q ${ix2} ${iy2} ${ix2} ${iy2 - cut}`));
    add(group(inner, { selectable: false, evented: false }), { role: 'ornamento', nome: 'Bingkai dalam' });
    const diamond = (cx, cy, r, fill) => polygon(
      [{ x: cx, y: cy - r }, { x: cx + r, y: cy }, { x: cx, y: cy + r }, { x: cx - r, y: cy }],
      { fill: fill || INK }
    );
    add(group([
      diamond(62, 62, 15), diamond(1474, 62, 15), diamond(62, 1986, 15), diamond(1474, 1986, 15),
    ], { selectable: false, evented: false }), { role: 'ornamento', nome: 'Hiasan sudut' });

    /* garis ganda pembatas */
    const rule = (y) => {
      const g = group([
        rect({ left: 128, top: y, width: 1280, height: 7, fill: INK }),
        rect({ left: 128, top: y + 15, width: 1280, height: 2.5, fill: INK }),
      ], { selectable: false, evented: false });
      add(g, { role: 'ornamento', nome: 'Garis pembatas' });
    };
    rule(126);

    add(text('PROCURA-SE!', {
      left: 166, top: 152, width: 1400, textAlign: 'center',
      fontFamily: 'Playfair Display', fontWeight: 900, fontSize: 210,
      fill: MAROON, scaleX: 0.86, scaleY: 1.32,
    }), { role: 'titulo' });

    rule(442);
    add(text('SUSPEITO DE GOLPE, EXTORSÃO E PREJUÍZOS', {
      left: 64, top: 490, width: 1408, textAlign: 'center',
      fontFamily: 'Oswald', fontWeight: 600, fontSize: 62, fill: INK,
    }), { role: 'subtitulo' });
    rule(590);

    /* dua foto kiri */
    const slotOpts = {
      inset: 18, borderInset: 9, radius: 0, innerRadius: 0,
      frameFill: CREAM, frameStroke: INK, frameStrokeWidth: 3,
      borderStroke: INK, borderStrokeWidth: 2,
      placeholderFill: '#dddddd', placeholderTextFill: '#9a9a9a', labelSize: 44,
    };
    /* frame orang vertikal kiri, frame bukti horizontal kanan atas */
    createSlot('foto1', 147, 676, 600, 900, 'FOTO DA PESSOA', slotOpts);
    createSlot('foto2', 810, 676, 600, 400, 'FOTO DA PROVA', slotOpts);

    /* stempel GOLPISTA miring di foto 1 */
    const stampBg = rect({
      left: 0, top: 0, width: 302, height: 86, rx: 10, ry: 10,
      fill: 'rgba(247,241,222,.30)', stroke: MAROON, strokeWidth: 6,
    });
    const stampTx = text('GOLPISTA', {
      left: 0, top: 12, width: 302, textAlign: 'center',
      fontFamily: 'Oswald', fontWeight: 700, fontSize: 58, fill: MAROON,
    });
    add(group([stampBg, stampTx], { left: 172, top: 1364, angle: -4, opacity: 0.92 }),
      { role: 'adesivo', nome: 'Stempel GOLPISTA', bawah: 30 });

    /* label PROVA di frame bukti */
    const provaBg = rect({ left: 0, top: 0, width: 220, height: 72, rx: 8, ry: 8, fill: 'rgba(247,241,222,.9)', stroke: MAROON, strokeWidth: 5 });
    const provaTx = text('PROVA', { left: 0, top: 10, width: 220, textAlign: 'center', fontFamily: 'Oswald', fontWeight: 700, fontSize: 50, fill: MAROON });
    add(group([provaBg, provaTx], { left: 826, top: 690, angle: -3 }), { role: 'adesivo', nome: 'Label PROVA' });

    /* plat nama menyatu di bawah frame vertikal orang */
    namePlate(172, 1470, 550, {
      h: 78, rx: 4, fill: 'rgba(247,241,222,.96)', stroke: MAROON, strokeWidth: 3,
      nameFill: MAROON, cityFill: '#3a3a3a', font: 'Oswald', cityFont: 'Oswald',
      nameSize: 40, citySize: 25,
    });

    /* kotak kanan berbingkai */
    add(rect({
      left: 792, top: 1116, width: 636, height: 574, fill: 'rgba(255,252,240,.35)',
      stroke: INK, strokeWidth: 3,
    }), { role: 'caixa', nome: 'Kotak perhatian' });
    add(rect({
      left: 808, top: 1132, width: 604, height: 542, fill: 'rgba(0,0,0,0)',
      stroke: INK, strokeWidth: 1.5, selectable: false, evented: false,
    }), { role: 'ornamento', nome: 'Bingkai kotak perhatian' });
    add(group([
      diamond(808, 1132, 11), diamond(1412, 1132, 11), diamond(808, 1674, 11), diamond(1412, 1674, 11),
    ], { selectable: false, evented: false }), { role: 'ornamento', nome: 'Hiasan sudut kotak' });

    add(text('ATENÇÃO:', {
      left: 808, top: 1144, width: 604, textAlign: 'center',
      fontFamily: 'Playfair Display', fontWeight: 900, fontSize: 80, fill: MAROON,
    }), { role: 'texto' });
    add(text('Esta pessoa pode estar:', {
      left: 808, top: 1244, width: 604, textAlign: 'center',
      fontFamily: 'Playfair Display', fontWeight: 700, fontStyle: 'italic',
      fontSize: 44, fill: INK,
    }), { role: 'texto' });

    const items = [
      { y: 1308, txt: 'Pedindo dinheiro emprestado sem pagar', role: 'modo' },
      { y: 1386, txt: 'Aplicando golpes e sumindo com o valor', role: 'texto' },
      { y: 1464, txt: 'Deixando dívidas e prejuízos', role: 'texto' },
    ];
    for (const it of items) {
      add(diamond(846, it.y + 22, 12, MAROON), { role: 'ornamento', nome: 'Penanda daftar' });
      add(text(it.txt, {
        left: 874, top: it.y, width: 518, fontFamily: 'Playfair Display', fontWeight: 700,
        fontSize: 34, fill: INK, lineHeight: 1.12,
      }), { role: it.role });
    }

    /* kotak hitam peringatan */
    add(rect({ left: 830, top: 1532, width: 560, height: 132, fill: '#1c1c1c' }),
      { role: 'caixa', nome: 'Kotak larangan bayar' });
    const warn = [
      { y: 1550, txt: 'NÃO FAÇA PAGAMENTOS!' },
      { y: 1608, txt: 'DENUNCIE!' },
    ];
    for (const wn of warn) {
      add(text(wn.txt, {
        left: 830, top: wn.y, width: 560, textAlign: 'center',
        fontFamily: 'Playfair Display', fontWeight: 900, fontSize: 40, fill: CREAM,
      }), { role: 'texto' });
    }

    /* footer */
    rule(1732);
    add(text('PROTEJA-SE! Desconfie, denuncie e ajude a evitar novos golpes.', {
      left: 128, top: 1772, width: 1280, textAlign: 'center',
      fontFamily: 'Playfair Display', fontWeight: 700, fontSize: 40, fill: INK,
    }), { role: 'texto' });
    add(rect({ left: 128, top: 1848, width: 1280, height: 92, fill: MAROON }),
      { role: 'banner', nome: 'Pita bawah' });
    add(text('DENUNCIE E COMPARTILHE!', {
      left: 128, top: 1862, width: 1280, textAlign: 'center',
      fontFamily: 'Playfair Display', fontWeight: 900, fontSize: 62, fill: CREAM,
    }), { role: 'texto' });
  },
};
