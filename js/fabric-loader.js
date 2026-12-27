'use strict';
/* Memuat Fabric.js dari chunk lokal (tanpa CDN), lalu template dan app berurutan.
   Fabric dipecah agar tiap file deploy di bawah batas upload connector. */
(function () {
  var parts = ["part-1.txt", "part-2.txt", "part-3.txt", "part-4.txt"];
  var scripts = [
    'js/templates/atencao-2foto.js', 'js/templates/neon.js', 'js/templates/vintage.js',
    'js/templates/alerta-maximo.js', 'js/templates/korporat.js', 'js/templates/komik.js',
    'js/templates/sirene.js', 'js/templates/atencao-1foto.js', 'js/templates/asli.js',
    'js/lang-ms.js', 'js/app.js', 'js/gestures.js'
  ];
  function fetchText(url) {
    var ctrl = ('AbortController' in window) ? new AbortController() : null;
    var timer = ctrl ? setTimeout(function () { ctrl.abort(); }, 20000) : null;
    return fetch(url, ctrl ? { signal: ctrl.signal } : undefined).then(function (r) {
      if (timer) clearTimeout(timer);
      if (!r.ok) throw new Error(url);
      return r.text();
    });
  }
  function loadScript(src) {
    return new Promise(function (res, rej) {
      var s = document.createElement('script');
      var timer = setTimeout(function () { rej(new Error('timeout ' + src)); }, 20000);
      s.src = src;
      s.onload = function () { clearTimeout(timer); res(); };
      s.onerror = function () { clearTimeout(timer); rej(new Error(src)); };
      document.body.appendChild(s);
    });
  }
  Promise.all(parts.map(function (p) { return fetchText('js/fabric/' + p); }))
    .then(function (texts) {
      (0, eval)(texts.join(''));
      return scripts.reduce(function (chain, src) {
        return chain.then(function () { return loadScript(src); });
      }, Promise.resolve());
    }).catch(function (err) {
      console.error(err);
      var el = document.getElementById('app-status') || document.getElementById('gallery-empty');
      if (el) {
        el.hidden = false;
        el.innerHTML = 'Editor gagal dimuat. Periksa koneksi, lalu ' +
          '<button type="button" class="btn btn-primary" onclick="location.reload()">Coba lagi</button>';
      }
    });
})();
