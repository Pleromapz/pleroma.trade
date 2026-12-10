/* ========= Page Preuves : vitrine des 5 dernières analyses + accès gratuit à l'historique =========
   Script autonome (lecture publique, clé publique Supabase). L'historique complet reste dans l'espace membre. */
{
const SB_URL = 'https://sqmwcbydxiacabnasmws.supabase.co';
const SB_KEY = 'sb_publishable_ho8qvRNoJVnqQBcJyyGc1A_jNovTx-y';
const H = {apikey: SB_KEY};
const PT = {
fr:{
  title:'Les dernières analyses', lead:'Un aperçu des cinq dernières analyses publiées. L’historique complet vous attend dans l’espace membre.',
  free:'100 % gratuit', bT1:'Accédez à l’historique complet ', bT2:'gratuitement', bP:'Les prochaines analyses arrivent dans l’espace membre. Connexion Google en un clic, sans carte bancaire.',
  go:'Accéder aux analyses membres', last:'Les 5 dernières analyses', auto:'Mis à jour à chaque publication',
  amp:'ticks d’amplitude max', latest:'La plus récente', zoom:'Agrandir',
  lockN1:'1 analyse en cours en ce moment', lockN:'{n} analyses en cours en ce moment', lock0:'La prochaine analyse arrive dans l’espace membre',
  lockP:'Elles sont visibles uniquement par les membres, avant que le prix n’arrive sur la zone.', lockGo:'Voir l’espace membre',
  endT:'Les {n} analyses publiées sont en accès libre', endT0:'Tout l’historique est en accès libre',
  endP:'Créez votre compte gratuit pour consulter chaque analyse depuis le 1er novembre, avec son résultat. Les suivantes sont publiées en temps réel dans l’espace membre.',
  endS:'Gratuit · Connexion Google en un clic', err:'Impossible de charger les analyses pour le moment.', load:'Chargement…'
},
en:{
  title:'Latest analyses', lead:'A preview of the five latest published analyses. The full history is waiting for you in the member area.',
  free:'100% free', bT1:'Get the full history ', bT2:'for free', bP:'The next analyses land in the member area. One-click Google sign-in, no credit card.',
  go:'Access the member analyses', last:'The 5 latest analyses', auto:'Updated with every new post',
  amp:'ticks max range', latest:'Most recent', zoom:'Enlarge',
  lockN1:'1 analysis open right now', lockN:'{n} analyses open right now', lock0:'The next analysis lands in the member area',
  lockP:'Only members can see them, before price reaches the zone.', lockGo:'Open the member area',
  endT:'All {n} published analyses are free to browse', endT0:'The full history is free to browse',
  endP:'Create your free account to browse every analysis since November 1, with its outcome. The next ones are posted in real time in the member area.',
  endS:'Free · One-click Google sign-in', err:'Analyses could not be loaded right now.', load:'Loading…'
}};
const L = () => (document.documentElement.lang === 'en' ? 'en' : 'fr');
const P = k => PT[L()][k];
const E = (tag, cls, text) => { const e = document.createElement(tag); if(cls) e.className = cls; if(text != null) e.textContent = text; return e; };
const STAR = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3Z"/></svg>';
const LOCK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>';
const ZOOM = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2M11 8v6M8 11h6"/></svg>';
const fmt = v => Math.round(+v).toLocaleString(L()==='en' ? 'en-US' : 'fr-FR');

/* textes de l'en-tête de page (gérés par app.js) */
if(typeof I18N !== 'undefined'){ ['fr','en'].forEach(l=>{ I18N[l]['proofs.title'] = PT[l].title; I18N[l]['proofs.lead'] = PT[l].lead; }); if(typeof apply === 'function') apply(); }

{ const st = document.createElement('style'); st.textContent = `
.pf-free{display:grid;grid-template-columns:auto 1fr auto;align-items:center;gap:20px;padding:22px 24px;margin:0 0 40px;border:1px solid rgba(148,70,224,.85);border-radius:16px;
  background:radial-gradient(120% 160% at 0% 0%,rgba(148,70,224,.28),rgba(148,70,224,.06) 55%),var(--bg2);box-shadow:0 0 0 1px rgba(148,70,224,.4),0 10px 40px -12px rgba(148,70,224,.6);
  color:var(--text);text-decoration:none;transition:transform .2s,box-shadow .2s}
.pf-free:hover{transform:translateY(-2px);box-shadow:0 0 0 1px rgba(148,70,224,.6),0 16px 50px -12px rgba(148,70,224,.75)}
.pf-free .ic{width:54px;height:54px;border-radius:14px;background:var(--violet);display:grid;place-items:center;color:#fff;box-shadow:0 6px 24px rgba(148,70,224,.5)}
.pf-free .ic svg{width:24px;height:24px}
.pf-chip{display:inline-flex;align-items:center;gap:7px;font:600 11px var(--mono);letter-spacing:.14em;text-transform:uppercase;color:#7CFFA0;border:1px solid rgba(124,255,160,.4);background:rgba(124,255,160,.08);border-radius:999px;padding:4px 10px;margin-bottom:8px}
.pf-chip i{width:6px;height:6px;border-radius:50%;background:#7CFFA0;animation:pfp 1.8s infinite}
@keyframes pfp{0%{box-shadow:0 0 0 0 rgba(124,255,160,.55)}70%{box-shadow:0 0 0 8px rgba(124,255,160,0)}100%{box-shadow:0 0 0 0 rgba(124,255,160,0)}}
.pf-free b{display:block;font:400 clamp(20px,2.4vw,26px)/1.2 var(--display)}
.pf-free b em{font-style:normal;color:#7CFFA0;text-transform:uppercase;letter-spacing:.04em;font-weight:500;position:relative;white-space:nowrap}
.pf-free b em::after{content:"";position:absolute;left:0;right:0;bottom:-3px;height:2px;border-radius:2px;background:linear-gradient(90deg,#7CFFA0,rgba(124,255,160,0))}
.pf-free small{display:block;color:var(--muted);font-size:14px;margin-top:6px;line-height:1.5}
.pf-free .go{display:inline-flex;align-items:center;gap:8px;background:#fff;color:#1a1024;font-weight:600;font-size:14.5px;padding:14px 20px;border-radius:10px;white-space:nowrap}
.pf-hd{display:flex;align-items:baseline;justify-content:space-between;gap:12px;flex-wrap:wrap;margin:0 0 16px}
.pf-hd h3{font:300 clamp(24px,2.8vw,30px) var(--display);margin:0}
.pf-hd span{display:inline-flex;align-items:center;gap:8px;font-size:12.5px;color:var(--dim)}
.pf-hd span i{width:7px;height:7px;border-radius:50%;background:#7CFFA0;box-shadow:0 0 10px rgba(124,255,160,.7)}
.pf-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:16px}
.pf-card{position:relative;display:block;border:1px solid var(--line2);border-radius:14px;overflow:hidden;background:#05060a;aspect-ratio:16/9;cursor:zoom-in;transition:border-color .25s,transform .25s}
.pf-card.big{grid-column:1/-1;border-color:rgba(148,70,224,.7);box-shadow:0 10px 40px -14px rgba(148,70,224,.55)}
.pf-card:hover{border-color:var(--violet-2);transform:translateY(-2px)}
.pf-card img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:transform .6s ease,opacity .5s;opacity:0}
.pf-card img.ok{opacity:1}
.pf-card:hover img{transform:scale(1.025)}
.pf-card .ph{position:absolute;inset:0;background:linear-gradient(100deg,#0d0f15 30%,#171a24 50%,#0d0f15 70%);background-size:200% 100%;animation:pfs 1.4s infinite linear}
@keyframes pfs{to{background-position:-200% 0}}
.pf-card .top{position:absolute;left:14px;top:14px;right:14px;display:flex;gap:8px;align-items:center;flex-wrap:wrap}
.pf-tag{font:600 12px var(--sans);letter-spacing:.02em;background:rgba(10,11,16,.78);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);border:1px solid rgba(255,255,255,.12);color:#fff;border-radius:7px;padding:5px 9px}
.pf-tag.side{letter-spacing:.1em}
.pf-tag.sell{color:#FF8FA8;border-color:rgba(255,143,168,.35)}.pf-tag.buy{color:#7CFFA0;border-color:rgba(124,255,160,.35)}
.pf-tag.new{background:var(--violet);border-color:var(--violet)}
.pf-card .zm{position:absolute;right:14px;top:14px;width:34px;height:34px;border-radius:9px;background:rgba(10,11,16,.7);border:1px solid rgba(255,255,255,.12);display:grid;place-items:center;color:#fff;opacity:0;transition:opacity .2s}
.pf-card:hover .zm{opacity:1}
.pf-card .zm svg{width:17px;height:17px}
.pf-card .bot{position:absolute;left:0;right:0;bottom:0;padding:40px 16px 14px;background:linear-gradient(180deg,rgba(5,6,10,0),rgba(5,6,10,.92));display:flex;align-items:baseline;gap:8px}
.pf-card .bot b{font:300 30px/1 var(--display);color:#7CFFA0;text-shadow:0 0 22px rgba(124,255,160,.35)}
.pf-card.big .bot b{font-size:44px}
.pf-card .bot span{font-size:13px;color:#cfd2dc}
.pf-lock{position:relative;overflow:hidden;margin-top:16px;border:1px dashed rgba(148,70,224,.7);border-radius:14px;min-height:220px;display:grid;place-items:center;text-align:center;padding:30px 20px;text-decoration:none;color:var(--text)}
.pf-lock .bg{position:absolute;inset:-30px;background-size:cover;background-position:center;filter:blur(18px) saturate(1.2);opacity:.35;transform:scale(1.1)}
.pf-lock .bg.none{background:radial-gradient(60% 80% at 50% 50%,rgba(148,70,224,.35),rgba(148,70,224,0))}
.pf-lock .in{position:relative}
.pf-lock .lk{width:52px;height:52px;margin:0 auto 14px;border-radius:50%;display:grid;place-items:center;background:rgba(10,11,16,.75);border:1px solid rgba(148,70,224,.7);color:var(--violet-2);box-shadow:0 0 0 0 rgba(148,70,224,.5);animation:pfl 2.2s infinite}
@keyframes pfl{0%{box-shadow:0 0 0 0 rgba(148,70,224,.5)}70%{box-shadow:0 0 0 14px rgba(148,70,224,0)}100%{box-shadow:0 0 0 0 rgba(148,70,224,0)}}
.pf-lock .lk svg{width:22px;height:22px}
.pf-lock h4{font:400 clamp(20px,2.4vw,26px) var(--display);margin:0 0 6px}
.pf-lock p{color:#c4c7d2;font-size:14px;margin:0 auto 16px;max-width:46ch}
.pf-lock .btn{background:var(--violet);border-color:var(--violet);color:#fff}
.pf-end{margin-top:44px;text-align:center;padding:clamp(32px,5vw,56px) 24px;border:1px solid rgba(148,70,224,.85);border-radius:18px;
  background:radial-gradient(120% 140% at 50% 0%,rgba(148,70,224,.28),rgba(148,70,224,.05) 55%,var(--bg2));box-shadow:0 0 0 1px rgba(148,70,224,.4),0 10px 40px -12px rgba(148,70,224,.6)}
.pf-end h3{font:300 clamp(24px,3vw,34px)/1.15 var(--display);margin:10px auto 12px;max-width:26ch;text-wrap:balance}
.pf-end p{color:var(--muted);max-width:54ch;margin:0 auto 24px}
.pf-end .btn{font-size:15px;padding:15px 24px}
.pf-end .btn svg{width:18px;height:18px}
.pf-end small{display:block;margin-top:12px;font-size:12.5px;color:var(--dim)}
.pf-msg{padding:40px;text-align:center;color:var(--muted);border:1px dashed var(--line2);border-radius:14px}
@media (max-width:760px){.pf-free{grid-template-columns:1fr;text-align:left;gap:14px;padding:20px}.pf-free .ic{display:none}.pf-free .go{justify-content:center}
  .pf-grid{grid-template-columns:1fr}.pf-card .bot{padding:28px 12px 10px}.pf-card .bot b,.pf-card.big .bot b{font-size:28px}.pf-card .bot span{font-size:12px}.pf-card .zm{display:none}.pf-card .top{left:10px;top:10px}}
`; document.head.appendChild(st); }

const box = document.getElementById('proofsBox');
let rows = null, failed = false, loading = false, live = null, total = null;
const imgs = {};          /* cache des images : id|langue -> data URL */
let io = null;

async function load(){
  if(loading) return; loading = true; failed = false;
  try{
    const [r1, r2, r3] = await Promise.all([
      fetch(SB_URL + '/rest/v1/analyses?select=id,title,asset,timeframe,zones,amplitude,created_at&status=eq.terminee&order=created_at.desc&limit=5', {headers:H}),
      fetch(SB_URL + '/rest/v1/rpc/live_count', {method:'POST', headers:{...H,'Content-Type':'application/json'}, body:'{}'}).catch(()=>null),
      fetch(SB_URL + '/rest/v1/rpc/analyses_summary', {method:'POST', headers:{...H,'Content-Type':'application/json'}, body:'{}'}).catch(()=>null)
    ]);
    if(!r1.ok) throw 0;
    rows = await r1.json();
    if(r2 && r2.ok){ const v = await r2.json(); live = +v || 0; }
    if(r3 && r3.ok){ const v = await r3.json(); total = +v.count || null; }
  }catch(e){ failed = true; }
  loading = false; render();
}
async function getImg(id){
  const k = id + '|' + L();
  if(imgs[k]) return imgs[k];
  const col = L() === 'en' ? 'result_image_en,result_image' : 'result_image';
  try{
    const r = await fetch(SB_URL + '/rest/v1/analyses?select=' + col + '&id=eq.' + encodeURIComponent(id), {headers:H});
    const d = (await r.json())[0] || {};
    imgs[k] = (L() === 'en' && d.result_image_en) || d.result_image || null;
  }catch(e){ imgs[k] = null; }
  return imgs[k];
}
function fill(card, a){
  getImg(a.id).then(src => {
    if(!src || !card.isConnected) return;
    const im = card.querySelector('img'); im.onload = () => { im.classList.add('ok'); const ph = card.querySelector('.ph'); ph && ph.remove(); }; im.src = src;
    if(a === rows[0]){ const bg = box.querySelector('.pf-lock .bg'); if(bg){ bg.classList.remove('none'); bg.style.backgroundImage = 'url("' + src + '")'; } }
  });
}
function card(a, big){
  const c = E('a', 'pf-card' + (big ? ' big' : '')); c.href = '#preuves'; c.setAttribute('role','button'); c.title = P('zoom');
  c.appendChild(E('div','ph'));
  const im = E('img'); im.alt = a.title || P('last'); im.decoding = 'async'; c.appendChild(im);
  const top = E('div','top');
  if(big) top.appendChild(E('span','pf-tag new', P('latest')));
  if(big) c.appendChild(top);
  const zm = E('span','zm'); zm.innerHTML = ZOOM; c.appendChild(zm);
  if(a.amplitude != null && a.amplitude !== ''){ const bt = E('div','bot'); bt.append(E('b','', fmt(a.amplitude)), E('span','', P('amp'))); c.appendChild(bt); }
  c.addEventListener('click', e => { e.preventDefault(); const src = imgs[a.id + '|' + L()]; const lb = document.getElementById('lightbox'), li = document.getElementById('lbImg'); if(src && lb && li){ li.src = src; lb.style.display = 'flex'; } });
  return c;
}
function freeBanner(){
  const a = E('a','pf-free'); a.href = '#vip';
  const ic = E('span','ic'); ic.innerHTML = STAR; a.appendChild(ic);
  const t = E('span'); const chip = E('span','pf-chip'); chip.appendChild(E('i')); chip.appendChild(document.createTextNode(P('free'))); t.appendChild(chip);
  const b = E('b'); b.appendChild(document.createTextNode(P('bT1'))); b.appendChild(E('em','', P('bT2'))); t.appendChild(b);
  t.appendChild(E('small','', P('bP'))); a.appendChild(t);
  a.appendChild(E('span','go', P('go') + ' →'));
  return a;
}
function render(){
  if(!box) return;
  if(io){ io.disconnect(); io = null; }
  box.textContent = '';
  box.appendChild(freeBanner());
  if(failed){ box.appendChild(E('div','pf-msg', P('err'))); return; }
  if(!rows){ box.appendChild(E('div','pf-msg', P('load'))); return; }
  const hd = E('div','pf-hd'); hd.appendChild(E('h3','', P('last'))); const au = E('span'); au.appendChild(E('i')); au.appendChild(document.createTextNode(P('auto'))); hd.appendChild(au); box.appendChild(hd);
  const grid = E('div','pf-grid'); box.appendChild(grid);
  const cards = rows.map((a, i) => { const c = card(a, i === 0); grid.appendChild(c); return [c, a]; });
  /* carte verrouillée : la suite est déjà dans l'espace membre */
  const lk = E('a','pf-lock'); lk.href = '#vip';
  lk.appendChild(E('div','bg none'));
  const inn = E('div','in'); const ic = E('div','lk'); ic.innerHTML = LOCK; inn.appendChild(ic);
  inn.appendChild(E('h4','', live ? (live === 1 ? P('lockN1') : P('lockN').replace('{n}', live)) : P('lock0')));
  inn.appendChild(E('p','', P('lockP')));
  const lb = E('span','btn', P('lockGo') + ' →'); inn.appendChild(lb); lk.appendChild(inn); box.appendChild(lk);
  /* appel final */
  const end = E('div','pf-end');
  const chip = E('span','pf-chip'); chip.appendChild(E('i')); chip.appendChild(document.createTextNode(P('free'))); end.appendChild(chip);
  const freeN = total ? total - (live || 0) : 0;  /* analyses terminées = en accès libre */
  end.appendChild(E('h3','', freeN > 0 ? P('endT').replace('{n}', freeN) : P('endT0')));
  end.appendChild(E('p','', P('endP')));
  const go = E('a','btn primary'); go.href = '#vip'; go.innerHTML = STAR; go.appendChild(E('span','', P('go'))); end.appendChild(go);
  end.appendChild(E('small','', P('endS')));
  box.appendChild(end);
  /* images chargées à l'approche de l'écran */
  if('IntersectionObserver' in window){
    io = new IntersectionObserver(es => es.forEach(e => { if(e.isIntersecting){ const it = cards.find(x => x[0] === e.target); if(it) fill(it[0], it[1]); io.unobserve(e.target); } }), {rootMargin:'600px'});
    cards.forEach(([c]) => io.observe(c));
  } else cards.forEach(([c, a]) => fill(c, a));
}
function show(){ if(location.hash !== '#preuves') return; if(!rows && !loading) load(); else render(); }
window.addEventListener('hashchange', show);
document.querySelectorAll('.lang button').forEach(b => b.addEventListener('click', () => setTimeout(() => { if(location.hash === '#preuves') render(); }, 0)));
render(); show();
}
