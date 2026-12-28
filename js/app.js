'use strict';
/* Waspada Penipuan — Editor Poster
   UI bahasa Indonesia. Isi poster bahasa Portugis Brasil atau Melayu (js/lang-ms.js).
   Template didefinisikan di js/templates/*.js sebagai objek hidup Fabric. */

const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];

/* urutan di galeri; jenis "Tinggal tambah foto" (asli-<id>) dibuat otomatis */
const DESIGNS = [
  'atencao-2foto', 'investimento-falso', 'loja-falsa', 'golpe-amor',
  'emprestimo-falso', 'falso-parente', 'neon', 'emprego-falso',
  'piramide', 'comprovante-falso', 'vintage', 'cripto',
  'premio-falso', 'agiota', 'komik', 'nao-entrega',
  'robo-trader', 'vaquinha-falsa', 'alerta-maximo', 'tarefa-falsa',
  'aluguel-falso', 'carta-credito', 'historia-falsa', 'divida-falsa',
  'korporat', 'auxilio-falso', 'sirene', 'atencao-1foto',
];
const TEMPLATE_ORDER = [...DESIGNS.map((id) => 'asli-' + id), ...DESIGNS];
const REGISTRY = window.POSTER_TEMPLATES || {};
const LANGS = window.POSTER_LANGS || {};
const LANG_NAMES = { pt: 'Português', ms: 'Melayu' };

let W = 1536, H = 2048;
let current = null;      // definisi template aktif (sudah sesuai bahasa)
let lang = 'pt';         // bahasa isi poster
let sampleMode = false;  // ?sample=1: contoh fiktif, tidak pernah disimpan
let ready = false;       // editor selesai dimuat dan boleh disimpan
let restoring = false;
let openSeq = 0;         // naik tiap pindah halaman; pekerjaan lama yang telat dibuang
let userZoom = 1;
const slots = new Map();
const STALE = new Error('dibatalkan karena pindah halaman');

const store = {
  get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
  set(k, v) { localStorage.setItem(k, v); },
  del(k) { try { localStorage.removeItem(k); } catch (e) { /* abaikan */ } },
};

const canvas = new fabric.Canvas('poster', {
  width: W, height: H, backgroundColor: '#050505', selection: false,
  preserveObjectStacking: true, stopContextMenu: true, fireRightClick: false,
});
fabric.Object.prototype.set({
  transparentCorners: false, cornerColor: '#ffffff', cornerStrokeColor: '#1746c7',
  borderColor: '#1746c7', cornerSize: 12, touchCornerSize: 36, cornerStyle: 'circle',
  borderScaleFactor: 2, padding: 4,
});
/* gagang atas dan bawah menutupi elemen kecil di layar HP; sudut dan sisi sudah cukup */
['mt', 'mb'].forEach((k) => {
  [fabric.Object, fabric.Textbox].forEach((c) => {
    if (c.prototype.controls[k]) c.prototype.controls[k].visible = false;
  });
});

function nextId(prefix) {
  let n = 1;
  while (slots.has(prefix + '-' + n)) n++;
  return prefix + '-' + n;
}
function tag(obj, data) { obj.data = Object.assign({}, obj.data || {}, data); return obj; }
function shadow(color, blur, ox, oy) { return new fabric.Shadow({ color, blur, offsetX: ox, offsetY: oy }); }
function rect(o) { return new fabric.Rect(o); }
function add(o, data) { if (data) tag(o, data); canvas.add(o); return o; }

/* ---------------- teks, bahasa, dan ukuran huruf ---------------- */
function tr(str, lg) {
  const dict = LANGS[lg || lang];
  return (dict && dict.text[str]) || str;
}
function plainText(str, o) {
  return new fabric.Textbox(str, Object.assign({
    fontFamily: 'Barlow', fontWeight: 600, fill: '#fff',
    lineHeight: 1.04, paintFirst: 'stroke',
  }, o));
}
function lineWidth(t) { return Math.max(...t._textLines.map((_, i) => t.getLineWidth(i))); }
/* kecilkan huruf sampai teks muat di kotaknya; huruf kembali membesar kalau teks memendek */
function fitText(t, box) {
  const base = box.base || t.fontSize;
  const floor = Math.max(12, base * (box.floor || 0.4));
  const maxW = Math.max(box.maxW || 0, box.width) + 1;
  let size = base;
  t.set({ splitByGrapheme: false });
  for (;;) {
    t.set({ fontSize: size, width: box.width });
    if ((t.height <= box.maxH && t.width <= maxW && !(box.lines && t._textLines.length > box.lines) && !(box.maxLine && lineWidth(t) > box.maxLine)) || size <= floor) break;
    size = Math.max(floor, size - 1);
  }
  if (t.width > maxW) t.set({ splitByGrapheme: true, width: box.width });
  t.setCoords();
}
/* teks template: diterjemahkan, lalu dipaskan ke ruang teks Portugis aslinya */
function text(str, o) {
  const s = tr(str);
  if (s === str || !o.width) return plainText(s, o);
  const ref = plainText(str, o), t = plainText(s, o);
  /* judul besar dan teks yang direntang boleh keluar kotaknya, jadi patokannya lebar aslinya */
  const big = o.fontSize >= 100 || (o.scaleX || 1) !== 1;
  fitText(t, { width: o.width, maxW: ref.width, maxH: ref.height + 1, maxLine: big ? lineWidth(ref) * ((o.scaleX || 1) !== 1 ? 1 : 1.06) : 0 });
  if (o.textAlign === 'center' && t.height < ref.height) {
    t.top += ((ref.height - t.height) / 2) * (t.scaleY || 1);
  }
  return t;
}
/* teks sebesar mungkin di dalam kotak w x maxH, untuk bahasa apa pun */
function fittedText(str, o, box) {
  const s = tr(str), t = plainText(s, o);
  fitText(t, {
    base: o.fontSize, width: o.width, maxW: o.width, maxH: box.maxH, floor: 0.2,
    maxLine: o.width - (o.strokeWidth || 0), lines: box.lines || s.split('\n').length,
  });
  if (box.mid) t.top += (box.maxH - t.height) / 2;
  return t;
}
/* sorotan warna dalam teks: [baris, dari, sampai] */
function highlight(str, ranges) {
  const dict = LANGS[lang];
  const words = dict && dict.highlight && dict.highlight[str];
  if (!words) return ranges;
  const out = [];
  tr(str).split('\n').forEach((line, ln) => words.forEach((w) => {
    const i = line.indexOf(w);
    if (i >= 0) out.push([ln, i, i + w.length - 1]);
  }));
  return out;
}

function loadImgOnce(src) {
  return new Promise((res, rej) => {
    const timer = setTimeout(() => rej(new Error('timeout ' + src.slice(0, 80))), 15000);
    fabric.Image.fromURL(src, (img, isError) => {
      clearTimeout(timer);
      if (isError || !img || !img.width) rej(new Error('gambar gagal: ' + src.slice(0, 80)));
      else res(img);
    }, { crossOrigin: 'anonymous' });
  });
}
/* gagal = lempar error. Poster tanpa potongan gambar tidak boleh ikut tersimpan. */
function loadImg(src) { return loadImgOnce(src).catch(() => loadImgOnce(src)); }
function withTimeout(promise, ms, label) {
  let timer;
  return Promise.race([promise,
    new Promise((_, rej) => { timer = setTimeout(() => rej(new Error(label || 'timeout')), ms); }),
  ]).finally(() => clearTimeout(timer));
}

/* sapuan kuas kering: tepi sobek + serabut tinta di ujung */
function brush(x, y, w, h, fill, seed) {
  let s = seed || 3;
  const rnd = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
  const pts = []; const steps = 64;
  for (let i = 0; i <= steps; i++) {
    const notch = rnd() < 0.08 ? 6 + rnd() * 11 : rnd() * 5;
    pts.push({ x: x + (w * i) / steps + (rnd() - 0.5) * 8, y: y + notch });
  }
  const side = 36;
  for (let i = 1; i <= side; i++) {
    const t = i / side; const tear = Math.pow(rnd(), 1.7) * 40;
    pts.push({ x: x + w - tear, y: y + h * t + (rnd() - 0.5) * 7 });
  }
  for (let i = steps; i >= 0; i--) {
    const notch = rnd() < 0.08 ? 6 + rnd() * 11 : rnd() * 5;
    pts.push({ x: x + (w * i) / steps + (rnd() - 0.5) * 8, y: y + h - notch });
  }
  for (let i = side - 1; i >= 1; i--) {
    const t = i / side; const tear = Math.pow(rnd(), 1.7) * 40;
    pts.push({ x: x + tear, y: y + h * t + (rnd() - 0.5) * 7 });
  }
  const parts = [new fabric.Polygon(pts, { fill, objectCaching: false })];
  for (let i = 0; i < 9; i++) {
    const fy = y + 8 + rnd() * (h - 16);
    const len = 14 + rnd() * 30, th = 2 + rnd() * 4;
    const leftSide = i % 2 === 0;
    const fx = leftSide ? Math.max(2, x - 9) : Math.min(W - 2 - len, x + w + 9 - len);
    parts.push(new fabric.Polygon([
      { x: fx, y: fy }, { x: fx + len, y: fy + th * 0.4 },
      { x: fx + len, y: fy + th }, { x: fx, y: fy + th * 0.7 },
    ], { fill, objectCaching: false }));
  }
  return new fabric.Group(parts, { objectCaching: false });
}

/* ---------------- slot foto ----------------
   Koordinat foto dihitung di ruang lokal slot (titik nol = sudut kiri atas,
   sumbu ikut miring), jadi batas geser benar juga untuk bingkai miring. */
const SLOT_DEFAULTS = {
  inset: 27, borderInset: 14, radius: 44, innerRadius: 26,
  frameFill: '#101010', frameStroke: '#f40000', frameStrokeWidth: 13,
  borderStroke: '#ffffff', borderStrokeWidth: 5,
  placeholderFill: '#c9c9c9', placeholderTextFill: '#7a7a7a',
  angle: 0, labelSize: 54,
};
const MAX_PHOTO_ZOOM = 3;
const rot = (p, deg) => {
  const a = deg * Math.PI / 180, c = Math.cos(a), s = Math.sin(a);
  return { x: p.x * c - p.y * s, y: p.x * s + p.y * c };
};
const slotAngle = (slot) => (slot.geom.clipPoints ? 0 : slot.geom.angle || 0);
function toSlotLocal(slot, p) { return rot({ x: p.x - slot.x, y: p.y - slot.y }, -slotAngle(slot)); }
function fromSlotLocal(slot, l) {
  const r = rot(l, slotAngle(slot));
  return { x: slot.x + r.x, y: slot.y + r.y };
}
function layoutSlotParts(slot) {
  const g = slot.geom, a = g.angle || 0;
  const at = (x, y) => { const p = fromSlotLocal(slot, { x, y }); return { left: p.x, top: p.y, angle: a }; };
  slot.frame.set(Object.assign(at(-g.inset, -g.inset), {
    width: slot.w + g.inset * 2, height: slot.h + g.inset * 2, scaleX: 1, scaleY: 1,
  }));
  if (slot.placeholderBg) slot.placeholderBg.set(Object.assign(at(0, 0), { width: slot.w, height: slot.h }));
  if (slot.placeholder) slot.placeholder.set(Object.assign(at(0, slot.h / 2 - g.labelSize * 0.8), { width: slot.w }));
  if (slot.border) {
    slot.border.set(Object.assign(at(-g.borderInset, -g.borderInset), {
      width: slot.w + g.borderInset * 2, height: slot.h + g.borderInset * 2, scaleX: 1, scaleY: 1,
    }));
  }
  slotParts(slot).forEach((o) => o.setCoords());
}
function slotParts(slot) {
  return [slot.frame, slot.placeholderBg, slot.placeholder, slot.image, slot.border].filter(Boolean);
}
function createSlot(id, x, y, w, h, label, opts) {
  const g = Object.assign({}, SLOT_DEFAULTS, opts || {});
  const off = { selectable: false, evented: false };
  const frame = tag(rect({
    rx: g.radius, ry: g.radius, fill: g.frameFill, stroke: g.frameStroke, strokeWidth: g.frameStrokeWidth,
  }), { role: 'slot-frame', slotId: id, geom: g, label, nome: 'Bingkai foto' });
  const placeholderBg = tag(rect(Object.assign({
    rx: g.innerRadius, ry: g.innerRadius, fill: g.placeholderFill,
  }, off)), { role: 'slot-placeholder-bg', slotId: id });
  const placeholder = tag(text(label, Object.assign({
    width: w, textAlign: 'center', fontFamily: 'Barlow Condensed', fontWeight: 700,
    fontSize: g.labelSize, fill: g.placeholderTextFill,
  }, off)), { role: 'slot-placeholder', slotId: id });
  const border = tag(rect(Object.assign({
    rx: g.radius - 10, ry: g.radius - 10, fill: 'rgba(0,0,0,0)',
    stroke: g.borderStroke, strokeWidth: g.borderStrokeWidth,
  }, off)), { role: 'slot-border', slotId: id });
  const slot = { id, x, y, w, h, geom: g, label, frame, border, placeholder, placeholderBg, image: null, zoom: 1 };
  layoutSlotParts(slot);
  canvas.add(frame, placeholderBg, placeholder, border);
  slots.set(id, slot);
  return slot;
}

/* slot polos untuk template asli: kotak abu-abu gambar asli yang jadi frame,
   foto terpotong pas di dalamnya, stiker overlay digambar sesudahnya */
function createRawSlot(id, x, y, w, h, angle, radius, clipPoints) {
  const g = Object.assign({}, SLOT_DEFAULTS, {
    inset: 0, borderInset: 0, radius: radius || 0, innerRadius: radius || 0,
    angle: angle || 0, labelSize: 44,
    clipPoints: clipPoints ? clipPoints.map((pt) => ({ x: pt[0], y: pt[1] })) : null,
  });
  const clear = { fill: 'rgba(0,0,0,0)', stroke: 'rgba(0,0,0,0)', strokeWidth: 0 };
  const frame = g.clipPoints
    ? new fabric.Polygon(g.clipPoints, Object.assign({ objectCaching: false }, clear))
    : rect(Object.assign({ left: x, top: y, width: w, height: h, rx: g.radius, ry: g.radius, angle: g.angle }, clear));
  tag(frame, { role: 'slot-frame', slotId: id, geom: g, label: 'FOTO', nome: 'Kotak foto' });
  const hidden = Object.assign({ left: x, top: y, width: w, height: h, selectable: false, evented: false, visible: false }, clear);
  const placeholderBg = tag(rect(hidden), { role: 'slot-placeholder-bg', slotId: id });
  const border = tag(rect(hidden), { role: 'slot-border', slotId: id });
  canvas.add(frame, placeholderBg, border);
  const slot = { id, x, y, w, h, geom: g, label: 'FOTO', frame, border, placeholder: null, placeholderBg, image: null, zoom: 1 };
  slots.set(id, slot);
  return slot;
}

function imageBaseScale(slot) { return Math.max(slot.w / slot.image.width, slot.h / slot.image.height); }
function slotClip(slot) {
  if (slot.geom.clipPoints) {
    return new fabric.Polygon(slot.geom.clipPoints, { absolutePositioned: true, objectCaching: false });
  }
  return new fabric.Rect({
    left: slot.x, top: slot.y, width: slot.w, height: slot.h,
    rx: slot.geom.innerRadius, ry: slot.geom.innerRadius,
    angle: slotAngle(slot), absolutePositioned: true,
  });
}
/* taruh foto dengan sudut kiri atas di titik lokal, dijaga supaya bingkai selalu penuh */
function placeImage(slot, local) {
  const img = slot.image;
  const iw = img.width * img.scaleX, ih = img.height * img.scaleY;
  const p = fromSlotLocal(slot, {
    x: Math.min(0, Math.max(slot.w - iw, local.x)),
    y: Math.min(0, Math.max(slot.h - ih, local.y)),
  });
  img.set({ left: p.x, top: p.y });
  img.setCoords();
}
function clampImage(slot) {
  if (slot.image) placeImage(slot, toSlotLocal(slot, { x: slot.image.left, y: slot.image.top }));
}
/* titik pada foto (0..1) yang berada di bawah titik kanvas p */
function imagePointAt(slot, p) {
  const img = slot.image, l = toSlotLocal(slot, p), o = toSlotLocal(slot, { x: img.left, y: img.top });
  return { u: (l.x - o.x) / (img.width * img.scaleX), v: (l.y - o.y) / (img.height * img.scaleY) };
}
function slotCenter(slot) { return fromSlotLocal(slot, { x: slot.w / 2, y: slot.h / 2 }); }
/* zoom dengan titik foto `anchor` tetap di bawah titik kanvas p */
function zoomSlotAt(slot, zoom, p, anchor) {
  const img = slot.image; if (!img) return;
  anchor = anchor || imagePointAt(slot, p);
  slot.zoom = Math.min(MAX_PHOTO_ZOOM, Math.max(1, zoom));
  const sc = imageBaseScale(slot) * slot.zoom;
  img.set({ scaleX: sc, scaleY: sc, angle: slotAngle(slot) });
  const l = toSlotLocal(slot, p);
  placeImage(slot, { x: l.x - anchor.u * img.width * sc, y: l.y - anchor.v * img.height * sc });
  canvas.requestRenderAll();
}
function fitImage(slot, anchor) {
  if (!slot.image) return;
  slot.image.clipPath = slotClip(slot);
  zoomSlotAt(slot, slot.zoom, slotCenter(slot), anchor || { u: 0.5, v: 0.5 });
}
function setPlaceholderVisible(slot, on) {
  if (slot.geom.clipPoints || slot.geom.inset === 0) return; // slot template asli tidak punya placeholder
  if (slot.placeholder) slot.placeholder.visible = on;
  if (slot.placeholderBg) slot.placeholderBg.visible = on;
}
/* expect: batal kalau fotonya sudah diganti atau dihapus selagi gambar dimuat */
async function setSlotImage(slotId, src, view, expect) {
  const seq = openSeq;
  const img = await loadImg(src);
  const slot = slots.get(slotId);
  if (seq !== openSeq || !slot || (expect && slot.image !== expect)) throw STALE;
  if (slot.image) canvas.remove(slot.image);
  tag(img, { role: 'slot-image', slotId, nome: 'Foto' });
  slot.image = img;
  slot.zoom = view ? view.zoom : 1;
  fitImage(slot, view);
  canvas.insertAt(img, Math.max(0, canvas.getObjects().indexOf(slot.border)), false);
  setPlaceholderVisible(slot, false);
  photoChanged();
}
/* ---------- putar foto 90 derajat ----------
   Pikselnya digambar ulang, jadi hasilnya foto biasa untuk zoom, simpan, dan unduh.
   Sumber awal diingat selama halaman terbuka supaya putaran berulang tidak makin buram. */
const turnedFrom = new Map();
let turnQueue = Promise.resolve();
function turnPixels(el, turn) {
  const w = el.naturalWidth || el.width, h = el.naturalHeight || el.height;
  const c = document.createElement('canvas'), g = c.getContext('2d');
  c.width = turn % 2 ? h : w; c.height = turn % 2 ? w : h;
  g.translate(c.width / 2, c.height / 2);
  g.rotate(turn * Math.PI / 2);
  g.drawImage(el, -w / 2, -h / 2, w, h);
  return c.toDataURL('image/jpeg', 0.92);
}
/* dir: 1 = searah jarum jam, -1 = sebaliknya */
function rotatePhoto(slotId, dir) {
  const seq = openSeq;
  turnQueue = turnQueue.then(async () => {
    const slot = slots.get(slotId), img = slot && slot.image;
    if (seq !== openSeq || !img) return;
    const now = img.getSrc(), from = turnedFrom.get(now) || { src: now, turn: 0 };
    const turn = (from.turn + dir + 4) % 4;
    let src = from.src;
    if (turn) {
      src = turnPixels((await loadImg(from.src)).getElement(), turn);
      turnedFrom.set(src, { src: from.src, turn });
      if (turnedFrom.size > 12) turnedFrom.delete(turnedFrom.keys().next().value);
    }
    if (seq !== openSeq || slot.image !== img) return;
    const a = imagePointAt(slot, slotCenter(slot)), active = canvas.getActiveObject() === img;
    const view = dir > 0 ? { u: 1 - a.v, v: a.u } : { u: a.v, v: 1 - a.u };
    await setSlotImage(slotId, src, Object.assign(view, { zoom: slot.zoom }), img);
    if (active) canvas.setActiveObject(slot.image);
    refreshPanel();
  }).catch((e) => { if (e !== STALE) toast('Foto gagal diputar. Coba lagi.'); });
  return turnQueue;
}
function removeSlotImage(slot) {
  if (!slot || !slot.image) return;
  canvas.remove(slot.image);
  slot.image = null; slot.zoom = 1;
  setPlaceholderVisible(slot, true);
  photoChanged();
}
function photoChanged() {
  syncZoomSliders(); refreshPhotoStatus(); applyInteraction(); commit();
}
/* bingkai digeser, diubah ukurannya, atau diputar: semua bagian slot ikut */
function syncSlotFromFrame(slot) {
  const f = slot.frame, g = slot.geom;
  const anchor = slot.image ? imagePointAt(slot, slotCenter(slot)) : null;
  const w = Math.max(60, f.width * f.scaleX - g.inset * 2), h = Math.max(60, f.height * f.scaleY - g.inset * 2);
  g.angle = f.angle || 0;
  const o = rot({ x: g.inset, y: g.inset }, g.angle);
  Object.assign(slot, { x: f.left + o.x, y: f.top + o.y, w, h });
  layoutSlotParts(slot);
  if (slot.image) fitImage(slot, anchor);
  canvas.requestRenderAll();
}

/* plat nama + kota */
function namePlate(x, y, w, o) {
  o = o || {};
  const h = o.h || 86, angle = o.angle || 0, r = o.rx == null ? 16 : o.rx;
  add(rect({
    left: x, top: y, width: w, height: h, rx: r, ry: r,
    fill: o.fill || 'rgba(5,5,5,.94)', stroke: o.stroke || '#ffee00',
    strokeWidth: o.strokeWidth == null ? 5 : o.strokeWidth, angle,
  }), { role: 'placa-nome', nome: 'Plat nama' });
  const line = (str, dy, font, size, fill, role, extra) => add(plainText(tr(str), Object.assign({
    left: x + 16, top: y + h * dy, width: w - 32, textAlign: 'center',
    fontFamily: font, fontSize: size, fill, angle,
  }, extra)), { role, baseSize: size });
  line('NOME DA PESSOA', 0.07, o.font || 'Anton', o.nameSize || 46, o.nameFill || '#ffee00', 'nome');
  line('CIDADE', 0.63, o.cityFont || 'Barlow Condensed', o.citySize || 30, o.cityFill || '#fff', 'cidade', { fontWeight: 700 });
}
function stickerGroup(label, w, h, o) {
  o = o || {};
  const bg = rect({
    left: 0, top: 0, width: w, height: h, rx: o.rx == null ? 26 : o.rx, ry: o.rx == null ? 26 : o.rx,
    fill: o.fill || '#f40000', stroke: o.stroke || '#fff', strokeWidth: o.strokeWidth == null ? 7 : o.strokeWidth,
  });
  const tx = text(label, {
    left: 0, top: h * 0.1, width: w, textAlign: 'center',
    fontFamily: o.font || 'Anton', fontSize: o.fontSize || Math.round(h * 0.72),
    fill: o.textFill || '#fff', stroke: o.textStroke || '#000', strokeWidth: o.textStrokeWidth == null ? 6 : o.textStrokeWidth,
  });
  return new fabric.Group([bg, tx], { left: o.left || 0, top: o.top || 0, angle: o.angle || 0 });
}

/* seq: hasil build yang telat (pengguna sudah pindah) tidak boleh masuk kanvas */
function templateApi(seq) {
  const guard = (fn) => (...a) => { if (seq !== openSeq) throw STALE; return fn(...a); };
  return {
    W, H, canvas, fabric, text, fit: fittedText, rect, brush, tag, shadow, loadImg, stickerGroup, highlight,
    add: guard(add), createSlot: guard(createSlot), createRawSlot: guard(createRawSlot), namePlate: guard(namePlate),
    circle: (o) => new fabric.Circle(o),
    polygon: (pts, o) => new fabric.Polygon(pts, o),
    line: (pts, o) => new fabric.Line(pts, o),
    group: (objs, o) => new fabric.Group(objs, o),
  };
}

/* stiker GOLPISTA (data.bawah) tidak boleh menutupi wajah: dengan plat nama ia
   diperkecil dan duduk tepat di atas plat, tanpa plat ia turun ke tepi bawah
   bingkai dan keluar sejauh data.bawah px */
function placeSticker() {
  const t = canvas.getObjects().find((o) => o.data && o.data.bawah !== undefined);
  const s = slots.get('foto1'), plate = byRole('placa-nome');
  if (!t || !s) return;
  t.scale(Math.min(1, s.h * (plate ? 0.095 : 0.13) / t.height));
  t.setCoords();
  const r = t.getBoundingRect(true, true);
  const limit = plate ? plate.getBoundingRect(true, true).top - 4 : s.y + s.h + t.data.bawah;
  t.set({ top: t.top + limit - r.top - r.height });
  t.setCoords();
}

/* ---------------- satu desain, dua jenis, tiap bahasa ----------------
   <id> bisa diisi nama; asli-<id> sama persis tanpa plat nama, tinggal tambah foto. */
function resolveTemplate(id, lg) {
  const base = id.replace(/^asli-/, ''), simple = base !== id, live = REGISTRY[base];
  if (!live) return null;
  if (!LANGS[lg]) lg = 'pt';
  const prefix = lg === 'pt' ? '' : lg + '-';
  return Object.assign({}, live, {
    id, lang: lg, tema: live.tema || 'penipuan',
    group: simple ? 'asli' : 'nama', mode: simple ? 'foto' : 'nama',
    modoDefault: tr(live.modoDefault, lg),
    thumb: 'assets/img/thumb-' + prefix + id + '.jpg',
    async build(api) {
      await live.build(api);
      if (simple) ['placa-nome', 'nome', 'cidade'].forEach((r) => { const o = byRole(r); if (o) canvas.remove(o); });
      placeSticker();
    },
  });
}
const projectKey = (t) => (t.lang === 'pt' ? t.id : t.lang + ':' + t.id);
const isSimple = () => !!current && current.mode === 'foto';

/* ---------------- penyimpanan ---------------- */
let idbPromise = null;
function idb() {
  if (!idbPromise) {
    idbPromise = withTimeout(new Promise((res, rej) => {
      if (!window.indexedDB) { rej(new Error('tanpa IndexedDB')); return; }
      const rq = indexedDB.open('waspada-penipuan', 1);
      rq.onupgradeneeded = () => rq.result.createObjectStore('proyek');
      rq.onsuccess = () => res(rq.result);
      rq.onerror = () => rej(rq.error);
    }), 4000, 'IndexedDB timeout');
  }
  return idbPromise;
}
async function idbRun(mode, fn) {
  const db = await idb();
  return new Promise((res, rej) => {
    const tx = db.transaction('proyek', mode);
    const rq = fn(tx.objectStore('proyek'));
    tx.oncomplete = () => res(rq.result);
    tx.onerror = tx.onabort = () => rej(tx.error || new Error('IndexedDB gagal'));
  });
}
const idbGet = (k) => idbRun('readonly', (s) => s.get(k));
const idbSet = (k, v) => idbRun('readwrite', (s) => s.put(v, k));
const idbDel = (k) => idbRun('readwrite', (s) => s.delete(k));
const idbKeys = () => idbRun('readonly', (s) => s.getAllKeys());

const localKey = (kind, key) => 'poster-v5-' + kind + '-' + key;
const legacyKey = (kind, key) => 'poster-v4-' + kind + '-' + key;
function parseJSON(s) { try { return JSON.parse(s) || {}; } catch (e) { return {}; } }

async function loadProject(key) {
  try {
    const rec = await idbGet(key);
    if (rec && rec.snapshot) return rec;
  } catch (e) { /* IndexedDB tidak tersedia, pakai localStorage */ }
  const snap = store.get(localKey('proyek', key));
  if (snap) return { snapshot: snap, quick: parseJSON(store.get(localKey('cepat', key))) };
  /* v4: tata letak lama, hanya teks dan fotonya yang diambil */
  const old = store.get(legacyKey('proyek', key));
  if (old) return { snapshot: null, photosFrom: old, quick: parseJSON(store.get(legacyKey('cepat', key))) };
  return null;
}
async function deleteProject(key) {
  await Promise.all([idbDel(key), idbDel('meta:' + key)]).catch(() => {});
  ['proyek', 'cepat'].forEach((k) => { store.del(localKey(k, key)); store.del(legacyKey(k, key)); });
}
async function saveProject(key, rec) {
  try {
    await idbSet(key, rec);
  } catch (e) {
    store.set(localKey('proyek', key), rec.snapshot);
    store.set(localKey('cepat', key), JSON.stringify(rec.quick));
  }
}
function extractSlotPhotos(json) {
  const out = {};
  (parseJSON(json).objects || []).forEach((ob) => {
    if (ob && ob.data && ob.data.role === 'slot-image' && ob.src && ob.src.length > 100) out[ob.data.slotId] = ob.src;
  });
  return out;
}
function validSaved(json) {
  const o = parseJSON(json).objects;
  return Array.isArray(o) && o.length >= 3 && o.some((ob) => ob && ob.data && ob.data.role === 'slot-frame');
}

function setStatus(msg, bad) {
  const el = $('#autosave-status');
  el.textContent = msg;
  el.classList.toggle('bad', !!bad);
}
function idleStatus(saved) {
  setStatus(sampleMode ? 'Contoh, tidak disimpan' : saved ? 'Tersimpan di perangkat ini' : 'Belum ada perubahan');
}

/* ---------------- riwayat dan simpan otomatis ---------------- */
const undoHistory = { stack: [], idx: -1 };
let commitTimer = 0;
let saveSeq = 0;
let dirtyPreview = false;
function snapshot() { return JSON.stringify(canvas.toJSON(['data'])); }
function commit() {
  if (!ready || restoring || !current) return;
  clearTimeout(commitTimer);
  commitTimer = setTimeout(flushCommit, 160);
}
/* simpan perubahan yang masih menunggu; wajib dipanggil sebelum pindah template */
function flushCommit() {
  if (!commitTimer) return;
  clearTimeout(commitTimer); commitTimer = 0;
  if (!ready || restoring || !current) return;
  const s = snapshot();
  if (undoHistory.stack[undoHistory.idx] === s) return;
  pushHistory(s);
  autosave(s);
}
function pushHistory(s) {
  undoHistory.stack = undoHistory.stack.slice(0, undoHistory.idx + 1);
  undoHistory.stack.push(s);
  if (undoHistory.stack.length > 30) undoHistory.stack.shift();
  undoHistory.idx = undoHistory.stack.length - 1;
  updateUndoBtns();
}
function quickValues() {
  return { nome: $('#in-nome').value, cidade: $('#in-cidade').value, modo: $('#in-modo').value };
}
async function autosave(s) {
  if (sampleMode || !current) return;
  const key = projectKey(current), my = ++saveSeq, rec = { snapshot: s, quick: quickValues(), ts: Date.now() };
  dirtyPreview = true;
  setStatus('Menyimpan...');
  try {
    await saveProject(key, rec);
    if (my === saveSeq) idleStatus(true);
  } catch (e) {
    if (my === saveSeq) setStatus('Gagal menyimpan. Unduh posternya sekarang', true);
  }
}
/* gambar kecil untuk daftar "Lanjutkan" di galeri */
function savePreview() {
  if (!dirtyPreview || !ready || !current || sampleMode) return null;
  dirtyPreview = false;
  let preview = null;
  try {
    preview = canvas.toDataURL({ format: 'jpeg', quality: 0.75, multiplier: 260 / canvas.getWidth() });
  } catch (e) { /* tanpa pratinjau pun tetap bisa dilanjutkan */ }
  return idbSet('meta:' + projectKey(current), { ts: Date.now(), preview, nome: isSimple() ? '' : $('#in-nome').value.trim() }).catch(() => {});
}
function leaveProject() { flushCommit(); return savePreview(); }

function enliven(objects) {
  return withTimeout(new Promise((res) => fabric.util.enlivenObjects(objects, res, 'fabric')), 25000, 'proyek timeout');
}
async function restore(json) {
  const seq = openSeq;
  const want = parseJSON(json).objects || [];
  restoring = true;
  try {
    const objs = await enliven(want);
    if (seq !== openSeq) throw STALE;
    if (objs.length < want.length) throw new Error('sebagian gambar proyek gagal dimuat');
    const add0 = canvas.renderOnAddRemove;
    canvas.renderOnAddRemove = false;
    canvas.clear();
    canvas.backgroundColor = current.bg || '#050505';
    canvas.add(...objs);
    canvas.renderOnAddRemove = add0;
    rebuildSlots();
    canvas.requestRenderAll();
  } finally {
    if (seq === openSeq) restoring = false;
  }
}
function rebuildSlots() {
  slots.clear();
  const objs = canvas.getObjects();
  const part = (role, id) => objs.find((o) => o.data && o.data.role === role && o.data.slotId === id) || null;
  objs.filter((o) => o.data && o.data.role === 'slot-frame').forEach((f) => {
    const id = f.data.slotId;
    if (slots.has(id)) { splitDuplicateSlot(f, objs); return; }
    registerSlot(f, id, part);
  });
}
const OLD_CLIPS = {
  foto1: [[145, 803], [669, 772], [687, 1094], [159, 1125]],
  foto2: [[150, 1244], [674, 1214], [693, 1535], [164, 1567]],
};
function registerSlot(f, id, part) {
  const g = Object.assign({}, SLOT_DEFAULTS, f.data.geom || {});
  f.data.geom = g;
  /* proyek lama dari gambar komik asli: bingkainya potongan miring, bukan kotak */
  const poly = f.type === 'polygon' && OLD_CLIPS[id];
  g.clipPoints = poly ? poly.map((pt) => ({ x: pt[0], y: pt[1] })) : null;
  g.angle = poly ? 0 : f.angle || 0;
  const o = rot({ x: g.inset, y: g.inset }, g.angle);
  const slot = {
    id, geom: g, label: f.data.label || 'FOTO', frame: f, zoom: 1,
    x: f.left + o.x, y: f.top + o.y,
    w: f.width * f.scaleX - g.inset * 2, h: f.height * f.scaleY - g.inset * 2,
    border: part('slot-border', id), placeholder: part('slot-placeholder', id),
    placeholderBg: part('slot-placeholder-bg', id), image: part('slot-image', id),
  };
  if (poly) {
    const xs = g.clipPoints.map((p) => p.x), ys = g.clipPoints.map((p) => p.y);
    slot.x = Math.min(...xs); slot.y = Math.min(...ys);
    slot.w = Math.max(...xs) - slot.x; slot.h = Math.max(...ys) - slot.y;
  }
  slots.set(id, slot);
  if (slot.image) {
    slot.zoom = Math.min(MAX_PHOTO_ZOOM, Math.max(1, slot.image.scaleX / imageBaseScale(slot)));
    setPlaceholderVisible(slot, false);
    fitImage(slot, imagePointAt(slot, slotCenter(slot)));
  }
}
/* proyek lama bisa berisi dua slot dengan ID sama: slot kedua diberi ID baru,
   bagiannya dicari dari yang urutannya tepat sesudah bingkai itu */
function splitDuplicateSlot(f, objs) {
  const old = f.data.slotId, id = nextId('foto');
  const after = objs.slice(objs.indexOf(f) + 1);
  const taken = {};
  const rolesOf = ['slot-placeholder-bg', 'slot-placeholder', 'slot-image', 'slot-border'];
  for (const o of after) {
    const d = o.data || {};
    if (d.slotId !== old || !rolesOf.includes(d.role) || taken[d.role]) continue;
    taken[d.role] = o; d.slotId = id;
    if (d.role === 'slot-border') break;
  }
  f.data.slotId = id;
  registerSlot(f, id, (role) => taken[role] || null);
}
async function travel(step) {
  flushCommit();
  const idx = undoHistory.idx + step;
  if (!ready || restoring || idx < 0 || idx >= undoHistory.stack.length) return;
  undoHistory.idx = idx;
  updateUndoBtns();
  try {
    await restore(undoHistory.stack[idx]);
  } catch (e) {
    if (e !== STALE) { undoHistory.idx -= step; updateUndoBtns(); toast('Gagal memulihkan langkah itu. Coba lagi.'); }
    return;
  }
  afterCanvasReplaced();
  autosave(undoHistory.stack[idx]);
}
const undo = () => travel(-1);
const redo = () => travel(1);
function updateUndoBtns() {
  $('#btn-undo').disabled = undoHistory.idx <= 0;
  $('#btn-redo').disabled = undoHistory.idx >= undoHistory.stack.length - 1;
}
/* kanvas diganti utuh (urungkan, buka proyek): samakan semua kontrol dengan isinya */
function afterCanvasReplaced() {
  syncQuickFromCanvas();
  applyInteraction(); refreshPhotoStatus(); refreshPanel(); syncZoomSliders();
}

/* ---------------- isi teks cepat ---------------- */
function byRole(role) { return canvas.getObjects().find((o) => o.data && o.data.role === role); }
const QUICK = [
  { role: 'nome', input: '#in-nome', empty: () => tr('NOME DA PESSOA') },
  { role: 'cidade', input: '#in-cidade', empty: () => tr('CIDADE') },
  { role: 'modo', input: '#in-modo', empty: () => current.modoDefault || '' },
];
function lineHeightOf(t, size) { return size * t._fontSizeMult + 1; }
/* daftar modus: ruang tiap poin sampai poin berikutnya */
function listItems() {
  const m = byRole('modo'); if (!m) return [];
  if (m.data.list) return canvas.getObjects().filter((o) => o.data && o.data.list).sort((a, b) => a.top - b.top);
  return canvas.getObjects().filter((o) => o.type === 'textbox' && o.data &&
    (o === m || (o.data.role === 'texto' && Math.abs(o.left - m.left) < 2 && o.fontFamily === m.fontFamily &&
      Math.abs(o.top - m.top) < H * 0.16)))
    .sort((a, b) => a.top - b.top);
}
/* teks di gelembung chat tetap di tengah walau jumlah barisnya berubah */
function recenter(t) {
  const d = t.data; if (!d.midH) return;
  t.set({ top: t.top + (d.midH - t.height) / 2 }); t.setCoords(); d.midH = t.height;
}
function tuneList() {
  const items = listItems(); if (items.length < 2) return;
  const m = byRole('modo');
  if (!isSimple()) setModo(m, current.modoDefault);
  let size = Infinity;
  items.forEach((t, i) => {
    const gap = i < items.length - 1 ? items[i + 1].top - t.top : t.top - items[i - 1].top;
    const maxH = t.data.maxH || (i < items.length - 1 ? gap - 2 : Math.max(gap - 2, t.height));
    tag(t, { maxH, boxW: t.width });
    fitText(t, { width: t.width, maxH });
    size = Math.min(size, t.fontSize);
  });
  items.forEach((t) => { t.data.baseSize = size; t.set({ fontSize: size, width: t.data.boxW }); t.setCoords(); recenter(t); });
}
function setModo(m, value) {
  const flat = (v) => (v || '').replace(/\s+/g, ' ').trim();
  if (m.data.hl === undefined) {
    m.data.hl = JSON.parse(JSON.stringify(m.styles || {}));
    m.data.lines = m.text; // pemenggalan baris bawaan template
  }
  const isDefault = flat(value) === flat(current.modoDefault);
  if (isDefault && flat(m.data.lines) === flat(value)) value = m.data.lines;
  m.styles = isDefault ? JSON.parse(JSON.stringify(m.data.hl)) : {};
  m.set({ text: value });
}
function fitQuick(role) {
  const t = byRole(role); if (!t) return;
  const d = t.data;
  d.baseSize = d.baseSize || d.nameBaseSize || t.fontSize;
  if (role === 'modo') {
    if (!d.maxH) {
      const items = listItems(), next = items[items.indexOf(t) + 1];
      d.maxH = next ? next.top - t.top - 2 : lineHeightOf(t, d.baseSize) * 2.2;
      d.boxW = t.width;
    }
    fitText(t, { base: d.baseSize, width: d.boxW, maxH: d.maxH });
    recenter(t);
  } else {
    const plate = byRole('placa-nome');
    fitText(t, {
      base: d.baseSize, floor: 0.3, lines: 1, maxH: lineHeightOf(t, d.baseSize),
      width: d.boxW || (plate ? plate.width * plate.scaleX - 32 : t.width),
    });
  }
}
/* tulis satu isian ke poster; isian lain tidak disentuh supaya edit manual aman */
function applyQuick(role) {
  if (!current || isSimple()) return;
  const q = QUICK.find((x) => x.role === role), t = byRole(role);
  const typed = $(q.input).value.trim();
  updateModoCount();
  if (!t) return;
  const value = typed || q.empty();
  if (role === 'modo') setModo(t, value);
  else t.set({ text: value.toUpperCase() });
  t.data.raw = typed;
  fitQuick(role);
  canvas.requestRenderAll();
}
function syncQuickFromCanvas() {
  if (!current || isSimple()) return;
  QUICK.forEach((q) => {
    const t = byRole(q.role), el = $(q.input);
    if (!t || document.activeElement === el) return;
    const flat = (v) => v.replace(/\s+/g, ' ').trim(), shown = flat(t.text), raw = t.data.raw;
    if (raw && flat(raw).toUpperCase() === shown.toUpperCase()) el.value = raw;
    else if (el.value && flat(el.value).toUpperCase() === shown.toUpperCase()) return;
    else if (q.role !== 'modo' && (raw === '' || shown === q.empty())) el.value = '';
    else el.value = shown;
  });
  updateModoCount();
}
function updateModoCount() {
  const el = $('#in-modo');
  $('#modo-count').textContent = el.value.length + '/' + el.maxLength;
}
QUICK.forEach((q) => $(q.input).addEventListener('input', () => { applyQuick(q.role); commit(); }));

const FONTS = [
  '90px Anton', '90px "Archivo Black"', '700 60px "Archivo Narrow"',
  '700 italic 60px "Barlow Condensed"', '700 60px "Barlow Condensed"', '600 60px "Barlow Condensed"',
  '600 italic 60px "Barlow Condensed"', '700 italic 60px Barlow',
  '600 italic 60px Barlow', '700 60px Barlow', '600 60px Barlow', '500 60px Barlow',
  '500 60px Oswald', '600 60px Oswald', '700 60px Oswald', '700 60px "Playfair Display"', '900 60px "Playfair Display"', 'italic 700 60px "Playfair Display"',
  '60px "Alfa Slab One"', '60px Rye', '60px Bangers', '60px "Luckiest Guy"', '60px "Special Elite"',
];
/* ukuran teks dihitung dari font asli, jadi font harus siap sebelum poster disusun */
let fontsReady = null;
function loadFonts() {
  if (!fontsReady) {
    fontsReady = withTimeout(Promise.all(FONTS.map((f) => document.fonts.load(f))), 12000, 'font timeout')
      .catch(() => { fontsReady = null; });
  }
  return fontsReady;
}
loadFonts();

/* ---------------- buka template ---------------- */
function setLoading(msg) {
  const el = $('#editor-loading');
  el.hidden = !msg;
  el.classList.remove('failed');
  $('#loading-actions').hidden = true;
  if (msg) $('#editor-loading-text').textContent = msg;
}
function showOpenError(t, opts, fromSaved) {
  setLoading(fromSaved
    ? 'Proyek tersimpan belum bisa dibuka. Periksa koneksi, lalu coba lagi.'
    : 'Template gagal dimuat. Periksa koneksi, lalu coba lagi.');
  $('#editor-loading').classList.add('failed');
  $('#loading-actions').hidden = false;
  $('#btn-fresh-open').hidden = !fromSaved;
  $('#btn-retry-open').onclick = () => openTemplate(t.id, Object.assign({}, opts, { push: false }));
  $('#btn-fresh-open').onclick = () => openTemplate(t.id, Object.assign({}, opts, { push: false, fresh: true }));
}
async function buildCurrent(seq) {
  restoring = true;
  try {
    canvas.clear();
    canvas.backgroundColor = current.bg || '#050505';
    slots.clear();
    await current.build(templateApi(seq));
    if (seq !== openSeq) throw STALE;
    tuneList();
  } finally {
    if (seq === openSeq) restoring = false;
  }
  canvas.requestRenderAll();
}
function setupEditorFor(t) {
  current = t; W = t.w; H = t.h;
  $('#editor-title').textContent = t.name;
  $('#card-foto2').hidden = t.photos < 2;
  $('#tab-teks').hidden = $('#tab-elemen').hidden = t.mode === 'foto';
  $('#tabbar').classList.toggle('two', t.mode === 'foto');
  if ($('#tab-' + activeTab).hidden) activeTab = 'foto';
  showTab(activeTab, { keepPanel: true });
  userZoom = 1;
}
const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
/* transisi poster dari kartu galeri ke meja kerja, dan sebaliknya */
async function withTransition(update) {
  if (!window.__ready || !document.startViewTransition || reducedMotion() || document.visibilityState !== 'visible') { update(); return; }
  const vt = document.startViewTransition(update);
  vt.ready.catch(() => {}); vt.finished.catch(() => {});
  await vt.updateCallbackDone;
}
function showEditorView(t, preview) {
  canvas.clear(); slots.clear();
  canvas.backgroundColor = t.bg || '#ffffff';
  $$('.tpl-card img').forEach((i) => { i.style.viewTransitionName = ''; });
  $('#view-gallery').hidden = true;
  $('#view-editor').hidden = false;
  document.body.classList.add('editing');
  setupEditorFor(t);
  const img = $('#stage-preview');
  img.hidden = false; img.style.backgroundImage = 'url("' + (preview || t.thumb) + '")';
  fitStage();
}
/* opts: push (tambah riwayat browser), lang, carry (isi dari bahasa lain), fresh (abaikan simpanan) */
async function openTemplate(id, opts) {
  opts = opts || {};
  const t = resolveTemplate(id, opts.lang || lang);
  if (!t) { toast('Template itu tidak ada.'); showGallery(); return; }
  leaveProject();
  const seq = ++openSeq;
  ready = false; restoring = false;
  setLang(t.lang);
  if (opts.push || opts.replace) {
    sampleMode = false;
    const url = location.pathname + '#/editor/' + (t.lang === 'pt' ? '' : t.lang + '/') + id;
    if (opts.push) history.pushState({ fromGallery: true }, '', url);
    else history.replaceState(history.state, '', url);
  }
  const card = opts.push && $('.tpl-card[data-id="' + id + '"] img');
  $$('.tpl-card img').forEach((i) => { i.style.viewTransitionName = ''; });
  if (card && $('#view-editor').hidden) card.style.viewTransitionName = 'poster';
  let fromSaved = false;
  try {
    await withTransition(() => { if (seq === openSeq) showEditorView(t, opts.preview); });
    if (seq !== openSeq) return;
    setLoading('Memuat ' + t.name + '...');
    setStatus('');
    undoHistory.stack = []; undoHistory.idx = -1; updateUndoBtns();
    const noLoad = sampleMode || opts.fresh || new URLSearchParams(location.search).has('reset');
    const rec = noLoad ? null : await loadProject(projectKey(t));
    await loadFonts();
    if (seq !== openSeq) return;
    const quick = (rec && rec.quick) || {};
    $('#in-nome').value = quick.nome || '';
    $('#in-cidade').value = quick.cidade || '';
    $('#in-modo').value = quick.modo || t.modoDefault || '';
    let photos = {};
    if (rec && rec.snapshot && validSaved(rec.snapshot)) {
      fromSaved = true;
      await restore(rec.snapshot);
    } else {
      if (rec) photos = extractSlotPhotos(rec.snapshot || rec.photosFrom);
      await buildCurrent(seq);
      QUICK.forEach((q) => applyQuick(q.role));
    }
    for (const sid of Object.keys(photos)) {
      if (slots.has(sid)) await setSlotImage(sid, photos[sid]).catch((e) => { if (e === STALE) throw e; });
    }
    if (opts.carry) await applyCarry(opts.carry);
    if (seq !== openSeq) return;
    afterCanvasReplaced();
    undoHistory.stack = [snapshot()]; undoHistory.idx = 0; updateUndoBtns();
    ready = true;
    idleStatus(!!rec);
    if (opts.carry) autosave(undoHistory.stack[0]);
    if (sampleMode) await fillExample();
    fitStage(); canvas.renderAll();
    setLoading('');
    $('#stage-preview').hidden = true;
    window.__ready = true;
  } catch (e) {
    if (e === STALE || seq !== openSeq) return;
    console.error(e);
    showOpenError(t, opts, fromSaved);
  }
}
function showGallery() {
  const back = current && current.id;
  const saved = leaveProject();
  openSeq++;
  ready = false; restoring = false; sampleMode = false;
  return withTransition(() => {
    canvas.discardActiveObject();
    $('#view-editor').hidden = true;
    $('#view-gallery').hidden = false;
    document.body.classList.remove('editing');
    current = null;
    setLoading('');
    renderGallery();
    const card = back && $('.tpl-card[data-id="' + back + '"] img');
    if (card) {
      card.style.viewTransitionName = 'poster';
      card.closest('.tpl-card').scrollIntoView({ block: 'nearest' });
      setTimeout(() => { card.style.viewTransitionName = ''; }, 500);
    }
  }).then(() => saved).then(renderResume);
}
$('#btn-back').onclick = () => {
  if (history.state && history.state.fromGallery) { history.back(); return; }
  history.replaceState(null, '', location.pathname + '#/');
  showGallery();
};
window.addEventListener('popstate', () => route());
function route() {
  const q = new URLSearchParams(location.search);
  const m = location.hash.match(/^#\/editor\/(?:(ms|pt)\/)?([\w-]+)/);
  const id = m ? m[2] : (location.hash ? null : q.get('template'));
  if (id && resolveTemplate(id)) {
    sampleMode = q.has('sample');
    const lg = m ? m[1] || 'pt' : (LANGS[q.get('lang')] ? q.get('lang') : 'pt');
    return openTemplate(id, { lang: lg });
  }
  return showGallery();
}

/* ---------------- bahasa ---------------- */
function setLang(lg) {
  lang = LANGS[lg] ? lg : 'pt';
  $$('[data-lang]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
}
function collectCarry() {
  const c = { photos: {}, quick: {} };
  ['foto1', 'foto2'].forEach((sid) => {
    const s = slots.get(sid);
    if (s && s.image) c.photos[sid] = Object.assign({ src: s.image.getSrc(), zoom: s.zoom }, imagePointAt(s, slotCenter(s)));
  });
  if (!isSimple()) {
    const v = quickValues();
    c.quick = { nome: v.nome.trim(), cidade: v.cidade.trim(), modo: v.modo.trim() === current.modoDefault ? '' : v.modo.trim() };
  }
  c.manual = canvas.getObjects().some((o) => o.data && (o.data.user || o.data.edited));
  return c;
}
async function applyCarry(c) {
  for (const sid of Object.keys(c.photos)) {
    if (slots.has(sid)) await setSlotImage(sid, c.photos[sid].src, c.photos[sid]);
  }
  if (isSimple()) return;
  $('#in-nome').value = c.quick.nome || $('#in-nome').value;
  $('#in-cidade').value = c.quick.cidade || $('#in-cidade').value;
  $('#in-modo').value = c.quick.modo || $('#in-modo').value;
  QUICK.forEach((q) => applyQuick(q.role));
}
$$('[data-lang]').forEach((b) => {
  b.onclick = async () => {
    const lg = b.dataset.lang;
    if (lg === lang) return;
    store.del('poster-lang'); try { store.set('poster-lang', lg); } catch (e) { /* abaikan */ }
    if (!current) { setLang(lg); renderGallery(); return; }
    if (!ready) return;
    const from = lang, carry = collectCarry();
    await openTemplate(current.id, { lang: lg, carry, replace: true });
    if (carry.quick.modo) toast('Poster sekarang ' + LANG_NAMES[lg] + '. Modus yang kamu tulis sendiri tidak diterjemahkan, cek lagi di Teks.');
    else if (carry.manual) toast('Poster sekarang ' + LANG_NAMES[lg] + '. Elemen yang kamu ubah sendiri tetap di versi ' + LANG_NAMES[from] + '.');
    else toast('Poster sekarang berbahasa ' + LANG_NAMES[lg] + '.');
  };
});

/* ---------------- galeri ---------------- */
let galleryFilter = 'asli', galleryTheme = 'semua';
function renderGallery() {
  const q = ($('#gallery-search').value || '').trim().toLowerCase();
  const grid = $('#gallery-grid');
  const cards = [];
  TEMPLATE_ORDER.forEach((id) => {
    const t = resolveTemplate(id, lang);
    if (!t || t.group !== galleryFilter || (galleryTheme !== 'semua' && t.tema !== galleryTheme)) return;
    if (q && !(t.name + ' ' + t.desc + ' ' + t.tema + ' ' + (t.keywords || '')).toLowerCase().includes(q)) return;
    const card = document.createElement('button');
    card.type = 'button'; card.className = 'tpl-card'; card.dataset.id = id;
    const img = document.createElement('img');
    img.alt = ''; img.width = 3; img.height = 4; img.decoding = 'async'; img.loading = 'lazy'; img.src = t.thumb;
    img.style.aspectRatio = t.w + ' / ' + t.h;
    const name = document.createElement('strong'); name.textContent = t.name;
    const info = document.createElement('small');
    info.textContent = t.photos > 1 ? 'Foto orang dan bukti' : 'Satu foto';
    card.append(img, name, info);
    card.onclick = () => openTemplate(id, { push: true });
    cards.push(card);
  });
  grid.replaceChildren(...cards);
  $('#gallery-empty').hidden = cards.length > 0;
}
$('#gallery-search').addEventListener('input', renderGallery);
$$('[data-filter]').forEach((b) => {
  b.onclick = () => {
    galleryFilter = b.dataset.filter;
    $$('[data-filter]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    renderGallery();
  };
});
$$('[data-theme]').forEach((b) => {
  b.onclick = () => {
    galleryTheme = b.dataset.theme;
    $$('[data-theme]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    renderGallery();
  };
});
async function renderResume() {
  let items = [];
  try {
    const keys = await idbKeys();
    items = (await Promise.all(keys.filter((k) => !String(k).startsWith('meta:')).map(async (key) => {
      const [lg, id] = key.includes(':') ? key.split(':') : ['pt', key];
      const t = resolveTemplate(id, lg);
      return t && { key, t, meta: (keys.includes('meta:' + key) && await idbGet('meta:' + key)) || {} };
    }))).filter(Boolean).sort((a, b) => (b.meta.ts || 0) - (a.meta.ts || 0));
  } catch (e) { /* tanpa IndexedDB, daftar disembunyikan */ }
  const list = $('#resume-list');
  list.replaceChildren(...items.map(({ key, t, meta }) => {
    const li = document.createElement('li');
    const open = document.createElement('button');
    open.type = 'button'; open.className = 'resume-open';
    const img = document.createElement('img'); img.alt = ''; img.src = meta.preview || t.thumb;
    const txt = document.createElement('span');
    const b = document.createElement('strong'); b.textContent = meta.nome || t.name;
    const s = document.createElement('small'); s.textContent = (meta.nome ? t.name + ', ' : '') + LANG_NAMES[t.lang];
    txt.append(b, s); open.append(img, txt);
    open.onclick = () => openTemplate(t.id, { push: true, lang: t.lang, preview: meta.preview });
    const del = document.createElement('button');
    del.type = 'button'; del.className = 'icon-btn'; del.setAttribute('aria-label', 'Hapus poster ' + b.textContent);
    del.innerHTML = '<svg class="ico" aria-hidden="true"><use href="#i-trash"/></svg>';
    del.onclick = async () => {
      const rec = await idbGet(key).catch(() => null);
      await deleteProject(key); await renderResume();
      toast('Poster dihapus.', rec && {
        label: 'Urungkan',
        run: async () => { await idbSet(key, rec); if (meta.ts) await idbSet('meta:' + key, meta); renderResume(); },
      });
    };
    li.append(open, del);
    return li;
  }));
  $('#resume').hidden = !items.length;
}

/* ---------------- ukuran tampilan ---------------- */
function fitStage() {
  if (!current) return;
  const wrap = $('#stage-wrap'), cs = getComputedStyle(wrap);
  const availW = Math.max(120, wrap.offsetWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight));
  const availH = Math.max(120, wrap.offsetHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom));
  const scale = Math.min(availW / W, availH / H) * userZoom;
  canvas.setDimensions({ width: Math.round(W * scale), height: Math.round(H * scale) });
  canvas.setZoom(scale);
  canvas.requestRenderAll();
  wrap.classList.toggle('zoomed', userZoom > 1.01);
  $('#zoom-label').textContent = Math.round(userZoom * 100) + '%';
}
function viewZoom() { return userZoom; }
/* titik layar `at` tetap menunjuk bagian poster yang sama */
function setViewZoom(z, at) {
  const wrap = $('#stage-wrap'), el = canvas.wrapperEl;
  const wr = wrap.getBoundingClientRect();
  at = at || { x: wr.left + wr.width / 2, y: wr.top + wr.height / 2 };
  const r0 = el.getBoundingClientRect();
  const fx = (at.x - r0.left) / r0.width, fy = (at.y - r0.top) / r0.height;
  userZoom = Math.min(4, Math.max(1, z));
  fitStage();
  const r1 = el.getBoundingClientRect();
  wrap.scrollLeft += r1.left + fx * r1.width - at.x;
  wrap.scrollTop += r1.top + fy * r1.height - at.y;
}
new ResizeObserver(() => { if (current && !$('#view-editor').hidden) fitStage(); }).observe($('#stage-wrap'));
$('#zoom-in').onclick = () => setViewZoom(userZoom * 1.35);
$('#zoom-out').onclick = () => setViewZoom(userZoom / 1.35);
$('#zoom-fit').onclick = () => setViewZoom(1);
/* keyboard HP: editor mengikuti area yang benar-benar terlihat */
if (window.visualViewport) {
  let tallest = 0, lastW = 0;
  const onViewport = () => {
    const vv = window.visualViewport;
    if (vv.scale > 1.05) return;
    if (vv.width !== lastW) { lastW = vv.width; tallest = 0; }
    tallest = Math.max(tallest, vv.height);
    const ed = $('#view-editor'), kb = vv.height < tallest * 0.78;
    ed.style.setProperty('--vvh', vv.height + 'px');
    ed.style.setProperty('--vvt', vv.offsetTop + 'px');
    ed.classList.toggle('kb', kb);
    const el = document.activeElement;
    if (kb && el && el.closest('.panel')) requestAnimationFrame(() => el.scrollIntoView({ block: 'nearest' }));
  };
  window.visualViewport.addEventListener('resize', onViewport);
  window.visualViewport.addEventListener('scroll', onViewport);
  onViewport();
}

/* ---------------- tab dan mode sentuh ---------------- */
let activeTab = 'foto';
function elementMode() { return activeTab === 'elemen'; }
function showTab(name, o) {
  activeTab = name;
  if (!(o && o.keepPanel)) $('#view-editor').classList.remove('collapsed');
  $$('#tabbar [role=tab]').forEach((b) => {
    const on = b.dataset.tab === name;
    b.setAttribute('aria-selected', String(on)); b.tabIndex = on ? 0 : -1;
  });
  $$('.page').forEach((p) => { p.hidden = p.id !== 'page-' + name; });
  $('#panel').scrollTop = 0;
  if (current) { applyInteraction(); refreshPanel(); }
  if (name === 'simpan') refreshSaveTab();
}
$$('#tabbar [role=tab]').forEach((b) => {
  b.onclick = () => {
    /* ketuk tab yang sedang aktif: tutup panel supaya poster lebih besar (HP) */
    if (b.dataset.tab === activeTab && matchMedia('(max-width: 900px)').matches) {
      $('#view-editor').classList.toggle('collapsed');
    } else showTab(b.dataset.tab);
  };
});
$('#tabbar').addEventListener('keydown', (e) => {
  const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
  if (!step) return;
  const tabs = $$('#tabbar [role=tab]').filter((t) => !t.hidden);
  const next = tabs[(tabs.findIndex((t) => t.dataset.tab === activeTab) + step + tabs.length) % tabs.length];
  e.preventDefault(); showTab(next.dataset.tab); next.focus();
});
/* di luar tab Elemen hanya foto yang bisa disentuh, jadi tidak ada yang tergeser tak sengaja */
function applyInteraction() {
  const edit = elementMode();
  canvas.getObjects().forEach((o) => {
    const role = o.data && o.data.role;
    if (role === 'slot-image') {
      o.set({
        selectable: true, evented: true, hasControls: false, hasBorders: edit,
        lockRotation: true, lockScalingX: true, lockScalingY: true, hoverCursor: 'grab', moveCursor: 'grabbing',
      });
    } else if (role === 'slot-frame') {
      o.set({ selectable: edit, evented: true, hasControls: edit, hasBorders: edit, hoverCursor: edit ? 'move' : 'pointer' });
    } else if (['bg', 'header-line', 'slot-placeholder', 'slot-placeholder-bg', 'slot-border'].includes(role)) {
      o.set({ selectable: false, evented: false });
    } else {
      o.set({ selectable: edit, evented: edit, hasControls: edit, hasBorders: edit, editable: edit });
    }
  });
  const active = canvas.getActiveObject();
  if (!edit && active && !(active.data && active.data.role === 'slot-image')) canvas.discardActiveObject();
  canvas.requestRenderAll();
}

/* ---------------- foto ---------------- */
const icon = (id) => '<svg class="ico" aria-hidden="true"><use href="#i-' + id + '"/></svg>';
$$('.photo-tools').forEach((box) => {
  const sid = box.dataset.slot;
  const btn = (act, ic, label) => '<button type="button" class="btn btn-square" data-act="' + act + '" aria-label="' + label + '">' + icon(ic) + '</button>';
  box.innerHTML =
    '<div class="zoom-row">' + btn('zoom-', 'minus', 'Perkecil foto') +
    '<input id="zoom-' + sid + '" type="range" min="100" max="300" value="100" aria-label="Zoom foto">' +
    btn('zoom+', 'plus', 'Perbesar foto') + '</div>' +
    '<div class="turn-row"><button type="button" class="btn" data-act="turn-left">' + icon('rotate-left') + 'Putar kiri</button>' +
    '<button type="button" class="btn" data-act="turn-right">' + icon('rotate-right') + 'Putar kanan</button></div>' +
    '<div class="nudge-row">' + btn('left', 'left', 'Geser foto ke kiri') + btn('up', 'up', 'Geser foto ke atas') +
    btn('down', 'down', 'Geser foto ke bawah') + btn('right', 'right', 'Geser foto ke kanan') +
    btn('remove', 'trash', 'Hapus foto') + '</div>';
  box.addEventListener('click', (e) => {
    const b = e.target.closest('[data-act]'); if (!b) return;
    const slot = slots.get(sid); if (!slot || !slot.image) return;
    const act = b.dataset.act;
    if (act === 'remove') { removeSlotImage(slot); toast('Foto dihapus.', { label: 'Urungkan', run: undo }); return; }
    if (act.startsWith('turn-')) { rotatePhoto(sid, act === 'turn-right' ? 1 : -1); return; }
    if (act === 'zoom-' || act === 'zoom+') zoomSlotAt(slot, slot.zoom + (act === 'zoom+' ? 0.2 : -0.2), slotCenter(slot));
    else nudge(slot, act);
    syncZoomSliders(); commit();
  });
  $('#zoom-' + sid).addEventListener('input', (e) => {
    const slot = slots.get(sid); if (!slot || !slot.image) return;
    zoomSlotAt(slot, +e.target.value / 100, slotCenter(slot)); commit();
  });
});
function nudge(slot, dir) {
  const d = { left: [-1, 0], right: [1, 0], up: [0, -1], down: [0, 1] }[dir];
  const l = toSlotLocal(slot, { x: slot.image.left, y: slot.image.top });
  placeImage(slot, { x: l.x + d[0] * slot.w * 0.04, y: l.y + d[1] * slot.h * 0.04 });
  canvas.requestRenderAll();
}
let uploadTarget = null;
function pickPhoto(slotId) { uploadTarget = { slotId, seq: openSeq }; $('#file-input').click(); }
$('#up-foto1').onclick = () => pickPhoto('foto1');
$('#up-foto2').onclick = () => pickPhoto('foto2');
$('#btn-trocar-foto').onclick = () => {
  const o = canvas.getActiveObject();
  if (o && o.data && slots.has(o.data.slotId)) pickPhoto(o.data.slotId);
};
$('#btn-putar-foto').onclick = () => { const s = activeSlot(); if (s) rotatePhoto(s.id, 1); };
$('#file-input').addEventListener('change', (e) => {
  const file = e.target.files[0], target = uploadTarget;
  e.target.value = '';
  if (file && target && target.seq === openSeq) placeFile(file, target.slotId);
});
function readPhoto(file) {
  return new Promise((res, rej) => {
    const url = URL.createObjectURL(file), img = new Image();
    img.onload = () => {
      try {
        const sc = Math.min(1, 1600 / Math.max(img.naturalWidth, img.naturalHeight));
        const c = document.createElement('canvas');
        c.width = Math.max(1, Math.round(img.naturalWidth * sc)); c.height = Math.max(1, Math.round(img.naturalHeight * sc));
        const g = c.getContext('2d');
        g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); // PNG transparan jangan jadi hitam
        g.drawImage(img, 0, 0, c.width, c.height);
        res(c.toDataURL('image/jpeg', 0.86));
      } catch (e) { rej(e); } finally { URL.revokeObjectURL(url); }
    };
    img.onerror = () => { URL.revokeObjectURL(url); rej(new Error('tidak terbaca')); };
    img.src = url;
  });
}
async function placeFile(file, slotId) {
  const heic = /\.(heic|heif)$/i.test(file.name) || /hei[cf]/i.test(file.type);
  if (!heic && file.type && !file.type.startsWith('image/')) { toast('File itu bukan gambar. Pilih file foto.'); return; }
  const seq = openSeq, st = $('#status-' + slotId);
  if (st) st.textContent = 'Memproses foto...';
  try {
    const src = await readPhoto(file);
    if (seq !== openSeq) return;
    await setSlotImage(slotId, src);
    if (navigator.vibrate) navigator.vibrate(8);
  } catch (e) {
    if (e === STALE || seq !== openSeq) return;
    refreshPhotoStatus();
    toast(heic
      ? 'Browser ini tidak bisa membaca foto HEIC. Kirim fotonya sebagai JPG, atau ambil screenshot foto itu lalu pilih screenshotnya.'
      : 'Foto gagal dibaca. Coba foto lain.');
  }
}
function syncZoomSliders() {
  const pct = (s) => Math.round(s.zoom * 100);
  ['foto1', 'foto2'].forEach((sid) => { if (slots.has(sid)) $('#zoom-' + sid).value = pct(slots.get(sid)); });
  const o = canvas.getActiveObject();
  const s = o && o.data && slots.get(o.data.slotId);
  if (s) { $('#prop-zoom-foto').value = pct(s); $('#prop-zoom-val').textContent = pct(s) + '%'; }
}
function refreshPhotoStatus() {
  ['foto1', 'foto2'].forEach((sid) => {
    const slot = slots.get(sid), has = !!(slot && slot.image), th = $('#thumb-' + sid);
    $('#card-' + sid).classList.toggle('filled', has);
    $('#status-' + sid).textContent = has ? 'Ketuk untuk ganti' : 'Pilih foto';
    $('#tools-' + sid).hidden = !has;
    th.style.backgroundImage = has ? 'url("' + slot.image.getSrc() + '")' : '';
  });
  if (activeTab === 'simpan') refreshSaveTab();
}
async function fillExample() {
  try {
    if (!isSimple()) {
      $('#in-nome').value = tr('NOME DE EXEMPLO');
      $('#in-cidade').value = tr('CIDADE DE EXEMPLO');
      $('#in-modo').value = current.modoDefault || '';
      QUICK.forEach((q) => applyQuick(q.role));
    }
    await setSlotImage('foto1', 'assets/img/exemplo-pessoa.png');
    if (slots.has('foto2')) await setSlotImage('foto2', 'assets/img/exemplo-prova.png');
    toast('Contoh fiktif terpasang. Ganti dengan fotomu sendiri.');
  } catch (e) {
    if (e !== STALE) toast('Contoh gagal dimuat. Periksa koneksi.');
  }
}
$('#btn-exemplo').onclick = fillExample;

/* ---------------- tambah elemen ---------------- */
const center = () => ({ x: W / 2, y: H / 2 });
function addUser(objs, active) {
  objs.forEach((o) => { tag(o, { user: true }); canvas.add(o); });
  applyInteraction();
  canvas.setActiveObject(active || objs[objs.length - 1]);
  canvas.requestRenderAll();
  refreshPanel(); commit();
}
$('#add-texto').onclick = () => {
  const c = center();
  addUser([tag(text('Novo texto', {
    left: c.x - 300, top: c.y - 60, width: 600, textAlign: 'center',
    fontFamily: 'Anton', fontSize: 84, fill: '#ffee00', stroke: '#000', strokeWidth: 6,
  }), { role: 'texto' })]);
};
$('#add-colunas').onclick = () => {
  const c = center(), objs = [], colW = Math.min(680, W * 0.44);
  [-1, 1].forEach((side, i) => {
    const x = c.x + side * (colW / 2 + 18) - colW / 2;
    objs.push(
      tag(rect({ left: x, top: c.y - 190, width: colW, height: 380, rx: 24, ry: 24, fill: '#141414', stroke: '#ffee00', strokeWidth: 6 }),
        { role: 'coluna', nome: 'Kolom ' + (i + 1) }),
      tag(text('COLUNA ' + (i + 1), {
        left: x + 30, top: c.y - 160, width: colW - 60, textAlign: 'center', fontFamily: 'Anton', fontSize: 62, fill: '#ffee00',
      }), { role: 'texto' }),
      tag(text('Escreva aqui as informações desta coluna.', {
        left: x + 44, top: c.y - 70, width: colW - 88, textAlign: 'center',
        fontFamily: 'Barlow', fontWeight: 600, fontSize: 46, fill: '#fff', lineHeight: 1.15,
      }), { role: 'texto' }));
  });
  addUser(objs);
};
$('#add-foto').onclick = () => {
  const c = center(), id = nextId('foto');
  const slot = createSlot(id, c.x - 300, c.y - 210, 600, 420, 'NOVA FOTO');
  slotParts(slot).forEach((o) => tag(o, { user: true }));
  applyInteraction();
  canvas.setActiveObject(slot.frame);
  canvas.requestRenderAll();
  refreshPanel(); commit();
  pickPhoto(id);
};
$('#add-aviso').onclick = () => {
  const c = center();
  addUser([
    tag(brush(c.x - 430, c.y - 120, 860, 240, '#f40000', 51), { role: 'banner', nome: 'Kotak peringatan' }),
    tag(text('ATENÇÃO!\nNÃO FAÇA PAGAMENTOS!', {
      left: c.x - 400, top: c.y - 88, width: 800, textAlign: 'center',
      fontFamily: 'Anton', fontSize: 72, fill: '#fff', stroke: '#000', strokeWidth: 5, lineHeight: 1.12,
    }), { role: 'texto' }),
  ]);
};
$('#add-adesivo').onclick = () => {
  const c = center();
  addUser([tag(stickerGroup('GOLPISTA', 520, 124, { left: c.x - 260, top: c.y - 62, angle: -6, fontSize: 88 }),
    { role: 'adesivo', nome: 'Stiker' })]);
};
$('#add-lista').onclick = async () => {
  const c = center(), seq = openSeq;
  let check;
  try { check = await loadImg('assets/img/check.webp'); } catch (e) { toast('Daftar gagal dimuat. Periksa koneksi.'); return; }
  const head = tag(text('FIQUE ATENTO:', {
    left: c.x - 390, top: c.y - 180, width: 780, fontFamily: 'Anton', fontSize: 64, fill: '#ffee00',
  }), { role: 'texto' });
  const objs = [
    tag(rect({ left: c.x - 430, top: c.y - 210, width: 860, height: 420, rx: 24, ry: 24, fill: '#141414', stroke: '#fff', strokeWidth: 5 }),
      { role: 'caixa', nome: 'Kotak daftar' }), head];
  const lines = ['Primeiro sinal de golpe', 'Segundo sinal de golpe', 'Terceiro sinal de golpe'];
  for (let i = 0; i < lines.length; i++) {
    const y = c.y - 86 + i * 96;
    const ic = await new Promise((r) => check.clone(r));
    ic.set({ left: c.x - 390, top: y, scaleX: 72 / ic.width, scaleY: 72 / ic.height });
    objs.push(tag(ic, { role: 'ornamento', nome: 'Ikon centang' }), tag(text(lines[i], {
      left: c.x - 296, top: y + 6, width: 680, fontFamily: 'Barlow', fontWeight: 600,
      fontStyle: 'italic', fontSize: 50, fill: '#fff',
    }), { role: 'texto' }));
  }
  if (seq === openSeq) addUser(objs, head);
};

/* ---------------- aksi elemen ---------------- */
function activeTextObj(o) {
  if (!o) return null;
  const isText = (x) => ['textbox', 'text', 'i-text'].includes(x.type);
  return isText(o) ? o : o.type === 'group' ? o.getObjects().find(isText) || null : null;
}
function activeSlot() {
  const o = canvas.getActiveObject();
  return (o && o.data && slots.get(o.data.slotId)) || null;
}
async function duplicateActive() {
  const o = canvas.getActiveObject(); if (!o) return;
  const slot = activeSlot();
  if (slot) {
    if (slot.geom.clipPoints) return;
    const src = slot.image && slot.image.getSrc();
    const view = slot.image && Object.assign({ zoom: slot.zoom }, imagePointAt(slot, slotCenter(slot)));
    const ns = createSlot(nextId('foto'), slot.x + 42, slot.y + 42, slot.w, slot.h, slot.label, Object.assign({}, slot.geom));
    slotParts(ns).forEach((x) => tag(x, { user: true }));
    if (src) await setSlotImage(ns.id, src, view).catch(() => {});
    applyInteraction();
    canvas.setActiveObject(ns.frame);
  } else {
    const clone = await new Promise((r) => o.clone(r, ['data']));
    clone.set({ left: o.left + 42, top: o.top + 42 });
    /* salinan nama/kota/modus jadi teks biasa supaya isian cepat tetap satu tujuan */
    const role = ['nome', 'cidade', 'modo'].includes(o.data && o.data.role) ? 'texto' : o.data && o.data.role;
    clone.data = Object.assign({}, o.data, { role, user: true });
    canvas.add(clone);
    applyInteraction();
    canvas.setActiveObject(clone);
  }
  canvas.requestRenderAll(); refreshPanel(); commit();
}
function deleteActive() {
  const o = canvas.getActiveObject(); if (!o) return;
  const slot = activeSlot();
  canvas.discardActiveObject();
  if (slot && o === slot.image) removeSlotImage(slot);
  else if (slot) {
    slotParts(slot).forEach((x) => canvas.remove(x));
    slots.delete(slot.id);
    refreshPhotoStatus();
  } else canvas.remove(o);
  canvas.requestRenderAll(); refreshPanel(); commit();
  toast(slot && o === slot.image ? 'Foto dihapus.' : 'Elemen dihapus.', { label: 'Urungkan', run: undo });
}
/* bingkai foto pindah lapisan bersama foto dan garis tepinya; latar selalu paling bawah */
function layerActive(dir) {
  const o = canvas.getActiveObject(); if (!o) return;
  const slot = activeSlot(), all = canvas.getObjects();
  const parts = slot ? all.filter((x) => slotParts(slot).includes(x)) : [o];
  const rest = all.filter((x) => !parts.includes(x));
  const isBg = (x) => x.data && x.data.role === 'bg';
  const at = all.slice(0, all.indexOf(parts[0])).filter((x) => rest.includes(x)).length;
  const to = Math.min(rest.length, Math.max(rest.filter(isBg).length, at + dir));
  rest.splice(to, 0, ...parts);
  rest.forEach((x, i) => { all[i] = x; });
  canvas.requestRenderAll(); commit();
}
$('#btn-duplicar').onclick = duplicateActive;
$('#btn-excluir').onclick = deleteActive;
$('#btn-subir').onclick = () => layerActive(1);
$('#btn-descer').onclick = () => layerActive(-1);
$('#btn-done').onclick = () => { canvas.discardActiveObject(); canvas.requestRenderAll(); refreshPanel(); };
$('#btn-undo').onclick = undo;
$('#btn-redo').onclick = redo;
$('#btn-reset').onclick = async () => {
  flushCommit();
  const seq = openSeq, before = undoHistory.stack[undoHistory.idx];
  try {
    await buildCurrent(seq);
  } catch (e) {
    if (e === STALE) return;
    await restore(before).catch(() => {});
    afterCanvasReplaced();
    toast('Gagal mengatur ulang. Periksa koneksi, lalu coba lagi.');
    return;
  }
  $('#in-nome').value = ''; $('#in-cidade').value = ''; $('#in-modo').value = current.modoDefault || '';
  QUICK.forEach((q) => applyQuick(q.role));
  afterCanvasReplaced();
  const s = snapshot();
  pushHistory(s); autosave(s);
  toast('Poster kembali ke awal.', { label: 'Urungkan', run: undo });
};

/* ---------------- panel properti ---------------- */
const ROLE_NAMES = {
  titulo: 'Judul', subtitulo: 'Subjudul', texto: 'Teks', nome: 'Nama orang',
  cidade: 'Kota', modo: 'Modus', adesivo: 'Stiker', banner: 'Kotak',
  'slot-frame': 'Bingkai foto', 'slot-image': 'Foto', 'foto-bebas': 'Foto',
  'placa-nome': 'Plat nama', coluna: 'Kolom', caixa: 'Kotak',
  ornamento: 'Ilustrasi', linha: 'Garis', header: 'Pita atas', bg: 'Latar',
};
const hexFill = (ob) => (typeof ob.fill === 'string' && /^#[0-9a-f]{3,6}$/i.test(ob.fill)) ? '#' + new fabric.Color(ob.fill).toHex().toLowerCase()
  : (ob.type === 'group' ? ob.getObjects().map(hexFill).find(Boolean) || null : null);
function refreshPanel() {
  const o = canvas.getActiveObject();
  $('#edit-controls').hidden = !o;
  $('#edit-empty').hidden = !!o;
  if (!o) return;
  const role = (o.data && o.data.role) || 'texto', t = activeTextObj(o), slot = activeSlot();
  $('#edit-title').textContent = (o.data && o.data.nome) || ROLE_NAMES[role] || 'Elemen';
  ['#field-texto', '#field-fonte', '#row-tamanho', '#prop-negrito', '#prop-italico'].forEach((s) => { $(s).hidden = !t; });
  const fill = t ? hexFill(t) : hexFill(o);
  $('#row-estilo').hidden = !!slot || (!t && !fill);
  $('.color-field').hidden = !fill;
  if (fill) $('#prop-cor').value = fill;
  if (t) {
    if (document.activeElement !== $('#prop-texto')) $('#prop-texto').value = t.text;
    $('#prop-fonte').value = t.fontFamily;
    $('#prop-tamanho').value = $('#prop-tamanho-val').textContent = Math.round(t.fontSize);
    $('#prop-negrito').setAttribute('aria-pressed', String(isBold(t)));
    $('#prop-italico').setAttribute('aria-pressed', String(t.fontStyle === 'italic'));
  }
  let a = Math.round(o.angle || 0); if (a > 180) a -= 360;
  $('#prop-girar').value = a;
  $('#prop-girar-val').textContent = a + '°';
  $('#row-girar').hidden = role === 'slot-image';
  $('#edit-foto').hidden = !slot;
  $('#row-zoom-foto').hidden = $('#btn-putar-foto').hidden = !slot || !slot.image;
  $('#btn-trocar-foto').textContent = slot && slot.image ? 'Ganti foto' : 'Pilih foto';
  $('#btn-duplicar').hidden = role === 'slot-image';
  syncZoomSliders();
}
const isBold = (t) => +t.fontWeight >= 700 || t.fontWeight === 'bold';
/* ubah properti elemen terpilih, tandai sebagai edit manual, lalu simpan */
function editActive(fn, onlyText) {
  const o = canvas.getActiveObject(), t = activeTextObj(o);
  if (!o || (onlyText && !t)) return;
  fn(o, t);
  tag(o, { edited: true });
  if (o.type === 'group') { o.dirty = true; }
  o.setCoords();
  canvas.requestRenderAll(); commit();
}
$('#prop-texto').addEventListener('input', (e) => editActive((o, t) => {
  t.set({ text: e.target.value });
  const role = o.data && o.data.role;
  if (QUICK.some((q) => q.role === role)) { t.data.raw = e.target.value; if (role === 'modo') t.styles = {}; fitQuick(role); syncQuickFromCanvas(); }
}, true));
$('#prop-fonte').addEventListener('change', (e) => editActive((o, t) => t.set({ fontFamily: e.target.value }), true));
$('#prop-tamanho').addEventListener('input', (e) => editActive((o, t) => {
  t.set({ fontSize: +e.target.value });
  if (t.data && t.data.baseSize) t.data.baseSize = +e.target.value;
  $('#prop-tamanho-val').textContent = e.target.value;
}, true));
$('#prop-cor').addEventListener('input', (e) => editActive((o, t) => {
  if (t) t.set({ fill: e.target.value });
  else if (o.type === 'group') o.getObjects().forEach((c) => c.set({ fill: e.target.value }));
  else o.set({ fill: e.target.value });
}));
$('#prop-negrito').onclick = () => { editActive((o, t) => t.set({ fontWeight: isBold(t) ? 500 : 700 }), true); refreshPanel(); };
$('#prop-italico').onclick = () => { editActive((o, t) => t.set({ fontStyle: t.fontStyle === 'italic' ? 'normal' : 'italic' }), true); refreshPanel(); };
$('#prop-girar').addEventListener('input', (e) => editActive((o) => {
  const c = o.getCenterPoint();
  o.set({ angle: +e.target.value });
  o.setPositionByOrigin(c, 'center', 'center');
  const slot = activeSlot(); if (slot && o === slot.frame) syncSlotFromFrame(slot);
  $('#prop-girar-val').textContent = e.target.value + '°';
}));
$('#prop-zoom-foto').addEventListener('input', (e) => {
  const slot = activeSlot(); if (!slot || !slot.image) return;
  zoomSlotAt(slot, +e.target.value / 100, slotCenter(slot)); syncZoomSliders(); commit();
});

/* ---------------- peristiwa kanvas ---------------- */
canvas.on('mouse:up', (e) => {
  if (!e.isClick || elementMode() || !e.target) return;
  const d = e.target.data || {};
  const slot = d.role === 'slot-frame' && slots.get(d.slotId);
  if (slot && !slot.image) pickPhoto(d.slotId);
});
['selection:created', 'selection:updated', 'selection:cleared'].forEach((ev) => canvas.on(ev, refreshPanel));
canvas.on('object:moving', (e) => {
  const d = e.target.data || {}, slot = slots.get(d.slotId);
  if (!slot) return;
  if (d.role === 'slot-image') clampImage(slot); else if (d.role === 'slot-frame') syncSlotFromFrame(slot);
});
canvas.on('object:modified', (e) => {
  const o = e.target, d = (o && o.data) || {}, slot = slots.get(d.slotId);
  if (slot && d.role === 'slot-frame') syncSlotFromFrame(slot);
  if (slot && d.role === 'slot-image') clampImage(slot);
  else if (o) tag(o, { edited: true });
  refreshPanel(); commit();
});
canvas.on('text:changed', (e) => {
  const t = e.target; tag(t, { edited: true, raw: t.text });
  if (t.data.role === 'modo') t.styles = {};
  syncQuickFromCanvas(); refreshPanel(); commit();
});
canvas.on('text:editing:exited', (e) => {
  if (QUICK.some((q) => q.role === e.target.data.role)) { fitQuick(e.target.data.role); canvas.requestRenderAll(); commit(); }
});

document.addEventListener('keydown', (e) => {
  if (!current || !ready || $('#save-overlay').open) return;
  const el = document.activeElement, tn = el && el.tagName;
  if (tn === 'TEXTAREA' || tn === 'SELECT' || (tn === 'INPUT' && el.type !== 'range')) return;
  const mod = e.ctrlKey || e.metaKey, k = e.key.toLowerCase();
  if (mod && k === 'z') { e.preventDefault(); if (e.shiftKey) redo(); else undo(); }
  else if (mod && k === 'y') { e.preventDefault(); redo(); }
  else if (mod && k === 'd' && elementMode()) { e.preventDefault(); duplicateActive(); }
  else if ((k === 'delete' || k === 'backspace') && canvas.getActiveObject()) { e.preventDefault(); deleteActive(); }
  else if (k === 'escape') { canvas.discardActiveObject(); canvas.requestRenderAll(); }
  else if (k.startsWith('arrow') && tn !== 'INPUT' && !(el && el.closest('#tabbar'))) {
    const o = canvas.getActiveObject(), slot = activeSlot(); if (!o) return;
    e.preventDefault();
    const dir = k.slice(5);
    if (slot && o === slot.image) nudge(slot, dir);
    else {
      const s = e.shiftKey ? 40 : 8;
      o.set({ left: o.left + ({ left: -s, right: s }[dir] || 0), top: o.top + ({ up: -s, down: s }[dir] || 0) });
      o.setCoords(); tag(o, { edited: true });
      if (slot) syncSlotFromFrame(slot);
      canvas.requestRenderAll();
    }
    commit();
  }
});
/* tab ditutup atau aplikasi pindah ke latar: jangan sampai perubahan terakhir hilang */
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') leaveProject(); });
window.addEventListener('pagehide', leaveProject);

/* ---------------- unduh dan bagikan ---------------- */
function exportDataURL(format) {
  const active = canvas.getActiveObject();
  if (active && active.isEditing) active.exitEditing();
  canvas.discardActiveObject();
  canvas.setZoom(1);
  canvas.setDimensions({ width: W, height: H });
  canvas.renderAll();
  try {
    return canvas.toDataURL({ format, quality: format === 'jpeg' ? 0.92 : 1, multiplier: 1 });
  } finally { fitStage(); canvas.renderAll(); }
}
let saveFormat = 'jpeg';
$$('[data-format]').forEach((b) => {
  b.onclick = () => {
    saveFormat = b.dataset.format;
    $$('[data-format]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
  };
});
function posterFile() {
  const nome = (isSimple() ? '' : $('#in-nome').value).trim().toLowerCase()
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  const [head, body] = exportDataURL(saveFormat).split(',');
  const type = head.match(/data:([^;]+)/)[1], bin = atob(body), arr = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
  return new File([arr], 'poster-peringatan-' + (nome || current.id) + (type === 'image/png' ? '.png' : '.jpg'), { type });
}
function canShareFiles() {
  try {
    return !!(navigator.share && navigator.canShare && navigator.canShare({ files: [new File(['x'], 'x.jpg', { type: 'image/jpeg' })] }));
  } catch (e) { return false; }
}
function refreshSaveTab() {
  const missing = [];
  if (slots.has('foto1') && !slots.get('foto1').image) missing.push('foto orang');
  if (slots.has('foto2') && !slots.get('foto2').image) missing.push('foto bukti');
  if (!isSimple() && byRole('nome') && !$('#in-nome').value.trim()) missing.push('nama');
  $('#save-warn').hidden = !missing.length;
  $('#save-warn').textContent = 'Belum diisi: ' + missing.join(', ') + '.';
  $('#btn-share').hidden = !canShareFiles();
}
function busy(btn, on) { btn.disabled = on; btn.setAttribute('aria-busy', String(on)); }
/* beri browser satu kesempatan menggambar status tombol sebelum ekspor yang berat */
const nextPaint = () => new Promise((r) => { setTimeout(r, 30); });
async function savePoster() {
  if (!ready) return;
  const btn = $('#btn-save'); busy(btn, true);
  await nextPaint();
  try {
    const file = posterFile(), url = URL.createObjectURL(file), a = document.createElement('a');
    a.href = url; a.download = file.name;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 20000);
    toast('Poster diunduh. Cek folder Download.');
  } catch (e) { console.error(e); toast('Unduhan gagal. Coba "Tampilkan gambarnya".'); } finally { busy(btn, false); }
}
async function sharePoster() {
  if (!ready) return;
  const btn = $('#btn-share'); busy(btn, true);
  await nextPaint();
  try {
    await navigator.share({ files: [posterFile()] });
  } catch (e) {
    if (e && e.name !== 'AbortError') toast('Tidak bisa membuka menu bagikan. Pakai Unduh poster.');
  } finally { busy(btn, false); }
}
$('#btn-save').onclick = savePoster;
$('#btn-share').onclick = sharePoster;
$('#btn-longpress').onclick = () => {
  if (!ready) return;
  const img = new Image(); img.alt = 'Poster hasil buatanmu'; img.src = exportDataURL(saveFormat);
  $('#save-overlay-slot').replaceChildren(img);
  $('#save-overlay').showModal();
};
$('#btn-close-overlay').onclick = () => $('#save-overlay').close();
$('#save-overlay').addEventListener('close', () => $('#save-overlay-slot').replaceChildren());

let toastTimer = 0;
function toast(msg, action) {
  const el = $('#toast'), b = $('#toast-action');
  $('#toast-text').textContent = msg;
  b.hidden = !action;
  if (action) { b.textContent = action.label; b.onclick = () => { el.classList.remove('show'); action.run(); }; }
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), action ? 6000 : Math.max(3200, msg.length * 60));
}

/* ---------------- mulai ---------------- */
async function init() {
  setLang(store.get('poster-lang') || 'pt');
  await route();
  $('#app-status').hidden = true;
  window.__ready = true;
}
window.__editor = {
  canvas, slots, exportDataURL, fillExample, openTemplate, showGallery, savePoster,
  get current() { return current; }, get ready() { return ready; }, get lang() { return lang; },
  templates: REGISTRY, order: TEMPLATE_ORDER,
};
init();
