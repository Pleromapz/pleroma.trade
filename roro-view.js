/* Pleroma : affichage du RORO Index (score actuel + courbe).
   PleromaRoro.render(conteneur, points, 'fr' | 'en', {range, onRange})
   points = [{ts, score, score_w}] triés par date. */
window.PleromaRoro = (() => {
  const T = {
    fr: {now: 'RORO Index actuel', upd: 'Mis à jour le {d}', curve: 'Historique', dyn: 'Score dynamique', wk: 'Score hebdomadaire',
      on: 'Risk-on', lon: 'Léger risk-on', neu: 'Neutre', loff: 'Léger risk-off', off: 'Risk-off',
      onD: 'Favorable aux actions', offD: 'Rotation vers les actifs défensifs', empty: 'Les premières données arriveront dès la prochaine mise à jour.',
      r: {w: '1 sem.', m: '1 mois', q: '3 mois', y: '1 an', a: 'Tout'}},
    en: {now: 'Current RORO Index', upd: 'Updated {d}', curve: 'History', dyn: 'Live score', wk: 'Weekly score',
      on: 'Risk-on', lon: 'Mild risk-on', neu: 'Neutral', loff: 'Mild risk-off', off: 'Risk-off',
      onD: 'Supportive for equities', offD: 'Rotation into defensive assets', empty: 'The first data will arrive with the next update.',
      r: {w: '1 wk', m: '1 mo', q: '3 mo', y: '1 yr', a: 'All'}}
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
.pro .pre{color:${C.mute};padding:18px;border:1px solid ${C.line2};border-radius:12px;background:${C.panel}}`;
  const E = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };
  const NS = 'http://www.w3.org/2000/svg';
  const S = (tag, at) => { const e = document.createElementNS(NS, tag); for (const k in at) e.setAttribute(k, at[k]); return e; };
  /* mêmes paliers que l'indicateur */
  const zone = s => s >= 1 ? 'on' : s >= 0.5 ? 'lon' : s >= -0.5 ? 'neu' : s > -1 ? 'loff' : 'off';
  const col = s => s > 0 ? C.on : s < 0 ? C.off : C.neu;
  const fmtN = (v, L) => (v > 0 ? '+' : '') + v.toLocaleString(L === 'en' ? 'en-US' : 'fr-FR', {minimumFractionDigits: 2, maximumFractionDigits: 2});
  function render(root, pts, lang, opts) {
    opts = opts || {};
    const L = lang === 'en' ? 'en' : 'fr', t = T[L], loc = L === 'en' ? 'en-US' : 'fr-FR';
    if (!document.getElementById('pro-css')) { const x = E('style'); x.id = 'pro-css'; x.textContent = css; document.head.appendChild(x); }
    root.textContent = '';
    const w = E('div', 'pro'); root.appendChild(w);
    if (!pts || !pts.length) { w.appendChild(E('div', 'pre', t.empty)); return; }
    const last = pts[pts.length - 1], s = +last.score, z = zone(s);
    /* 1) valeur actuelle */
    const c1 = E('div', 'prc'); w.appendChild(c1);
    const h = E('div', 'prh'); c1.appendChild(h);
    const a = E('div'); h.appendChild(a);
    a.appendChild(E('div', 'prl', t.now));
    const v = E('div', 'prv', fmtN(s, L)); v.style.color = col(s); a.appendChild(v);
    const tag = E('div', 'prt', t[z]); tag.style.background = col(s) + '22'; tag.style.color = col(s); tag.style.border = '1px solid ' + col(s) + '66';
    if (z === 'on' || z === 'off') tag.appendChild(E('small', '', z === 'on' ? t.onD : t.offD));
    a.appendChild(tag);
    const b = E('div'); h.appendChild(b);
    const g = E('div', 'prg'); const dot = E('i'); dot.style.left = (Math.max(-3, Math.min(3, s)) + 3) / 6 * 100 + '%'; g.appendChild(dot); b.appendChild(g);
    const sc = E('div', 'prs'); ['-3', t.off, '0', t.on, '+3'].forEach(x => sc.appendChild(E('span', '', x))); b.appendChild(sc);
    c1.appendChild(E('div', 'pru', t.upd.replace('{d}', new Date(last.ts).toLocaleString(loc, {day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit'}))));
    /* 2) courbe */
    const c2 = E('div', 'prc'); w.appendChild(c2);
    const k = E('div', 'prk'); k.appendChild(E('h3', '', t.curve)); c2.appendChild(k);
    const rb = E('div', 'prb'); k.appendChild(rb);
    const range = opts.range || 'm';
    ['w', 'm', 'q', 'y', 'a'].forEach(r => { const x = E('button', r === range ? 'on' : '', t.r[r]); x.type = 'button'; x.addEventListener('click', () => opts.onRange && opts.onRange(r)); rb.appendChild(x); });
    const lg = E('div', 'prlg'); [[t.wk, C.vio2], [t.dyn, 'rgba(232,232,236,.45)']].forEach(([n, cc]) => { const sp = E('span'); const i = E('i'); i.style.background = cc; sp.append(i, document.createTextNode(n)); lg.appendChild(sp); }); c2.appendChild(lg);
    const from = range === 'a' ? 0 : Date.parse(last.ts) - ({w: 7, m: 31, q: 92, y: 366})[range] * 864e5;
    const P = pts.filter(p => Date.parse(p.ts) >= from);
    const wr = E('div', 'prw'); c2.appendChild(wr);
    const W = Math.max(300, Math.round(wr.clientWidth || 900)), H = W < 600 ? 240 : 280, pl = 34, pr = 8, pt = 10, pb = 26;
    const svg = S('svg', {viewBox: `0 0 ${W} ${H}`, role: 'img', 'aria-label': t.curve}); wr.appendChild(svg);
    const t0 = Date.parse(P[0].ts), t1 = Math.max(Date.parse(P[P.length - 1].ts), t0 + 1);
    const X = ts => pl + (Date.parse(ts) - t0) / (t1 - t0) * (W - pl - pr);
    const Y = val => pt + (3 - Math.max(-3, Math.min(3, val))) / 6 * (H - pt - pb);
    [-3, -2, -1, 0, 1, 2, 3].forEach(y => { svg.appendChild(S('line', {x1: pl, x2: W - pr, y1: Y(y), y2: Y(y), stroke: y === 0 ? '#555a6c' : '#1f2230', 'stroke-dasharray': y === 0 ? '4 4' : ''}));
      const tx = S('text', {x: pl - 8, y: Y(y) + 4, 'text-anchor': 'end', fill: C.mute, 'font-size': 11}); tx.textContent = y > 0 ? '+' + y : y; svg.appendChild(tx); });
    /* zones risk-on / risk-off */
    svg.appendChild(S('rect', {x: pl, y: Y(3), width: W - pl - pr, height: Y(1) - Y(3), fill: C.on, opacity: .05}));
    svg.appendChild(S('rect', {x: pl, y: Y(-1), width: W - pl - pr, height: Y(-3) - Y(-1), fill: C.off, opacity: .05}));
    const nT = W < 600 ? 3 : 5; for (let i = 0; i < nT; i++) { const tt = t0 + (t1 - t0) * i / (nT - 1); const tx = S('text', {x: pl + (W - pl - pr) * i / (nT - 1), y: H - 6, 'text-anchor': i === 0 ? 'start' : i === nT - 1 ? 'end' : 'middle', fill: C.mute, 'font-size': 11});
      tx.textContent = new Date(tt).toLocaleDateString(loc, t1 - t0 > 200 * 864e5 ? {month: 'short', year: 'numeric'} : {day: 'numeric', month: 'short'}); svg.appendChild(tx); }
    const path = (key, step) => { let d = ''; P.forEach((p, i) => { if (p[key] == null) return; const x = X(p.ts).toFixed(1), y = Y(+p[key]).toFixed(1); d += d ? (step ? `H${x}V${y}` : `L${x},${y}`) : `M${x},${y}`; }); return d; };
    svg.appendChild(S('path', {d: path('score', false), fill: 'none', stroke: 'rgba(232,232,236,.45)', 'stroke-width': 1.2}));
    svg.appendChild(S('path', {d: path('score_w', true), fill: 'none', stroke: C.vio2, 'stroke-width': 2.2}));
    const cur = S('circle', {r: 4, fill: '#fff', stroke: C.vio, 'stroke-width': 2, cx: X(last.ts), cy: Y(s)}); svg.appendChild(cur);
    /* info au survol */
    const tip = E('div', 'prtip'); wr.appendChild(tip);
    const vl = S('line', {y1: pt, y2: H - pb, stroke: '#555a6c', display: 'none'}); svg.appendChild(vl);
    const move = ev => { const rc = svg.getBoundingClientRect(); const x = ((ev.touches ? ev.touches[0].clientX : ev.clientX) - rc.left) / rc.width * W;
      let best = P[0], bd = 1e9; P.forEach(p => { const dd = Math.abs(X(p.ts) - x); if (dd < bd) { bd = dd; best = p; } });
      const bx = X(best.ts); vl.setAttribute('x1', bx); vl.setAttribute('x2', bx); vl.setAttribute('display', '');
      tip.style.display = 'block'; tip.style.left = bx / W * 100 + '%'; tip.style.top = Y(+best.score) / H * 100 + '%';
      tip.textContent = new Date(best.ts).toLocaleString(loc, t1 - t0 > 200 * 864e5 ? {day: 'numeric', month: 'short', year: 'numeric'} : {day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit'}) + ' · ' + fmtN(+best.score, L) + (best.score_w != null ? ' (' + t.wk.toLowerCase() + ' ' + fmtN(+best.score_w, L) + ')' : ''); };
    const out = () => { tip.style.display = 'none'; vl.setAttribute('display', 'none'); };
    svg.addEventListener('mousemove', move); svg.addEventListener('touchmove', move, {passive: true}); svg.addEventListener('mouseleave', out); svg.addEventListener('touchend', out);
  }
  return {render};
})();
