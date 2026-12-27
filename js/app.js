'use strict';
/* Waspada Penipuan — Editor Poster
   Website dan UI bahasa Indonesia. Isi poster bahasa Portugis Brasil.
   Template didefinisikan di js/templates/*.js sebagai objek hidup Fabric. */

const $ = (s) => document.querySelector(s);
const params = new URLSearchParams(location.search);
const SAMPLE = params.has('sample');

const TEMPLATE_ORDER = [
  'asli-atencao-2foto', 'asli-neon', 'asli-vintage', 'asli-alerta-maximo',
  'asli-korporat', 'asli-komik', 'asli-sirene', 'asli-atencao-1foto',
  'atencao-2foto', 'neon', 'vintage', 'alerta-maximo',
  'korporat', 'komik', 'sirene', 'atencao-1foto',
];
const REGISTRY = window.POSTER_TEMPLATES || {};

let W = 1536, H = 2048;
let current = null; // definisi template aktif
let restoring = false;
let userZoom = 1;
let uid = 1;
const nextId = (p) => p + '-' + (uid++);
const slots = new Map();

const canvas = new fabric.Canvas('poster', {
  width: W, height: H, backgroundColor: '#050505',
  preserveObjectStacking: true, stopContextMenu: true, fireRightClick: false,
});
fabric.Object.prototype.set({
  transparentCorners: false, cornerColor: '#ffee00', cornerStrokeColor: '#000',
  borderColor: '#ffee00', cornerSize: 26, cornerStyle: 'circle',
  borderScaleFactor: 2.5, padding: 4,
});

function tag(obj, data) { obj.data = Object.assign({}, obj.data || {}, data); return obj; }
function shadow(color, blur, ox, oy) { return new fabric.Shadow({ color, blur, offsetX: ox, offsetY: oy }); }
function text(str, o) {
  return new fabric.Textbox(str, Object.assign({
    fontFamily: 'Barlow', fontWeight: 600, fill: '#fff',
    lineHeight: 1.04, paintFirst: 'stroke',
  }, o));
}
function rect(o) { return new fabric.Rect(o); }
function add(o, data) { if (data) tag(o, data); canvas.add(o); return o; }
const TRANSPARENT_PX = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8Xw8AAwMCAO+ip1sAAAAASUVORK5CYII=';
function loadImg(src, strict) {
  return new Promise((res, rej) => {
    let done = false;
    const finish = (img, err) => {
      if (done) return; done = true;
      if (img) { res(img); return; }
      if (strict) { rej(err || new Error(src)); return; }
      /* aset ornamen lambat/gagal: poster tetap tampil tanpa ornamen itu */
      fabric.Image.fromURL(TRANSPARENT_PX, (px) => res(px), {});
    };
    const timer = setTimeout(() => finish(null, new Error('timeout ' + src)), 6000);
    fabric.Image.fromURL(src, (img) => { clearTimeout(timer); finish(img); },
      { crossOrigin: 'anonymous' });
  });
}
function withTimeout(promise, ms, label) {
  return Promise.race([promise,
    new Promise((_, rej) => setTimeout(() => rej(new Error(label || 'timeout')), ms))]);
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

/* ---------------- slot foto ---------------- */
const SLOT_DEFAULTS = {
  inset: 27, borderInset: 14, radius: 44, innerRadius: 26,
  frameFill: '#101010', frameStroke: '#f40000', frameStrokeWidth: 13,
  borderStroke: '#ffffff', borderStrokeWidth: 5,
  placeholderFill: '#c9c9c9', placeholderTextFill: '#7a7a7a',
  angle: 0, labelSize: 54,
};
function createSlot(id, x, y, w, h, label, opts) {
  const g = Object.assign({}, SLOT_DEFAULTS, opts || {});
  const frame = rect({
    left: x - g.inset, top: y - g.inset, width: w + g.inset * 2, height: h + g.inset * 2,
    rx: g.radius, ry: g.radius, fill: g.frameFill,
    stroke: g.frameStroke, strokeWidth: g.frameStrokeWidth, angle: g.angle,
  });
  tag(frame, { role: 'slot-frame', slotId: id, geom: g, label, nome: 'Bingkai foto' });
  const placeholderBg = rect({
    left: x, top: y, width: w, height: h, rx: g.innerRadius, ry: g.innerRadius,
    fill: g.placeholderFill, angle: g.angle, selectable: false, evented: false,
  });
  tag(placeholderBg, { role: 'slot-placeholder-bg', slotId: id });
  const placeholder = text(label, {
    left: x, top: y + h / 2 - g.labelSize * 0.8, width: w, textAlign: 'center',
    fontFamily: 'Barlow Condensed', fontWeight: 700, fontSize: g.labelSize,
    fill: g.placeholderTextFill, angle: g.angle, selectable: false, evented: false,
  });
  tag(placeholder, { role: 'slot-placeholder', slotId: id });
  const border = rect({
    left: x - g.borderInset, top: y - g.borderInset,
    width: w + g.borderInset * 2, height: h + g.borderInset * 2,
    rx: g.radius - 10, ry: g.radius - 10, fill: 'rgba(0,0,0,0)',
    stroke: g.borderStroke, strokeWidth: g.borderStrokeWidth,
    angle: g.angle, selectable: false, evented: false,
  });
  tag(border, { role: 'slot-border', slotId: id });
  canvas.add(frame, placeholderBg, placeholder, border);
  const slot = { id, x, y, w, h, geom: g, label, frame, border, placeholder, placeholderBg, image: null, zoom: 1 };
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
  const frame = g.clipPoints
    ? new fabric.Polygon(g.clipPoints, {
      fill: 'rgba(0,0,0,0)', stroke: 'rgba(0,0,0,0)', strokeWidth: 0, objectCaching: false,
    })
    : rect({
      left: x, top: y, width: w, height: h, rx: g.radius, ry: g.radius,
      fill: 'rgba(0,0,0,0)', stroke: 'rgba(0,0,0,0)', strokeWidth: 0, angle: g.angle,
    });
  tag(frame, { role: 'slot-frame', slotId: id, geom: g, label: 'FOTO', nome: 'Kotak foto' });
  const placeholderBg = rect({ left: x, top: y, width: w, height: h, fill: 'rgba(0,0,0,0)', angle: g.clipPoints ? 0 : g.angle, selectable: false, evented: false, visible: false });
  tag(placeholderBg, { role: 'slot-placeholder-bg', slotId: id });
  const placeholder = text('', { left: x, top: y, width: w, fontSize: 10, angle: g.clipPoints ? 0 : g.angle, selectable: false, evented: false, visible: false });
  tag(placeholder, { role: 'slot-placeholder', slotId: id });
  const border = rect({ left: x, top: y, width: w, height: h, fill: 'rgba(0,0,0,0)', stroke: 'rgba(0,0,0,0)', strokeWidth: 0, angle: g.clipPoints ? 0 : g.angle, selectable: false, evented: false, visible: false });
  tag(border, { role: 'slot-border', slotId: id });
  canvas.add(frame, placeholderBg, placeholder, border);
  const slot = { id, x, y, w, h, geom: g, label: 'FOTO', frame, border, placeholder, placeholderBg, image: null, zoom: 1 };
  slots.set(id, slot);
  return slot;
}
function clampImage(slot) {
  const img = slot.image; if (!img || (slot.geom.angle && !slot.geom.clipPoints)) return;
  const iw = img.width * img.scaleX, ih = img.height * img.scaleY;
  img.left = Math.min(slot.x, Math.max(slot.x + slot.w - iw, img.left));
  img.top = Math.min(slot.y, Math.max(slot.y + slot.h - ih, img.top));
  img.setCoords();
}
function fitImage(slot, keepCenter) {
  const img = slot.image; if (!img) return;
  const cx = keepCenter ? img.left + (img.width * img.scaleX) / 2 : slot.x + slot.w / 2;
  const cy = keepCenter ? img.top + (img.height * img.scaleY) / 2 : slot.y + slot.h / 2;
  const base = Math.max(slot.w / img.width, slot.h / img.height);
  const sc = base * slot.zoom;
  img.set({ scaleX: sc, scaleY: sc, angle: slot.geom.clipPoints ? 0 : (slot.geom.angle || 0) });
  img.left = cx - (img.width * sc) / 2;
  img.top = cy - (img.height * sc) / 2;
  img.clipPath = slot.geom.clipPoints
    ? new fabric.Polygon(slot.geom.clipPoints, { absolutePositioned: true, objectCaching: false })
    : new fabric.Rect({
      left: slot.x, top: slot.y, width: slot.w, height: slot.h,
      rx: slot.geom.innerRadius, ry: slot.geom.innerRadius,
      angle: slot.geom.angle || 0, absolutePositioned: true,
    });
  clampImage(slot);
  canvas.requestRenderAll();
}
async function setSlotImage(slotId, src) {
  const slot = slots.get(slotId); if (!slot) return;
  const img = await loadImg(src, true);
  if (slot.image) canvas.remove(slot.image);
  img.set({ lockRotation: true, hasRotatingPoint: false });
  tag(img, { role: 'slot-image', slotId, nome: 'Foto' });
  slot.image = img; slot.zoom = 1;
  const idx = canvas.getObjects().indexOf(slot.border);
  canvas.insertAt(img, Math.max(0, idx), false);
  slot.placeholder.visible = false;
  if (slot.placeholderBg) slot.placeholderBg.visible = false;
  fitImage(slot, false);
  syncZoomSliders();
  refreshPhotoStatus();
  applySimpleMode();
  commit();
}
function syncSlotFromFrame(slot) {
  const f = slot.frame, g = slot.geom;
  const nw = f.width * f.scaleX - g.inset * 2, nh = f.height * f.scaleY - g.inset * 2;
  const nx = f.left + g.inset, ny = f.top + g.inset;
  const dx = nx - slot.x, dy = ny - slot.y;
  slot.x = nx; slot.y = ny; slot.w = nw; slot.h = nh;
  f.set({ width: nw + g.inset * 2, height: nh + g.inset * 2, scaleX: 1, scaleY: 1 });
  slot.border.set({
    left: nx - g.borderInset, top: ny - g.borderInset,
    width: nw + g.borderInset * 2, height: nh + g.borderInset * 2, scaleX: 1, scaleY: 1,
  });
  slot.placeholder.set({ left: nx, top: ny + nh / 2 - g.labelSize * 0.8, width: nw });
  if (slot.placeholderBg) slot.placeholderBg.set({ left: nx, top: ny, width: nw, height: nh });
  if (slot.image) { slot.image.left += dx; slot.image.top += dy; fitImage(slot, true); }
  canvas.requestRenderAll();
}

/* plat nama + kota, isi poster Portugis */
function namePlate(x, y, w, o) {
  o = o || {};
  const h = o.h || 86;
  add(rect({
    left: x, top: y, width: w, height: h, rx: o.rx == null ? 16 : o.rx, ry: o.rx == null ? 16 : o.rx,
    fill: o.fill || 'rgba(5,5,5,.94)', stroke: o.stroke || '#ffee00',
    strokeWidth: o.strokeWidth == null ? 5 : o.strokeWidth, angle: o.angle || 0,
  }), { role: 'placa-nome', nome: 'Plat nama' });
  add(text('NOME DA PESSOA', {
    left: x + 16, top: y + h * 0.07, width: w - 32, textAlign: 'center',
    fontFamily: o.font || 'Anton', fontSize: o.nameSize || 46, fill: o.nameFill || '#ffee00',
    angle: o.angle || 0,
  }), { role: 'nome' });
  add(text('CIDADE', {
    left: x + 16, top: y + h * 0.63, width: w - 32, textAlign: 'center',
    fontFamily: o.cityFont || 'Barlow Condensed', fontWeight: 700,
    fontSize: o.citySize || 30, fill: o.cityFill || '#fff', angle: o.angle || 0,
  }), { role: 'cidade' });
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

function templateApi() {
  return {
    W, H, canvas, fabric, text, rect, brush, add, tag, shadow, loadImg,
    createSlot, createRawSlot, namePlate, stickerGroup,
    circle: (o) => new fabric.Circle(o),
    polygon: (pts, o) => new fabric.Polygon(pts, o),
    line: (pts, o) => new fabric.Line(pts, o),
    group: (objs, o) => new fabric.Group(objs, o),
  };
}

/* ---------------- galeri ---------------- */
let galleryFilter = 'asli';
function renderGallery() {
  const q = ($('#gallery-search').value || '').trim().toLowerCase();
  const grid = $('#gallery-grid');
  grid.innerHTML = '';
  let shown = 0;
  TEMPLATE_ORDER.forEach((id) => {
    const t = REGISTRY[id]; if (!t) return;
    if ((t.group || 'nama') !== galleryFilter) return;
    const hay = (t.name + ' ' + t.desc + ' ' + (t.keywords || '')).toLowerCase();
    if (q && !hay.includes(q)) return;
    shown++;
    const card = document.createElement('article');
    card.className = 'tpl-card';
    card.innerHTML =
      '<div class="tpl-thumb"><img alt="" loading="lazy" src="' + (t.thumb || ('assets/img/thumb-' + id + '.jpg')) + '"></div>' +
      '<div class="tpl-body"><span class="tpl-badge">' + t.photos + ' Foto</span><h3></h3><p></p>' +
      '<button class="tpl-btn">Pakai Template</button></div>';
    card.querySelector('h3').textContent = t.name;
    card.querySelector('p').textContent = t.desc;
    card.querySelector('img').alt = 'Contoh template ' + t.name;
    card.querySelector('img').onerror = (e) => { e.target.style.display = 'none'; };
    card.querySelector('.tpl-btn').onclick = () => openTemplate(id, true);
    card.querySelector('.tpl-thumb').onclick = () => openTemplate(id, true);
    grid.appendChild(card);
  });
  $('#gallery-empty').hidden = shown > 0;
  $('#gallery-count').textContent = TEMPLATE_ORDER.filter((id) => REGISTRY[id]).length + ' template';
}
$('#gallery-search').addEventListener('input', renderGallery);
document.querySelectorAll('.filter-btn').forEach((b) => {
  b.onclick = () => {
    galleryFilter = b.dataset.filter;
    document.querySelectorAll('.filter-btn').forEach((x) => x.classList.toggle('active', x === b));
    renderGallery();
  };
});

/* ---------------- buka template ---------------- */
const undoHistory = { stack: [], idx: -1 };
/* v5: layout frame 2 foto berubah (orang vertikal, bukti horizontal),
   snapshot lama tidak dipulihkan utuh, hanya teks dan fotonya diambil */
function storageKey(kind) { return 'poster-v5-' + kind + '-' + (current ? current.id : 'umum'); }
function legacyKey(kind) { return 'poster-v4-' + kind + '-' + (current ? current.id : 'umum'); }

let idbPromise = null;
function idb() {
  if (!idbPromise) {
    idbPromise = new Promise((res, rej) => {
      if (!window.indexedDB) { rej(new Error('tanpa IndexedDB')); return; }
      const rq = indexedDB.open('waspada-penipuan', 1);
      rq.onupgradeneeded = () => rq.result.createObjectStore('proyek');
      rq.onsuccess = () => res(rq.result);
      rq.onerror = () => rej(rq.error);
    });
  }
  return idbPromise;
}
async function idbGet(key) {
  const db = await idb();
  return new Promise((res, rej) => {
    const rq = db.transaction('proyek').objectStore('proyek').get(key);
    rq.onsuccess = () => res(rq.result || null);
    rq.onerror = () => rej(rq.error);
  });
}
async function idbSet(key, val) {
  const db = await idb();
  return new Promise((res, rej) => {
    const tx = db.transaction('proyek', 'readwrite');
    tx.objectStore('proyek').put(val, key);
    tx.oncomplete = () => res(true);
    tx.onerror = () => rej(tx.error);
  });
}
async function idbDel(key) {
  const db = await idb();
  return new Promise((res, rej) => {
    const tx = db.transaction('proyek', 'readwrite');
    tx.objectStore('proyek').delete(key);
    tx.oncomplete = () => res(true);
    tx.onerror = () => rej(tx.error);
  });
}
function setAutosaveStatus(msg, ok) {
  const el = $('#autosave-status'); if (!el) return;
  el.textContent = msg;
  el.style.color = ok === false ? '#ff9b9b' : '#7ee787';
}
function extractSlotPhotos(json) {
  const out = {};
  try {
    const o = JSON.parse(json);
    (o.objects || []).forEach((ob) => {
      if (ob && ob.data && ob.data.role === 'slot-image' && ob.src && ob.src.length > 100) {
        out[ob.data.slotId] = ob.src;
      }
    });
  } catch (e) { /* abaikan */ }
  return out;
}

function validSaved(json) {
  try {
    const o = JSON.parse(json);
    if (!o || !Array.isArray(o.objects) || o.objects.length < 3) return false;
    const roles = o.objects.map((ob) => ob && ob.data && ob.data.role);
    return roles.includes('slot-frame');
  } catch (e) { return false; }
}
let opening = false;
function setEditorLoading(on, msg) {
  const el = $('#editor-loading'); if (!el) return;
  el.hidden = !on;
  if (msg) $('#editor-loading-text').textContent = msg;
  const retry = $('#btn-retry-open'); if (retry) retry.hidden = true;
}
function showOpenError(id) {
  const el = $('#editor-loading'); if (!el) return;
  el.hidden = false;
  $('#editor-loading-text').textContent = 'Editor gagal dimuat. Periksa koneksi, lalu coba lagi.';
  const retry = $('#btn-retry-open');
  if (retry) { retry.hidden = false; retry.onclick = () => openTemplate(id, false); }
}
async function buildCurrent() {
  restoring = true;
  canvas.clear();
  canvas.backgroundColor = current.bg || '#050505';
  slots.clear();
  await current.build(templateApi());
  canvas.requestRenderAll();
  restoring = false;
}
async function openTemplate(id, pushHash) {
  const t = REGISTRY[id];
  if (!t) { toast('Template belum tersedia.'); return; }
  if (opening) return;
  opening = true;
  document.querySelectorAll('.tpl-btn').forEach((b) => { b.disabled = true; b.textContent = 'Memuat...'; });
  current = t; W = t.w; H = t.h;
  $('#view-gallery').hidden = true;
  $('#view-editor').hidden = false;
  document.body.classList.add('editing');
  $('#editor-title').textContent = t.name;
  const sub=$('#editor-subtitle'); if(sub) sub.textContent = t.photos + ' foto · ' + W + ' × ' + H;
  $('#card-foto2').hidden = t.photos < 2;
  const fotoOnly = t.mode === 'foto';
  $('#step-data').hidden = fotoOnly;
  $('#advanced-box').hidden = fotoOnly;
  $('#step-foto-num').textContent = fotoOnly ? '1' : '2';
  $('#step-save-num').textContent = fotoOnly ? '2' : '3';
  $('#photo-note').textContent = fotoOnly
    ? 'Cuma masukin foto doang. Sesudah masuk, geser fotonya langsung di poster, lalu simpan.'
    : 'Foto orang masuk frame vertikal, foto bukti masuk frame horizontal. Sesudah masuk, geser fotonya langsung di poster.';
  setAutosaveStatus('Tersimpan otomatis ✓');
  setEditorLoading(true, 'Memuat template ' + t.name + '...');
  if (pushHash) window.history.pushState(null, '', '#/editor/' + id);
  userZoom = 1;

  try {
  let saved = null, quick = {}, legacyPhotos = {};
  if (!SAMPLE && !params.has('reset')) {
    try {
      const rec = await idbGet(current.id);
      if (rec) { saved = rec.snapshot || null; quick = rec.quick || {}; }
    } catch (e) { /* IndexedDB tidak tersedia, pakai localStorage */ }
    if (!saved) {
      saved = localStorage.getItem(storageKey('proyek'));
      try { quick = JSON.parse(localStorage.getItem(storageKey('cepat')) || '{}'); } catch (e) { quick = {}; }
    }
    if (!saved) {
      const legacy = localStorage.getItem(legacyKey('proyek'));
      if (legacy) legacyPhotos = extractSlotPhotos(legacy);
      try {
        const lq = JSON.parse(localStorage.getItem(legacyKey('cepat')) || '{}');
        if (!quick.nome) quick = Object.assign({}, lq, quick);
      } catch (e) { /* abaikan */ }
    }
  }
  $('#in-nome').value = quick.nome || '';
  $('#in-cidade').value = quick.cidade || '';
  $('#in-modo').value = quick.modo || t.modoDefault || '';
  if (saved && !validSaved(saved)) {
    legacyPhotos = Object.assign({}, extractSlotPhotos(saved), legacyPhotos);
    saved = null;
  }
  if (saved) {
    try { await restore(saved); } catch (e) { await buildCurrent(); applyQuick(false); }
  } else {
    await buildCurrent();
    if (!SAMPLE) {
      applyQuick(false);
      for (const sid of ['foto1', 'foto2']) {
        if (legacyPhotos[sid] && slots.has(sid)) {
          try { await setSlotImage(sid, legacyPhotos[sid]); } catch (e) { /* foto lama gagal, abaikan */ }
        }
      }
    }
  }
  applySimpleMode();
  refreshPhotoStatus();
  fitStage();
  undoHistory.stack = [snapshot()]; undoHistory.idx = 0; updateUndoBtns();
  refreshPanel(); syncZoomSliders();
  if (SAMPLE) await fillExample();
  fitStage();
  setEditorLoading(false);
  window.__ready = true;
  } catch (e) {
    console.error(e);
    showOpenError(id);
  } finally {
    opening = false;
    document.querySelectorAll('.tpl-btn').forEach((b) => { b.disabled = false; b.textContent = 'Pakai Template'; });
  }
}
function showGallery(pushHash) {
  $('#view-editor').hidden = true;
  $('#view-gallery').hidden = false;
  document.body.classList.remove('editing');
  if (pushHash) window.history.pushState(null, '', '#/');
  renderGallery();
}
$('#btn-back').onclick = () => showGallery(true);
window.addEventListener('popstate', () => route(false));
function route(pushHash) {
  const m = location.hash.match(/^#\/editor\/([\w-]+)/);
  if (m && REGISTRY[m[1]]) openTemplate(m[1], false);
  else showGallery(false);
}

/* ---------------- riwayat / autosave ---------------- */
let commitTimer = null;
function snapshot() { return JSON.stringify(canvas.toJSON(['data'])); }
function commit() {
  if (restoring || !current) return;
  clearTimeout(commitTimer);
  commitTimer = setTimeout(() => {
    const s = snapshot();
    if (undoHistory.stack[undoHistory.idx] === s) return;
    undoHistory.stack = undoHistory.stack.slice(0, undoHistory.idx + 1);
    undoHistory.stack.push(s);
    if (undoHistory.stack.length > 40) undoHistory.stack.shift();
    undoHistory.idx = undoHistory.stack.length - 1;
    updateUndoBtns();
    autosave(s);
  }, 160);
}
function autosave(s) {
  if (SAMPLE || !current) return;
  if (canvas.getObjects().length < 3) return;
  const quick = {
    nome: $('#in-nome').value, cidade: $('#in-cidade').value, modo: $('#in-modo').value,
  };
  setAutosaveStatus('Menyimpan otomatis...');
  idbSet(current.id, { snapshot: s, quick, ts: Date.now() })
    .then(() => setAutosaveStatus('Tersimpan otomatis ✓'))
    .catch(() => {
      try {
        localStorage.setItem(storageKey('proyek'), s);
        localStorage.setItem(storageKey('cepat'), JSON.stringify(quick));
        setAutosaveStatus('Tersimpan otomatis ✓');
      } catch (e) {
        setAutosaveStatus('Simpan otomatis gagal, tekan Simpan Poster', false);
      }
    });
}
async function restore(json) {
  restoring = true;
  try {
    await withTimeout(new Promise((res) => canvas.loadFromJSON(json, res)), 7000, 'restore timeout');
  } catch (e) { restoring = false; throw e; }
  canvas.backgroundColor = current.bg || '#050505';
  rebuildSlots();
  canvas.requestRenderAll();
  restoring = false;
}
function rebuildSlots() {
  slots.clear();
  const objs = canvas.getObjects();
  objs.filter((o) => o.data && o.data.role === 'slot-frame').forEach((f) => {
    const id = f.data.slotId;
    const g = Object.assign({}, SLOT_DEFAULTS, f.data.geom || {});
    const clipPoints = current && current.clipPolygons && current.clipPolygons[id];
    if (clipPoints) g.clipPoints = clipPoints.map((pt) => ({ x: pt[0], y: pt[1] }));
    const slot = {
      id, geom: g, label: f.data.label || 'FOTO', frame: f,
      x: f.left + g.inset, y: f.top + g.inset,
      w: f.width * f.scaleX - g.inset * 2, h: f.height * f.scaleY - g.inset * 2,
      border: objs.find((o) => o.data && o.data.role === 'slot-border' && o.data.slotId === id),
      placeholder: objs.find((o) => o.data && o.data.role === 'slot-placeholder' && o.data.slotId === id),
      placeholderBg: objs.find((o) => o.data && o.data.role === 'slot-placeholder-bg' && o.data.slotId === id),
      image: objs.find((o) => o.data && o.data.role === 'slot-image' && o.data.slotId === id) || null,
      zoom: 1,
    };
    if (clipPoints) {
      slot.x = Math.min(...g.clipPoints.map((pt) => pt.x));
      slot.y = Math.min(...g.clipPoints.map((pt) => pt.y));
      slot.w = Math.max(...g.clipPoints.map((pt) => pt.x)) - slot.x;
      slot.h = Math.max(...g.clipPoints.map((pt) => pt.y)) - slot.y;
    }
    if (slot.image && slot.image.width) {
      const base = Math.max(slot.w / slot.image.width, slot.h / slot.image.height);
      slot.zoom = Math.max(1, slot.image.scaleX / base);
      slot.image.set({ lockRotation: true, hasRotatingPoint: false });
      if (slot.placeholder) slot.placeholder.visible = false;
      if (slot.placeholderBg) slot.placeholderBg.visible = false;
      if (clipPoints) fitImage(slot, true);
    }
    slots.set(id, slot);
  });
  syncZoomSliders();
}
async function undo() {
  if (undoHistory.idx <= 0) return;
  undoHistory.idx--;
  await restore(undoHistory.stack[undoHistory.idx]);
  updateUndoBtns(); autosave(undoHistory.stack[undoHistory.idx]);
}
async function redo() {
  if (undoHistory.idx >= undoHistory.stack.length - 1) return;
  undoHistory.idx++;
  await restore(undoHistory.stack[undoHistory.idx]);
  updateUndoBtns(); autosave(undoHistory.stack[undoHistory.idx]);
}
function updateUndoBtns() {
  $('#btn-undo').disabled = undoHistory.idx <= 0;
  $('#btn-redo').disabled = undoHistory.idx >= undoHistory.stack.length - 1;
}

/* ---------------- pas layar ---------------- */
function fitStage() {
  if (!current) return;
  const wrap = $('#stage-wrap');
  const availW = Math.max(200, wrap.clientWidth - 32);
  const availH = Math.max(200, wrap.clientHeight - 46);
  const scale = Math.min(availW / W, availH / H) * userZoom;
  canvas.setDimensions({ width: Math.round(W * scale), height: Math.round(H * scale) });
  canvas.setZoom(scale);
  canvas.requestRenderAll();
  $('#zoom-label').textContent = Math.round(userZoom * 100) + '%';
}
new ResizeObserver(() => { if (current && !$('#view-editor').hidden) fitStage(); }).observe($('#stage-wrap'));
$('#zoom-in').onclick = () => { userZoom = Math.min(2.5, userZoom * 1.2); fitStage(); };
$('#zoom-out').onclick = () => { userZoom = Math.max(0.4, userZoom / 1.2); fitStage(); };
$('#zoom-fit').onclick = () => { userZoom = 1; fitStage(); };

/* ---------------- isi cepat ---------------- */
function byRole(role) { return canvas.getObjects().find((o) => o.data && o.data.role === role); }
function fitName() {
  const t = byRole('nome'); if (!t) return;
  const base = (t.data && t.data.nameBaseSize) || 46;
  const len = Math.max(1, t.text.length);
  const f = len <= 16 ? 1 : len <= 22 ? 0.87 : len <= 30 ? 0.74 : 0.63;
  t.set({ fontSize: Math.round(base * f) });
  t.setCoords();
}
function applyQuick(doCommit) {
  if (current && current.mode === 'foto') return;
  const nome = $('#in-nome').value.trim().toUpperCase() || 'NOME DA PESSOA';
  const cidade = $('#in-cidade').value.trim().toUpperCase() || 'CIDADE';
  const modo = $('#in-modo').value.trim() || (current && current.modoDefault) || '';
  const n = byRole('nome'), c = byRole('cidade'), m = byRole('modo');
  if (n) { if (!n.data.nameBaseSize) n.data.nameBaseSize = n.fontSize; n.set({ text: nome }); fitName(); }
  if (c) c.set({ text: cidade });
  if (m && modo) m.set({ text: modo });
  canvas.requestRenderAll();
  if (doCommit !== false) commit();
}
['in-nome', 'in-cidade', 'in-modo'].forEach((id) =>
  $('#' + id).addEventListener('input', () => applyQuick(true)));

async function fillExample() {
  $('#in-nome').value = 'NOME DE EXEMPLO';
  $('#in-cidade').value = 'CIDADE DE EXEMPLO';
  $('#in-modo').value = (current && current.modoDefault) || 'Solicitando dinheiro com histórias falsas';
  applyQuick(false);
  await setSlotImage('foto1', 'assets/img/exemplo-pessoa.png');
  if (current && current.photos > 1 && slots.has('foto2')) {
    await setSlotImage('foto2', 'assets/img/exemplo-prova.png');
  }
  toast('Contoh fiktif terpasang. Ganti dengan fotomu sendiri.');
}
$('#btn-exemplo').onclick = fillExample;

/* ---------------- unggah foto ---------------- */
let uploadTarget = 'foto1';
function pickPhoto(slotId) { uploadTarget = slotId; $('#file-input').click(); }
$('#up-foto1').onclick = () => pickPhoto('foto1');
$('#up-foto2').onclick = () => pickPhoto('foto2');
$('#btn-trocar-foto').onclick = () => {
  const o = canvas.getActiveObject();
  pickPhoto((o && o.data && o.data.slotId) || 'foto1');
};
$('#file-input').addEventListener('change', (e) => {
  const file = e.target.files[0];
  e.target.value = '';
  if (!file) return;
  if (!file.type.startsWith('image/')) { toast('File itu bukan gambar. Pilih file foto ya.'); return; }
  const url = URL.createObjectURL(file);
  const img = new Image();
  img.onload = () => {
    const max = 1200;
    const sc = Math.min(1, max / Math.max(img.width, img.height));
    const c = document.createElement('canvas');
    c.width = Math.round(img.width * sc); c.height = Math.round(img.height * sc);
    c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
    URL.revokeObjectURL(url);
    setSlotImage(uploadTarget, c.toDataURL('image/jpeg', 0.82));
    toast('Foto terpasang. Seret di dalam bingkai untuk mengatur posisi.');
  };
  img.onerror = () => toast('Foto gagal dibaca. Coba file gambar lain.');
  img.src = url;
});
function setSlotZoom(slotId, pct) {
  const slot = slots.get(slotId); if (!slot) return;
  slot.zoom = pct / 100;
  if (slot.image) fitImage(slot, true);
}
function syncZoomSliders() {
  const s1 = slots.get('foto1'), s2 = slots.get('foto2');
  if (s1) $('#zoom-foto1').value = Math.round(s1.zoom * 100);
  if (s2) $('#zoom-foto2').value = Math.round(s2.zoom * 100);
  const o = canvas.getActiveObject();
  if (o && o.data && o.data.slotId && slots.get(o.data.slotId)) {
    $('#prop-zoom-foto').value = Math.round(slots.get(o.data.slotId).zoom * 100);
  }
}
function refreshPhotoStatus() {
  [['foto1', 'Foto Orang', 'vertikal'], ['foto2', 'Foto Bukti', 'horizontal']].forEach(([sid, label, orient]) => {
    const slot = slots.get(sid);
    const has = !!(slot && slot.image);
    const btn = $('#up-' + sid), st = $('#status-' + sid), ck = $('#check-' + sid), zr = $('#zoomrow-' + sid);
    if (btn) btn.classList.toggle('filled', has);
    if (st) st.textContent = has ? 'Sudah masuk. Ketuk untuk ganti foto' : (current && current.mode === 'foto' ? 'Ketuk untuk pilih foto' : 'Ketuk untuk pilih foto ' + orient);
    if (ck) ck.hidden = !has;
    if (zr) zr.hidden = !has;
  });
}
let advancedOpen = false;
function applySimpleMode() {
  canvas.getObjects().forEach((o) => {
    const role = o.data && o.data.role;
    if (role === 'slot-image') {
      o.set({ selectable: true, evented: true, hasControls: false, hasBorders: false, lockRotation: true, lockScalingX: true, lockScalingY: true });
    } else if (role === 'slot-frame') {
      o.set({ selectable: advancedOpen, evented: true, hasControls: advancedOpen, hasBorders: advancedOpen });
    } else if (role === 'bg' || role === 'slot-placeholder' || role === 'slot-placeholder-bg' || role === 'slot-border') {
      o.set({ selectable: false, evented: false });
    } else {
      o.set({ selectable: advancedOpen, evented: advancedOpen, hasControls: advancedOpen, hasBorders: advancedOpen });
    }
  });
  if (!advancedOpen) {
    const active = canvas.getActiveObject();
    if (active && !(active.data && active.data.role === 'slot-image')) canvas.discardActiveObject();
  }
  canvas.requestRenderAll();
}
const advBox = $('#advanced-box');
if (advBox) advBox.addEventListener('toggle', () => { advancedOpen = advBox.open; applySimpleMode(); });

$('#zoom-foto1').addEventListener('input', (e) => { setSlotZoom('foto1', +e.target.value); commit(); });
$('#zoom-foto2').addEventListener('input', (e) => { setSlotZoom('foto2', +e.target.value); commit(); });
$('#prop-zoom-foto').addEventListener('input', (e) => {
  const o = canvas.getActiveObject();
  if (o && o.data && o.data.slotId) { setSlotZoom(o.data.slotId, +e.target.value); syncZoomSliders(); commit(); }
});

/* ---------------- tambah elemen (isi poster Portugis) ---------------- */
function center() { return { x: W / 2, y: H / 2 }; }
function selectAndCommit(objs) {
  const list = Array.isArray(objs) ? objs : [objs];
  list.forEach((o) => canvas.add(o));
  canvas.setActiveObject(list[list.length - 1]);
  canvas.requestRenderAll();
  switchTab('edit');
  commit();
}
$('#add-texto').onclick = () => {
  const c = center();
  const t = text('Novo texto', {
    left: c.x - 300, top: c.y - 60, width: 600, textAlign: 'center',
    fontFamily: 'Anton', fontSize: 84, fill: '#ffee00', stroke: '#000', strokeWidth: 6,
  });
  tag(t, { role: 'texto' });
  selectAndCommit(t);
};
$('#add-colunas').onclick = () => {
  const c = center(); const objs = [];
  const colW = Math.min(680, W * 0.44);
  [-1, 1].forEach((side, i) => {
    const x = c.x + side * (colW / 2 + 18) - colW / 2;
    const box = rect({ left: x, top: c.y - 190, width: colW, height: 380, rx: 24, ry: 24, fill: '#141414', stroke: '#ffee00', strokeWidth: 6 });
    tag(box, { role: 'coluna', nome: 'Kolom ' + (i + 1) });
    const head = text('COLUNA ' + (i + 1), {
      left: x + 30, top: c.y - 160, width: colW - 60, textAlign: 'center',
      fontFamily: 'Anton', fontSize: 62, fill: '#ffee00',
    });
    tag(head, { role: 'texto' });
    const body = text('Escreva aqui as informações desta coluna.', {
      left: x + 44, top: c.y - 70, width: colW - 88, textAlign: 'center',
      fontFamily: 'Barlow', fontWeight: 600, fontSize: 46, fill: '#fff', lineHeight: 1.15,
    });
    tag(body, { role: 'texto' });
    objs.push(box, head, body);
  });
  selectAndCommit(objs);
};
$('#add-foto').onclick = () => {
  const c = center();
  const id = nextId('foto');
  const slot = createSlot(id, c.x - 300, c.y - 210, 600, 420, 'NOVA FOTO');
  canvas.setActiveObject(slot.frame);
  canvas.requestRenderAll();
  pickPhoto(id);
  commit();
};
$('#add-aviso').onclick = () => {
  const c = center();
  const b = brush(c.x - 430, c.y - 120, 860, 240, '#f40000', 51);
  tag(b, { role: 'banner', nome: 'Kotak peringatan' });
  const t = text('ATENÇÃO!\nNÃO FAÇA PAGAMENTOS!', {
    left: c.x - 400, top: c.y - 88, width: 800, textAlign: 'center',
    fontFamily: 'Anton', fontSize: 72, fill: '#fff', stroke: '#000', strokeWidth: 5, lineHeight: 1.12,
  });
  tag(t, { role: 'texto' });
  selectAndCommit([b, t]);
};
$('#add-adesivo').onclick = () => {
  const c = center();
  const g = stickerGroup('GOLPISTA', 520, 124, { left: c.x - 260, top: c.y - 62, angle: -6, fontSize: 88 });
  tag(g, { role: 'adesivo', nome: 'Stiker' });
  selectAndCommit(g);
};
$('#add-lista').onclick = async () => {
  const c = center();
  const box = rect({ left: c.x - 430, top: c.y - 210, width: 860, height: 420, rx: 24, ry: 24, fill: '#141414', stroke: '#fff', strokeWidth: 5 });
  tag(box, { role: 'caixa', nome: 'Kotak daftar' });
  canvas.add(box);
  const head = text('FIQUE ATENTO:', {
    left: c.x - 390, top: c.y - 180, width: 780, fontFamily: 'Anton', fontSize: 64, fill: '#ffee00',
  });
  tag(head, { role: 'texto' });
  canvas.add(head);
  const check = await loadImg('assets/img/check.webp');
  const lines = ['Primeiro sinal de golpe', 'Segundo sinal de golpe', 'Terceiro sinal de golpe'];
  for (let i = 0; i < lines.length; i++) {
    const y = c.y - 86 + i * 96;
    const ic = await new Promise((r) => check.clone(r));
    ic.set({ left: c.x - 390, top: y, scaleX: 72 / ic.width, scaleY: 72 / ic.height });
    tag(ic, { role: 'ornamento', nome: 'Ikon centang' });
    canvas.add(ic);
    const t = text(lines[i], {
      left: c.x - 296, top: y + 6, width: 680, fontFamily: 'Barlow', fontWeight: 600,
      fontStyle: 'italic', fontSize: 50, fill: '#fff',
    });
    tag(t, { role: 'texto' });
    canvas.add(t);
  }
  canvas.setActiveObject(head);
  canvas.requestRenderAll();
  switchTab('edit');
  commit();
};

/* ---------------- aksi elemen ---------------- */
function activeTextObj(o) {
  if (!o) return null;
  if (o.type === 'textbox' || o.type === 'text' || o.type === 'i-text') return o;
  if (o.type === 'group') return o.getObjects().find((c) => c.type === 'textbox' || c.type === 'text') || null;
  return null;
}
async function duplicateActive() {
  const o = canvas.getActiveObject(); if (!o) return toast('Pilih elemen dulu ya.');
  if (o.data && o.data.role === 'slot-frame') {
    const slot = slots.get(o.data.slotId);
    if (slot) {
      const ns = createSlot(nextId('foto'), slot.x + 42, slot.y + 42, slot.w, slot.h,
        slot.label, Object.assign({}, slot.geom));
      canvas.setActiveObject(ns.frame);
      canvas.requestRenderAll(); commit(); return;
    }
  }
  const clone = await new Promise((r) => o.clone(r, ['data']));
  clone.set({ left: o.left + 42, top: o.top + 42 });
  if (clone.data && clone.data.slotId) clone.data = Object.assign({}, clone.data, { slotId: nextId('foto'), role: 'foto-bebas' });
  canvas.add(clone);
  canvas.setActiveObject(clone);
  canvas.requestRenderAll();
  commit();
}
function deleteActive() {
  const o = canvas.getActiveObject(); if (!o) return toast('Pilih elemen dulu ya.');
  if (o.data && o.data.role === 'slot-frame') {
    const slot = slots.get(o.data.slotId);
    if (slot) {
      [slot.image, slot.border, slot.placeholder, slot.placeholderBg].forEach((x) => x && canvas.remove(x));
      slots.delete(slot.id);
    }
  }
  if (o.data && o.data.role === 'slot-image') {
    const slot = slots.get(o.data.slotId);
    if (slot) {
      slot.image = null;
      slot.placeholder.visible = true;
      if (slot.placeholderBg) slot.placeholderBg.visible = true;
    }
  }
  canvas.remove(o);
  canvas.discardActiveObject();
  canvas.requestRenderAll();
  commit();
}
function layerActive(dir) {
  const o = canvas.getActiveObject(); if (!o) return toast('Pilih elemen dulu ya.');
  if (dir > 0) canvas.bringForward(o); else canvas.sendBackwards(o);
  const bg = byRole('bg'); if (bg) canvas.sendToBack(bg);
  canvas.requestRenderAll();
  commit();
}
['btn-duplicar', 'btn-duplicar2'].forEach((id) => $('#' + id).onclick = duplicateActive);
['btn-excluir', 'btn-excluir2'].forEach((id) => $('#' + id).onclick = deleteActive);
['btn-subir', 'btn-subir2'].forEach((id) => $('#' + id).onclick = () => layerActive(1));
['btn-descer', 'btn-descer2'].forEach((id) => $('#' + id).onclick = () => layerActive(-1));
$('#btn-undo').onclick = undo;
$('#btn-redo').onclick = redo;
$('#btn-reset').onclick = async () => {
  try { await idbDel(current.id); } catch (e) { /* abaikan */ }
  localStorage.removeItem(storageKey('proyek'));
  localStorage.removeItem(storageKey('cepat'));
  localStorage.removeItem(legacyKey('proyek'));
  $('#in-nome').value = ''; $('#in-cidade').value = '';
  $('#in-modo').value = current.modoDefault || '';
  await buildCurrent();
  applyQuick(false);
  undoHistory.stack = [snapshot()]; undoHistory.idx = 0; updateUndoBtns();
  applySimpleMode(); refreshPhotoStatus();
  refreshPanel(); syncZoomSliders();
  toast('Template diatur ulang ke awal.');
};

/* ---------------- panel properti ---------------- */
const ROLE_NAMES = {
  titulo: 'Judul', subtitulo: 'Subjudul', texto: 'Teks', nome: 'Nama orang',
  cidade: 'Kota', modo: 'Modus', adesivo: 'Stiker', banner: 'Kotak / banner',
  'slot-frame': 'Bingkai foto', 'slot-image': 'Foto', 'foto-bebas': 'Foto',
  'placa-nome': 'Plat nama', coluna: 'Kolom', caixa: 'Kotak',
  ornamento: 'Ilustrasi', linha: 'Garis', header: 'Pita atas', bg: 'Latar',
};
function refreshPanel() {
  const o = canvas.getActiveObject();
  const has = !!o;
  $('#edit-controls').hidden = !has;
  $('#edit-empty').hidden = has;
  if (!has) { $('#edit-title').textContent = 'Belum ada elemen terpilih'; return; }
  const role = (o.data && o.data.role) || 'texto';
  $('#edit-title').textContent = (o.data && o.data.nome) || ROLE_NAMES[role] || 'Elemen';
  const t = activeTextObj(o);
  $('#field-texto').hidden = !t;
  $('#field-fonte').hidden = !t;
  $('#row-tamanho').hidden = !t;
  const fillOf = (ob) => (typeof ob.fill === 'string' && ob.fill.startsWith('#')) ? ob.fill
    : (ob.type === 'group' ? (ob.getObjects().map(fillOf).find(Boolean) || null) : null);
  $('#row-estilo').hidden = !t && !fillOf(o);
  if (t) {
    if (document.activeElement !== $('#prop-texto')) $('#prop-texto').value = t.text;
    const sel = $('#prop-fonte');
    if ([...sel.options].some((op) => op.value === t.fontFamily)) sel.value = t.fontFamily;
    $('#prop-tamanho').value = Math.round(t.fontSize);
    $('#prop-tamanho-val').textContent = Math.round(t.fontSize);
    $('#prop-negrito').classList.toggle('active', +t.fontWeight >= 700 || t.fontWeight === 'bold');
    $('#prop-italico').classList.toggle('active', t.fontStyle === 'italic');
    if (typeof t.fill === 'string' && t.fill.startsWith('#')) $('#prop-cor').value = t.fill;
  } else if (fillOf(o)) {
    $('#prop-cor').value = fillOf(o);
  }
  $('#prop-girar').value = Math.round(o.angle || 0);
  $('#prop-girar-val').textContent = Math.round(o.angle || 0) + '°';
  const isSlot = !!(o.data && o.data.slotId && slots.has(o.data.slotId));
  $('#edit-foto').hidden = !isSlot;
  if (isSlot) syncZoomSliders();
}
$('#prop-texto').addEventListener('input', (e) => {
  const t = activeTextObj(canvas.getActiveObject()); if (!t) return;
  t.set({ text: e.target.value });
  if (t.data && t.data.role === 'nome') fitName();
  canvas.requestRenderAll(); commit();
});
$('#prop-fonte').addEventListener('change', (e) => {
  const t = activeTextObj(canvas.getActiveObject()); if (!t) return;
  t.set({ fontFamily: e.target.value }); canvas.requestRenderAll(); commit();
});
$('#prop-tamanho').addEventListener('input', (e) => {
  const t = activeTextObj(canvas.getActiveObject()); if (!t) return;
  t.set({ fontSize: +e.target.value });
  if (t.data && t.data.role === 'nome') t.data.nameBaseSize = +e.target.value;
  $('#prop-tamanho-val').textContent = e.target.value;
  canvas.requestRenderAll(); commit();
});
$('#prop-cor').addEventListener('input', (e) => {
  const o = canvas.getActiveObject(); if (!o) return;
  const t = activeTextObj(o);
  if (t) t.set({ fill: e.target.value });
  else if (o.type === 'group') o.getObjects().forEach((c) => { if (c.type !== 'textbox') c.set({ fill: e.target.value }); });
  else o.set({ fill: e.target.value });
  canvas.requestRenderAll(); commit();
});
$('#prop-negrito').onclick = () => {
  const t = activeTextObj(canvas.getActiveObject()); if (!t) return;
  const bold = +t.fontWeight >= 700 || t.fontWeight === 'bold';
  t.set({ fontWeight: bold ? 500 : 700 }); refreshPanel(); canvas.requestRenderAll(); commit();
};
$('#prop-italico').onclick = () => {
  const t = activeTextObj(canvas.getActiveObject()); if (!t) return;
  t.set({ fontStyle: t.fontStyle === 'italic' ? 'normal' : 'italic' });
  refreshPanel(); canvas.requestRenderAll(); commit();
};
$('#prop-girar').addEventListener('input', (e) => {
  const o = canvas.getActiveObject(); if (!o) return;
  o.set({ angle: +e.target.value }); o.setCoords();
  $('#prop-girar-val').textContent = e.target.value + '°';
  canvas.requestRenderAll(); commit();
});

/* ---------------- tab ---------------- */
function switchTab(name) {
  const box = $('#advanced-box');
  if (box && !box.open) { box.open = true; advancedOpen = true; applySimpleMode(); }
  document.querySelectorAll('.tab').forEach((b) => b.classList.toggle('active', b.dataset.tab === name));
  document.querySelectorAll('.tab-page').forEach((p) => p.classList.toggle('active', p.id === 'tab-' + name));
}
document.querySelectorAll('.tab').forEach((b) => b.onclick = () => switchTab(b.dataset.tab));

/* ---------------- peristiwa kanvas ---------------- */
canvas.on('mouse:down', (e) => {
  if (advancedOpen || !e.target) return;
  const d = e.target.data || {};
  if (d.role === 'slot-frame' && d.slotId) {
    const slot = slots.get(d.slotId);
    if (slot && !slot.image) pickPhoto(d.slotId);
  }
});
canvas.on('selection:created', refreshPanel);
canvas.on('selection:updated', refreshPanel);
canvas.on('selection:cleared', refreshPanel);
canvas.on('object:modified', (e) => {
  const o = e.target;
  if (o && o.data && o.data.role === 'slot-frame') {
    const slot = slots.get(o.data.slotId);
    if (slot) syncSlotFromFrame(slot);
  }
  if (o && o.data && o.data.role === 'slot-image') {
    const slot = slots.get(o.data.slotId);
    if (slot) clampImage(slot);
  }
  refreshPanel();
  commit();
});
canvas.on('object:moving', (e) => {
  const o = e.target;
  if (o && o.data && o.data.role === 'slot-image') {
    const slot = slots.get(o.data.slotId);
    if (slot) clampImage(slot);
  }
});
canvas.on('object:added', commit);
canvas.on('object:removed', commit);
canvas.on('text:changed', commit);

document.addEventListener('keydown', (e) => {
  const tagName = (document.activeElement || {}).tagName;
  if (tagName === 'INPUT' || tagName === 'TEXTAREA' || tagName === 'SELECT') return;
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') { e.preventDefault(); e.shiftKey ? redo() : undo(); }
  else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'y') { e.preventDefault(); redo(); }
  else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'd') { e.preventDefault(); duplicateActive(); }
  else if ((e.key === 'Delete' || e.key === 'Backspace') && current) { deleteActive(); }
});

/* ---------------- ekspor ---------------- */
function exportDataURL(format) {
  canvas.discardActiveObject();
  const zoom = canvas.getZoom();
  canvas.setZoom(1);
  canvas.setDimensions({ width: W, height: H });
  canvas.renderAll();
  const url = canvas.toDataURL({ format, quality: format === 'jpeg' ? 0.92 : 1, multiplier: 1 });
  canvas.setZoom(zoom);
  fitStage();
  return url;
}
let saveFormat = 'jpeg';
document.querySelectorAll('.format-btn').forEach((b) => {
  b.onclick = () => {
    saveFormat = b.dataset.format;
    document.querySelectorAll('.format-btn').forEach((x) => x.classList.toggle('active', x === b));
  };
});
function posterFileName(format) {
  const nome = ($('#in-nome').value.trim() || 'poster').toLowerCase()
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  return 'poster-peringatan-' + (nome || 'poster') + '.' + (format === 'jpeg' ? 'jpg' : 'png');
}
function dataURLToBlob(url) {
  const [head, body] = url.split(',');
  const mime = (head.match(/data:([^;]+)/) || [])[1] || 'image/jpeg';
  const bin = atob(body);
  const arr = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
  return new Blob([arr], { type: mime });
}
function showSaveOverlay(format) {
  const img = $('#save-overlay-img');
  img.src = exportDataURL(format || saveFormat);
  $('#save-overlay').hidden = false;
}
function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}
async function savePoster(format) {
  format = format || saveFormat;
  const btns = [$('#btn-save'), $('#btn-save-top')].filter(Boolean);
  btns.forEach((b) => { b.disabled = true; });
  try {
    const blob = dataURLToBlob(exportDataURL(format));
    const filename = posterFileName(format);
    const file = new File([blob], filename, { type: blob.type });
    if (navigator.share && navigator.canShare && navigator.canShare({ files: [file] })) {
      try {
        await navigator.share({ files: [file], title: 'Poster Peringatan Penipuan' });
        toast('Poster siap disimpan atau dikirim.');
        return;
      } catch (e) {
        if (e && e.name === 'AbortError') {
          toast('Simpan dibatalkan. Tekan Simpan Poster lagi kalau sudah siap.');
          return;
        }
        /* share gagal bukan karena batal: lanjut unduhan biasa */
      }
    }
    downloadBlob(blob, filename);
    toast('Poster terunduh. Cek folder Download atau Galeri.');
  } catch (e) {
    console.error(e);
    showSaveOverlay(format);
  } finally {
    btns.forEach((b) => { b.disabled = false; });
  }
}
function download(format) { return savePoster(format); }
$('#btn-save').onclick = () => savePoster();
$('#btn-save-top').onclick = () => savePoster();
$('#btn-longpress').onclick = () => showSaveOverlay();
$('#btn-close-overlay').onclick = () => { $('#save-overlay').hidden = true; };

let toastTimer = null;
function toast(msg) {
  const el = $('#toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 3200);
}

/* ---------------- mulai ---------------- */
async function init() {
  const fonts = [
    '90px Anton', '90px "Archivo Black"', '700 60px "Archivo Narrow"',
    '700 italic 60px "Barlow Condensed"', '700 60px "Barlow Condensed"', '600 60px "Barlow Condensed"',
    '600 italic 60px Barlow', '700 60px Barlow', '500 60px Barlow',
    '500 60px Oswald', '600 60px Oswald', '700 60px Oswald', '900 60px "Playfair Display"', 'italic 700 60px "Playfair Display"',
    '60px "Alfa Slab One"', '60px Rye', '60px Bangers', '60px "Luckiest Guy"', '60px "Special Elite"',
  ];
  renderGallery();
  const status = $('#app-status'); if (status) status.hidden = true;
  await withTimeout(Promise.all(fonts.map((f) => document.fonts.load(f))), 2500, 'font timeout').catch(() => {});
  const tpl = params.get('template');
  if (tpl && REGISTRY[tpl]) await openTemplate(tpl, false);
  else route(false);
  window.__ready = true;
}
window.__editor = {
  canvas, slots, exportDataURL, fillExample, openTemplate, showGallery, savePoster, downloadBlob,
  get current() { return current; },
  templates: REGISTRY, order: TEMPLATE_ORDER,
};
init();
