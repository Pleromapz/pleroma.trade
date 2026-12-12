/* Pleroma : affichage du RORO Index (score actuel + courbe).
   PleromaRoro.render(conteneur, points, 'fr' | 'en', {range, onRange})
   points = [{ts, score, score_w}] triés par date. */
window.PleromaRoro = (() => {
  const T = {
    fr: {now: 'RORO Index actuel', upd: 'Mis à jour le {d}', curve: 'Historique', dyn: 'Score dynamique', wk: 'RORO Index', live: 'En direct · actualisé toutes les 15 minutes',
      eu: 'Euphorie excessive', onx: 'Risk-on extrême', on: 'Risk-on', lon: 'Léger risk-on', neu: 'Neutre', loff: 'Léger risk-off', off: 'Risk-off', offx: 'Risk-off extrême', pa: 'Panique',
      onD: 'Favorable aux actions', offD: 'Rotation vers les actifs défensifs', empty: 'Les premières données arriveront dès la prochaine mise à jour.',
      r: {m: '1 mois', q: '3 mois', h: '6 mois', y: '1 an', a: 'Tout'},
      why: ['Pourquoi l’euphorie excessive est à +1,75 et la panique à −2 ?', 'En général, les marchés baissent plus fort et plus vite qu’ils ne montent : l’indice descend donc plus souvent et plus loin dans le négatif qu’il ne grimpe dans le positif. Les deux seuils extrêmes ne sont pas symétriques pour en tenir compte : la panique est placée plus loin que l’euphorie, afin que chacun de ces niveaux ne soit atteint que dans des situations exceptionnelles.'],
      lkT: 'Courbe réservée à l’offre Elite', lkB: 'Débloquer avec Elite',
      st: {t: 'Statistiques', s: 'Fréquence de chaque niveau sur les clôtures journalières depuis {y}, et temps de retour en zone neutre (entre −1 et +1) après l’avoir atteint.', d: 'des jours', ep: '{n} fois', ep1: '1 fois', back: 'retour en zone neutre en {d} j en moyenne', back1: 'retour en zone neutre en 1 j en moyenne', none: 'jamais atteint', mk: 'Extrême atteint'}},
    en: {now: 'Current RORO Index', upd: 'Updated {d}', curve: 'History', dyn: 'Live score', wk: 'RORO Index', live: 'Live · updated every 15 minutes',
      eu: 'Excessive euphoria', onx: 'Extreme risk-on', on: 'Risk-on', lon: 'Mild risk-on', neu: 'Neutral', loff: 'Mild risk-off', off: 'Risk-off', offx: 'Extreme risk-off', pa: 'Panic',
      onD: 'Supportive for equities', offD: 'Rotation into defensive assets', empty: 'The first data will arrive with the next update.',
      r: {m: '1 mo', q: '3 mo', h: '6 mo', y: '1 yr', a: 'All'},
      why: ['Why is excessive euphoria at +1.75 and panic at −2?', 'Markets usually fall harder and faster than they rise, so the index drops more often and further into negative territory than it climbs into positive territory. The two extreme thresholds are not symmetrical to reflect this: panic sits further out than euphoria, so that each level is only reached in exceptional situations.'],
      lkT: 'Chart reserved for the Elite plan', lkB: 'Unlock with Elite',
      st: {t: 'Statistics', s: 'How often each level was reached on daily closes since {y}, and how long the index took to return to the neutral zone (between −1 and +1) afterwards.', d: 'of days', ep: '{n} times', ep1: 'once', back: 'back to neutral in {d} days on average', back1: 'back to neutral in 1 day on average', none: 'never reached', mk: 'Extreme reached'}}
  };
  const C = {panel: '#12141c', line2: '#2a2e3e', text: '#e8e8ec', mute: '#8a8d99', vio: '#9446e0', vio2: '#b07cf0', on: '#5b8cff', off: '#f0566c', neu: '#8a8d99'};
  const css = `
.pro{color:${C.text};font-family:Inter,system-ui,sans-serif;display:grid;gap:18px}
.pro .prc{border:1px solid rgba(148,70,224,.55);border-radius:16px;background:${C.panel};box-shadow:0 0 0 1px rgba(148,70,224,.14),0 14px 40px -20px rgba(148,70,224,.6);padding:clamp(18px,2.6vw,28px)}
.pro .prh{display:grid;grid-template-columns:auto 1fr;gap:18px 34px;align-items:center}
@media(max-width:700px){.pro .prh{grid-template-columns:1fr}}
.pro .prl{font:600 12px Inter,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:${C.vio2};margin:0 0 8px}
.pro .prv{font:300 clamp(54px,7vw,76px)/1 Jost,Inter,sans-serif;font-variant-numeric:tabular-nums}
.pro .prt{display:inline-block;margin-top:10px;font:600 15px Inter,sans-serif;border-radius:999px;padding:6px 14px}
.pro .prt small{display:block;font:400 12.5px Inter,sans-serif;opacity:.8;margin-top:2px}
.pro .prg{position:relative;height:12px;border-radius:999px;background:linear-gradient(90deg,${C.off},#3a2d3e 33%,#2a2e3e 50%,#2d3550 67%,${C.on})}
.pro .prg i{position:absolute;top:50%;width:20px;height:20px;border-radius:50%;background:#fff;border:3px solid ${C.vio};transform:translate(-50%,-50%);box-shadow:0 0 0 5px rgba(148,70,224,.25);transition:left .6s}
.pro .prs{display:flex;justify-content:space-between;font-size:12px;color:${C.mute};margin-top:8px}
.pro .pru{color:${C.mute};font-size:12.5px;margin-top:14px}
.pro .prk{display:flex;align-items:center;justify-content:space-between;gap:10px 16px;flex-wrap:wrap;margin-bottom:12px}
.pro .prk h3{font:600 18px Inter,sans-serif;margin:0}
.pro .prb{display:flex;gap:6px;flex-wrap:wrap}
.pro .prb button{border:1px solid ${C.line2};background:none;color:${C.mute};border-radius:999px;padding:5px 12px;font:500 13px Inter,sans-serif;cursor:pointer}
.pro .prb button.on{border-color:${C.vio};color:${C.text};background:rgba(148,70,224,.16)}
.pro .prlg{display:flex;gap:16px;font-size:12.5px;color:${C.mute};margin-bottom:8px}
.pro .prlg span{display:inline-flex;align-items:center;gap:6px}
.pro .prlg i{width:14px;height:3px;border-radius:2px;display:inline-block}
.pro .prw{position:relative}
.pro svg{display:block;width:100%;height:auto;overflow:visible}
.pro .prtip{position:absolute;pointer-events:none;background:#0d0f15;border:1px solid ${C.line2};border-radius:8px;padding:6px 9px;font-size:12px;white-space:nowrap;transform:translate(-50%,-110%);display:none}
.pro .prlv{display:flex;flex-wrap:wrap;gap:6px 14px;font-size:12px;margin-top:8px}
.pro .prlv:empty{display:none}
.pro .prwhy{margin-top:16px;padding-top:14px;border-top:1px solid ${C.line2}}
.pro .prwhy b{display:block;font:600 14px Inter,sans-serif;margin-bottom:6px;color:${C.vio2}}
.pro .prwhy p{margin:0;color:#c4c7d2;font-size:14px;line-height:1.6;max-width:90ch}
.pro .prsh{font:600 18px Inter,sans-serif;margin:0 0 6px}
.pro .prss{color:${C.mute};font-size:13.5px;margin:0 0 16px;line-height:1.5}
.pro .prst{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}
@media(max-width:700px){.pro .prst{grid-template-columns:repeat(2,minmax(0,1fr));grid-template-rows:repeat(3,auto);grid-auto-flow:column}}
.pro .prsb{border:1px solid ${C.line2};border-radius:12px;padding:14px 16px;background:#0d0f15}
.pro .prsl{font:600 13px Inter,sans-serif;margin-bottom:8px}
.pro .prsv{font:300 32px/1 Jost,Inter,sans-serif;font-variant-numeric:tabular-nums}
.pro .prsd{color:${C.mute};font-size:12px;margin:4px 0 8px}
.pro .prse{color:#c4c7d2;font-size:12.5px;line-height:1.45}
.pro .prlive{display:inline-flex;align-items:center;gap:8px;font:600 12.5px Inter,sans-serif;color:#7CFFA0;border:1px solid rgba(124,255,160,.35);background:rgba(124,255,160,.07);border-radius:999px;padding:5px 12px;margin-bottom:16px}
.pro .prlive i{width:8px;height:8px;border-radius:50%;background:#7CFFA0;animation:prp 1.8s infinite}
@keyframes prp{0%{box-shadow:0 0 0 0 rgba(124,255,160,.55)}70%{box-shadow:0 0 0 8px rgba(124,255,160,0)}100%{box-shadow:0 0 0 0 rgba(124,255,160,0)}}
.pro .bl{display:inline-block}
.pro.lock .prv,.pro.lock .prt,.pro.lock .prg i,.pro.lock .prwhy p,.pro.lock .prsv,.pro.lock .bl{filter:blur(9px);user-select:none;pointer-events:none}
.pro .prlk{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;pointer-events:none}
.pro .prlk>div{display:flex;flex-direction:column;align-items:center;gap:10px;text-align:center;padding:18px 22px;border-radius:14px;background:rgba(13,15,21,.78);border:1px solid rgba(148,70,224,.5);pointer-events:auto}
.pro .prlk b{display:flex;align-items:center;gap:8px;font-size:15px;font-weight:600}
.pro .prlk b svg{width:16px;height:16px;color:${C.vio2}}
.pro .prlk a{display:inline-flex;align-items:center;gap:8px;background:${C.vio};color:#fff;font-weight:600;font-size:14px;padding:11px 18px;border-radius:10px;text-decoration:none;box-shadow:0 6px 22px rgba(148,70,224,.45)}
.pro .prlk a:hover{background:#a35bf0}
.pro .pre{color:${C.mute};padding:18px;border:1px solid ${C.line2};border-radius:12px;background:${C.panel}}`;
  const E = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };
  const NS = 'http://www.w3.org/2000/svg';
  const S = (tag, at) => { const e = document.createElementNS(NS, tag); for (const k in at) e.setAttribute(k, at[k]); return e; };
  /* mêmes paliers que l'indicateur */
  const zone = s => s >= 1.75 ? 'eu' : s >= 1.5 ? 'onx' : s >= 1 ? 'on' : s >= 0.5 ? 'lon' : s >= -0.5 ? 'neu' : s > -1 ? 'loff' : s > -1.5 ? 'off' : s > -2 ? 'offx' : 'pa';
  const LV = [[1.75, 'eu'], [1.5, 'onx'], [1, 'on'], [-1, 'off'], [-1.5, 'offx'], [-2, 'pa']];
  const col = s => s > 0 ? C.on : s < 0 ? C.off : C.neu;
  const fmtN = (v, L) => (v > 0 ? '+' : '') + v.toLocaleString(L === 'en' ? 'en-US' : 'fr-FR', {minimumFractionDigits: 2, maximumFractionDigits: 2});
  const LOCK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>';
  /* données fictives pour l'aperçu flouté (aucune vraie valeur n'est envoyée aux non-abonnés) */
  function demo() {
    const daily = [], pts = [], start = Date.UTC(2022, 2, 7), end = Date.now();
    let i = 0;
    for (let t = start; t <= end; t += 864e5) {
      const dw = new Date(t).getUTCDay(); if (dw === 0 || dw === 6) continue;
      const v = Math.round((1.15 * Math.sin(i / 23) + 0.75 * Math.sin(i / 7.3) + 0.45 * Math.sin(i / 2.1) - 0.25) * 100) / 100;
      const k = new Date(t).toISOString().slice(0, 10);
      daily.push([k, v, v]);
      if (end - t < 400 * 864e5) pts.push({ts: k + 'T22:00:00Z', score: v, score_w: v});
      i++;
    }
    return {pts, daily};
  }
  function render(root, pts, lang, opts) {
    opts = opts || {};
    const locked = !!opts.locked;
    if (locked) { const dm = demo(); pts = dm.pts; opts = Object.assign({}, opts, {daily: dm.daily}); }
    const L = lang === 'en' ? 'en' : 'fr', t = T[L], loc = L === 'en' ? 'en-US' : 'fr-FR';
    if (!document.getElementById('pro-css')) { const x = E('style'); x.id = 'pro-css'; x.textContent = css; document.head.appendChild(x); }
    root.textContent = '';
    const w = E('div', 'pro' + (locked ? ' lock' : '')); root.appendChild(w);
    if (!pts || !pts.length) { w.appendChild(E('div', 'pre', t.empty)); return; }
    const last = pts[pts.length - 1], s = +last.score, z = zone(s);
    /* 1) valeur actuelle */
    const c1 = E('div', 'prc'); w.appendChild(c1);
    const h = E('div', 'prh'); c1.appendChild(h);
    const a = E('div'); h.appendChild(a);
    const lb = E('div', 'prlive'); lb.appendChild(E('i')); lb.appendChild(document.createTextNode(t.live)); c1.insertBefore(lb, h);
    a.appendChild(E('div', 'prl', t.now));
    const v = E('div', 'prv', fmtN(s, L)); v.style.color = col(s); a.appendChild(v);
    const tag = E('div', 'prt', t[z]); tag.style.background = col(s) + '22'; tag.style.color = col(s); tag.style.border = '1px solid ' + col(s) + '66';
    if (s >= 1 || s <= -1) tag.appendChild(E('small', '', s > 0 ? t.onD : t.offD));
    a.appendChild(tag);
    const b = E('div'); h.appendChild(b);
    const g = E('div', 'prg'); const dot = E('i'); dot.style.left = (Math.max(-3, Math.min(3, s)) + 3) / 6 * 100 + '%'; g.appendChild(dot); b.appendChild(g);
    const sc = E('div', 'prs'); ['-3', t.off, '0', t.on, '+3'].forEach(x => sc.appendChild(E('span', '', x))); b.appendChild(sc);
    if (!locked) c1.appendChild(E('div', 'pru', t.upd.replace('{d}', new Date(last.ts).toLocaleString(loc, {day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit'}))));
    /* 2) courbe */
    const c2 = E('div', 'prc'); w.appendChild(c2);
    const k = E('div', 'prk'); k.appendChild(E('h3', '', t.curve)); c2.appendChild(k);
    const rb = E('div', 'prb'); k.appendChild(rb);
    const range = t.r[opts.range] ? opts.range : 'y';
    ['m', 'q', 'h', 'y', 'a'].forEach(r => { const x = E('button', r === range ? 'on' : '', t.r[r]); x.type = 'button'; x.addEventListener('click', () => opts.onRange && opts.onRange(r)); rb.appendChild(x); });
    const lg = E('div', 'prlg'); [[t.wk, C.vio2]].forEach(([n, cc]) => { const sp = E('span'); const i = E('i'); i.style.background = cc; sp.append(i, document.createTextNode(n)); lg.appendChild(sp); }); c2.appendChild(lg);
    const from = range === 'a' ? 0 : Date.parse(last.ts) - ({m: 31, q: 92, h: 183, y: 366})[range] * 864e5;
    const P = pts.filter(p => Date.parse(p.ts) >= from);
    const wr = E('div', 'prw'); c2.appendChild(wr);
    const lvTxt = E('div', 'prlv'); c2.appendChild(lvTxt);
    const W = Math.max(300, Math.round(wr.clientWidth || 900)), H = W < 600 ? 340 : 460, pl = 34, pr = W < 600 ? 8 : 132, pt = 12, pb = 26;
    const svg = S('svg', {viewBox: `0 0 ${W} ${H}`, role: 'img', 'aria-label': t.curve}); wr.appendChild(svg);
    const t0 = Date.parse(P[0].ts), tL = Math.max(Date.parse(P[P.length - 1].ts), t0 + 1);
    /* petit espace libre après le dernier point, pour bien voir la valeur en cours */
    const gap = W < 600 ? 36 : 90, t1 = tL + (tL - t0) * gap / Math.max(1, W - pl - pr - gap);
    const X = ts => pl + (Date.parse(ts) - t0) / (t1 - t0) * (W - pl - pr);
    /* échelle resserrée (±2,5) pour bien lire les niveaux, élargie seulement si une valeur dépasse */
    const YM = Math.max(2.5, Math.ceil(Math.max(...P.map(p => Math.abs(+(p.score_w != null ? p.score_w : p.score) || 0))) * 2) / 2);
    const Y = val => pt + (YM - Math.max(-YM, Math.min(YM, val))) / (2 * YM) * (H - pt - pb);
    /* bandes de plus en plus marquées vers les extrêmes */
    [[1, 1.5, .05], [1.5, 1.75, .09], [1.75, YM, .15]].forEach(([lo, hi, op]) => svg.appendChild(S('rect', {x: pl, y: Y(hi), width: W - pl - pr, height: Y(lo) - Y(hi), fill: C.on, opacity: op})));
    [[1, 1.5, .05], [1.5, 2, .09], [2, YM, .15]].forEach(([lo, hi, op]) => svg.appendChild(S('rect', {x: pl, y: Y(-lo), width: W - pl - pr, height: Y(-hi) - Y(-lo), fill: C.off, opacity: op})));
    [-YM, -2, -1.5, -1, 0, 1, 1.5, 1.75, YM].filter((y, i, a) => a.indexOf(y) === i).forEach(y => {
      const lvl = LV.find(l => l[0] === y);
      svg.appendChild(S('line', {x1: pl, x2: W - pr, y1: Y(y), y2: Y(y), stroke: y === 0 ? '#555a6c' : lvl ? (y > 0 ? C.on : C.off) : '#1f2230', 'stroke-opacity': lvl ? .55 : 1, 'stroke-dasharray': y === 0 || lvl ? '5 5' : ''}));
      const tx = S('text', {x: pl - 8, y: Y(y) + 4, 'text-anchor': 'end', fill: lvl ? (y > 0 ? C.on : C.off) : C.mute, 'font-size': 11}); tx.textContent = (y > 0 ? '+' : '') + String(y).replace('.', L === 'en' ? '.' : ','); svg.appendChild(tx);
      if (lvl && pr > 40) { const nm = S('text', {x: W - pr + 10, y: Y(y) + 4, fill: y > 0 ? C.on : C.off, 'font-size': 12, 'font-weight': 600}); nm.textContent = t[lvl[1]]; svg.appendChild(nm); } });
    const nT = W < 600 ? 3 : 5; for (let i = 0; i < nT; i++) { const tt = t0 + (t1 - t0) * i / (nT - 1); const tx = S('text', {x: pl + (W - pl - pr) * i / (nT - 1), y: H - 6, 'text-anchor': i === 0 ? 'start' : i === nT - 1 ? 'end' : 'middle', fill: C.mute, 'font-size': 11});
      tx.textContent = new Date(tt).toLocaleDateString(loc, t1 - t0 > 200 * 864e5 ? {month: 'short', year: 'numeric'} : {day: 'numeric', month: 'short'}); svg.appendChild(tx); }
    const path = (key, step) => { let d = ''; P.forEach((p, i) => { if (p[key] == null) return; const x = X(p.ts).toFixed(1), y = Y(+p[key]).toFixed(1); d += d ? (step ? `H${x}V${y}` : `L${x},${y}`) : `M${x},${y}`; }); return d; };
    /* aperçu verrouillé : la courbe est floutée, les niveaux restent lisibles */
    let gC = svg;
    if (locked) {
      const fid = 'prbl' + Math.random().toString(36).slice(2, 8);
      const df = S('defs', {}), fl = S('filter', {id: fid, x: '-10%', y: '-40%', width: '120%', height: '180%'}); fl.appendChild(S('feGaussianBlur', {stdDeviation: 22})); df.appendChild(fl); svg.appendChild(df);
      gC = S('g', {filter: 'url(#' + fid + ')', opacity: .7}); svg.appendChild(gC);
      const ov = E('div', 'prlk'), bx = E('div'), bb = E('b'); bb.innerHTML = LOCK; bb.appendChild(document.createTextNode(t.lkT)); bx.appendChild(bb);
      const ca = E('a', '', t.lkB); ca.href = opts.href || '#offres'; bx.appendChild(ca); ov.appendChild(bx); wr.appendChild(ov);
    }
    gC.appendChild(S('path', {d: path('score_w', true), fill: 'none', stroke: C.vio2, 'stroke-width': 2.2}));
    /* repère à chaque entrée dans un extrême (Euphorie excessive / Panique) */
    let inX = 0; P.forEach(p => { const val = p.score_w != null ? +p.score_w : +p.score, xz = val >= 1.75 ? 1 : val <= -2 ? -1 : 0;
      if (xz && xz !== inX) { const m = S('circle', {cx: X(p.ts), cy: Y(val), r: 5.5, fill: xz > 0 ? C.on : C.off, stroke: '#fff', 'stroke-width': 1.5}); const ti = S('title', {}); ti.textContent = t.st.mk + ' : ' + t[xz > 0 ? 'eu' : 'pa']; m.appendChild(ti); gC.appendChild(m); }
      inX = xz; });
    if (pr <= 40) LV.forEach(([v, k]) => { const sp = E('span', '', (v > 0 ? '+' : '') + String(v).replace('.', L === 'en' ? '.' : ',') + ' ' + t[k]); sp.style.color = v > 0 ? C.on : C.off; lvTxt.appendChild(sp); });
    const wy = E('div', 'prwhy'); wy.appendChild(E('b', '', t.why[0])); wy.appendChild(E('p', '', t.why[1])); c2.appendChild(wy);
    /* statistiques sur l'historique journalier : fréquence de chaque niveau et retour en zone neutre */
    const D = (opts.daily || []).map(r => [r[0], r[1] != null ? +r[1] : +r[2]]).filter(r => isFinite(r[1]));
    if (D.length > 20) {
      const c3 = E('div', 'prc'); w.appendChild(c3);
      c3.appendChild(E('h3', 'prsh', t.st.t)); c3.appendChild(E('p', 'prss', t.st.s.replace('{y}', D[0][0].slice(0, 4))));
      const grid = E('div', 'prst'); c3.appendChild(grid);
      const pct = x => x.toLocaleString(loc, {maximumFractionDigits: 1}) + ' %';
      /* phrase avec le chiffre isolé (flouté dans l'aperçu verrouillé) */
      const sent = (tpl, key, val) => { const d = E('div', 'prse'), [a, b] = tpl.split(key); d.appendChild(document.createTextNode(a)); d.appendChild(E('span', 'bl', val)); d.appendChild(document.createTextNode(b || '')); return d; };
      /* même ordre en haut et en bas : +1 face à −1, +1,5 face à −1,5, +1,75 face à −2 */
      [[1, 'on'], [1.5, 'onx'], [1.75, 'eu'], [-1, 'off'], [-1.5, 'offx'], [-2, 'pa']].forEach(([lv, key]) => {
        const beyond = x => lv > 0 ? x >= lv : x <= lv, out = x => lv > 0 ? x > 1 : x < -1;
        const n = D.filter(r => beyond(r[1])).length;
        let eps = 0, waits = [];
        for (let i = 0; i < D.length; i++) if (beyond(D[i][1]) && !(i && beyond(D[i - 1][1]))) { eps++; let j = i; while (j < D.length && out(D[j][1])) j++; if (j < D.length) waits.push(j - i); }
        const box = E('div', 'prsb'); box.style.borderColor = (lv > 0 ? C.on : C.off) + '66';
        const hd = E('div', 'prsl'); hd.textContent = (lv > 0 ? '+' : '') + String(lv).replace('.', L === 'en' ? '.' : ',') + ' · ' + t[key]; hd.style.color = lv > 0 ? C.on : C.off; box.appendChild(hd);
        const big = E('div', 'prsv', pct(100 * n / D.length)); box.appendChild(big); box.appendChild(E('div', 'prsd', t.st.d));
        if (!eps) box.appendChild(E('div', 'prse', t.st.none));
        else { box.appendChild(eps === 1 && !locked ? E('div', 'prse', t.st.ep1) : sent(t.st.ep, '{n}', String(eps)));
          if (waits.length && Math.abs(lv) > 1) { const avg = Math.round(waits.reduce((a, b) => a + b, 0) / waits.length * 10) / 10; box.appendChild(avg <= 1 && !locked ? E('div', 'prse', t.st.back1) : sent(t.st.back, '{d}', avg.toLocaleString(loc))); } }
        grid.appendChild(box); });
    }
    const cur = S('circle', {r: 4, fill: '#fff', stroke: C.vio, 'stroke-width': 2, cx: X(last.ts), cy: Y(last.score_w != null ? +last.score_w : s)}); gC.appendChild(cur);
    if (locked) return;
    /* info au survol */
    const tip = E('div', 'prtip'); wr.appendChild(tip);
    const vl = S('line', {y1: pt, y2: H - pb, stroke: '#555a6c', display: 'none'}); svg.appendChild(vl);
    const move = ev => { const rc = svg.getBoundingClientRect(); const x = ((ev.touches ? ev.touches[0].clientX : ev.clientX) - rc.left) / rc.width * W;
      let best = P[0], bd = 1e9; P.forEach(p => { const dd = Math.abs(X(p.ts) - x); if (dd < bd) { bd = dd; best = p; } });
      const bx = X(best.ts); vl.setAttribute('x1', bx); vl.setAttribute('x2', bx); vl.setAttribute('display', '');
      tip.style.display = 'block'; tip.style.left = bx / W * 100 + '%'; const bv = best.score_w != null ? +best.score_w : +best.score; tip.style.top = Y(bv) / H * 100 + '%';
      tip.textContent = new Date(best.ts).toLocaleString(loc, t1 - t0 > 200 * 864e5 ? {day: 'numeric', month: 'short', year: 'numeric'} : {day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit'}) + ' · ' + fmtN(bv, L); };
    const out = () => { tip.style.display = 'none'; vl.setAttribute('display', 'none'); };
    svg.addEventListener('mousemove', move); svg.addEventListener('touchmove', move, {passive: true}); svg.addEventListener('mouseleave', out); svg.addEventListener('touchend', out);
  }
  return {render};
})();
