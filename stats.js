/* ========= Statistiques : amplitudes (moyenne par actif + simulation gaussienne) =========
   Script autonome : lecture publique des amplitudes des analyses terminées (Supabase, clé publique). */
{
const SB_URL = 'https://sqmwcbydxiacabnasmws.supabase.co';
const SB_KEY = 'sb_publishable_ho8qvRNoJVnqQBcJyyGc1A_jNovTx-y';
const VT = {fr:{"amp.t1": "Amplitude par actif", "amp.s1": "Chaque point est une analyse terminée, placé selon l’amplitude maximale atteinte après la zone, en ticks. La bande couvre la moitié centrale des zones, le trait vert marque la médiane.", "amp.mean": "moyenne", "amp.med": "Médiane", "amp.p80": "8 zones sur 10 ≥", "amp.max": "Record", "amp.cnt": "Analyses", "amp.c.idx": "Indices", "amp.c.fx": "Forex", "amp.c.met": "Métaux", "amp.c.nrg": "Énergie", "amp.none": "Pas encore de données pour cette catégorie.", "amp.n": "{n} analyses", "amp.n1": "1 analyse", "amp.avg": "Amplitude moyenne", "amp.unit": "ticks", "sim.t": "Simulation : distribution des amplitudes", "sim.s": "Une simulation prudente, basée sur nos amplitudes réelles diminuées de 20 %.", "sim.cut": "Décote de prudence : −20 %", "sim.mu0": "Moyenne réelle ({n} zones)", "sim.exp": "Chaque analyse terminée a une amplitude maximale : le plus grand mouvement du prix, en ticks, après la réaction sur la zone. Par prudence, nous appliquons une décote de 20 % à toutes les amplitudes réelles de l’actif choisi : l’objectif n’est pas de viser plus haut que nos résultats, mais plutôt en dessous. À partir de ces amplitudes réduites, on calcule l’amplitude moyenne (μ) et sa dispersion, l’écart-type (σ), puis on tire 1 000 zones fictives selon une distribution normale. Choisissez un objectif en ticks : vous voyez la part des zones qui l’auraient atteint, selon la théorie et selon la simulation.", "sim.asset": "Actif", "sim.target": "Objectif", "sim.run": "Simuler 1 000 zones", "sim.again": "Relancer la simulation", "sim.mu": "Moyenne retenue (μ, −20 %)", "sim.sd": "Écart-type retenu (σ, −20 %)", "sim.real": "Amplitudes réelles", "sim.th": "Probabilité théorique", "sim.sim": "Résultat de la simulation", "sim.reach": "d’atteindre au moins {x} ticks", "sim.few": "Il faut au moins 3 amplitudes enregistrées sur un actif pour lancer la simulation.", "sim.none": "Les données arrivent : les amplitudes des analyses terminées s’afficheront ici dès qu’elles seront renseignées.", "sim.bars": "Zones simulées", "sim.curve": "Loi normale", "st.lead": "Activité, couverture des marchés et distribution des amplitudes, calculées sur l’ensemble des zones publiées.", "cnt.l": "Analyses partagées", "cnt.d": "Depuis le 01/11/2026", "as.l": "Marchés suivis", "as.u": "actifs", "cnt.w": "Par mois", "cnt.wk": "{d} : {n}", "as.n": "{n}", "as.c": "Analyses par actif", "sim.warn": "Simulation statistique à but pédagogique : elle ne garantit en rien les résultats futurs."},
en:{"amp.t1": "Range by asset", "amp.s1": "Each dot is a closed analysis, placed at the maximum range reached after the zone, in ticks. The band covers the middle half of the zones, the green mark shows the median.", "amp.mean": "average", "amp.med": "Median", "amp.p80": "8 in 10 zones ≥", "amp.max": "Max", "amp.cnt": "Analyses", "amp.c.idx": "Indices", "amp.c.fx": "Forex", "amp.c.met": "Metals", "amp.c.nrg": "Energy", "amp.none": "No data for this category yet.", "amp.n": "{n} analyses", "amp.n1": "1 analysis", "amp.avg": "Average range", "amp.unit": "ticks", "sim.t": "Simulation: range distribution", "sim.s": "A cautious simulation, based on our real ranges reduced by 20%.", "sim.cut": "Safety discount: −20%", "sim.mu0": "Real average ({n} zones)", "sim.exp": "Each closed analysis has a maximum range: the largest price move, in ticks, after the reaction at the zone. To stay cautious, we apply a 20% discount to every real range of the chosen asset: the aim is not to target higher than our results, but rather below them. From these reduced ranges we compute the average range (μ) and its spread, the standard deviation (σ), then draw 1,000 simulated zones from a normal distribution. Pick a target in ticks to see the share of zones that would have reached it, in theory and in the simulation.", "sim.asset": "Asset", "sim.target": "Target", "sim.run": "Simulate 1,000 zones", "sim.again": "Run again", "sim.mu": "Average used (μ, −20%)", "sim.sd": "Std. deviation used (σ, −20%)", "sim.real": "Real ranges", "sim.th": "Theoretical probability", "sim.sim": "Simulation result", "sim.reach": "of reaching at least {x} ticks", "sim.few": "At least 3 recorded ranges on an asset are needed to run the simulation.", "sim.none": "Data is on its way: ranges from closed analyses will appear here as soon as they are recorded.", "sim.bars": "Simulated zones", "sim.curve": "Normal distribution", "st.lead": "Activity, market coverage and range distribution, computed across every published zone.", "cnt.l": "Analyses shared", "cnt.d": "Since 11/01/2026", "as.l": "Markets covered", "as.u": "assets", "cnt.w": "Per month", "cnt.wk": "{d}: {n}", "as.n": "{n}", "as.c": "Analyses per asset", "sim.warn": "Statistical simulation for educational purposes only: it does not guarantee future results."}};
VT.fr['vip.loading'] = 'Chargement…'; VT.en['vip.loading'] = 'Loading…';
/* titre de la page (géré par app.js) */
if(typeof I18N !== 'undefined'){ I18N.fr['stats.title'] = 'Les chiffres'; I18N.en['stats.title'] = 'The numbers'; if(typeof apply === 'function') apply(); }
const L = () => (document.documentElement.lang === 'en' ? 'en' : 'fr');
const V = k => VT[L()][k];
const $ = s => document.querySelector(s);
function vEl(tag, cls, text){ const e=document.createElement(tag); if(cls) e.className=cls; if(text!=null) e.textContent=text; return e; }
const ASSETS = [
  ['NQ1', /\bM?NQ1?!?(?![A-Za-z0-9])/, /nasdaq/i, 'Nasdaq', 'Nasdaq'],
  ['ES1', /\bM?ES1?!?(?![A-Za-z0-9])/, /s&p ?500/i, 'S&P 500', 'S&P 500'],
  ['GC1', /\bM?GC1?!?(?![A-Za-z0-9])/, /\bgold\b|xau/i, 'Gold', 'Gold'],
  ['CL1', /\bM?CL1?!?(?![A-Za-z0-9])/, /crude|p[ée]trole|\bwti\b/i, 'Pétrole', 'Crude Oil'],
  ['6E1', /\bM?6E1?!?(?![A-Za-z0-9])/, /euro fx|eur\/?usd/i, 'EUR/USD', 'EUR/USD'],
  ['6B1', /\bM?6B1?!?(?![A-Za-z0-9])/, /british pound|livre sterling|gbp\/?usd/i, 'GBP/USD', 'GBP/USD']
];
const assetOf = a => { const t = [a.title, a.asset].filter(Boolean).join(' '); const m = ASSETS.find(([,c]) => c.test(t)) || ASSETS.find(([,,n]) => n.test(t)); return m ? m[0] : null; };
{ const st = document.createElement('style'); st.textContent = `.charts.one{grid-template-columns:1fr}
#p-stats .charts:not(.one){display:none}
.statgrid.two{grid-template-columns:repeat(2,1fr)}
#tCount,#tAssets,#ampPanel,#simPanel{border-color:rgba(148,70,224,.85);box-shadow:0 0 0 1px rgba(148,70,224,.4),0 10px 40px -12px rgba(148,70,224,.6)}
.st2{display:flex;gap:22px;align-items:stretch;height:100%}
.st2 .lft{flex:0 0 auto;display:flex;flex-direction:column;min-width:150px}
.st2 .lft .mid{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:8px 0 4px}
.st2 .lft .v{margin:0}
.st2 .lft .d{margin-top:6px}
.st2 .v small{font-size:.42em;color:var(--muted);margin-left:6px;letter-spacing:0}
.st2 .rgt{flex:1;min-width:0;border-left:1px solid var(--line);padding-left:22px;display:flex;flex-direction:column;justify-content:center}
.st2 .cap{font:11.5px var(--sans);color:var(--dim);margin-bottom:8px}
.wk{display:flex;align-items:flex-end;gap:14px;height:74px}
.wk div{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;height:100%;min-width:0}
.wk i{display:block;width:100%;max-width:64px;border-radius:3px 3px 1px 1px;background:rgba(148,70,224,.55);min-height:2px}
.wk div:last-child i{background:#b07cf0}
.wk b{font:500 11px var(--sans);color:var(--muted);margin-bottom:3px}
.wk span{font:10.5px var(--sans);color:var(--dim);margin-top:5px;white-space:nowrap}
.chips{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.chips div{border:1px solid var(--line);border-radius:8px;padding:8px 10px;background:var(--bg);min-width:0}
.chips b{display:block;font:400 13.5px var(--sans);color:var(--text);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.chips span{display:flex;justify-content:space-between;gap:6px;font:11px var(--sans);color:var(--dim);margin-top:2px}
.chips span em{font:500 12px var(--sans);font-style:normal;color:var(--violet-2)}
@media (max-width:1000px){.statgrid.two{grid-template-columns:1fr}}
@media (max-width:520px){.st2{flex-direction:column;gap:14px}.st2 .rgt{border-left:0;padding-left:0;border-top:1px solid var(--line);padding-top:14px}.chips{grid-template-columns:1fr 1fr}}
.amp-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}
.amp-card{border:1px solid var(--line);border-radius:10px;background:var(--bg);padding:14px 14px 10px}
.amp-card .hd{display:flex;align-items:baseline;justify-content:space-between;gap:8px;margin-bottom:2px}
.amp-card h4{font:400 14.5px var(--sans);color:var(--text);margin:0}
.amp-card .mv{font:500 15px var(--mono);color:#7CFFA0;white-space:nowrap}
.amp-card .mt{font:12px var(--sans);color:var(--dim);margin-bottom:8px}
.amp-card .strip{display:block;width:100%;height:auto;overflow:visible}
.amp-card .strip text{font:10.5px var(--sans);fill:#8a8d99}
.amp-card .strip circle{transition:r .15s}
.amp-card .strip circle:hover{r:6}
.amp-card .amp-empty{height:78px}
.amp-card .ks{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:10px;border-top:1px solid var(--line);padding-top:12px}
.amp-card .ks small{display:block;font:12px var(--sans);color:var(--muted);line-height:1.3;margin-bottom:5px}
.amp-card .ks b{font:400 19px var(--display);color:var(--text);white-space:nowrap}
.amp-card .ks b span{font-size:13px;color:var(--muted);margin-left:3px}
.amp-card .ks div:first-child b{color:#7CFFA0}
@media (max-width:1000px){.amp-grid{grid-template-columns:1fr 1fr}}
@media (max-width:620px){.amp-grid{grid-template-columns:1fr}}
.amp-tabs{display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin:0 0 18px}
.amp-tabs button{border:1px solid var(--line2);background:none;color:var(--muted);padding:6px 14px;border-radius:8px;font:13px var(--sans);cursor:pointer;min-height:34px;display:inline-flex;align-items:center;gap:8px}
.amp-tabs button b{font:500 12px var(--sans);color:var(--violet-2)}
.amp-tabs button.on{border-color:var(--violet);color:var(--text);background:var(--violet-soft)}
.amp-tabs button.zero{opacity:.5}
.amp-empty{height:100%;display:grid;place-items:center;text-align:center;color:var(--dim);font-size:13.5px;border:1px dashed var(--line2);border-radius:10px;padding:20px}
.amp-leg{display:flex;flex-wrap:wrap;gap:8px 22px;margin-top:16px;font-size:12.5px;color:var(--dim)}
.amp-leg b{color:var(--text);font-weight:500}
.sim-exp{color:var(--muted);font-size:14px;line-height:1.65;margin:-6px 0 20px;max-width:90ch}
.sim-ctl{display:flex;flex-wrap:wrap;align-items:center;gap:14px 26px;margin-bottom:18px}
.sim-ctl .amp-tabs{margin:0}
.sim-tg{display:flex;align-items:center;gap:12px;flex:1 1 260px}
.sim-tg input{flex:1;accent-color:#9446e0}
.sim-tg b{font:400 18px var(--display);color:#7CFFA0;min-width:96px;text-align:right}
.sim-run{min-height:40px}
.sim-kpi{display:grid;grid-template-columns:repeat(5,1fr);gap:10px;margin-bottom:18px}
.sim-kpi div{border:1px solid var(--line);border-radius:10px;padding:12px 14px;background:var(--bg)}
.sim-kpi small{display:block;font-size:11.5px;color:var(--dim);line-height:1.4;margin-bottom:6px}
.sim-kpi b{font:400 20px var(--display);color:var(--text)}
.sim-kpi div:nth-child(4) b,.sim-kpi div:nth-child(5) b{color:#7CFFA0}
.sim-kpi div.real{border-style:dashed}.sim-kpi div.real b{color:var(--muted)}
.sim-cut{display:inline-block;margin-left:10px;vertical-align:middle;font:600 12px Inter,sans-serif;color:#F5C27A;border:1px solid rgba(245,194,122,.45);background:rgba(245,194,122,.1);border-radius:999px;padding:4px 10px}
.sim-warn{margin-top:14px;font-size:11.5px;font-style:italic;color:var(--muted);opacity:.75}
@media (max-width:900px){.sim-kpi{grid-template-columns:1fr 1fr}.sim-kpi div:nth-child(5){grid-column:1/-1}}
`; document.head.appendChild(st); }
/* ===================== Statistiques : amplitudes (moyenne par actif + simulation gaussienne) ===================== */
const ampPanel = $('#ampPanel'), simPanel = $('#simPanel');
let ampRows = null, ampLoading = false, simAsset = null, simTarget = null, simData = null, simChart = null;
const aName = k => { const a = ASSETS.find(x=>x[0]===k); return a ? (L()==='en' ? a[4] : a[3]) + ' (' + k + ')' : k; };
const fmtN = (v, d=1) => (Math.round(v*Math.pow(10,d))/Math.pow(10,d)).toLocaleString(L()==='en'?'en-US':'fr-FR');
function ampByAsset(){
  const m = {};
  (ampRows||[]).forEach(r=>{ const k = assetOf(r), v = +r.amplitude; if(!k || !isFinite(v)) return; (m[k] = m[k] || []).push(v); });
  return m;
}
/* Chargement rapide : requête directe (sans attendre la librairie), lancée dès l'ouverture du site,
   et dernière version gardée dans le navigateur pour un affichage instantané aux visites suivantes */
const AMP_KEY = 'pleroma-amp-v1';
try{ const c = JSON.parse(localStorage.getItem(AMP_KEY) || 'null'); if(Array.isArray(c)) ampRows = c; }catch(e){}
async function loadAmp(){
  if(ampLoading) return;
  ampLoading = true;
  try{
    const r = await fetch(SB_URL + '/rest/v1/analyses?select=title,asset,amplitude&status=eq.terminee&amplitude=not.is.null', {headers:{apikey:SB_KEY}});
    if(!r.ok) throw 0;
    const data = await r.json();
    const changed = JSON.stringify(data) !== JSON.stringify(ampRows);
    ampRows = data;
    try{ localStorage.setItem(AMP_KEY, JSON.stringify(data)); }catch(e){}
    if(changed && location.hash === '#stats') renderAmp();
  }catch(e){ if(!ampRows){ ampRows = []; if(location.hash === '#stats') renderAmp(); } }
  ampLoading = false;
}
const chartTheme = () => {
  if(!window.Chart) return null;
  Chart.defaults.color='#8a8d99'; Chart.defaults.font.family="'IBM Plex Mono', monospace"; Chart.defaults.font.size=11;
  return { grid:{color:'#1f2230',drawTicks:false}, border:{display:false},
    tip:{backgroundColor:'#171a24',borderColor:'#2a2e3e',borderWidth:1,padding:10,titleColor:'#e8e8ec',bodyColor:'#e8e8ec',displayColors:false} };
};
function renderAmp(){
  if(!ampPanel || !simPanel) return;
  if(simChart){ simChart.destroy(); simChart = null; }
  const by = ampByAsset();
  /* --- 1) une carte par actif : chaque analyse = un point, bande = moitié centrale, trait vert = médiane --- */
  ampPanel.textContent = '';
  ampPanel.append(vEl('h3','',V('amp.t1')), vEl('div','sub',V('amp.s1')));
  const grid = vEl('div','amp-grid'); ampPanel.appendChild(grid);
  const NS = 'http://www.w3.org/2000/svg', sv = (t, at) => { const e = document.createElementNS(NS, t); for(const k in at) e.setAttribute(k, at[k]); return e; };
  ['NQ1','ES1','GC1','CL1','6E1','6B1'].forEach(k=>{
    const card = vEl('div','amp-card'), xs = (by[k] || []).slice().sort((a,b)=>a-b);
    const hd = vEl('div','hd'); hd.appendChild(vEl('h4','',aName(k)));
    hd.appendChild(vEl('span','mt', xs.length ? (xs.length===1?V('amp.n1'):V('amp.n').replace('{n}',xs.length)) : ''));
    card.appendChild(hd); grid.appendChild(card);
    if(!ampRows){ card.appendChild(vEl('div','amp-empty',V('vip.loading'))); return; }
    if(!xs.length){ card.appendChild(vEl('div','amp-empty',V('amp.none'))); return; }
    const qt = p => { const i = (xs.length-1)*p, a = Math.floor(i), b = Math.ceil(i); return xs[a] + (xs[b]-xs[a])*(i-a); };
    const med = qt(.5), q1 = qt(.25), q3 = qt(.75), p20 = qt(.2), mx = xs[xs.length-1];
    /* échelle : de 0 à un maximum « rond » */
    const raw = mx / 4, p10 = Math.pow(10, Math.floor(Math.log10(raw || 1))), step = [1,2,2.5,5,10].map(f=>f*p10).find(v=>v>=raw) || 1, top = Math.ceil(mx/step)*step || 1;
    const W = 300, H = 78, L0 = 6, R0 = 6, X = v => L0 + (W-L0-R0) * v / top, Y0 = 30;
    const svg = sv('svg', {class:'strip', viewBox:`0 0 ${W} ${H}`});
    svg.appendChild(sv('line', {x1:L0, x2:W-R0, y1:Y0, y2:Y0, stroke:'#1f2230', 'stroke-width':1}));
    svg.appendChild(sv('rect', {x:X(q1), y:Y0-14, width:Math.max(2, X(q3)-X(q1)), height:28, rx:4, fill:'rgba(148,70,224,.16)', stroke:'rgba(148,70,224,.45)'}));
    svg.appendChild(sv('line', {x1:X(med), x2:X(med), y1:Y0-18, y2:Y0+18, stroke:'#7CFFA0', 'stroke-width':2}));
    xs.forEach((v,i)=>{ const c = sv('circle', {cx:X(v), cy:Y0 + ((i%3)-1)*7, r:4.5, fill:'#b07cf0', 'fill-opacity':.85, stroke:'#0a0b10', 'stroke-width':1});
      const t = sv('title', {}); t.textContent = fmtN(v,0)+' '+V('amp.unit'); c.appendChild(t); svg.appendChild(c); });
    for(let v=0; v<=top+1e-9; v+=step){ const tx = sv('text', {x:X(v), y:H-4, 'text-anchor': v===0 ? 'start' : (v>=top-1e-9 ? 'end' : 'middle')}); tx.textContent = fmtN(v,0); svg.appendChild(tx);
      svg.appendChild(sv('line', {x1:X(v), x2:X(v), y1:Y0+20, y2:Y0+24, stroke:'#2a2e3e'})); }
    card.appendChild(svg);
    const ks = vEl('div','ks');
    [[V('amp.med'), med], [V('amp.p80'), p20], [V('amp.max'), mx]].forEach(([l,v])=>{ const d = vEl('div'); d.appendChild(vEl('small','',l)); const bb = vEl('b','',fmtN(v,0)); bb.appendChild(vEl('span','',V('amp.unit'))); d.appendChild(bb); ks.appendChild(d); });
    card.appendChild(ks);
  });
  /* --- 2) simulation gaussienne --- */
  simPanel.textContent = '';
  const sh = vEl('h3','',V('sim.t')); sh.appendChild(vEl('span','sim-cut',V('sim.cut'))); simPanel.append(sh, vEl('div','sub',V('sim.s')), vEl('p','sim-exp',V('sim.exp')));
  const ok = Object.keys(by).filter(k=>by[k].length>=3);
  if(!ampRows){ simPanel.appendChild(vEl('div','amp-empty',V('vip.loading'))); return; }
  if(!Object.keys(by).length){ simPanel.appendChild(vEl('div','amp-empty',V('sim.none'))); return; }
  if(!ok.length){ simPanel.appendChild(vEl('div','amp-empty',V('sim.few'))); return; }
  if(!simAsset || !ok.includes(simAsset)) { simAsset = ok[0]; simTarget = null; simData = null; }
  const CUT = 0.8, raw = by[simAsset], mu0 = raw.reduce((a,b)=>a+b,0)/raw.length, xs = raw.map(v=>v*CUT), n = xs.length, mu = xs.reduce((a,b)=>a+b,0)/n, sd = Math.max(Math.sqrt(xs.reduce((a,b)=>a+(b-mu)*(b-mu),0)/(n-1)), mu*0.05 || 1);
  if(simTarget==null) simTarget = Math.round(mu);
  const ctr = vEl('div','sim-ctl');
  const as = vEl('div','amp-tabs'); as.appendChild(vEl('span','vp-l',V('sim.asset')));
  ok.forEach(k=>{ const b = vEl('button', k===simAsset?'on':'', aName(k)); b.type='button'; b.addEventListener('click', ()=>{ simAsset = k; simTarget = null; simData = null; renderAmp(); }); as.appendChild(b); });
  ctr.appendChild(as);
  const tg = vEl('label','sim-tg'); tg.appendChild(vEl('span','vp-l',V('sim.target')));
  const max = Math.ceil(mu + 3.5*sd);
  const rg = vEl('input'); rg.type='range'; rg.min='0'; rg.max=String(max); rg.step=String(Math.max(1,Math.round(max/200))); rg.value=String(Math.min(simTarget,max));
  const tv = vEl('b','',simTarget+' '+V('amp.unit'));
  rg.addEventListener('input', ()=>{ simTarget = +rg.value; tv.textContent = simTarget+' '+V('amp.unit'); updRes(); });
  tg.append(rg, tv); ctr.appendChild(tg);
  const run = vEl('button','btn primary sim-run', simData ? V('sim.again') : V('sim.run')); run.type='button';
  run.addEventListener('click', ()=>{ simData = simulate(mu, sd, 1000); renderAmp(); });
  ctr.appendChild(run);
  simPanel.appendChild(ctr);
  const kp = vEl('div','sim-kpi');
  const kpi = (l, v) => { const d = vEl('div'); d.appendChild(vEl('small','',l)); d.appendChild(vEl('b','',v)); kp.appendChild(d); return d; };
  kpi(V('sim.mu0').replace('{n}', n), fmtN(mu0)+' '+V('amp.unit')).classList.add('real'); kpi(V('sim.mu'), fmtN(mu)+' '+V('amp.unit')); kpi(V('sim.sd'), fmtN(sd)+' '+V('amp.unit'));
  const kTh = kpi(V('sim.th'), '–'), kSim = kpi(V('sim.sim'), '–');
  simPanel.appendChild(kp);
  const box2 = vEl('div','cbox'); simPanel.appendChild(box2);
  simPanel.appendChild(vEl('p','sim-warn',V('sim.warn')));
  /* probabilité théorique d'atteindre X (loi normale tronquée à 0, une amplitude n'est jamais négative) */
  const pTh = x => { const z0 = Phi(-mu/sd); return Math.max(0, Math.min(1, (1 - Phi((x-mu)/sd)) / (1 - z0))); };
  function updRes(){
    const r = V('sim.reach').replace('{x}', simTarget);
    kTh.querySelector('b').textContent = fmtN(pTh(simTarget)*100) + ' %'; kTh.querySelector('small').textContent = V('sim.th') + ' ' + r;
    kSim.querySelector('b').textContent = simData ? fmtN(simData.filter(v=>v>=simTarget).length/simData.length*100) + ' %' : '–';
    kSim.querySelector('small').textContent = V('sim.sim') + ' ' + r;
    if(simChart){ simChart.$target = simTarget; simChart.data.datasets[0].backgroundColor = labels.map((_,i)=>(i+0.5)*w>=simTarget?'rgba(148,70,224,.75)':'rgba(148,70,224,.3)'); simChart.update('none'); }
  }
  const th = chartTheme(); if(!th) { updRes(); return; }
  const B = 24, w = max / B, labels = [], bars = [], curve = [];
  for(let i=0;i<B;i++){ const a = i*w, c = a + w/2; labels.push(Math.round(c)); bars.push(simData ? simData.filter(v=>v>=a && (i===B-1 ? true : v<a+w)).length : 0);
    curve.push(1000 * w * (Math.exp(-0.5*((c-mu)/sd)**2) / (sd*Math.sqrt(2*Math.PI))) / (1 - Phi(-mu/sd))); }
  const cv2 = document.createElement('canvas'); box2.appendChild(cv2);
  const tgtLine = {id:'tgt', afterDatasetsDraw(ch){ const x = ch.scales.x, y = ch.chartArea, t = ch.$target; if(t==null) return; const px = x.getPixelForValue(Math.min(B-1, t / w - 0.5));
    const c = ch.ctx; c.save(); c.strokeStyle = '#7CFFA0'; c.setLineDash([5,4]); c.lineWidth = 1.5; c.beginPath(); c.moveTo(px, y.top); c.lineTo(px, y.bottom); c.stroke(); c.restore(); }};
  simChart = new Chart(cv2,{data:{labels,datasets:[
      {type:'bar',label:V('sim.bars'),data:bars,backgroundColor:labels.map((_,i)=>(i+0.5)*w>=simTarget?'rgba(148,70,224,.75)':'rgba(148,70,224,.3)'),borderRadius:2,barPercentage:1,categoryPercentage:.92,order:2},
      {type:'line',label:V('sim.curve'),data:curve.map(v=>Math.round(v*10)/10),borderColor:'#b07cf0',borderWidth:2,pointRadius:0,tension:.35,fill:false,order:1}]},
    options:{maintainAspectRatio:false,plugins:{legend:{display:true,labels:{boxWidth:10,boxHeight:10,font:{family:"'Inter', sans-serif",size:12}}},tooltip:{...th.tip,callbacks:{title:c=>'≈ '+c[0].label+' '+V('amp.unit')}}},
      scales:{y:{beginAtZero:true,grid:th.grid,border:th.border,ticks:{padding:8,precision:0}},x:{grid:{display:false},border:th.border,ticks:{maxTicksLimit:8,callback:function(v){ return this.getLabelForValue(v); }}}}},
    plugins:[tgtLine]});
  simChart.$target = simTarget;
  updRes();
}
function Phi(z){ /* fonction de répartition de la loi normale (approximation d'Abramowitz-Stegun) */
  const t = 1/(1+0.2316419*Math.abs(z)), d = 0.3989423*Math.exp(-z*z/2);
  const p = d*t*(0.3193815+t*(-0.3565638+t*(1.781478+t*(-1.821256+t*1.330274))));
  return z > 0 ? 1-p : p;
}
function simulate(mu, sd, N){
  const out = [];
  while(out.length < N){ const u = 1-Math.random(), v = Math.random(); const g = Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v); const x = mu + sd*g; if(x >= 0) out.push(x); }
  return out;
}

/* Tuiles : nombre d'analyses partagées depuis le 01/11/2026 (en cours + terminées) et marchés suivis — mis à jour automatiquement */
const CNT_KEY='pleroma-sum-v3';
let sum=null; try{ const c=JSON.parse(localStorage.getItem(CNT_KEY)||'null'); if(c && typeof c.count==='number') sum=c; }catch(e){}
function renderCnt(){
  const ld=document.querySelector('#p-stats .head .lead'); if(ld){ ld.removeAttribute('data-i18n'); ld.textContent=V('st.lead'); }
  const loc = L()==='en'?'en-US':'fr-FR';
  const t=document.getElementById('tCount');
  if(t){
    t.textContent='';
    const w=vEl('div','st2'), l=vEl('div','lft'), r=vEl('div','rgt');
    const m1=vEl('div','mid'); m1.append(vEl('div','v', sum ? sum.count.toLocaleString(loc) : '–'), vEl('div','d',V('cnt.d'))); l.append(vEl('div','l',V('cnt.l')), m1);
    w.append(l, r); t.appendChild(w);
    /* histogramme par mois (12 derniers mois max, mois vides compris) */
    const mm = {}; (sum&&sum.months||[]).forEach(x=>{ mm[x.m]=+x.n; });
    const list=[]; const now=new Date(); for(let d=new Date(2026,10,1,12); d<=now; d.setMonth(d.getMonth()+1)) list.push([new Date(d), mm[d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')]||0]);
    const show = list.slice(-12), mx = Math.max(1, ...show.map(x=>x[1]));
    if(sum && show.length){
      r.appendChild(vEl('div','cap',V('cnt.w')));
      const bars=vEl('div','wk');
      show.forEach(([d,n],i)=>{ const c=vEl('div'); const lab=d.toLocaleDateString(loc,{month: show.length<=4 ? 'long' : 'short'}).replace(/^./,c=>c.toUpperCase()); const full=d.toLocaleDateString(loc,{month:'long',year:'numeric'});
        c.title=V('cnt.wk').replace('{d}',full).replace('{n}',n);
        c.appendChild(vEl('b','',n?String(n):'')); const bar=vEl('i'); bar.style.height=Math.round(n/mx*48)+'px'; c.appendChild(bar);
        c.appendChild(vEl('span','', lab)); bars.appendChild(c); });
      r.appendChild(bars);
    } else r.remove();
  }
  const u=document.getElementById('tAssets');
  if(u){
    const per = {}; Object.entries(sum&&sum.per_asset||{}).forEach(([a,n])=>{ const k=assetOf({asset:a}); if(k) per[k]=(per[k]||0)+(+n); });
    const ks=[...new Set((sum&&sum.assets||[]).map(a=>assetOf({asset:a})).filter(Boolean))].sort((a,b)=>ASSETS.findIndex(x=>x[0]===a)-ASSETS.findIndex(x=>x[0]===b));
    u.textContent='';
    const w=vEl('div','st2'), l=vEl('div','lft'), r=vEl('div','rgt');
    const v=vEl('div','v', sum ? String(ks.length) : '–'); if(sum) v.appendChild(vEl('small','',V('as.u')));
    const m2=vEl('div','mid'); m2.appendChild(v); l.append(vEl('div','l',V('as.l')), m2);
    w.append(l, r); u.appendChild(w);
    if(ks.length){
      r.appendChild(vEl('div','cap',V('as.c')));
      const g=vEl('div','chips');
      ks.forEach(k=>{ const x=ASSETS.find(y=>y[0]===k); const c=vEl('div'); c.appendChild(vEl('b','',L()==='en'?x[4]:x[3]));
        const s2=vEl('span'); s2.appendChild(vEl('span','',k)); const em=vEl('em','',String(per[k]||0)); em.title=(per[k]||0)+' analyses'; s2.appendChild(em); c.appendChild(s2); g.appendChild(c); });
      r.appendChild(g);
    } else r.remove();
  }
}
async function loadCnt(){
  try{
    const r=await fetch(SB_URL+'/rest/v1/rpc/analyses_summary',{method:'POST',headers:{apikey:SB_KEY,'Content-Type':'application/json'},body:'{}'});
    if(!r.ok) throw 0;
    const j=await r.json(); sum={count:+j.count||0, assets:Array.isArray(j.assets)?j.assets:[], per_asset:j.per_asset||{}, months:Array.isArray(j.months)?j.months:[]};
    try{ localStorage.setItem(CNT_KEY,JSON.stringify(sum)); }catch(e){}
  }catch(e){}
  renderCnt();
}
renderCnt(); loadCnt();
function showStats(){
  renderCnt(); if(location.hash==='#stats') loadCnt();
  if(location.hash !== '#stats') return;
  renderAmp();
}
window.addEventListener('hashchange', ()=>setTimeout(showStats, 0));
document.querySelectorAll('.lang button').forEach(b=>b.addEventListener('click', ()=>setTimeout(()=>{ renderCnt(); if(location.hash==='#stats') renderAmp(); }, 0)));
loadAmp();
showStats();
}
