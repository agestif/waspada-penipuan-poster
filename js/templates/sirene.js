'use strict';
/* Template sirene peringatan: ALERTA DE GOLPE!, 1 foto potret.
   Isi poster Portugis Brasil, semua objek hidup editable. */
(window.POSTER_TEMPLATES = window.POSTER_TEMPLATES || {})['sirene'] = {
  id: 'sirene',
  name: 'Sirene Peringatan',
  desc: 'Lampu sirene merah, strip hazard kuning hitam, satu foto',
  keywords: 'sirene alerta golpe hazard merah kuning satu foto',
  photos: 1, w: 1122, h: 1402, bg: '#050505',
  modoDefault: 'Solicitando dinheiro com histórias falsas',
  async build(api) {
    const { W, H, fabric, text, rect, brush, add, shadow, loadImg, createSlot, namePlate, polygon, group, circle, line } = api;
    const RED = '#e10600', RED2 = '#c80000', YELLOW = '#ffee00', BLACK = '#050505';

    /* strip hazard kuning hitam */
    const hazard = (x, y, w, h, nome) => {
      const parts = [rect({ left: x, top: y, width: w, height: h, fill: YELLOW })];
      for (let sx = x - h; sx < x + w; sx += 58) {
        parts.push(polygon([
          { x: sx, y: y + h }, { x: sx + 29, y: y + h }, { x: sx + 29 + h, y }, { x: sx + h, y },
        ], { fill: BLACK, objectCaching: false }));
      }
      const g = group(parts, { objectCaching: false });
      g.clipPath = new fabric.Rect({ left: x, top: y, width: w, height: h, absolutePositioned: true });
      add(g, { role: 'ornamento', nome });
    };

    add(rect({ left: 0, top: 0, width: W, height: H, fill: BLACK, selectable: false, evented: false }), { role: 'bg' });
    /* cahaya merah latar */
    add(brush(-40, 30, 1200, 250, '#8f0000', 7), { role: 'ornamento', nome: 'Cahaya merah atas' });
    add(brush(-40, 330, 620, 640, '#2b0000', 13), { role: 'ornamento', nome: 'Cahaya merah kiri' });
    add(brush(560, 330, 600, 640, '#1f0000', 19), { role: 'ornamento', nome: 'Cahaya merah kanan' });

    hazard(0, 0, W, 34, 'Strip hazard atas');

    const lamp = await loadImg('assets/img/sirene-lampu.webp');
    lamp.set({ left: 16, top: 40, scaleX: 192 / lamp.width, scaleY: 192 / lamp.width });
    add(lamp, { role: 'ornamento', nome: 'Lampu sirene' });

    add(text('ALERTA', {
      left: 212, top: 34, width: 660, fontFamily: 'Archivo Black', fontSize: 140, skewX: -6,
      fill: '#ffffff', stroke: '#000', strokeWidth: 8, shadow: shadow('rgba(0,0,0,.9)', 0, 6, 6),
    }), { role: 'titulo' });
    add(text('DE GOLPE!', {
      left: 216, top: 166, width: 680, fontFamily: 'Archivo Black', fontSize: 110, skewX: -6,
      fill: YELLOW, stroke: '#000', strokeWidth: 8, shadow: shadow('rgba(0,0,0,.9)', 0, 6, 6),
    }), { role: 'titulo' });

    const tri = await loadImg('assets/img/sirene-triangulo.webp');
    tri.set({ left: 878, top: 44, scaleX: 232 / tri.width, scaleY: 232 / tri.width });
    add(tri, { role: 'ornamento', nome: 'Segitiga peringatan' });

    /* pita kuning FIQUE ATENTO */
    add(rect({ left: 0, top: 284, width: W, height: 58, fill: YELLOW }), { role: 'banner', nome: 'Pita kuning' });
    hazard(0, 284, 118, 58, 'Hazard kiri pita');
    hazard(W - 118, 284, 118, 58, 'Hazard kanan pita');
    add(text('FIQUE ATENTO E SE PROTEJA!', {
      left: 122, top: 289, width: 878, textAlign: 'center', fontFamily: 'Archivo Black',
      fontSize: 46, skewX: -4, fill: BLACK,
    }), { role: 'subtitulo' });

    /* foto potret kiri */
    createSlot('foto1', 42, 354, 428, 642, 'FOTO DA PESSOA', {
      inset: 12, borderInset: 6, radius: 34, innerRadius: 24,
      frameFill: RED2, frameStroke: '#6e0000', frameStrokeWidth: 4,
      borderStroke: '#ffffff', borderStrokeWidth: 5,
      placeholderFill: '#c9c9c9', placeholderTextFill: '#7a7a7a', labelSize: 44,
    });
    namePlate(60, 898, 392, {
      h: 82, fill: 'rgba(5,5,5,.93)', stroke: YELLOW, strokeWidth: 4,
      nameFill: YELLOW, cityFill: '#fff', nameSize: 40, citySize: 26, rx: 12,
    });

    /* kanan: banner merah CUIDADO COM FRAUDES! */
    add(brush(500, 353, 608, 172, RED, 23), { role: 'banner', nome: 'Banner merah kanan' });
    add(text('CUIDADO COM', {
      left: 514, top: 366, width: 580, textAlign: 'center', fontFamily: 'Archivo Black',
      fontSize: 57, skewX: -5, fill: '#fff', stroke: '#000', strokeWidth: 5,
    }), { role: 'texto' });
    add(text('FRAUDES!', {
      left: 514, top: 428, width: 580, textAlign: 'center', fontFamily: 'Archivo Black',
      fontSize: 86, skewX: -5, fill: YELLOW, stroke: '#000', strokeWidth: 6,
    }), { role: 'texto' });

    add(text('Esta pessoa pode estar:', {
      left: 520, top: 542, width: 585, fontFamily: 'Barlow', fontWeight: 700, fontStyle: 'italic',
      fontSize: 41, fill: '#fff',
    }), { role: 'texto' });
    add(rect({ left: 522, top: 596, width: 560, height: 5, fill: RED, selectable: false, evented: false }),
      { role: 'linha', nome: 'Garis bawah merah' });

    /* daftar ikon tanda seru, kata kunci kuning */
    const items = [
      { y: 618, txt: 'Solicitando dinheiro\ncom histórias falsas', role: 'modo', hl: [[0, 12, 19]] },
      { y: 732, txt: 'Usando dados pessoais\npara aplicar golpes', role: 'texto', hl: [[0, 7, 20]] },
      { y: 846, txt: 'Prometendo empregos,\nbenefícios ou prêmios\ninexistentes', role: 'texto', hl: [[0, 11, 19], [1, 0, 9]] },
    ];
    for (const it of items) {
      const icon = group([
        circle({ left: 0, top: 0, radius: 28, fill: RED, stroke: '#fff', strokeWidth: 4 }),
        text('!', {
          left: 0, top: 4, width: 56, textAlign: 'center', fontFamily: 'Archivo Black',
          fontSize: 42, fill: '#fff',
        }),
      ], { left: 520, top: it.y });
      add(icon, { role: 'ornamento', nome: 'Ikon tanda seru' });
      const t = text(it.txt, {
        left: 598, top: it.y - 2, width: 508, fontFamily: 'Barlow', fontWeight: 600,
        fontStyle: 'italic', fontSize: 40, fill: '#fff', lineHeight: 1.1,
      });
      t.styles = {};
      for (const [ln, from, to] of api.highlight(it.txt, it.hl)) {
        t.styles[ln] = t.styles[ln] || {};
        for (let i = from; i <= to; i++) t.styles[ln][i] = { fill: YELLOW };
      }
      add(t, { role: it.role });
    }

    /* hazard tepi kiri tengah */
    hazard(0, 1020, 34, 200, 'Strip hazard kiri');

    /* banner merah besar + ikon uang dicoret */
    add(brush(238, 1020, 868, 204, RED, 31), { role: 'banner', nome: 'Banner merah besar' });
    const money = await loadImg('assets/img/sirene-dinheiro.webp');
    money.set({ left: 40, top: 1018, scaleX: 204 / money.width, scaleY: 204 / money.width });
    add(money, { role: 'ornamento', nome: 'Ikon uang dicoret' });
    add(text('NÃO FAÇA PAGAMENTOS!', {
      left: 280, top: 1030, width: 800, textAlign: 'center', fontFamily: 'Archivo Black',
      fontSize: 48, skewX: -4, fill: '#fff', stroke: '#000', strokeWidth: 5,
    }), { role: 'texto' });
    add(text('NÃO COMPARTILHE', {
      left: 280, top: 1084, width: 800, textAlign: 'center', fontFamily: 'Archivo Black',
      fontSize: 59, skewX: -4, fill: YELLOW, stroke: '#000', strokeWidth: 6,
    }), { role: 'texto' });
    add(text('SEUS DADOS!', {
      left: 280, top: 1148, width: 800, textAlign: 'center', fontFamily: 'Archivo Black',
      fontSize: 59, skewX: -4, fill: YELLOW, stroke: '#000', strokeWidth: 6,
    }), { role: 'texto' });

    /* footer hitam */
    add(rect({ left: 0, top: 1236, width: W, height: H - 1236, fill: BLACK }), { role: 'painel', nome: 'Panel footer hitam' });
    add(rect({ left: 0, top: 1236, width: W, height: 6, fill: YELLOW, selectable: false, evented: false }),
      { role: 'linha', nome: 'Garis kuning footer' });
    add(brush(-30, 1372, 1180, 46, '#8f0000', 41), { role: 'ornamento', nome: 'Cahaya merah bawah' });

    const shield = await loadImg('assets/img/sirene-escudo.webp');
    shield.set({ left: 34, top: 1258, scaleX: 118 / shield.width, scaleY: 118 / shield.width });
    add(shield, { role: 'ornamento', nome: 'Perisai gembok' });
    add(line([176, 1268, 176, 1378], { stroke: '#fff', strokeWidth: 4, selectable: false, evented: false }),
      { role: 'linha', nome: 'Garis pemisah' });
    add(text('PROTEJA-SE!', {
      left: 198, top: 1258, width: 480, fontFamily: 'Archivo Black', fontSize: 55,
      skewX: -4, fill: '#fff',
    }), { role: 'texto' });
    add(text('Desconfie, denuncie e ajude\na evitar novos golpes.', {
      left: 200, top: 1324, width: 475, fontFamily: 'Barlow', fontWeight: 600,
      fontSize: 29, fill: '#fff', lineHeight: 1.14,
    }), { role: 'texto' });

    /* kotak kuning DENUNCIE FRAUDES! miring */
    const caixa = group([
      rect({ left: 0, top: 0, width: 402, height: 138, rx: 8, ry: 8, fill: YELLOW,
        shadow: shadow('rgba(0,0,0,.5)', 0, 6, 6) }),
      text('DENUNCIE', {
        left: 22, top: 10, width: 362, fontFamily: 'Archivo Black', fontSize: 58, skewX: -4, fill: BLACK,
      }),
      text('FRAUDES!', {
        left: 22, top: 70, width: 362, fontFamily: 'Archivo Black', fontSize: 58, skewX: -4, fill: BLACK,
      }),
      rect({ left: 26, top: 128, width: 300, height: 7, rx: 3, ry: 3, fill: RED, angle: -1 }),
    ], { left: 692, top: 1248, angle: -3 });
    add(caixa, { role: 'banner', nome: 'Kotak DENUNCIE FRAUDES' });
  },
};
