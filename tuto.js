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

/* ----- le tuto s'ouvre sur place, sous le bandeau « Comment lire nos visuels ? » (comme le tuto iPhone / iPad des notifications) ----- */
const cta = document.querySelector('#p-vip .tuto-cta');
if (cta && page) {
  const box = document.createElement('div'); box.className = 'tuto-inline'; box.id = 'tutoInline'; box.hidden = true;
  page.querySelectorAll('.tu').forEach(t => box.appendChild(t));   /* le contenu (et ses animations) passe dans l'espace membre */
  cta.after(box);
  cta.setAttribute('role', 'button'); cta.setAttribute('aria-controls', 'tutoInline'); cta.setAttribute('aria-expanded', 'false');
  const lbl = {fr: ['Voir le tuto', 'Ranger le tuto'], en: ['Open the guide', 'Close the guide']};
  const go = cta.querySelector('.go');
  if (go) [...go.childNodes].forEach(n => { if (n.nodeType === 3) n.remove(); });   /* la flèche devient un chevron qui tourne */
  const setLbl = () => { if (!go) return; const o = !box.hidden; go.querySelectorAll('[data-l]').forEach(s => { s.textContent = lbl[s.dataset.l][o ? 1 : 0]; }); };
  const toggle = open => {
    box.hidden = !open; cta.setAttribute('aria-expanded', open ? 'true' : 'false'); cta.classList.toggle('open', open); setLbl();
    if (open) box.scrollIntoView({behavior: 'smooth', block: 'nearest'});
  };
  cta.addEventListener('click', e => { e.preventDefault(); toggle(box.hidden); });
  const st = document.createElement('style');
  st.textContent = '.tuto-inline{margin:-14px 0 30px;padding:22px;border:1px solid rgba(148,70,224,.4);border-top:0;border-radius:0 0 14px 14px;background:rgba(148,70,224,.04)}'
    + '.tuto-cta.open{border-bottom-left-radius:0;border-bottom-right-radius:0}'
    + '.tuto-cta .go::after{content:"";display:inline-block;width:7px;height:7px;border-right:2px solid currentColor;border-bottom:2px solid currentColor;transform:rotate(45deg);margin:-3px 0 0 4px;transition:transform .2s}'
    + '.tuto-cta.open .go::after{transform:rotate(-135deg);margin-top:3px}'
    + '#p-vip.ta-choice .tuto-inline,#p-vip.hub .tuto-inline,#p-vip.gx .tuto-inline,#p-vip.mc .tuto-inline,#p-vip.ro .tuto-inline,#p-vip.nt .tuto-inline{display:none!important}'
    + '@media (max-width:640px){.tuto-inline{padding:16px 12px}}';
  document.head.appendChild(st);
  /* ancien lien direct vers le tuto (#tuto) : on ouvre l'espace membre avec le tuto déplié */
  const old = () => { if (location.hash === '#tuto') { history.replaceState(null, '', location.pathname + location.search + '#vip'); window.dispatchEvent(new HashChangeEvent('hashchange')); toggle(true); } };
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
