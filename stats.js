/* ========= Statistiques : amplitudes (moyenne par actif + simulation gaussienne) =========
   Script autonome : lecture publique des amplitudes des analyses terminées (Supabase, clé publique). */
{
const SB_URL = 'https://sqmwcbydxiacabnasmws.supabase.co';
const SB_KEY = 'sb_publishable_ho8qvRNoJVnqQBcJyyGc1A_jNovTx-y';
const VT = {fr:{"amp.t1": "Amplitude moyenne par actif", "amp.s1": "Amplitude maximale moyenne atteinte après la zone, en ticks, calculée sur l’historique des analyses terminées.", "amp.c.idx": "Indices", "amp.c.fx": "Forex", "amp.c.met": "Métaux", "amp.c.nrg": "Énergie", "amp.none": "Pas encore de données pour cette catégorie.", "amp.n": "{n} analyses", "amp.n1": "1 analyse", "amp.avg": "Amplitude moyenne", "amp.unit": "ticks", "sim.t": "Simulation : distribution des amplitudes", "sim.s": "Testez la loi normale sur les amplitudes réelles d’un actif.", "sim.exp": "Chaque analyse terminée a une amplitude maximale : le plus grand mouvement du prix, en ticks, après la réaction sur la zone. À partir de l’historique de l’actif choisi, on calcule l’amplitude moyenne (μ) et sa dispersion, l’écart-type (σ). On suppose ensuite que les amplitudes suivent une loi normale, la fameuse courbe en cloche, et on tire 1 000 trades fictifs. Choisissez un objectif en ticks : vous voyez la part des trades qui l’auraient atteint, selon la théorie et selon la simulation.", "sim.asset": "Actif", "sim.target": "Objectif", "sim.run": "Simuler 1 000 trades", "sim.again": "Relancer la simulation", "sim.mu": "Moyenne (μ)", "sim.sd": "Écart-type (σ)", "sim.real": "Amplitudes réelles", "sim.th": "Probabilité théorique", "sim.sim": "Résultat de la simulation", "sim.reach": "d’atteindre au moins {x} ticks", "sim.few": "Il faut au moins 3 amplitudes enregistrées sur un actif pour lancer la simulation.", "sim.none": "Les données arrivent : les amplitudes des analyses terminées s’afficheront ici dès qu’elles seront renseignées.", "sim.bars": "Trades simulés", "sim.curve": "Loi normale", "sim.warn": "Simulation statistique à but pédagogique : elle ne garantit en rien les résultats futurs."},
en:{"amp.t1": "Average range by asset", "amp.s1": "Average maximum range reached after the zone, in ticks, computed from the history of closed analyses.", "amp.c.idx": "Indices", "amp.c.fx": "Forex", "amp.c.met": "Metals", "amp.c.nrg": "Energy", "amp.none": "No data for this category yet.", "amp.n": "{n} analyses", "amp.n1": "1 analysis", "amp.avg": "Average range", "amp.unit": "ticks", "sim.t": "Simulation: range distribution", "sim.s": "Test the normal distribution on an asset’s real ranges.", "sim.exp": "Each closed analysis has a maximum range: the largest price move, in ticks, after the reaction at the zone. From the chosen asset’s history we compute the average range (μ) and its spread, the standard deviation (σ). We then assume ranges follow a normal distribution, the well-known bell curve, and draw 1,000 simulated trades. Pick a target in ticks to see the share of trades that would have reached it, in theory and in the simulation.", "sim.asset": "Asset", "sim.target": "Target", "sim.run": "Simulate 1,000 trades", "sim.again": "Run again", "sim.mu": "Average (μ)", "sim.sd": "Std. deviation (σ)", "sim.real": "Real ranges", "sim.th": "Theoretical probability", "sim.sim": "Simulation result", "sim.reach": "of reaching at least {x} ticks", "sim.few": "At least 3 recorded ranges on an asset are needed to run the simulation.", "sim.none": "Data is on its way: ranges from closed analyses will appear here as soon as they are recorded.", "sim.bars": "Simulated trades", "sim.curve": "Normal distribution", "sim.warn": "Statistical simulation for educational purposes only: it does not guarantee future results."}};
VT.fr['vip.loading'] = 'Chargement…'; VT.en['vip.loading'] = 'Loading…';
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
.amp-tabs{display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin:0 0 18px}
.amp-tabs button{border:1px solid var(--line2);background:none;color:var(--muted);padding:6px 14px;border-radius:8px;font:13px var(--sans);cursor:pointer;min-height:34px;display:inline-flex;align-items:center;gap:8px}
.amp-tabs button b{font:500 11px var(--mono);color:var(--violet-2)}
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
.sim-tg b{font:500 13px var(--mono);color:#7CFFA0;min-width:84px;text-align:right}
.sim-run{min-height:40px}
.sim-kpi{display:grid;grid-template-columns:repeat(5,1fr);gap:10px;margin-bottom:18px}
.sim-kpi div{border:1px solid var(--line);border-radius:10px;padding:12px 14px;background:var(--bg)}
.sim-kpi small{display:block;font-size:11.5px;color:var(--dim);line-height:1.4;margin-bottom:6px}
.sim-kpi b{font:400 20px var(--display);color:var(--text)}
.sim-kpi div:nth-child(4) b,.sim-kpi div:nth-child(5) b{color:#7CFFA0}
.sim-warn{margin-top:14px;font-size:11.5px;font-style:italic;color:var(--muted);opacity:.75}
@media (max-width:900px){.sim-kpi{grid-template-columns:1fr 1fr}.sim-kpi div:nth-child(5){grid-column:1/-1}}
`; document.head.appendChild(st); }
/* ===================== Statistiques : amplitudes (moyenne par actif + simulation gaussienne) ===================== */
const AMP_CATS = [['idx',['NQ1','ES1']],['fx',['6E1','6B1']],['met',['GC1']],['nrg',['CL1']]];
const ampPanel = $('#ampPanel'), simPanel = $('#simPanel');
let ampRows = null, ampLoading = false, ampCat = null, simAsset = null, simTarget = null, simData = null, ampChart = null, simChart = null;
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
  if(ampChart){ ampChart.destroy(); ampChart = null; }
  if(simChart){ simChart.destroy(); simChart = null; }
  const by = ampByAsset();
  /* --- 1) histogramme vertical : amplitude moyenne par actif, séparé par catégorie (les échelles de ticks sont trop différentes) --- */
  ampPanel.textContent = '';
  ampPanel.append(vEl('h3','',V('amp.t1')), vEl('div','sub',V('amp.s1')));
  const withData = AMP_CATS.filter(([,ks])=>ks.some(k=>by[k]));
  if(!ampCat || !AMP_CATS.some(c=>c[0]===ampCat)) ampCat = (withData[0] || AMP_CATS[0])[0];
  const tabs = vEl('div','amp-tabs');
  AMP_CATS.forEach(([c,ks])=>{
    const n = ks.reduce((s,k)=>s+(by[k]?by[k].length:0),0);
    const b = vEl('button', (c===ampCat?'on':'') + (n?'':' zero'), V('amp.c.'+c)); b.type='button';
    b.appendChild(vEl('b','',String(n)));
    b.addEventListener('click', ()=>{ ampCat = c; renderAmp(); });
    tabs.appendChild(b);
  });
  ampPanel.appendChild(tabs);
  const ks = (AMP_CATS.find(c=>c[0]===ampCat)||AMP_CATS[0])[1];
  const box = vEl('div','cbox'); ampPanel.appendChild(box);
  if(!ampRows){ box.appendChild(vEl('div','amp-empty',V('vip.loading'))); }
  else if(!ks.some(k=>by[k])){ box.appendChild(vEl('div','amp-empty',V('amp.none'))); }
  else {
    const th = chartTheme(); const cv = document.createElement('canvas'); box.appendChild(cv);
    const labels = ks.map(aName), avg = ks.map(k=>by[k] ? by[k].reduce((a,b)=>a+b,0)/by[k].length : 0), cnt = ks.map(k=>by[k]?by[k].length:0);
    if(th) ampChart = new Chart(cv,{type:'bar',data:{labels,datasets:[{data:avg.map(v=>Math.round(v*10)/10),backgroundColor:'rgba(148,70,224,.55)',hoverBackgroundColor:'#9446e0',borderRadius:3,maxBarThickness:64}]},
      options:{maintainAspectRatio:false,plugins:{legend:{display:false},tooltip:{...th.tip,callbacks:{label:c=>V('amp.avg')+' : '+fmtN(c.raw)+' '+V('amp.unit'),afterLabel:c=>cnt[c.dataIndex]===1?V('amp.n1'):V('amp.n').replace('{n}',cnt[c.dataIndex])}}},
        scales:{y:{beginAtZero:true,grid:th.grid,border:th.border,ticks:{padding:8,callback:v=>fmtN(v,0)}},x:{grid:{display:false},border:th.border,ticks:{font:{family:"'Inter', sans-serif",size:12}}}}}});
    const leg = vEl('div','amp-leg');
    ks.forEach((k,i)=>{ if(!by[k]) return; const it = vEl('span'); it.appendChild(vEl('b','',fmtN(avg[i])+' '+V('amp.unit'))); it.appendChild(document.createTextNode(' · '+aName(k)+' · '+(cnt[i]===1?V('amp.n1'):V('amp.n').replace('{n}',cnt[i])))); leg.appendChild(it); });
    ampPanel.appendChild(leg);
  }
  /* --- 2) simulation gaussienne --- */
  simPanel.textContent = '';
  simPanel.append(vEl('h3','',V('sim.t')), vEl('div','sub',V('sim.s')), vEl('p','sim-exp',V('sim.exp')));
  const ok = Object.keys(by).filter(k=>by[k].length>=3);
  if(!ampRows){ simPanel.appendChild(vEl('div','amp-empty',V('vip.loading'))); return; }
  if(!Object.keys(by).length){ simPanel.appendChild(vEl('div','amp-empty',V('sim.none'))); return; }
  if(!ok.length){ simPanel.appendChild(vEl('div','amp-empty',V('sim.few'))); return; }
  if(!simAsset || !ok.includes(simAsset)) { simAsset = ok[0]; simTarget = null; simData = null; }
  const xs = by[simAsset], n = xs.length, mu = xs.reduce((a,b)=>a+b,0)/n, sd = Math.max(Math.sqrt(xs.reduce((a,b)=>a+(b-mu)*(b-mu),0)/(n-1)), mu*0.05 || 1);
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
  kpi(V('sim.mu'), fmtN(mu)+' '+V('amp.unit')); kpi(V('sim.sd'), fmtN(sd)+' '+V('amp.unit')); kpi(V('sim.real'), String(n));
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
function showStats(){
  if(location.hash !== '#stats') return;
  renderAmp();
}
window.addEventListener('hashchange', ()=>setTimeout(showStats, 0));
document.querySelectorAll('.lang button').forEach(b=>b.addEventListener('click', ()=>setTimeout(()=>{ if(location.hash==='#stats') renderAmp(); }, 0)));
loadAmp();
showStats();
}
