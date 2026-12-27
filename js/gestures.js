'use strict';
/* Gestur foto di kanvas: cubit, roda mouse, ketuk dua kali, seret-lepas file.
   Dimuat sesudah app.js dan memakai fungsi slot dari sana. */
(function () {
  const host = canvas.wrapperEl;
  const stageWrap = $('#stage-wrap');

  function toCanvas(clientX, clientY) {
    const r = canvas.upperCanvasEl.getBoundingClientRect();
    const z = canvas.getZoom();
    return { x: (clientX - r.left) / z, y: (clientY - r.top) / z };
  }
  /* slot teratas yang memuat titik ini */
  function slotAt(p, needImage) {
    const list = [...slots.values()].reverse();
    return list.find((s) => {
      if (needImage && !s.image) return false;
      const l = toSlotLocal(s, p);
      return l.x >= 0 && l.y >= 0 && l.x <= s.w && l.y <= s.h;
    }) || null;
  }

  /* ---------- cubit ---------- */
  let pinch = null;
  const mid = (t) => ({ x: (t[0].clientX + t[1].clientX) / 2, y: (t[0].clientY + t[1].clientY) / 2 });
  const dist = (t) => Math.max(1, Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY));

  host.addEventListener('touchstart', (e) => {
    if (!current || e.touches.length !== 2) { if (e.touches.length > 2) e.stopPropagation(); return; }
    e.preventDefault(); e.stopPropagation();
    /* batalkan seret satu jari yang sudah dimulai Fabric */
    canvas._currentTransform = null;
    canvas._groupSelector = null;
    lastTap = null;
    const m = mid(e.touches), p = toCanvas(m.x, m.y);
    const slot = slotAt(p, true);
    pinch = slot
      ? { slot, d0: dist(e.touches), zoom0: slot.zoom, anchor: imagePointAt(slot, p) }
      : { slot: null, d0: dist(e.touches), zoom0: viewZoom(), last: m };
  }, { capture: true, passive: false });

  let frame = 0;
  host.addEventListener('touchmove', (e) => {
    if (!pinch) return;
    e.preventDefault(); e.stopPropagation();
    if (e.touches.length !== 2) return;
    const m = mid(e.touches), d = dist(e.touches);
    if (frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      if (!pinch) return;
      if (pinch.slot) {
        zoomSlotAt(pinch.slot, pinch.zoom0 * d / pinch.d0, toCanvas(m.x, m.y), pinch.anchor);
        syncZoomSliders();
      } else {
        setViewZoom(pinch.zoom0 * d / pinch.d0, m);
        stageWrap.scrollLeft -= m.x - pinch.last.x;
        stageWrap.scrollTop -= m.y - pinch.last.y;
        pinch.last = m;
      }
    });
  }, { capture: true, passive: false });

  function endPinch(e) {
    if (!pinch) return;
    if (e.touches.length === 0) {
      if (pinch.slot) commit();
      pinch = null;
    }
  }
  host.addEventListener('touchend', endPinch, { capture: true });
  host.addEventListener('touchcancel', endPinch, { capture: true });

  /* ---------- ketuk dua kali ---------- */
  let lastTap = null;
  function toggleZoom(clientX, clientY) {
    if (elementMode()) return;
    const p = toCanvas(clientX, clientY);
    const slot = slotAt(p, true);
    if (!slot) return;
    const from = slot.zoom, to = from > 1.05 ? 1 : 2;
    const anchor = imagePointAt(slot, p);
    const finish = () => { syncZoomSliders(); commit(); };
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      zoomSlotAt(slot, to, p, anchor); finish(); return;
    }
    const t0 = performance.now(), img = slot.image;
    (function step(now) {
      if (slot.image !== img || slots.get(slot.id) !== slot) return;
      const k = Math.min(1, Math.max(0, (now - t0) / 220));
      zoomSlotAt(slot, from + (to - from) * (1 - Math.pow(1 - k, 4)), p, anchor);
      if (k < 1) requestAnimationFrame(step); else finish();
    })(t0);
  }
  let tapStart = null;
  host.addEventListener('touchstart', (e) => {
    tapStart = e.touches.length === 1 ? { x: e.touches[0].clientX, y: e.touches[0].clientY, t: Date.now() } : null;
  }, { capture: true, passive: true });
  host.addEventListener('touchend', (e) => {
    const c = e.changedTouches[0];
    if (!tapStart || !c || Date.now() - tapStart.t > 260 || Math.hypot(c.clientX - tapStart.x, c.clientY - tapStart.y) > 12) {
      lastTap = null; return;
    }
    if (lastTap && Date.now() - lastTap.t < 320 && Math.hypot(c.clientX - lastTap.x, c.clientY - lastTap.y) < 36) {
      lastTap = null; toggleZoom(c.clientX, c.clientY); return;
    }
    lastTap = { x: c.clientX, y: c.clientY, t: Date.now() };
  }, { capture: true });
  canvas.on('mouse:dblclick', (o) => {
    if (o.e && o.e.clientX != null && !(o.e.touches || o.e.changedTouches)) toggleZoom(o.e.clientX, o.e.clientY);
  });

  /* ---------- roda mouse ---------- */
  stageWrap.addEventListener('wheel', (e) => {
    if (!current) return;
    const p = toCanvas(e.clientX, e.clientY);
    const slot = slotAt(p, true);
    const k = Math.exp(-e.deltaY * (e.deltaMode === 1 ? 0.05 : 0.0018));
    if (slot && !elementMode()) {
      e.preventDefault();
      zoomSlotAt(slot, slot.zoom * k, p);
      syncZoomSliders(); commit();
    } else if (e.ctrlKey || e.metaKey) {
      e.preventDefault();
      setViewZoom(viewZoom() * k, { x: e.clientX, y: e.clientY });
    }
  }, { passive: false });

  /* ---------- seret-lepas file dari komputer ---------- */
  stageWrap.addEventListener('dragover', (e) => {
    if (!current || !e.dataTransfer || ![...e.dataTransfer.types].includes('Files')) return;
    e.preventDefault(); stageWrap.classList.add('dropping');
  });
  stageWrap.addEventListener('dragleave', () => stageWrap.classList.remove('dropping'));
  stageWrap.addEventListener('drop', (e) => {
    stageWrap.classList.remove('dropping');
    const file = e.dataTransfer && e.dataTransfer.files[0];
    if (!current || !file) return;
    e.preventDefault();
    const slot = slotAt(toCanvas(e.clientX, e.clientY)) ||
      [...slots.values()].find((s) => !s.image) || slots.get('foto1');
    if (slot) placeFile(file, slot.id);
  });
})();
