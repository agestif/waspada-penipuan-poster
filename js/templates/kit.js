'use strict';
/* Alat bersama untuk desain bertema. Satu desain = teks + warna + gambar + susunan.
   Bingkai foto orang selalu 2:3 (4x6), bukti selalu 3:2 (6x4). */
(function () {
  const R = (window.POSTER_TEMPLATES = window.POSTER_TEMPLATES || {});
  const W = 1536, H = 2048;
  const RAMPING = ['Anton', 'Oswald', 'Bangers']; // font yang muat untuk nama panjang di plat

  /* ---------- gambar vektor, kotak 200x200 ----------
     tiap bentuk: [path, isi, garis, tebal] atau ['t', huruf, x, y, ukuran, warna]
     c: a = warna utama, b = warna kedua, d = gelap, l = terang */
  const circ = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`;
  const box = (x, y, w, h, r) => (r
    ? `M${x + r} ${y}h${w - 2 * r}q${r} 0 ${r} ${r}v${h - 2 * r}q0 ${r} ${-r} ${r}h${2 * r - w}q${-r} 0 ${-r} ${-r}v${2 * r - h}q0 ${-r} ${r} ${-r}Z`
    : `M${x} ${y}h${w}v${h}h${-w}Z`);
  const lines = (x, ys, w) => ys.map((y) => `M${x} ${y}h${w}`).join('');
  const ART = {
    grafik: (c) => [
      [box(10, 90, 26, 96) + box(46, 60, 26, 126) + box(82, 34, 26, 152), c.a],
      [box(118, 96, 26, 90) + box(154, 140, 26, 46), c.b],
      ['M8 62L58 28L96 8L128 66L150 60L184 128', null, c.l, 11],
      ['M196 150L166 134L190 112Z', c.l],
      ['M4 190H196', null, c.l, 8],
    ],
    piramida: (c) => [
      ['M100 8L132 60H68Z', c.b], ['M64 68H136L162 114H38Z', c.a], ['M34 122H166L196 174H4Z', c.l],
      [circ(100, 42, 9), c.d], [circ(80, 92, 9) + circ(120, 92, 9), c.d],
      [circ(52, 148, 10) + circ(100, 148, 10) + circ(148, 148, 10), c.d],
      ['M4 190H196', null, c.b, 9],
    ],
    koin: (c) => [
      [circ(100, 100, 92), c.d], [circ(94, 94, 88), c.a], [circ(94, 94, 70), null, c.d, 6],
      ['M66 58H104Q124 60 122 77Q121 92 104 93H66M104 93Q130 96 127 114Q125 130 104 132H66M80 58V132M84 44V58M102 44V58M84 132V146M102 132V146', null, c.d, 11],
      ['M178 34L132 82L150 96L104 150L122 166L98 196', null, c.l, 9],
    ],
    kontrak: (c) => [
      [box(34, 12, 124, 176, 6), c.d], ['M26 6H122L150 34V180H26Z', c.l], ['M122 6V34H150Z', c.a],
      [lines(44, [56, 76, 96], 88), null, c.d, 7],
      ['M44 146Q58 116 66 142T88 138T112 142', null, c.b, 6],
      ['M186 74L128 132L122 154L144 148L200 90Z', c.a, c.d, 5],
    ],
    ancaman: (c) => [
      [box(14, 10, 104, 182, 16), c.d], [box(24, 28, 84, 140, 4), c.l], [circ(66, 180, 6), c.l],
      ['M84 44H190V122H138L112 148V122H84Z', c.a, c.d, 6],
      ['M130 58H146L143 92H133Z', c.l], [circ(138, 106, 7), c.l],
      [lines(36, [64, 84, 104], 34), null, c.b, 7],
    ],
    robot: (c) => [
      ['M100 34V10', null, c.l, 8], [circ(100, 10, 9), c.b],
      [box(34, 34, 132, 104, 18), c.a, c.d, 7], [box(12, 66, 18, 42, 5) + box(170, 66, 18, 42, 5), c.b],
      [circ(74, 78, 17) + circ(126, 78, 17), c.l], ['M66 70L82 86M82 70L66 86M118 70L134 86M134 70L118 86', null, c.b, 7],
      ['M66 118Q100 102 134 118', null, c.d, 8],
      [box(58, 146, 84, 46, 8), c.a, c.d, 7], ['M72 180L88 162L102 176L128 156', null, c.l, 6],
    ],
    segel: (c) => [
      [box(8, 26, 184, 124, 4), c.l, c.d, 6], [box(20, 38, 160, 100), null, c.a, 4],
      [lines(44, [64, 84], 112), null, c.d, 7], [lines(44, [106], 60), null, c.d, 7],
      ['M136 134L128 194L148 180L168 194L160 134Z', c.b], [circ(148, 124, 28), c.b, c.d, 5],
      ['M136 112L160 136M160 112L136 136', null, c.l, 8],
    ],
    tagihan: (c) => [
      ['M30 6H170V176L153 190L135 176L118 190L100 176L83 190L65 176L48 190L30 176Z', c.l, c.d, 6],
      [box(46, 24, 108, 26), c.a], [lines(48, [72, 92], 104), null, c.d, 7],
      ['M50 114V152M58 114V152M70 114V152M76 114V152M90 114V152M100 114V152M106 114V152M120 114V152M130 114V152M136 114V152M150 114V152', null, c.d, 5],
      ['M20 168L184 40', null, c.b, 13],
    ],
    amplop: (c) => [
      [box(34, 14, 132, 90, 4), c.a, c.d, 6], [circ(100, 56, 24), c.l], ['t', '$', 100, 56, 40, c.d],
      ['M8 70L100 134L192 70V188H8Z', c.l, c.d, 6], ['M8 188L82 122M192 188L118 122', null, c.d, 6],
      [circ(166, 160, 30), c.b, c.d, 5], ['M166 142V164', null, c.l, 9], [circ(166, 176, 5), c.l],
    ],
    tugas: (c) => [
      [box(40, 6, 120, 188, 16), c.d], [box(50, 24, 100, 150, 4), c.l],
      [box(60, 38, 22, 22, 4) + box(60, 74, 22, 22, 4), c.a], ['M64 49L70 56L79 43M64 85L70 92L79 79', null, c.l, 5],
      [lines(92, [49, 85], 46), null, c.d, 7],
      [box(60, 112, 80, 50, 6), c.b], ['M88 134V126Q88 118 100 118Q112 118 112 126V134', null, c.l, 6], [box(82, 134, 36, 22, 3), c.l],
    ],
    toko: (c) => [
      [box(22, 74, 156, 116), c.l, c.d, 6], [box(38, 108, 54, 82), c.d], [box(106, 108, 58, 44), c.a, c.d, 5],
      ['M14 26H186L198 74H2Z', c.a, c.d, 6], ['M54 26H92L88 74H42ZM126 26H160L172 74H130Z', c.l],
      ['M2 74A20 20 0 0 0 41 74A20 20 0 0 0 80 74A20 20 0 0 0 120 74A20 20 0 0 0 159 74A20 20 0 0 0 198 74Z', c.b, c.d, 5],
      ['M112 114L158 146M158 114L112 146', null, c.b, 8],
    ],
    struk: (c) => [
      ['M36 6H164V182L148 170L132 184L116 170L100 184L84 170L68 184L52 170L36 182Z', c.l, c.d, 6],
      [circ(100, 50, 26), c.a], ['M88 50L97 60L114 40', null, c.l, 8],
      [lines(56, [96, 116], 88), null, c.d, 7], [lines(56, [138], 50), null, c.d, 7],
      ['M16 158L186 64', null, c.b, 15],
    ],
    paket: (c) => [
      ['M100 14L186 54V146L100 188L14 146V54Z', c.a, c.d, 7], ['M100 14L186 54L100 96L14 54Z', c.l, c.d, 7],
      ['M100 96V188', null, c.d, 7], ['M56 34L142 76V112L122 102V68', null, c.b, 8],
      ['t', '?', 58, 126, 70, c.d],
    ],
    koper: (c) => [
      ['M70 52V30Q70 16 84 16H116Q130 16 130 30V52', null, c.d, 11],
      [box(12, 50, 176, 128, 14), c.a, c.d, 7], ['M12 100Q100 136 188 100', null, c.d, 7],
      [box(86, 104, 28, 28, 4), c.l, c.d, 5],
      [circ(160, 164, 32), c.b, c.d, 5], ['M148 152L172 176M172 152L148 176', null, c.l, 9],
    ],
    hadiah: (c) => [
      [box(24, 90, 152, 100, 4), c.a, c.d, 6], [box(12, 60, 176, 34, 4), c.b, c.d, 6],
      [box(86, 60, 28, 130), c.l, c.d, 5],
      ['M100 58Q58 58 52 32Q54 8 78 18Q94 28 100 58Q106 28 122 18Q146 8 148 32Q142 58 100 58Z', c.l, c.d, 6],
    ],
    rumah: (c) => [
      [box(34, 88, 132, 100), c.l, c.d, 7], ['M100 10L192 96H8Z', c.a, c.d, 7],
      [box(52, 124, 38, 64), c.b, c.d, 5], [box(108, 118, 40, 36), c.d],
      ['M128 118V154M108 136H148', null, c.l, 5],
    ],
    hati: (c) => [
      ['M100 186Q-6 112 14 56Q34 10 78 30Q94 38 100 54Q106 38 122 30Q166 10 186 56Q206 112 100 186Z', c.a, c.d, 7],
      ['M100 52L80 86L116 104L86 134L106 152L98 184', null, c.l, 11],
      [circ(48, 66, 10), c.l],
    ],
    topeng: (c) => [
      ['M20 34Q100 4 180 34Q190 134 100 192Q10 134 20 34Z', c.l, c.d, 7],
      ['M100 20Q142 20 180 34Q190 134 100 192Z', c.a, c.d, 7],
      ['M46 78Q62 62 82 78Q64 92 46 78ZM118 78Q138 62 154 78Q136 92 118 78Z', c.d],
      ['M62 126Q82 150 100 140Q118 118 142 134', null, c.d, 9],
      ['M54 94Q46 112 54 116Q64 112 54 94Z', c.b],
    ],
    toples: (c) => [
      [box(52, 8, 96, 26, 6), c.b, c.d, 6], ['M46 38H154Q178 52 176 76V166Q176 190 152 190H48Q24 190 24 166V76Q22 52 46 38Z', c.l, c.d, 7],
      [circ(66, 162, 20) + circ(108, 164, 20) + circ(144, 154, 18) + circ(84, 132, 18), c.a, c.d, 5],
      ['M100 104Q70 84 78 68Q90 58 100 72Q110 58 122 68Q130 84 100 104Z', c.b],
    ],
    obrolan: (c) => [
      ['M12 14H150Q164 14 164 28V96Q164 110 150 110H70L40 136V110H26Q12 110 12 96Z', c.l, c.d, 7],
      [lines(38, [46, 72], 96), null, c.d, 9],
      ['M60 122V160Q60 172 74 172H140L166 194V172H176Q190 172 190 160V78Q190 66 176 66', c.a, c.d, 7],
      ['t', '?', 124, 142, 58, c.l],
    ],
  };
  function draw(api, name, c, x, y, size, nome) {
    const parts = ART[name](c).map((s) => {
      if (s[0] === 't') {
        const t = new api.fabric.Text(s[1], { fontFamily: 'Archivo Black', fontSize: s[4], fill: s[5], originX: 'center', originY: 'center', left: s[2], top: s[3] });
        return t;
      }
      return new api.fabric.Path(s[0], {
        fill: s[1] || 'rgba(0,0,0,0)', stroke: s[2] || null, strokeWidth: s[3] || 0,
        strokeLineJoin: 'round', strokeLineCap: 'round',
      });
    });
    /* bidang bening menjaga ukuran kotak 200 supaya letaknya pasti */
    parts.unshift(new api.fabric.Rect({ left: 0, top: 0, width: 200, height: 200, fill: 'rgba(0,0,0,0)' }));
    const g = new api.fabric.Group(parts, {});
    g.set({ left: x, top: y, scaleX: size / g.width, scaleY: size / g.height });
    return api.add(g, { role: 'ornamento', nome: nome || 'Ilustrasi' });
  }

  /* ---------- latar bercorak ---------- */
  function pattern(api, kind, color, y0, y1) {
    y0 = y0 || 0; y1 = y1 || H;
    let d = '', stroke = 3, fill = null;
    if (kind === 'kisi') {
      for (let x = 64; x < W; x += 88) d += `M${x} ${y0}V${y1}`;
      for (let y = y0 + 64; y < y1; y += 88) d += `M0 ${y}H${W}`;
    } else if (kind === 'garis') {
      stroke = 22;
      for (let x = -H; x < W; x += 76) {
        const a = Math.max(0, x), b = Math.min(W, x + (y1 - y0));
        if (b > a) d += `M${a} ${y1 - (a - x)}L${b} ${y1 - (b - x)}`;
      }
    } else if (kind === 'titik') {
      fill = color;
      for (let y = y0 + 30, i = 0; y < y1 - 8; y += 46, i++) for (let x = i % 2 ? 53 : 30; x < W; x += 46) d += `M${x - 6} ${y}a6 6 0 1 0 12 0a6 6 0 1 0 -12 0Z`;
    } else if (kind === 'sinar') {
      fill = color;
      const cx = W / 2, cy = 840, far = 1700, n = 18;
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2, b = a + Math.PI / n;
        d += `M${cx} ${cy}L${cx + Math.cos(a) * far} ${cy + Math.sin(a) * far}L${cx + Math.cos(b) * far} ${cy + Math.sin(b) * far}Z`;
      }
    } else return;
    api.add(new api.fabric.Path(d, {
      fill: fill || 'rgba(0,0,0,0)', stroke: fill ? null : color, strokeWidth: fill ? 0 : stroke,
      selectable: false, evented: false, objectCaching: false,
    }), { role: 'bg', nome: 'Corak latar' });
  }

  /* ---------- potongan yang dipakai semua susunan ---------- */
  function tools(api, cfg) {
    const c = cfg.c, f = Object.assign({ judul: 'Anton', isi: 'Barlow', tebal: 600 }, cfg.f);
    const T = {
      block(x, y, w, h, fill, o, nome) {
        return api.add(api.rect(Object.assign({ left: x, top: y, width: w, height: h, fill }, o)), { role: 'painel', nome: nome || 'Bidang' });
      },
      poly(pts, fill, nome) {
        return api.add(api.polygon(pts.map((p) => ({ x: p[0], y: p[1] })), { fill, objectCaching: false }), { role: 'painel', nome: nome || 'Bidang' });
      },
      say(str, x, y, w, h, o, role) {
        o = o || {};
        const opt = Object.assign({ left: x, top: y, width: w, fontFamily: f.isi, fontWeight: 700, fontSize: 48, fill: c.l, lineHeight: 1.06 }, o);
        const lines = opt.lines, mid = opt.mid;
        delete opt.lines; delete opt.mid;
        return api.add(api.fit(str, opt, { maxH: h, lines, mid }), { role: role || 'texto' });
      },
      title(x, y, w, h, o) {
        const st = c.garis ? { stroke: c.garis, strokeWidth: 14, strokeLineJoin: 'round' } : {};
        return T.say(cfg.judul, x, y, w, h, Object.assign({ fontFamily: f.judul, fontWeight: 400, fontSize: 250, fill: c.judul, lineHeight: 0.98, mid: true }, st, o), 'titulo');
      },
      sub(x, y, w, h, o) {
        return T.say(cfg.sub, x, y, w, h, Object.assign({ fontSize: 50, fill: c.sub, lines: 2, mid: true, lineHeight: 1.1 }, o), 'subtitulo');
      },
      art(x, y, s) { return draw(api, cfg.art, c.art, x, y, s); },
      person(x, y, w, o) {
        const h = w * 1.5;
        o = o || {};
        api.createSlot('foto1', x, y, w, h, 'FOTO DA PESSOA', Object.assign({
          inset: 14, borderInset: 0, radius: 0, innerRadius: 0, frameFill: c.bingkai, frameStroke: c.bingkai, frameStrokeWidth: 2,
          borderStroke: 'rgba(0,0,0,0)', borderStrokeWidth: 0, placeholderFill: '#d9dce2', placeholderTextFill: '#626a78', labelSize: 50,
        }, cfg.slot));
        if (o.sticker !== false) {
          const sw = Math.round(w * 0.66);
          api.add(api.stickerGroup('GOLPISTA', sw, 118, Object.assign({
            left: x - 22, top: y + h - 290, angle: -6, fontSize: 84, rx: 8, font: f.judul, fill: c.stiker, stroke: c.stikerTepi || '#fff',
            textFill: c.stikerTeks || '#fff', textStroke: c.stiker, textStrokeWidth: 0,
          }, cfg.stiker)), { role: 'adesivo', nome: 'Stiker GOLPISTA', bawah: 40 });
        }
        api.namePlate(x + 24, y + h - 126, w - 48, Object.assign({
          h: 102, rx: 4, fill: c.plat || '#111', stroke: c.platTepi || c.plat || '#111', strokeWidth: 3, nameFill: c.platNama || '#fff',
          cityFill: c.platKota || '#fff', font: RAMPING.includes(f.judul) ? f.judul : 'Anton', cityFont: 'Barlow Condensed', nameSize: 50, citySize: 34,
        }));
      },
      proof(x, y, w) {
        api.createSlot('foto2', x, y, w, w / 1.5, 'FOTO DA PROVA', Object.assign({
          inset: 14, borderInset: 0, radius: 0, innerRadius: 0, frameFill: c.bingkai, frameStroke: c.bingkai, frameStrokeWidth: 2,
          borderStroke: 'rgba(0,0,0,0)', borderStrokeWidth: 0, placeholderFill: '#d9dce2', placeholderTextFill: '#626a78', labelSize: 46,
        }, cfg.slot));
        api.add(api.stickerGroup('PROVA', 214, 78, {
          left: x - 14, top: y - 26, angle: cfg.lurus ? 0 : -3, rx: 6, fontSize: 52, font: f.judul, fill: c.bukti, stroke: c.bukti,
          textFill: c.buktiTeks, textStroke: c.bukti, textStrokeWidth: 0,
        }), { role: 'adesivo', nome: 'Label PROVA' });
      },
      mark(x, y, s, fill, ink) {
        const kind = cfg.tanda || 'silang', a = new api.fabric.Group([
          kind === 'silang' || kind === 'seru' ? new api.fabric.Path(circ(20, 20, 20), { fill }) : new api.fabric.Path(kind === 'ketupat' ? 'M20 0L40 20L20 40L0 20Z' : 'M0 0H40V40H0Z', { fill }),
          new api.fabric.Path(kind === 'seru' ? 'M20 9V22M20 30V31' : 'M12 12L28 28M28 12L12 28', { fill: 'rgba(0,0,0,0)', stroke: kind === 'ketupat' || kind === 'kotak' ? fill : ink, strokeWidth: 5, strokeLineCap: 'round' }),
        ], {});
        a.set({ left: x, top: y, scaleX: s / 40, scaleY: s / 40 });
        api.add(a, { role: 'ornamento', nome: 'Penanda daftar' });
      },
      /* tiga poin modus; ukuran huruf disamakan otomatis oleh editor */
      list(x, y, w, gap, o) {
        o = Object.assign({ size: 40, fill: c.isi, mark: true }, o);
        const m = o.mark ? 60 : 0;
        cfg.poin.forEach((s, i) => {
          const top = y + gap * i;
          if (m) T.mark(x, top + 2, 40, c.tanda, c.tandaIsi || '#fff');
          api.add(api.fit(s, {
            left: x + m, top, width: w - m, fontFamily: f.isi, fontWeight: f.tebal, fontSize: o.size, fill: o.fill, lineHeight: 1.08,
          }, { maxH: gap - 10, lines: 9 }), { role: i ? 'texto' : 'modo', list: 1, maxH: gap - 10 });
        });
      },
      head(x, y, w, o) {
        return T.say(cfg.kepala || 'COMO O GOLPE FUNCIONA:', x, y, w, 58, Object.assign({ fontFamily: f.judul, fontWeight: 400, fontSize: 50, fill: c.kepala, lines: 1 }, o));
      },
      warn(x, y, w, h, o) {
        return T.say(cfg.larangan, x, y, w, h, Object.assign({ fontFamily: f.judul, fontWeight: 400, fontSize: 110, fill: c.laranganTeks, textAlign: 'center', lines: 1, mid: true }, o));
      },
      cta(x, y, w, h, o) {
        return T.say(cfg.ajakan || 'DENUNCIE\nE COMPARTILHE!', x, y, w, h, Object.assign({ fontFamily: f.judul, fontWeight: 400, fontSize: 130, fill: c.ajakanTeks, textAlign: 'center', lineHeight: 1, mid: true }, o));
      },
      foot(x, y, w, o) {
        o = Object.assign({ fill: c.kaki, kepala: c.kakiKepala || c.kaki, align: 'left' }, o);
        T.say('PROTEJA-SE!', x, y, w, 84, { fontFamily: f.judul, fontWeight: 400, fontSize: 74, fill: o.kepala, textAlign: o.align, lines: 1 });
        T.say('Guarde as provas e registre um boletim de ocorrência.', x, y + 96, w, 116, { fontSize: 46, fill: o.fill, textAlign: o.align, fontWeight: 600, lines: 2, lineHeight: 1.12 });
      },
    };
    return T;
  }

  /* ---------- enam susunan ---------- */
  function samping(api, cfg, T, kanan) {
    const c = cfg.c, xp = kanan ? 864 : 72, xr = kanan ? 72 : 744;
    if (cfg.pita === 'miring') T.poly(kanan ? [[0, 0], [W, 0], [W, 486], [0, 424]] : [[0, 0], [W, 0], [W, 424], [0, 486]], c.atas, 'Pita atas');
    else T.block(0, 0, W, 470, c.atas, {}, 'Pita atas');
    T.art(kanan ? 72 : 1104, 46, 360);
    T.title(kanan ? 490 : 72, 44, 974, 268);
    T.sub(kanan ? 490 : 72, 320, 974, 100);
    T.person(xp, 540, 600);
    T.proof(xr, 540, 720);
    T.block(xr - 14, 1056, 748, 398, c.panel, cfg.panelTepi ? { stroke: cfg.panelTepi, strokeWidth: 5 } : {}, 'Panel modus');
    T.head(xr + 20, 1076, 680);
    T.list(xr + 20, 1148, 680, 100);
    if (cfg.kuas) api.add(api.brush(24, 1492, 1488, 172, c.larangan, 41), { role: 'banner', nome: 'Pita larangan' });
    else T.block(0, 1500, W, 156, c.larangan, {}, 'Pita larangan');
    T.warn(80, 1516, 1376, 124);
    if (kanan) {
      T.block(72, 1706, 660, 272, c.ajakan, {}, 'Kotak ajakan');
      T.cta(102, 1722, 600, 240);
      T.foot(788, 1730, 680);
    } else {
      T.foot(72, 1730, 680);
      T.block(804, 1706, 660, 272, c.ajakan, {}, 'Kotak ajakan');
      T.cta(834, 1722, 600, 240);
    }
  }
  function tengah(api, cfg, T) {
    const c = cfg.c;
    T.block(0, 0, W, 400, c.atas, {}, 'Pita atas');
    T.title(72, 36, 1392, 250, { textAlign: 'center' });
    T.sub(120, 292, 1296, 84, { textAlign: 'center', fontSize: 46 });
    T.block(48, 456, 420, 816, c.panel, {}, 'Panel modus');
    T.say(cfg.kepala || 'COMO O GOLPE FUNCIONA:', 78, 484, 360, 116, { fontFamily: (cfg.f || {}).judul || 'Anton', fontWeight: 400, fontSize: 56, fill: c.kepala, lines: 2 });
    T.list(78, 626, 366, 214, { size: 40 });
    T.art(1080, 456, 392);
    T.block(1068, 880, 420, 392, c.panel, {}, 'Panel lindungi diri');
    T.say('PROTEJA-SE!', 1092, 912, 372, 76, { fontFamily: (cfg.f || {}).judul || 'Anton', fontWeight: 400, fontSize: 66, fill: c.kepala, lines: 1 });
    T.say('Guarde as provas e registre um boletim de ocorrência.', 1092, 1008, 372, 240, { fontSize: 48, fill: c.isi, fontWeight: 600, lines: 5, lineHeight: 1.12 });
    T.person(500, 456, 536);
    T.proof(72, 1340, 660);
    T.block(796, 1326, 692, 468, c.larangan, {}, 'Kotak larangan');
    T.warn(826, 1356, 632, 408, { lines: 4, lineHeight: 1.04, fontSize: 104 });
    T.block(0, 1846, W, 202, c.ajakan, {}, 'Pita ajakan');
    T.cta(72, 1868, 1392, 158, { lines: 1 });
  }
  function koran(api, cfg, T) {
    const c = cfg.c, garis = (y, h) => T.block(72, y, 1392, h || 5, c.d, { selectable: false, evented: false }, 'Garis');
    garis(56, 10);
    T.say(cfg.kop || 'ALERTA PÚBLICO', 72, 80, 1392, 62, { textAlign: 'center', fontSize: 50, fill: c.d, charSpacing: 120, lines: 1, fontFamily: 'Archivo Narrow' });
    garis(150); garis(160, 2);
    T.title(72, 180, 1030, 300);
    T.art(1126, 178, 338);
    T.sub(72, 492, 1030, 104, { fontStyle: 'italic' });
    garis(614);
    T.proof(86, 672, 706);
    T.person(872, 672, 578);
    T.head(72, 1182, 720);
    T.list(72, 1256, 720, 98);
    T.block(72, 1590, 1392, 150, c.larangan, {}, 'Kotak larangan');
    T.warn(100, 1604, 1336, 122);
    T.foot(72, 1776, 740);
    T.block(860, 1776, 604, 214, c.ajakan, {}, 'Kotak ajakan');
    T.cta(884, 1790, 556, 186);
  }
  function dokumen(api, cfg, T) {
    const c = cfg.c;
    if (cfg.sobek) {
      const p = [[60, 56], [1476, 56], [1476, 1960]];
      for (let i = 0, x = 1476; x > 60; i++, x -= 47.2) p.push([Math.max(60, x - 47.2), i % 2 ? 1960 : 1996]);
      T.poly(p, c.kertas, 'Kertas');
    } else {
      T.block(76, 76, 1416, 1932, 'rgba(0,0,0,.28)', {}, 'Bayangan kertas');
      T.block(60, 56, 1416, 1932, c.kertas, {}, 'Kertas');
      if (cfg.tepi) T.block(84, 80, 1368, 1884, 'rgba(0,0,0,0)', { stroke: cfg.tepi, strokeWidth: 5 }, 'Garis tepi kertas');
    }
    const putus = (y) => api.add(api.line([124, y, 1412, y], { stroke: c.d, strokeWidth: 5, strokeDashArray: [18, 14], selectable: false, evented: false }), { role: 'linha', nome: 'Garis putus' });
    T.art(120, 108, 270);
    T.title(424, 104, 988, 236);
    T.sub(424, 346, 988, 92, { fontSize: 46 });
    putus(466);
    T.head(124, 500, 660);
    T.list(124, 576, 660, 102);
    T.proof(138, 936, 648);
    T.person(848, 516, 564);
    putus(1420);
    T.block(124, 1456, 1288, 150, c.larangan, cfg.cap ? { stroke: cfg.cap, strokeWidth: 9 } : {}, 'Kotak larangan');
    T.warn(152, 1474, 1232, 114);
    T.foot(124, 1660, 640);
    T.block(808, 1652, 604, 232, c.ajakan, {}, 'Kotak ajakan');
    T.cta(832, 1666, 556, 204);
  }
  function obrolan(api, cfg, T) {
    const c = cfg.c;
    T.block(0, 0, W, 372, c.atas, {}, 'Pita atas');
    api.add(api.circle({ left: 60, top: 46, radius: 140, fill: c.lingkar }), { role: 'ornamento', nome: 'Lingkaran profil' });
    T.art(108, 94, 184);
    T.title(384, 38, 1080, 220);
    T.sub(384, 260, 1080, 92, { fontSize: 46 });
    T.person(72, 436, 600);
    const bubble = (y, h, fill, kiri) => {
      T.block(744, y, 732, h, fill, { rx: 26, ry: 26 }, 'Gelembung chat');
      T.poly(kiri ? [[750, y + h - 40], [750, y + h], [716, y + h]] : [[1470, y + h - 40], [1470, y + h], [1506, y + h]], fill, 'Ekor gelembung');
    };
    bubble(422, 490, c.balon1, true);
    T.proof(774, 446, 672);
    const f = cfg.f || {};
    cfg.poin.forEach((s, i) => {
      const y = 938 + i * 140;
      bubble(y, 122, i % 2 ? c.balon1 : c.balon2, !!(i % 2));
      const t = api.fit(s, {
        left: 780, top: y + 12, width: 660, fontFamily: f.isi || 'Barlow', fontWeight: 600, fontSize: 42, fill: i % 2 ? c.teks1 : c.teks2, lineHeight: 1.06,
      }, { maxH: 98, lines: 9, mid: true });
      api.add(t, { role: i ? 'texto' : 'modo', list: 1, maxH: 98, midH: t.height });
    });
    T.block(0, 1410, W, 180, c.larangan, {}, 'Pita larangan');
    T.warn(72, 1428, 1392, 144);
    T.foot(72, 1650, 1392, { align: 'center' });
    T.block(72, 1876, 1392, 128, c.ajakan, { rx: 64, ry: 64 }, 'Tombol ajakan');
    T.cta(112, 1886, 1312, 108, { lines: 1 });
  }
  const LAYOUTS = {
    kiri: (a, g, t) => samping(a, g, t, false), kanan: (a, g, t) => samping(a, g, t, true),
    tengah, koran, dokumen, obrolan,
  };

  window.POSTER_KIT = {
    /* ajakan satu baris dipakai susunan yang pitanya memanjang */
    define(cfg) {
      R[cfg.id] = {
        id: cfg.id, name: cfg.name, desc: cfg.desc, keywords: cfg.keywords, tema: cfg.tema,
        photos: 2, w: W, h: H, bg: cfg.c.bg, modoDefault: cfg.poin[0],
        async build(api) {
          api.add(api.rect({ left: 0, top: 0, width: W, height: H, fill: cfg.c.bg, selectable: false, evented: false }), { role: 'bg' });
          if (cfg.corak) pattern(api, cfg.corak[0], cfg.corak[1]);
          LAYOUTS[cfg.susunan](api, cfg, tools(api, cfg));
        },
      };
    },
  };
})();
