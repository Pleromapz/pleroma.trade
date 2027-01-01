/* ========= Petits ajouts d'affichage, sans toucher aux gros fichiers =========
   1) Pastilles vertes « Actualisé en direct » à côté des blocs mis à jour automatiquement
      (Statistiques : chaque graphique ; RORO Index : Statistiques et Historique ; GEX : « Mis à jour tous les matins »).
   2) Analyses techniques : écran de choix avec 2 grandes cartes « En cours » et « Historique » (comme la macro). */
{
const L = () => (document.documentElement.lang === 'en' ? 'en' : 'fr');
const TX = {
  fr: {live: 'Actualisé en direct', morning: 'Mis à jour tous les matins', back: '← Analyses techniques',
    liveT: 'En cours', liveP: 'Les zones actives en ce moment, publiées dès leur annonce.', liveN: '{n} en cours',
    doneT: 'Historique', doneP: 'Toutes les zones terminées, avec leur résultat.', doneN: '{n} analyses',
    open: 'Ouvrir', members: 'Réservé aux membres', pick: 'Que voulez-vous consulter ?'},
  en: {live: 'Live updates', morning: 'Updated every morning', back: '← Technical analyses',
    liveT: 'Open', liveP: 'The zones active right now, published as soon as they are called.', liveN: '{n} open',
    doneT: 'History', doneP: 'Every closed zone, with its result.', doneN: '{n} analyses',
    open: 'Open', members: 'Members only', pick: 'What would you like to see?'}
};
const t = k => TX[L()][k];
const E = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };

{ const st = document.createElement('style'); st.textContent = `
/* titres des outils en violet */
#mRoro .gh h2,#mMac .gh h2,#mGex .gh h2,#mNot h2,#p-vip .head h2{color:var(--violet-2,#b07cf0)}
/* plus de bouton « ← Accueil » : le premier bouton retour ne remonte plus sous un élément disparu */
#p-vip .wrap>.mback,#mGex .mback,#mMac .mback,#mRoro .mback{margin-top:0}
.lvb{display:inline-flex;align-items:center;gap:7px;vertical-align:middle;margin-left:12px;font:600 12px Inter,sans-serif;letter-spacing:0;text-transform:none;color:#7CFFA0;border:1px solid rgba(124,255,160,.35);background:rgba(124,255,160,.07);border-radius:999px;padding:4px 10px;white-space:nowrap}
.lvb i{width:7px;height:7px;border-radius:50%;background:#7CFFA0;animation:lvbp 1.8s infinite;flex:none}
.lvb.am i{animation:none}
@keyframes lvbp{0%{box-shadow:0 0 0 0 rgba(124,255,160,.55)}70%{box-shadow:0 0 0 7px rgba(124,255,160,0)}100%{box-shadow:0 0 0 0 rgba(124,255,160,0)}}
@media (max-width:560px){.lvb{margin:6px 0 0;display:flex;width:fit-content}}
#mTaChoice,#mTaBack{display:none}
#p-vip.ta-choice #mTaChoice{display:block}
#p-vip.ta-choice #vipBox{display:none!important}
#p-vip.ta-in #mTaBack{display:flex}
#p-vip.ta-in .vip-sub{display:none!important}
#p-vip.ta-in .wrap>.mback:not(#mTaBack){display:none!important}
#mTaChoice .tap{color:var(--muted);font-size:15px;margin:4px 0 0}
#mTaChoice .mgrid{margin-top:16px}
#mTaChoice .mcard{min-height:210px;cursor:pointer}
#mTaChoice .mcard .tag{position:absolute;top:18px;right:18px}
#mTaChoice .mcard .tag.lock{font-size:12px;border:1px solid var(--line2);border-radius:999px;padding:3px 10px;color:var(--muted)}
#mTaChoice .mcard .n{font:300 34px/1 var(--display);color:var(--text);margin:0 0 6px}
`; document.head.appendChild(st); }

/* ---------- 1) pastilles « Actualisé en direct » ---------- */
function badge(h, key) {
  if (!h || h.querySelector('.lvb')) return;
  const b = E('span', 'lvb' + (key === 'morning' ? ' am' : '')); b.dataset.k = key;
  b.appendChild(E('i')); b.appendChild(document.createTextNode(t(key)));
  h.appendChild(b);
}
function badges() {
  document.querySelectorAll('#p-stats .panel h3').forEach(h => badge(h, 'live'));
  document.querySelectorAll('#tCount .l, #tAssets .l').forEach(h => { if (h.textContent.trim()) badge(h, 'live'); });
  document.querySelectorAll('#mRoro .prk h3, #mRoro h3.prsh').forEach(h => badge(h, 'live'));
  /* GEX : plus de pastille « Mis à jour tous les matins » (le rapport affiche sa propre pastille « En direct ») */
  { const g = document.querySelector('#mGex .gh h2 .lvb[data-k="morning"]'); if (g) g.remove(); }
}

/* ---------- 2) Analyses techniques : écran de choix ---------- */
const page = document.getElementById('p-vip');
const vipBox = document.getElementById('vipBox');
const KEY = 'pleroma-ta-view';
let view = null; try { view = sessionStorage.getItem(KEY); } catch (e) {}
if (view !== 'live' && view !== 'done') view = null;
const isTA = () => !!page && !['hub', 'gx', 'mc', 'ro', 'nt'].some(c => page.classList.contains(c));
let wasTA = null, choice = null, back = null, want = null;
/* ouverture depuis une notification : directement les analyses en cours (ta=live) ou l'historique avec les résultats (ta=done) */
try { const q = new URLSearchParams(location.search), v = q.get('ta');
  if (v === 'live' || v === 'done') { view = v; want = v; save();
    addEventListener('load', () => setTimeout(() => { try { const q2 = new URLSearchParams(location.search); q2.delete('ta'); history.replaceState(history.state, '', location.pathname + (q2.toString() ? '?' + q2 : '') + location.hash); } catch (e) {} }, 300)); } } catch (e) {}
const subBtns = () => vipBox ? Array.from(vipBox.querySelectorAll('.vip-sub button')) : [];
const save = () => { try { if (view) sessionStorage.setItem(KEY, view); else sessionStorage.removeItem(KEY); } catch (e) {} };
const IC = {
  live: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="3"/><path d="M5.6 5.6a9 9 0 0 0 0 12.8M18.4 5.6a9 9 0 0 1 0 12.8M8.5 8.5a4.5 4.5 0 0 0 0 7M15.5 8.5a4.5 4.5 0 0 1 0 7"/></svg>',
  done: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v4h4"/><path d="M12 7v5l3 2"/></svg>'
};
/* changement d'écran : on repart toujours du haut de la page */
function goTo() { window.scrollTo(0, 0); requestAnimationFrame(() => window.scrollTo(0, 0)); }
function pick(k) {
  view = k; want = k; save();
  sync(); goTo(back);
}
/* illustrations des 2 cartes, dans le style des outils de l'accueil */
const MINI = {
  live: '<svg class="nh-mini" viewBox="0 0 240 110" aria-hidden="true"><rect class="b3" x="30" y="34" width="200" height="46" rx="3"/><rect class="b1" x="30" y="46" width="200" height="22" rx="2"/>'
    + '<line class="gm" x1="30" y1="22" x2="230" y2="22" stroke-dasharray="3 4"/><line class="gm" x1="30" y1="92" x2="230" y2="92" stroke-dasharray="3 4"/>'
    + '<polyline class="ln" points="6,100 26,88 40,94 58,74 72,80 90,60 104,66 120,52 134,58 148,54"/><circle class="pt live tap-pulse" cx="148" cy="54" r="5"/><circle class="pt live" cx="148" cy="54" r="5"/></svg>',
  /* historique : 3 zones passées sur une même courbe lisse, la plus ancienne plus estompée, repères de temps en bas */
  done: (() => {
    const P = [[4, 44], [46, 66], [84, 26], [120, 50], [156, 16], [192, 40], [236, 12]];
    let d = 'M' + P[0];
    for (let i = 0; i < P.length - 1; i++) { const p0 = P[i - 1] || P[i], p1 = P[i], p2 = P[i + 1], p3 = P[i + 2] || p2;
      d += ' C' + [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6] + ' ' + [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6] + ' ' + p2; }
    const Z = [[24, 58, 46, .45], [96, 42, 120, .7], [168, 32, 192, 1]];
    return '<svg class="nh-mini" viewBox="0 0 240 110" aria-hidden="true">'
      + Z.map(([x, y, cx, o]) => '<g opacity="' + o + '"><rect class="b3" x="' + x + '" y="' + (y - 8) + '" width="48" height="32" rx="3"/><rect class="b1" x="' + x + '" y="' + y + '" width="48" height="16" rx="2"/>'
        + '<line class="gm" x1="' + cx + '" y1="' + (y + 24) + '" x2="' + cx + '" y2="93" stroke-dasharray="2 3"/><circle class="pt" cx="' + cx + '" cy="96" r="3.5"/></g>').join('')
      + '<path class="ln" d="' + d + '"/><line class="gm" x1="8" y1="96" x2="232" y2="96"/></svg>';
  })()
};
{ const st = document.createElement('style');
  st.textContent = '#p-vip .mcard.nhs{background:linear-gradient(180deg,rgba(148,70,224,.10),rgba(148,70,224,0) 55%),var(--bg2,#0d0f15);padding:20px}'
    + '#p-vip .mcard.nhs .nh-mini{display:block;width:100%;height:auto;max-height:120px;margin:4px 0 16px}'
    + '#p-vip .mcard.nhs h3{font:600 18px Inter,sans-serif;color:#b98cf5;margin:2px 0 8px}'
    + '#p-vip .mcard.nhs p{color:#a9acb8;font-size:14px;line-height:1.6}'
    + '#p-vip .mcard.nhs .tag.lvb{position:absolute;top:16px;right:16px}#p-vip .mcard.nhs{position:relative}'
    + '.tap-pulse{transform-origin:148px 54px;transform-box:view-box;animation:tapP 1.8s ease-out infinite}'
    + '@keyframes tapP{0%{transform:scale(1);opacity:.7}100%{transform:scale(3.2);opacity:0}}'
    + '@media (prefers-reduced-motion:reduce){.tap-pulse{animation:none;opacity:0}}';
  document.head.appendChild(st); }
function drawChoice() {
  if (!choice) return;
  const bs = subBtns();
  const num = b => { const x = b && b.querySelector('b'); return x ? x.textContent : null; };
  const locked = !!(bs[0] && bs[0].querySelector('.lk'));
  const sig = [L(), num(bs[0]), num(bs[1]), locked].join('|');
  if (choice.dataset.sig === sig) return;
  choice.dataset.sig = sig;
  choice.textContent = '';
  choice.appendChild(E('p', 'tap', t('pick')));
  const g = E('div', 'mgrid two'); choice.appendChild(g);
  [['live', num(bs[0])], ['done', num(bs[1])]].forEach(([k, n]) => {
    const c = E('a', 'mcard main nhs tap-' + k); c.href = '#vip';
    c.addEventListener('click', e => { e.preventDefault(); pick(k); });
    { const t0 = document.createElement('div'); t0.innerHTML = MINI[k]; c.appendChild(t0.firstChild); }   /* même visuel que les cartes de l'accueil */
    c.appendChild(E('h3', '', t(k + 'T')));
    if (k === 'live') {
      const b = E('span', 'tag lvb'); b.style.margin = '0'; b.appendChild(E('i')); b.appendChild(document.createTextNode(t('live'))); c.appendChild(b);
    }
    c.appendChild(E('p', '', t(k + 'P')));
    c.appendChild(E('span', 'go', (n != null ? t(k + 'N').replace('{n}', n) + ' · ' : '') + t('open') + ' →'));
    g.appendChild(c);
  });
}
function sync() {
  if (!page || !vipBox) return;
  const ta = isTA();
  if (wasTA === false && ta) { view = null; save(); }   /* on entre dans les analyses techniques : toujours l'écran de choix */
  wasTA = ta;
  if (!ta) { page.classList.remove('ta-choice', 'ta-in'); return; }
  if (!choice) {
    choice = E('div'); choice.id = 'mTaChoice';
    back = E('button', 'mback', t('back')); back.id = 'mTaBack'; back.type = 'button';
    back.addEventListener('click', e => { e.preventDefault(); e.stopPropagation(); view = null; want = null; save(); sync(); goTo(choice); });
    vipBox.before(choice); vipBox.before(back);
  }
  back.textContent = t('back');
  if (!view) { page.classList.add('ta-choice'); page.classList.remove('ta-in'); drawChoice(); return; }
  page.classList.add('ta-in'); page.classList.remove('ta-choice');
  /* l'onglet a pu changer depuis la page (ex. « Voir l'historique ») : on suit */
  const bs = subBtns(), on = bs.findIndex(b => b.classList.contains('on'));
  if (on < 0) return;
  if (want) { const i = want === 'live' ? 0 : 1; if (on !== i && bs[i]) { bs[i].click(); return; } want = null; return; }
  const v = on === 0 ? 'live' : 'done'; if (v !== view) { view = v; save(); }
}

/* ---------- mises à jour ---------- */
let raf = 0;
const run = () => { raf = 0; badges(); sync(); };
const later = () => { if (!raf) raf = requestAnimationFrame(run); };
if (window.MutationObserver) {
  const mo = new MutationObserver(later);
  ['p-stats', 'p-vip'].forEach(id => { const el = document.getElementById(id); if (el) mo.observe(el, {childList: true, subtree: true}); });
  if (page) new MutationObserver(later).observe(page, {attributes: true, attributeFilter: ['class']});
}
document.querySelectorAll('.lang button').forEach(b => b.addEventListener('click', () => setTimeout(() => {
  document.querySelectorAll('.lvb[data-k]').forEach(x => x.remove());
  if (choice) choice.dataset.sig = '';
  run();
}, 30)));
wasTA = isTA(); want = view;
run();

/* 3) Chaque changement de page ou d'écran ramène tout en haut, immédiatement.
   Le défilement « doux » du site pouvait s'interrompre en route et laisser la page en bas. */
{
  try { history.scrollRestoration = 'manual'; } catch (e) {}
  /* sans ça, le navigateur peut « suivre » un bloc qui change de taille et redescendre un peu la page */
  { const st = document.createElement('style'); st.textContent = 'html,body{overflow-anchor:none}'; document.head.appendChild(st); }
  const native = window.scrollTo.bind(window), root = document.documentElement;
  const instantTop = () => { const pb = root.style.scrollBehavior; root.style.scrollBehavior = 'auto'; native(0, 0); root.style.scrollBehavior = pb; };
  /* pendant un court instant après un changement d'écran, la page reste collée en haut
     (le contenu qui se charge ou le défilement doux ne peuvent plus la faire redescendre) ;
     le moindre geste de l'utilisateur (molette, doigt, clavier, clic) rend la main aussitôt */
  let lockUntil = 0;
  const hold = () => { if (Date.now() < lockUntil && window.scrollY !== 0) instantTop(); };
  window.addEventListener('scroll', hold, {passive: true});
  ['wheel', 'touchstart', 'keydown', 'mousedown'].forEach(ev => window.addEventListener(ev, () => { lockUntil = 0; }, {passive: true, capture: true}));
  const nativeSIV = Element.prototype.scrollIntoView;
  Element.prototype.scrollIntoView = function () { lockUntil = 0; return nativeSIV.apply(this, arguments); };
  window.scrollTo = function (a, b) {
    const top = (a === 0 && (b === 0 || b === undefined)) || (a && typeof a === 'object' && !a.left && (a.top === 0) && a.behavior !== 'smooth');
    if (top) { lockUntil = Date.now() + 700; instantTop(); requestAnimationFrame(instantTop); return; }
    lockUntil = 0;
    return native.apply(window, arguments);
  };
  /* changement d'écran dans l'espace membre (RORO, GEX, Macro, Analyses techniques…) */
  const vp = document.getElementById('p-vip');
  if (vp && window.MutationObserver) {
    const sig = () => ['hub', 'gx', 'mc', 'ro', 'nt', 'ta-choice', 'ta-in'].filter(c => vp.classList.contains(c)).join();
    let last = sig();
    new MutationObserver(() => { const s = sig(); if (s !== last) { last = s; window.scrollTo(0, 0); } }).observe(vp, {attributes: true, attributeFilter: ['class']});
  }
}
}

/* ---- Pages légales : en anglais, les liens ouvrent la version anglaise (le texte français fait foi) ---- */
{
  const EN = {'cgv.html': 'terms.html', 'confidentialite.html': 'privacy.html', 'mentions-legales.html': 'legal-notice.html'};
  const FR = Object.fromEntries(Object.entries(EN).map(([a, b]) => [b, a]));
  const fix = a => {
    if(!a || !a.getAttribute) return;
    const h = a.getAttribute('href'); if(!h) return;
    const m = h.match(/^(\/?)([a-z-]+\.html)(#.*)?$/); if(!m) return;
    const en = document.documentElement.lang === 'en', to = en ? EN[m[2]] : FR[m[2]];
    if(to) a.setAttribute('href', m[1] + to + (m[3] || ''));
  };
  ['pointerdown', 'focusin', 'click', 'auxclick', 'contextmenu'].forEach(ev => document.addEventListener(ev, e => fix(e.target.closest && e.target.closest('a[href]')), true));
  const all = () => document.querySelectorAll('a[href$=".html"], a[href*=".html#"]').forEach(fix);
  all();
  if(window.MutationObserver) new MutationObserver(all).observe(document.documentElement, {attributes: true, attributeFilter: ['lang']});
}
