/* ========= Tuto : lire un visuel Pleroma ========= */
{
const PINS = {
fr:[
  [75.9, 5.6, 'Actif et unité de temps', 'Le marché analysé et l’unité de temps des bougies (ici GBP/USD en 15 minutes).'],
  [21.5, 44.4, 'Zone, sens et objectif', 'Le numéro de la zone, BUY ou SELL, et la cible en ticks à viser depuis votre entrée.'],
  [38.8, 48.3, 'La zone : 68 %', 'Le cœur de la distribution (±1σ). C’est là que la réaction est la plus probable.'],
  [47.5, 41.5, 'L’extension : 95 %', 'Bande plus sombre entre les tirets (±2σ). Le prix peut déborder ici sans casser le scénario.'],
  [35, 34.8, 'La limite : 99,7 %', 'Fine ligne pointillée (±3σ). Au-delà, la zone est invalidée.'],
  [83.4, 38.3, 'La courbe en cloche', 'Elle montre où se concentrent les réactions : 68 % dans la zone, de moins en moins vers les bords.'],
  [96, 48.3, 'Les prix exacts', 'Pastilles pleines : bords de la zone. Pastilles en pointillés : bords de l’extension.']
],
en:[
  [75.9, 5.6, 'Asset and timeframe', 'The market analysed and the candle timeframe (here GBP/USD on 15 minutes).'],
  [21.5, 44.4, 'Zone, direction and target', 'The zone number, BUY or SELL, and the target in ticks from your entry.'],
  [38.8, 48.3, 'The zone: 68%', 'The core of the distribution (±1σ). This is where a reaction is most likely.'],
  [47.5, 41.5, 'The extension: 95%', 'Darker band between the dashes (±2σ). Price can overshoot here without breaking the scenario.'],
  [35, 34.8, 'The limit: 99.7%', 'Thin dotted line (±3σ). Beyond it, the zone is invalidated.'],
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
      + `<text x="${X(0)}" y="${Yc(0) + 40}" fill="#fff" font-size="${sm ? 13 : 15}" font-weight="600" text-anchor="middle" font-family="Inter">${T.zone}</text>`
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

/* ----- navigation vers la page du tuto ----- */
function showTuto() {
  if (location.hash !== '#tuto' || !page) return;
  document.querySelectorAll('.page').forEach(p => p.classList.toggle('on', p.id === 'p-tuto'));
  document.querySelectorAll('a[data-page]').forEach(a => a.classList.toggle('on', a.dataset.page === 'vip'));
  window.scrollTo(0, 0);
}
window.addEventListener('hashchange', showTuto);
showTuto();
}
