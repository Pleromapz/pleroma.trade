/* ========= Tuto : lire un visuel Pleroma ========= */
{
const PINS = {
fr:[
  [75.9, 5.6, 'Actif et unité de temps', 'Le marché analysé et l’unité de temps des bougies (ici GBP/USD en 15 minutes).'],
  [21.5, 44.4, 'Zone, sens et objectif', 'Le numéro de la zone, BUY ou SELL, et la cible en ticks à viser depuis votre entrée.'],
  [38.8, 48.3, 'La zone : 68 %', 'Le cœur de la distribution (±1σ). C’est là que la réaction est la plus probable.'],
  [47.5, 41.5, 'L’extension : 95 %', 'Bande plus sombre entre les tirets (±2σ). Le prix peut déborder ici sans casser le scénario.'],
  [35, 34.8, 'La limite : 99,7 %', 'Fine ligne pointillée (±3σ). Au-delà, le prix sort du cadre statistique de la zone.'],
  [83.4, 38.3, 'La courbe en cloche', 'Elle montre où se concentrent les réactions : 68 % dans la zone, de moins en moins vers les bords.'],
  [96, 48.3, 'Les prix exacts', 'Pastilles pleines : bords de la zone. Pastilles en pointillés : bords de l’extension.']
],
en:[
  [75.9, 5.6, 'Asset and timeframe', 'The market analysed and the candle timeframe (here GBP/USD on 15 minutes).'],
  [21.5, 44.4, 'Zone, direction and target', 'The zone number, BUY or SELL, and the target in ticks from your entry.'],
  [38.8, 48.3, 'The zone: 68%', 'The core of the distribution (±1σ). This is where a reaction is most likely.'],
  [47.5, 41.5, 'The extension: 95%', 'Darker band between the dashes (±2σ). Price can overshoot here without breaking the scenario.'],
  [35, 34.8, 'The limit: 99.7%', 'Thin dotted line (±3σ). Beyond it, price leaves the zone’s statistical frame.'],
  [83.4, 38.3, 'The bell curve', 'It shows where reactions cluster: 68% inside the zone, fewer and fewer towards the edges.'],
  [96, 48.3, 'Exact prices', 'Solid tags: zone edges. Dashed tags: extension edges.']
]};

const page = document.getElementById('p-tuto');
if (page) {
  page.querySelectorAll('.tu').forEach(tu => {
    const l = tu.dataset.l === 'en' ? 'en' : 'fr';
    const shot = tu.querySelector('.shot'), keys = tu.querySelector('.keys');
    if (shot && keys) {
      PINS[l].forEach((p, i) => {
        const b = document.createElement('button'); b.type = 'button'; b.className = 'pin'; b.textContent = i + 1;
        b.style.left = p[0] + '%'; b.style.top = p[1] + '%'; b.setAttribute('aria-label', p[2]);
        b.addEventListener('click', () => sel(i)); shot.appendChild(b);
        const li = document.createElement('li'); li.innerHTML = '<i></i><div><b></b><span></span></div>';
        li.querySelector('i').textContent = i + 1; li.querySelector('b').textContent = p[2]; li.querySelector('span').textContent = p[3];
        li.addEventListener('click', () => sel(i)); keys.appendChild(li);
      });
      const sel = i => {
        shot.querySelectorAll('.pin').forEach((b, j) => b.classList.toggle('on', j === i));
        keys.querySelectorAll('li').forEach((x, j) => x.classList.toggle('on', j === i));
      };
      sel(2);
    }
    setupSim(tu, l);
  });
}

/* simulation de la courbe en cloche, en haut de la page Statistiques */
document.querySelectorAll('#p-stats .tu').forEach(tu => setupSim(tu, tu.dataset.l === 'en' ? 'en' : 'fr'));

function setupSim(tu, l) {
  const s = tu.querySelector('.bell'); if (!s) return;
  const c = [1, 2, 3].map(k => tu.querySelector('.c' + k));
  const T = l === 'en' ? { zone: 'Zone 68%', ext: 'Extension', dec: '.' } : { zone: 'Zone 68 %', ext: 'Extension', dec: ',' };
  let pts = [], timer = null;
  /* théorème central limite : chaque point est la somme de 12 petits mouvements aléatoires uniformes (moyenne 0, variance 1) */
  const gauss = () => { let x = -6; for (let i = 0; i < 12; i++) x += Math.random(); return x; };
  function draw() {
    if (!s.clientWidth) return;
    const W = s.clientWidth, H = s.clientHeight, pad = 20, base = H - 34, top = 24;
    const X = z => pad + (z + 3.6) / 7.2 * (W - 2 * pad), Yc = z => base - Math.exp(-z * z / 2) * (base - top);
    const path = (a, b) => { let d = `M${X(a)},${base}`; for (let z = a; z <= b + 1e-9; z += 0.04) d += `L${X(z).toFixed(1)},${Yc(z).toFixed(1)}`; return d + `L${X(b)},${base}Z`; };
    const bins = {}, bw = 0.12;
    pts.forEach(z => { const k = Math.round(z / bw); bins[k] = (bins[k] || 0) + 1; });
    const mx = Math.max(1, ...Object.values(bins)), step = Math.min(3.4, (base - top - 8) / mx);
    const fill = {}; let dots = '';
    pts.forEach(z => { const k = Math.round(z / bw); fill[k] = (fill[k] || 0) + 1; const y = base - 3 - (fill[k] - 1) * step;
      dots += `<circle cx="${X(k * bw).toFixed(1)}" cy="${y.toFixed(1)}" r="1.6" fill="${Math.abs(z) <= 1 ? '#fff' : Math.abs(z) <= 2 ? '#D4BCF4' : Math.abs(z) <= 3 ? '#9446e0' : '#F3C4D3'}"/>`; });
    const sm = W < 520;
    const lab = (z, t) => `<text x="${X(z)}" y="${H - 12}" fill="#8a8d99" font-size="12" text-anchor="middle" font-family="Inter">${t}</text>`;
    s.innerHTML = `<path d="${path(-3, 3)}" fill="rgba(148,70,224,.10)"/><path d="${path(-2, 2)}" fill="rgba(148,70,224,.20)"/><path d="${path(-1, 1)}" fill="rgba(148,70,224,.45)"/>`
      + `<path d="${path(-3.6, 3.6).replace(/L[\d.]+,[\d.]+Z$/, '')}" fill="none" stroke="#D4BCF4" stroke-width="1.6"/>`
      + `<line x1="${pad}" x2="${W - pad}" y1="${base}" y2="${base}" stroke="#2a2e3e"/>`
      + [-3, -2, -1, 1, 2, 3].map(z => `<line x1="${X(z)}" x2="${X(z)}" y1="${base}" y2="${base + 5}" stroke="#8a8d99"/>`).join('')
      + (sm ? lab(-1, '-1σ') + lab(1, '+1σ') + lab(-3, '-3σ') + lab(3, '+3σ') : [-3, -2, -1, 1, 2, 3].map(z => lab(z, (z > 0 ? '+' : '') + z + 'σ')).join(''))
      + `<text x="${X(0)}" y="${Math.round(Yc(1) + (base - Yc(1)) * .5 + 5)}" fill="#fff" font-size="${sm ? 13 : 15}" font-weight="600" text-anchor="middle" font-family="Inter">${T.zone}</text>`
      + (sm ? '' : `<text x="${X(-1.5)}" y="${base - 12}" fill="#D4BCF4" font-size="12" text-anchor="middle" font-family="Inter">${T.ext}</text><text x="${X(1.5)}" y="${base - 12}" fill="#D4BCF4" font-size="12" text-anchor="middle" font-family="Inter">${T.ext}</text>`)
      + dots;
    const n = pts.length, pc = f => n ? (pts.filter(z => Math.abs(z) <= f).length / n * 100).toFixed(1).replace('.', T.dec) + (l === 'en' ? '%' : ' %') : '–';
    c.forEach((e, i) => { if (e) e.textContent = pc(i + 1); });
  }
  new ResizeObserver(draw).observe(s);
  const run = tu.querySelector('.run'), reset = tu.querySelector('.reset');
  run && run.addEventListener('click', () => {
    clearInterval(timer); pts = [];
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { for (let i = 0; i < 1000; i++) pts.push(gauss()); draw(); return; }
    timer = setInterval(() => { for (let i = 0; i < 25; i++) pts.push(gauss()); draw(); if (pts.length >= 1000) clearInterval(timer); }, 30);
  });
  reset && reset.addEventListener('click', () => { clearInterval(timer); pts = []; draw(); });
}

/* ----- tuto « Comment lire nos visuels ? » : un vrai visuel en grand, les explications posées directement dessus ----- */
const cta = document.querySelector('#p-vip .tuto-cta');
if (cta) {
  /* positions en % de l'image (1920 × 1080) : [cible x, cible y, boîte x, boîte y, largeur de boîte en %] */
  const SPOTS = [
    ['title', 33.6, 6.2, 3.5, 16.5, 22],
    ['zone', 30, 57.8, 6, 71, 22],
    ['ext', 40, 61, 30.5, 71, 21],
    ['lim', 58, 63.3, 54, 71, 20],
    ['curve', 83.6, 57.8, 75.5, 14.5, 21.5],
    ['pills', 94.9, 51.4, 75.5, 33, 21.5],
    ['amp', 85.5, 91.5, 76.5, 70.5, 21]
  ];
  const TX = {
    fr: {
      head: 'Lire un visuel Pleroma', sub: 'Exemple réel : S&P500 (ES1), unité de temps 5 minutes, zone terminée.',
      close: 'Fermer le tuto', open: ['Voir le tuto', 'Ranger le tuto'],
      title: ['Le sens et l’actif', '« Bullish Zone » : une réaction à la hausse est la plus probable dans la zone. « Bearish Zone » : à la baisse. Puis l’actif et l’unité de temps des bougies.'],
      zone: ['La zone · 68 %', 'Le cœur de la distribution (±1σ). C’est là que la réaction du prix est la plus probable.'],
      ext: ['L’extension · 95 %', 'La bande plus sombre, entre les tirets (±2σ). Le prix peut déborder jusqu’ici sans sortir du scénario.'],
      lim: ['La limite · 99,7 %', 'La fine ligne pointillée (±3σ). Au-delà, le prix sort du cadre statistique de la zone.'],
      curve: ['La distribution', 'La courbe en cloche montre comment se répartissent les réactions : 68 % dans la zone, de moins en moins vers les bords.'],
      pills: ['Les niveaux de prix', 'Pastilles pleines : bords de la zone. Tirets : extension. Pointillés : limite.'],
      amp: ['L’amplitude max', 'Sur une zone terminée : le plus grand écart atteint par le prix depuis la zone, mesuré en ticks.'],
      ampL: 'ticks d’amplitude max'
    },
    en: {
      head: 'Reading a Pleroma chart', sub: 'Real example: S&P500 (ES1), 5-minute timeframe, closed zone.',
      close: 'Close the guide', open: ['Open the guide', 'Close the guide'],
      title: ['Direction and asset', '“Bullish Zone”: an upward reaction is most likely in the zone. “Bearish Zone”: a downward one. Then the asset and the candle timeframe.'],
      zone: ['The zone · 68%', 'The core of the distribution (±1σ). This is where a price reaction is most likely.'],
      ext: ['The extension · 95%', 'The darker band between the dashes (±2σ). Price can spill into it without leaving the scenario.'],
      lim: ['The limit · 99.7%', 'The thin dotted line (±3σ). Beyond it, price leaves the zone’s statistical frame.'],
      curve: ['The distribution', 'The bell curve shows how reactions are spread: 68% in the zone, fewer and fewer towards the edges.'],
      pills: ['Price levels', 'Solid tags: zone edges. Dashed: extension. Dotted: limit.'],
      amp: ['Maximum range', 'On a closed zone: the largest distance price travelled from the zone, measured in ticks.'],
      ampL: 'max ticks range'
    }
  };
  const lang = () => (document.documentElement.lang === 'en' ? 'en' : 'fr');
  const T = () => TX[lang()];
  const go = cta.querySelector('.go');
  if (go) [...go.childNodes].forEach(n => { if (n.nodeType === 3) n.remove(); });
  const st = document.createElement('style');
  st.textContent = `
.tt-ov{position:fixed;inset:0;z-index:2147483000;background:#05060a;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:14px 16px 20px}
.tt-top{display:flex;align-items:flex-start;justify-content:space-between;gap:16px;max-width:1880px;margin:0 auto 12px}
.tt-top h3{font:300 clamp(20px,2vw,30px)/1.2 var(--display);margin:0}.tt-top p{color:var(--muted);font-size:14px;margin:4px 0 0}
.tt-x{flex:none;width:44px;height:44px;border-radius:12px;border:1px solid var(--line2);background:var(--bg2);color:var(--text);font-size:24px;cursor:pointer}
.tt-x:hover{border-color:var(--violet-2)}
.tt-w{position:relative;max-width:1880px;width:min(100%,calc((100vh - 118px) * 1.7778));width:min(100%,calc((100dvh - 118px) * 1.7778));margin:0 auto;container-type:inline-size;border:1px solid rgba(148,70,224,.5);border-radius:12px;overflow:hidden;box-shadow:0 30px 80px -30px rgba(148,70,224,.5)}
.tt-w img{display:block;width:100%;height:auto;background:#07040F;aspect-ratio:16/9}
.tt-svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.tt-svg line{stroke:#7CFFA0;stroke-width:.12;stroke-dasharray:.5 .35}
.tt-svg circle{fill:#7CFFA0}.tt-svg circle.r{fill:none;stroke:#7CFFA0;stroke-width:.12}
.tt-b{position:absolute;background:rgba(8,6,16,.9);border:1px solid rgba(124,255,160,.55);border-radius:.6cqw;padding:.7cqw .85cqw;box-shadow:0 .6cqw 2cqw rgba(0,0,0,.6)}
.tt-b b{display:flex;align-items:center;gap:.5cqw;font:600 1.08cqw/1.25 var(--sans);color:#fff;margin-bottom:.3cqw}
.tt-b b i{font-style:normal;display:inline-grid;place-items:center;width:1.45cqw;height:1.45cqw;border-radius:50%;background:#7CFFA0;color:#06140b;font-size:.85cqw;flex:none}
.tt-b span{display:block;font:400 .9cqw/1.45 var(--sans);color:#cfd2dc}
.tt-amp{position:absolute;right:1.6cqw;bottom:1.2cqw;display:flex;align-items:baseline;gap:.8cqw;pointer-events:none}
.tt-amp b{font:300 4.6cqw/1 var(--display);color:#7CFFA0;text-shadow:0 0 2cqw rgba(124,255,160,.35)}
.tt-amp span{font-size:1.25cqw;color:#cfd2dc}
.tt-pin{display:none;position:absolute;width:26px;height:26px;margin:-13px 0 0 -13px;border-radius:50%;background:#7CFFA0;color:#06140b;font:700 13px var(--sans);border:0;box-shadow:0 0 0 4px rgba(124,255,160,.25);cursor:pointer}
.tt-list{display:none;max-width:1880px;margin:14px auto 0;padding:0;list-style:none;gap:10px}
.tt-list li{border:1px solid var(--line2);border-radius:12px;padding:12px 14px;background:var(--bg2)}
.tt-list li.on{border-color:#7CFFA0}
.tt-list b{display:flex;gap:10px;align-items:center;font-weight:600;margin-bottom:4px}.tt-list b i{font-style:normal;display:inline-grid;place-items:center;width:22px;height:22px;border-radius:50%;background:#7CFFA0;color:#06140b;font-size:12px}
.tt-list span{color:var(--muted);font-size:14px;line-height:1.55}
@container (max-width:1100px){.tt-b,.tt-svg line{display:none}.tt-pin{display:block}}
.tt-w.sm~.tt-list{display:grid}
.tuto-cta .go::after{content:"";display:inline-block;width:7px;height:7px;border-right:2px solid currentColor;border-top:2px solid currentColor;transform:rotate(45deg);margin:0 0 0 4px}`;
  document.head.appendChild(st);
  const E = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
  const loadImg = l => Promise.resolve('tuto-exemple-' + l + '.webp?v=1');   /* vrai visuel S&P500, FR ou EN */
  let ov = null;
  const close = () => { if (!ov) return; ov.remove(); ov = null; document.documentElement.style.overflow = ''; document.removeEventListener('keydown', esc); cta.focus(); };
  const esc = e => { if (e.key === 'Escape') close(); };
  async function open() {
    if (ov) return;
    const t = T(), l = lang();
    ov = E('div', 'tt-ov'); ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-label', t.head);
    const top = E('div', 'tt-top'), h = E('div'); h.append(E('h3', '', t.head), E('p', '', t.sub));
    const x = E('button', 'tt-x', '×'); x.type = 'button'; x.setAttribute('aria-label', t.close); x.addEventListener('click', close);
    top.append(h, x); ov.appendChild(top);
    const w = E('div', 'tt-w'), img = E('img'); img.alt = t.sub; w.appendChild(img);
    const NS = 'http://www.w3.org/2000/svg', svg = document.createElementNS(NS, 'svg'); svg.setAttribute('class', 'tt-svg'); svg.setAttribute('viewBox', '0 0 100 56.25'); svg.setAttribute('preserveAspectRatio', 'none'); w.appendChild(svg);
    const list = E('ol', 'tt-list');
    SPOTS.forEach(([k, tx, ty, bx, by, bw], i) => {
      const [hd, body] = t[k], n = i + 1;
      /* boîte posée sur le graphique, reliée à l'élément par un trait */
      const b = E('div', 'tt-b'); b.style.left = bx + '%'; b.style.top = by + '%'; b.style.width = bw + '%';
      const bb = E('b'); bb.append(E('i', '', String(n)), document.createTextNode(hd)); b.append(bb, E('span', '', body)); w.appendChild(b);
      const Y = v => v * 0.5625, cx = Math.min(Math.max(tx, bx), bx + bw), cy = by > ty ? by : by + 8;
      const ln = document.createElementNS(NS, 'line'); ln.setAttribute('x1', cx); ln.setAttribute('y1', Y(cy)); ln.setAttribute('x2', tx); ln.setAttribute('y2', Y(ty)); svg.appendChild(ln);
      const c1 = document.createElementNS(NS, 'circle'); c1.setAttribute('cx', tx); c1.setAttribute('cy', Y(ty)); c1.setAttribute('r', '.45'); svg.appendChild(c1);
      const c2 = document.createElementNS(NS, 'circle'); c2.setAttribute('class', 'r'); c2.setAttribute('cx', tx); c2.setAttribute('cy', Y(ty)); c2.setAttribute('r', '.75'); svg.appendChild(c2);
      /* petit écran : pastilles numérotées sur le graphique, explications juste dessous */
      const p = E('button', 'tt-pin', String(n)); p.type = 'button'; p.style.left = tx + '%'; p.style.top = ty + '%'; p.setAttribute('aria-label', hd);
      const li = E('li'); const lb = E('b'); lb.append(E('i', '', String(n)), document.createTextNode(hd)); li.append(lb, E('span', '', body)); list.appendChild(li);
      p.addEventListener('click', () => { list.querySelectorAll('li').forEach(z => z.classList.toggle('on', z === li)); li.scrollIntoView({behavior: 'smooth', block: 'nearest'}); });
      w.appendChild(p);
    });
    const amp = E('div', 'tt-amp'); amp.append(E('b', '', '389'), E('span', '', t.ampL)); w.appendChild(amp);
    ov.append(w, list);
    /* image trop petite pour écrire dessus : pastilles numérotées + explications dessous */
    const fit = () => w.classList.toggle('sm', w.clientWidth <= 1100); if (window.ResizeObserver) new ResizeObserver(fit).observe(w); setTimeout(fit, 0);
    ov.addEventListener('click', e => { if (e.target === ov) close(); });
    document.body.appendChild(ov); document.documentElement.style.overflow = 'hidden'; document.addEventListener('keydown', esc); x.focus();
    img.src = await loadImg(l);
  }
  cta.setAttribute('role', 'button');
  cta.addEventListener('click', e => { e.preventDefault(); open(); });
  /* ancien lien direct vers le tuto (#tuto) : espace membre + tuto ouvert */
  const old = () => { if (location.hash === '#tuto') { history.replaceState(null, '', location.pathname + location.search + '#vip'); window.dispatchEvent(new HashChangeEvent('hashchange')); open(); } };
  window.addEventListener('hashchange', old); old();
}
}

/* ----- page Statistiques : deux onglets, Théorie (par défaut) et Statistiques ----- */
{
  const sp = document.getElementById('p-stats'), w = sp && sp.querySelector('.wrap');
  if (w) {
    const TT = {fr: [['Théorie', 'La distribution normale et nos zones'], ['Statistiques', 'Les chiffres de nos zones']],
                en: [['Theory', 'The normal distribution and our zones'], ['Statistics', 'The numbers behind our zones']]};
    const st = document.createElement('style');
    st.textContent = `#p-stats .st-tabs{display:flex;gap:12px;flex-wrap:wrap;margin:6px -28px 34px;padding:10px 28px;position:sticky;top:68px;z-index:40;background:rgba(10,11,16,.9);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border-bottom:1px solid transparent;transition:border-color .2s}
#p-stats .st-tabs.stuck{border-bottom-color:var(--line)}
#p-stats .st-tabs.stuck button{padding:9px 16px;min-width:0}
#p-stats .st-tabs.stuck button small{display:none}
#p-stats .st-sent{height:0}
#p-stats .st-tabs button{display:flex;flex-direction:column;align-items:flex-start;gap:3px;min-width:220px;padding:12px 18px;border-radius:12px;border:1px solid var(--line2);background:var(--bg2);color:var(--text);font:600 16px Inter,sans-serif;cursor:pointer;text-align:left;transition:border-color .2s,background .2s,box-shadow .2s}
#p-stats .st-tabs button small{font-weight:400;font-size:13.5px;color:var(--muted)}
#p-stats .st-tabs button:hover{border-color:rgba(148,70,224,.6)}
#p-stats .st-tabs button.on{border-color:var(--violet);background:rgba(148,70,224,.16);box-shadow:0 0 0 1px rgba(148,70,224,.45),0 10px 30px -14px rgba(148,70,224,.7)}
#p-stats .st-tabs button.on small{color:#c9b3ec}
#p-stats[data-st="theo"] .st-num,#p-stats[data-st="num"] .st-theo{display:none!important}
@media(max-width:520px){#p-stats .st-tabs{margin-left:-18px;margin-right:-18px;padding-left:18px;padding-right:18px}}
@media(max-width:560px){#p-stats .st-tabs{gap:8px;padding-top:8px;padding-bottom:8px}#p-stats .st-tabs button{flex:1;min-width:0}#p-stats .st-tabs.stuck button{align-items:center;padding:10px 8px;font-size:15px}}`;
    document.head.appendChild(st);
    /* Théorie = tout jusqu'à « Les chiffres » ; Statistiques = à partir de « Les chiffres » */
    w.querySelectorAll(':scope > .tu').forEach(e => e.classList.add('st-theo'));
    const head = w.querySelector(':scope > .head');
    for (let e = head; e; e = e.nextElementSibling) { if (e.classList.contains('next2') || e.classList.contains('more')) break; e.classList.add('st-num'); }
    const bar = document.createElement('div'); bar.className = 'st-tabs'; bar.setAttribute('role', 'tablist');
    const top = w.querySelector(':scope > .stats-top'); const sent = document.createElement('div'); sent.className = 'st-sent'; (top || w.firstElementChild).after(sent); sent.after(bar);
    const navH = () => { const n = document.querySelector('nav'); return n ? n.getBoundingClientRect().height : 68; };
    const stuck = () => bar.classList.toggle('stuck', sp.classList.contains('on') && sent.getBoundingClientRect().top < navH() - 1);
    window.addEventListener('scroll', stuck, {passive: true}); window.addEventListener('resize', stuck);
    const btns = ['theo', 'num'].map(k => { const b = document.createElement('button'); b.type = 'button'; b.dataset.k = k; b.setAttribute('role', 'tab'); b.addEventListener('click', () => set(k, true)); bar.appendChild(b); return b; });
    const label = () => { const l = document.documentElement.lang === 'en' ? 'en' : 'fr'; btns.forEach((b, i) => { b.innerHTML = ''; b.append(TT[l][i][0]); const s = document.createElement('small'); s.textContent = TT[l][i][1]; b.appendChild(s); }); };
    function set(k, user) {
      sp.dataset.st = k; btns.forEach(b => { const on = b.dataset.k === k; b.classList.toggle('on', on); b.setAttribute('aria-selected', on); });
      if (user) { window.dispatchEvent(new Event('resize')); const y = sent.getBoundingClientRect().top + window.scrollY - navH(); if (window.scrollY > y) window.scrollTo({top: y}); stuck(); }
    }
    label(); set('theo');
    window.addEventListener('hashchange', () => { if (location.hash === '#stats') set('theo'); });
    document.querySelectorAll('.lang button').forEach(b => b.addEventListener('click', () => setTimeout(label, 0)));
  }
}

/* ----- tuto : retour à l'écran « En cours / Historique » des analyses techniques ----- */
{
  const page = document.getElementById('p-tuto');
  if (page) {
  const goTA = e => {
    e.preventDefault(); location.hash = '#vip';
    let n = 0; const t = setInterval(() => { const c = [...document.querySelectorAll('#mHub a')].find(x => /Analyses techniques|Technical analyses/i.test(x.textContent));
      if (c) { clearInterval(t); c.click(); } else if (++n > 40) clearInterval(t); }, 50);
  };
  page.querySelectorAll('.tuto-back').forEach(a => a.addEventListener('click', goTA));
  /* même bouton, en violet, en bas du tuto */
  const w = page.querySelector('.wrap');
  if (w) { const d = document.createElement('div'); d.style.marginTop = '40px';
    const b = document.createElement('a'); b.href = '#vip'; b.className = 'btn primary tuto-back';
    b.innerHTML = '<span data-l="fr">← Retour aux analyses techniques</span><span data-l="en">← Back to technical analyses</span>';
    b.addEventListener('click', goTA); d.appendChild(b); w.appendChild(d); }
}
}
