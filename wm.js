/* Pleroma : marquage invisible du site (motif répété, imperceptible), propre à chaque compte (article 11 des CGV).
   Tuile de N×N cases ; chaque case porte un bit (+/-) sous forme d'une bosse douce de très faible intensité.
   16 cases de synchronisation + 48 cases de données (numéro de membre sur 24 bits + contrôle CRC-24). */
var PleromaWM = (function () {
  var N = 8, CELL = 20, A0 = 1.25, A1 = 1.25, MAN = 1;  /* 8×8 cases ; MAN : chaque case = deux demi-bosses de signes opposés */
  var SYNC_POS = [], DATA_POS = [];
  for (var i = 0; i < N; i++) SYNC_POS.push([0, i]);          /* première ligne */
  for (var j = 1; j < N; j++) SYNC_POS.push([j, 0]);          /* première colonne */
  SYNC_POS.push([1, 1]);
  var isSync = {}; SYNC_POS.forEach(function (p) { isSync[p[0] * N + p[1]] = 1; });
  for (var r = 0; r < N; r++) for (var c = 0; c < N; c++) if (!isSync[r * N + c]) DATA_POS.push([r, c]);
  var SYNC_BITS = [1,0,1,1,0,0,1,0, 1,1,0,1,0,0,0, 1];
  /* blanchiment fixe des données (évite les motifs réguliers) */
  var PN = []; (function () { var s = 0x5EED1; for (var k = 0; k < 48; k++) { s = (s * 1103515245 + 12345) & 0x7fffffff; PN.push((s >> 16) & 1); } })();

  function crc24(bits) {           /* CRC-24 (OpenPGP) sur une liste de bits */
    var crc = 0xB704CE;
    for (var k = 0; k < bits.length; k++) {
      var b = bits[k] ^ ((crc >> 23) & 1);
      crc = (crc << 1) & 0xFFFFFF;
      if (b) crc ^= 0x864CFB;
    }
    return crc;
  }
  function toBits(v, n) { var a = []; for (var k = n - 1; k >= 0; k--) a.push((v >> k) & 1); return a; }
  function fromBits(a) { var v = 0; for (var k = 0; k < a.length; k++) v = v * 2 + a[k]; return v; }
  function payload(code) {
    var idb = toBits(code & 0xFFFFFF, 24), cb = toBits(crc24(idb), 24), all = idb.concat(cb);
    return all.map(function (b, k) { return b ^ PN[k]; });
  }
  /* bits de la tuile (N×N), 1 ou -1 */
  function tileBits(code) {
    var g = []; for (var k = 0; k < N * N; k++) g.push(0);
    SYNC_POS.forEach(function (p, k) { g[p[0] * N + p[1]] = SYNC_BITS[k] ? 1 : -1; });
    var pl = payload(code);
    DATA_POS.forEach(function (p, k) { g[p[0] * N + p[1]] = pl[k] ? 1 : -1; });
    return g;
  }
  /* image RGBA de la tuile : blanc avec une opacité très faible (de 0 à ~4/255) */
  function makeTile(code, scale, cell) {
    scale = scale || 2; cell = cell || CELL; var a0 = A0, a1 = A1;
    var cs = cell * scale, S = N * cs, data = new Uint8ClampedArray(S * S * 4), g = tileBits(code);
    var bayer = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
    for (var y = 0; y < S; y++) for (var x = 0; x < S; x++) {
      var r = Math.floor(y / cs), c = Math.floor(x / cs);
      var w = MAN ? Math.sin(2 * Math.PI * ((x % cs) + .5) / cs) * Math.sin(Math.PI * ((y % cs) + .5) / cs)
                  : Math.sin(Math.PI * ((x % cs) + .5) / cs) * Math.sin(Math.PI * ((y % cs) + .5) / cs);
      var a = a0 + a1 * g[r * N + c] * w;
      var d = (bayer[(y & 3) * 4 + (x & 3)] + .5) / 16;            /* tramage pour garder la moyenne */
      var ai = Math.max(0, Math.floor(a + d));
      var o = (y * S + x) * 4; data[o] = data[o + 1] = data[o + 2] = 255; data[o + 3] = ai;
    }
    return {width: S, height: S, data: data, css: N * cell};
  }
  function tileDataURL(code, scale, cell) {
    var t = makeTile(code, scale, cell), cv = document.createElement('canvas'); cv.width = t.width; cv.height = t.height;
    var cx = cv.getContext('2d'), im = cx.createImageData(t.width, t.height); im.data.set(t.data); cx.putImageData(im, 0, 0);
    return {url: cv.toDataURL('image/png'), css: t.css};
  }
  /* taille des cases : environ 30 pixels réels, quel que soit l'écran (ordinateur ou téléphone) */
  function cellFor(dpr) { return Math.max(10, Math.min(20, Math.round(30 / dpr))); }
  /* marquage de toute la fenêtre (fixe, au-dessus de tout, sans bloquer les clics) */
  function page(code) {
    var el = document.getElementById('pwm');
    if (code == null) { if (el) el.remove(); return null; }
    if (!el) { el = document.createElement('div'); el.id = 'pwm'; el.setAttribute('aria-hidden', 'true'); document.body.appendChild(el); }
    var dpr = window.devicePixelRatio || 1, t = tileDataURL(code, Math.max(2, Math.ceil(dpr)), cellFor(dpr));
    el.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:2147483000;background-image:url(' + t.url + ');background-size:' + t.css + 'px ' + t.css + 'px;background-repeat:repeat';
    return el;
  }
  /* marquage d'un seul élément (page de test) */
  function apply(el, code) {
    if (!el) return null;
    var old = el.querySelector(':scope > .pwm'); if (old) old.remove();
    if (code == null) return null;
    var dpr = window.devicePixelRatio || 1, t = tileDataURL(code, Math.max(2, Math.ceil(dpr)), cellFor(dpr));
    var ov = document.createElement('div'); ov.className = 'pwm'; ov.setAttribute('aria-hidden', 'true');
    ov.style.cssText = 'position:absolute;inset:0;pointer-events:none;z-index:40;background-image:url(' + t.url + ');background-size:' + t.css + 'px ' + t.css + 'px;background-repeat:repeat';
    if (getComputedStyle(el).position === 'static') el.style.position = 'relative';
    el.appendChild(ov);
    return ov;
  }

  return {page: page};
})();

/* numéro du compte connecté (ou numéro « site public » pour un visiteur) et mise à jour quand on se connecte ou se déconnecte */
{
const SB_URL = 'https://sqmwcbydxiacabnasmws.supabase.co';
const SB_KEY = 'sb_publishable_ho8qvRNoJVnqQBcJyyGc1A_jNovTx-y';
const TOKEN_KEY = 'sb-sqmwcbydxiacabnasmws-auth-token';
const PUBLIC_CODE = 1;
let cur = null, curDpr = 0, uid = null, busy = false;
const tok = () => { try { const x = JSON.parse(localStorage.getItem(TOKEN_KEY) || 'null'); return x && x.access_token ? x : null; } catch (e) { return null; } };
function put(code) {
  const d = window.devicePixelRatio || 1;
  if (code === cur && d === curDpr && document.getElementById('pwm')) return;
  cur = code; curDpr = d; try { PleromaWM.page(code); } catch (e) {}
}
async function refresh() {
  const t = tok(), id = t && t.user ? t.user.id : null;
  if (!t || !id) { uid = null; put(PUBLIC_CODE); return; }
  const key = 'pleroma-wm-' + id;
  let c = null; try { c = +localStorage.getItem(key) || null; } catch (e) {}
  if (c) { uid = id; put(c); return; }
  if (busy) return; busy = true;
  try {
    const r = await fetch(SB_URL + '/rest/v1/rpc/my_wm_code', {method: 'POST', headers: {apikey: SB_KEY, Authorization: 'Bearer ' + t.access_token, 'Content-Type': 'application/json'}, body: '{}'});
    const v = r.ok ? await r.json() : null;
    if (typeof v === 'number' && v > 0) { try { localStorage.setItem(key, String(v)); } catch (e) {} uid = id; put(v); }
    else put(PUBLIC_CODE);
  } catch (e) { put(PUBLIC_CODE); }
  busy = false;
}
put(PUBLIC_CODE); refresh();
window.addEventListener('storage', e => { if (!e.key || e.key === TOKEN_KEY) refresh(); });
window.addEventListener('pleroma-account-changed', refresh);
window.addEventListener('resize', () => put(cur));
setInterval(refresh, 10000);
}
