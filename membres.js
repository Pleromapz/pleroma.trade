/* ========= Espace membre : page d'accueil avec choix de l'espace (comme l'artéfact) =========
   Analyses techniques → page actuelle (en cours + historique). Les autres espaces : Elite (contenu à venir).
   Essential ou sans abonnement : titres visibles, reste flouté avec un lien vers l'offre Elite. */
{
const SB_URL = 'https://sqmwcbydxiacabnasmws.supabase.co';
const SB_KEY = 'sb_publishable_ho8qvRNoJVnqQBcJyyGc1A_jNovTx-y';
const TOKEN_KEY = 'sb-sqmwcbydxiacabnasmws-auth-token';
const MT = {
fr:{ eyebrow:'Membre', title:'Espace membre', lead:'Choisissez votre espace.', open:'Ouvrir', soon:'Bientôt', back:'← Espace membre',
  up:'Passer à Elite', upT:'Inclus dans l’offre Elite', plan:'Votre formule : {p}', priv:'Accès privé',
  ta:['Analyses techniques','Zones de probabilité en cours et historique complet.'],
  macro:['Analyses macroéconomiques','Calendrier, données clés et lecture des marchés.'],
  gex:['Gamma exposure','Positionnement des options et niveaux clés du marché.'],
  roro:['RORO Index Indicator','Sentiment de marché risk-on / risk-off en temps réel.'],
  gxT:'Gamma exposure', gxL:'Choisissez un actif pour voir son positionnement d’options et ses niveaux clés.', gxNone:'Aucun rendu publié pour le moment.', gxLoad:'Chargement…', gxErr:'Impossible de charger les rendus. Réessayez dans un instant.', gxD:'mis à jour le {d}', mcT:'Analyses macroéconomiques', mcL:'Les publications économiques qui font bouger les marchés, en direct.', mcTab1:'Calendrier économique', mcTab2:'Bientôt', mcPrevM:'Mois précédent', mcNextM:'Mois suivant', mcEvents:'{n} publ.', mcMonth:'Tout le mois', mcTz:'Fuseau horaire', mcSave:'Save', mcSaved:'Choix enregistrés ✓', mcLoad:'Chargement du calendrier…', mcErr:'Le calendrier n’a pas pu se charger. Réessayez dans un instant.', mcNone:'Aucune publication ce jour-là avec ces filtres.', mcWeek:'7 prochains jours', mcToday:'Aujourd’hui', mcTom:'Demain', mcYest:'Hier', mcTime:'Heure', mcCtry:'Pays', mcImp:'Importance', mcEv:'Publication', mcFc:'Prévision', mcPr:'Précédent', mcNext:'Prochaine', mcIn:'dans {t}', mcAll:'Journée', mcHigh:'Forte', mcMed:'Moyenne', mcLow:'Faible', mcHol:'Férié', mcCountries:'Pays', mcImps:'Importance', gxSoon:'à venir', gxNo:'Pas encore d’analyse publiée pour cet actif. Elle apparaîtra ici dès sa mise en ligne.' },
en:{ eyebrow:'Member', title:'Member area', lead:'Choose your space.', open:'Open', soon:'Coming soon', back:'← Member area',
  up:'Upgrade to Elite', upT:'Included in the Elite plan', plan:'Your plan: {p}', priv:'Private access',
  ta:['Technical analyses','Open probability zones and the full history.'],
  macro:['Macroeconomic analyses','Calendar, key data and market reading.'],
  gex:['Gamma exposure','Options positioning and key market levels.'],
  roro:['RORO Index Indicator','Real-time risk-on / risk-off market sentiment.'],
  gxT:'Gamma exposure', gxL:'Choose an asset to see its options positioning and key levels.', gxNone:'Nothing published yet.', gxLoad:'Loading…', gxErr:'Could not load the reports. Please try again shortly.', gxD:'updated {d}', mcT:'Macroeconomic analyses', mcL:'The economic releases that move markets, live.', mcTab1:'Economic calendar', mcTab2:'Coming soon', mcPrevM:'Previous month', mcNextM:'Next month', mcEvents:'{n} rel.', mcMonth:'Whole month', mcTz:'Time zone', mcSave:'Save', mcSaved:'Choices saved ✓', mcLoad:'Loading the calendar…', mcErr:'The calendar could not load. Please try again shortly.', mcNone:'No release that day with these filters.', mcWeek:'Next 7 days', mcToday:'Today', mcTom:'Tomorrow', mcYest:'Yesterday', mcTime:'Time', mcCtry:'Country', mcImp:'Impact', mcEv:'Release', mcFc:'Forecast', mcPr:'Previous', mcNext:'Next', mcIn:'in {t}', mcAll:'All day', mcHigh:'High', mcMed:'Medium', mcLow:'Low', mcHol:'Holiday', mcCountries:'Countries', mcImps:'Impact', gxSoon:'coming soon', gxNo:'No analysis published for this asset yet. It will appear here as soon as it is online.' }};
const L = () => (document.documentElement.lang === 'en' ? 'en' : 'fr');
const M = k => MT[L()][k];
const E = (tag, cls, text) => { const e = document.createElement(tag); if(cls) e.className = cls; if(text != null) e.textContent = text; return e; };
const IC = {
  ta:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M5 4v16M12 3v18M19 5v14"/><rect x="3.5" y="8" width="3" height="6" rx=".6" fill="currentColor"/><rect x="10.5" y="6" width="3" height="8" rx=".6"/><rect x="17.5" y="9" width="3" height="5" rx=".6" fill="currentColor"/></svg>',
  macro:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3Z"/></svg>',
  gex:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 20h18"/><path d="M4 16c3 0 3.5-9 8-9s5 9 8 9"/><path d="M12 7v13" stroke-dasharray="2 2"/></svg>',
  roro:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 17a8 8 0 1 1 16 0"/><path d="M12 17l4-5"/><circle cx="12" cy="17" r="1.4" fill="currentColor"/></svg>'
};
const LOCK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>';
const STAR = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3Z"/></svg>';

{ const st = document.createElement('style'); st.textContent = `
#p-vip.hub .head,#p-vip.hub .tuto-cta,#p-vip.hub #vipBox,#p-vip.hub .vip-disc{display:none!important}
#p-vip:not(.hub) #mHub{display:none}
#p-vip.gx .head,#p-vip.gx .tuto-cta,#p-vip.gx #vipBox,#p-vip.gx .vip-disc,#p-vip.gx #mHub,#p-vip.gx .wrap>.mback{display:none!important}
#p-vip:not(.gx) #mGex{display:none}
#p-vip.mc .head,#p-vip.mc .tuto-cta,#p-vip.mc #vipBox,#p-vip.mc .vip-disc,#p-vip.mc #mHub,#p-vip.mc .wrap>.mback{display:none!important}
#p-vip:not(.mc) #mMac{display:none}
#mMac .gh{margin:6px 0 22px}
#mMac .gh h2{font:300 clamp(30px,4vw,44px) var(--display);margin:0 0 6px}
#mMac .gh p{color:var(--muted);margin:0}
#mMac .mback{margin:-22px 0 18px}
.mtabs{display:flex;gap:8px;flex-wrap:wrap;margin:0 0 16px;border-bottom:1px solid var(--line2)}
.mtabs button{background:none;border:0;border-bottom:2px solid transparent;color:var(--muted);font:500 15px var(--sans);padding:10px 14px;margin-bottom:-1px;cursor:pointer}
.mtabs button.on{color:var(--text);border-bottom-color:var(--violet)}
.mtabs button:disabled{cursor:default;opacity:.55}
.mcal{border:1px solid rgba(148,70,224,.45);border-radius:16px;background:var(--bg2);box-shadow:0 0 0 1px rgba(148,70,224,.12),0 14px 40px -20px rgba(148,70,224,.6);overflow:hidden}
.mcnote{color:var(--muted);font-size:13px;margin:10px 2px 0}
.mcf{display:flex;flex-wrap:wrap;gap:10px 22px;align-items:center;padding:14px 16px;border-bottom:1px solid var(--line2)}
.mcf .grp{display:flex;flex-wrap:wrap;gap:6px;align-items:center}
.mcf .grp>span{font-size:12px;color:var(--muted);margin-right:4px;text-transform:uppercase;letter-spacing:.06em}
.mcf button{border:1px solid var(--line2);background:none;color:var(--muted);border-radius:999px;padding:5px 11px;font:500 13px var(--sans);cursor:pointer}
.mcf button.on{border-color:var(--violet);color:var(--text);background:var(--violet-soft)}
.mcd{display:flex;gap:6px;overflow-x:auto;padding:12px 16px;border-bottom:1px solid var(--line2);scrollbar-width:thin}
.mcd button{flex:none;display:flex;flex-direction:column;align-items:center;gap:2px;min-width:84px;border:1px solid var(--line2);background:none;color:var(--muted);border-radius:12px;padding:8px 10px;cursor:pointer;font:500 13px var(--sans)}
.mcd button b{font-size:15px;color:var(--text);font-weight:600}
.mcd button small{font-size:11px}
.mcd button.today{border-color:rgba(148,70,224,.6)}
.mcd button.on{border-color:var(--violet);background:var(--violet-soft);color:var(--text);box-shadow:0 0 0 1px rgba(148,70,224,.45)}
.mcd button i{display:inline-block;width:6px;height:6px;border-radius:50%;background:#e0645c;margin-left:4px;vertical-align:1px}
.mcday{scroll-margin-top:90px;padding:12px 16px 4px;font:600 16px var(--sans);color:var(--text);border-top:1px solid var(--line2);background:rgba(148,70,224,.06)}
.mcday:first-child{border-top:0}
.mct{width:100%;border-collapse:collapse;font-size:14px;table-layout:fixed}
.mct col.t{width:84px}.mct col.c{width:72px}.mct col.i{width:104px}.mct col.v{width:104px}
.mct td.e{overflow-wrap:anywhere}
.mct .mi{display:none}
.mct th{text-align:left;font:500 12px var(--sans);color:var(--muted);padding:9px 12px;border-bottom:1px solid var(--line2);white-space:nowrap}
.mct td{padding:10px 12px;border-bottom:1px solid var(--line);vertical-align:middle}
.mct td.t{font-variant-numeric:tabular-nums;white-space:nowrap;color:var(--text);width:70px}
.mct tr.grp td.t{color:transparent}
.mct td.c{white-space:nowrap;width:80px}
.mct td.c span.cc{display:inline-block;font:600 11px var(--mono);border:1px solid var(--line2);border-radius:6px;padding:2px 6px;color:var(--text)}
.mct td.v{text-align:right;font-variant-numeric:tabular-nums;white-space:nowrap;color:var(--muted);width:96px}
.mct th.v{text-align:right}
.mct tr.past td{opacity:.5}
.mct tr.next td{background:rgba(148,70,224,.10)}
.mct tr.next td.e b{display:inline-block;margin-left:8px;font:600 11px var(--sans);color:#fff;background:var(--violet);border-radius:999px;padding:2px 8px;vertical-align:1px}
.mct tr.hi td.e{font-weight:600}
.imp{display:inline-flex;gap:2px;align-items:flex-end;height:14px}
.imp i{width:4px;border-radius:1px;background:var(--line2)}
.imp i:nth-child(1){height:6px}.imp i:nth-child(2){height:10px}.imp i:nth-child(3){height:14px}
.imp.l3 i{background:#e0645c}.imp.l2 i:nth-child(-n+2){background:#e8a33d}.imp.l1 i:nth-child(1){background:#8a8d99}
.imp.h{font:500 11px var(--sans);color:var(--muted);align-items:center}
.mcm{padding:22px 16px;color:var(--muted)}
.mcf select{background:var(--bg);border:1px solid var(--line2);color:var(--text);border-radius:8px;padding:5px 8px;font:500 13px var(--sans);max-width:250px}
.mcf .sv{margin-left:auto;display:flex;align-items:center;gap:10px}
.mcf .sv small{color:#4cc38a;font-size:12.5px}
.mcf button.save{border-radius:8px;border-color:var(--violet);background:var(--violet);color:#fff;font-weight:600;padding:6px 16px}
.mcf button.save:disabled{background:none;color:var(--muted);border-color:var(--line2);cursor:default}
.mcd .sep{flex:none;width:1px;background:var(--line2);margin:4px 2px}
.mcgh{display:flex;align-items:center;justify-content:center;gap:14px;padding:12px 16px;border-bottom:1px solid var(--line2)}
.mcgh b{font:600 16px var(--sans);min-width:180px;text-align:center;text-transform:capitalize}
.mcgh button{border:1px solid var(--line2);background:none;color:var(--text);border-radius:8px;width:34px;height:34px;cursor:pointer;font-size:16px}
.mcgh button:disabled{opacity:.3;cursor:default}
.mcg{width:100%;border-collapse:collapse;table-layout:fixed}
.mcg th{font:500 12px var(--sans);color:var(--muted);padding:10px 6px;text-align:left;border-bottom:1px solid var(--line2)}
.mcg td{height:92px;vertical-align:top;border:1px solid var(--line);padding:0}
.mcg td button{width:100%;height:100%;display:flex;flex-direction:column;align-items:flex-start;gap:6px;background:none;border:0;color:var(--text);padding:8px 10px;cursor:pointer;font:500 13px var(--sans);text-align:left}
.mcg td button:hover{background:rgba(148,70,224,.10)}
.mcg td b{font-size:15px;font-weight:600}
.mcg td small{font-size:11.5px;color:var(--muted)}
.mcg td .dots{display:flex;gap:4px;flex-wrap:wrap}
.mcg td .dots i{width:7px;height:7px;border-radius:50%}
.mcg td .dots i.h{background:#e0645c}.mcg td .dots i.m{background:#e8a33d}
.mcg td.out{background:rgba(0,0,0,.18)}.mcg td.out button{opacity:.35}
.mcg td.past button{opacity:.55}
.mcg td.today{box-shadow:inset 0 0 0 2px var(--violet)}
@media (max-width:640px){.mcg td{height:64px}.mcg td button{padding:5px;gap:3px}.mcg td small{display:none}.mcg th{padding:8px 3px;font-size:11px}}
@media (max-width:640px){.mct th.pv,.mct td.pv,.mct col.pv,.mct th.i,.mct td.i,.mct col.i{display:none}.mct col.t{width:52px}.mct col.c{width:46px}.mct col.v{width:64px}.mct td,.mct th{padding:9px 6px;font-size:13px}.mct .mi{display:flex;margin-top:5px}.mct td.c span.cc{padding:1px 4px}.mct tr.next td.e b{display:block;width:fit-content;margin:4px 0 0}}
#mGex .gh{margin:6px 0 22px}
#mGex .gh h2{font:300 clamp(30px,4vw,44px) var(--display);margin:0 0 6px}
#mGex .gh p{color:var(--muted);margin:0}
#mGex .mback{margin:-22px 0 18px}
.gxa{display:flex;gap:10px;flex-wrap:wrap;margin:0 0 22px}
.gxa button{display:flex;flex-direction:column;align-items:flex-start;gap:2px;min-height:58px;border:1px solid var(--line2);background:var(--bg2);color:var(--text);border-radius:12px;padding:9px 16px;cursor:pointer;font:500 15px var(--sans);transition:border-color .2s,background .2s}
.gxa button small{font:400 12px var(--sans);color:var(--muted)}
.gxa button:hover{border-color:var(--violet)}
.gxa button.off{color:var(--muted)}
.gxa button.on{border-color:var(--violet);background:var(--violet-soft);box-shadow:0 0 0 1px rgba(148,70,224,.45),0 10px 30px -14px rgba(148,70,224,.7)}
.gxm{color:var(--muted);padding:18px;border:1px solid var(--line2);border-radius:12px;background:var(--bg2)}
.gxm a{color:var(--violet-2)}
#mHub{text-align:center;padding:10px 0 20px}
#mHub .mlogo{width:150px;height:150px;margin:0 auto 6px;filter:drop-shadow(0 0 40px rgba(148,70,224,.35))}
#mHub h2{font:300 clamp(30px,4vw,44px) var(--display);margin:0 0 8px}
#mHub .ml{color:var(--muted);font-size:16px;margin:0 0 10px}
#mHub .mp{display:inline-flex;align-items:center;gap:8px;font:500 12px var(--mono);letter-spacing:.1em;text-transform:uppercase;color:var(--violet-2);border:1px solid rgba(148,70,224,.5);background:var(--violet-soft);border-radius:999px;padding:5px 12px;margin-bottom:6px}
.mgrid{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;margin-top:34px;text-align:left}
.mcard{position:relative;display:flex;flex-direction:column;min-height:230px;border:1px solid var(--line2);border-radius:16px;background:var(--bg2);padding:24px;color:var(--text);text-decoration:none;overflow:hidden;transition:border-color .2s,transform .2s,box-shadow .2s}
a.mcard:hover{border-color:var(--violet);transform:translateY(-3px);box-shadow:0 14px 40px -16px rgba(148,70,224,.6)}
.mcard .ic{width:38px;height:38px;color:var(--violet-2);margin-bottom:18px}
.mcard .ic svg{width:100%;height:100%}
.mcard h3{font:500 21px/1.2 var(--sans);margin:0 0 10px}
.mcard p{color:var(--muted);font-size:14.5px;line-height:1.55;margin:0 0 16px}
.mcard .go{margin-top:auto;font-weight:600;font-size:14px;color:var(--violet-2)}
.mcard .soon{position:absolute;top:18px;right:18px;font-size:12px;border:1px solid var(--line2);border-radius:999px;padding:3px 10px;color:var(--text)}
.mcard.main{border-color:rgba(148,70,224,.85);box-shadow:0 0 0 1px rgba(148,70,224,.4),0 10px 40px -12px rgba(148,70,224,.6)}
.mcard.locked .blur{filter:blur(6px);opacity:.55;user-select:none;pointer-events:none}
.mcard.locked .ov{position:absolute;inset:auto 0 0 0;top:96px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:16px;text-align:center;
  background:linear-gradient(180deg,rgba(13,15,21,0),rgba(13,15,21,.85) 35%)}
.mcard.locked .ov small{font-size:12.5px;color:var(--muted);display:flex;align-items:center;gap:6px}
.mcard.locked .ov small svg{width:14px;height:14px;color:var(--violet-2)}
.mcard.locked .ov a{display:inline-flex;align-items:center;gap:8px;background:var(--violet);color:#fff;font-weight:600;font-size:14px;padding:11px 16px;border-radius:10px;text-decoration:none;box-shadow:0 6px 22px rgba(148,70,224,.45)}
.mcard.locked .ov a svg{width:15px;height:15px}
.mcard.locked .ov a:hover{background:#a35bf0}
.mback{display:flex;width:fit-content;align-items:center;margin:-22px 0 16px;font-size:14px;color:var(--muted);background:none;border:1px solid var(--line2);border-radius:999px;padding:8px 14px;cursor:pointer}
.mback:hover{color:var(--text);border-color:var(--muted)}
#p-vip.hub .mback{display:none}
#p-vip .mback + .tuto-cta{margin-top:0!important}
@media (max-width:1100px){.mgrid{grid-template-columns:1fr 1fr}}
@media (max-width:560px){.mgrid{grid-template-columns:1fr}.mcard{min-height:0}#mHub .mlogo{width:110px;height:110px}}
`; document.head.appendChild(st); }

const page = document.getElementById('p-vip');
const wrap = page && page.querySelector('.wrap');
let plan = null, planKnown = false;   /* null = pas connecté / sans abonnement, 'essential', 'elite', 'private' */
let hub = null, back = null;

function token(){ try{ const t = JSON.parse(localStorage.getItem(TOKEN_KEY) || 'null'); return t && t.access_token ? t : null; }catch(e){ return null; } }
async function loadPlan(retry){
  const t = token();
  if(!t){ plan = null; planKnown = true; draw(); return; }
  try{
    const r = await fetch(SB_URL + '/rest/v1/subscriptions?select=plan,paid_until', {headers:{apikey:SB_KEY, Authorization:'Bearer ' + t.access_token}});
    if(r.status === 401 && !retry){ setTimeout(() => loadPlan(true), 1500); return; }   /* jeton en cours de renouvellement */
    const d = r.ok ? (await r.json())[0] : null;
    plan = d && Date.parse(d.paid_until) > Date.now() ? d.plan : null;
  }catch(e){ plan = null; }
  planKnown = true;
  draw();
}
const full = () => plan === 'elite' || plan === 'private';

function card(key, opts){
  const [t, d] = M(key);
  const c = E(opts.href ? 'a' : 'div', 'mcard' + (opts.main ? ' main' : '') + (opts.locked ? ' locked' : ''));
  if(opts.href){ c.href = opts.href; if(opts.onClick) c.addEventListener('click', opts.onClick); }
  const ic = E('div','ic'); ic.innerHTML = IC[key]; c.appendChild(ic);
  c.appendChild(E('h3','', t));
  if(opts.soon) c.appendChild(E('span','soon', M('soon')));
  const b = E('div','blur'); b.appendChild(E('p','', d)); if(!opts.soon || opts.locked) b.appendChild(E('span','go', M('open') + ' →')); c.appendChild(b);
  if(opts.locked){
    const ov = E('div','ov'); const s = E('small'); s.innerHTML = LOCK; s.appendChild(document.createTextNode(M('upT'))); ov.appendChild(s);
    const a = E('a'); a.href = '#offres'; a.innerHTML = STAR; a.appendChild(document.createTextNode(M('up'))); ov.appendChild(a);
    c.appendChild(ov);
  }
  return c;
}
function gexCard(){
  const c = card('gex', {href:'#vip', onClick: e => { e.preventDefault(); openGex(); }});
  ['pointerenter','touchstart','focus'].forEach(ev => c.addEventListener(ev, prefetchGex, {once:true, passive:true}));
  return c;
}
function draw(){
  if(!hub) return;
  hub.textContent = '';
  const logo = document.querySelector('.hero-mark svg.mark');
  if(logo){ const l = logo.cloneNode(true); l.setAttribute('class','mark mlogo'); hub.appendChild(l); }
  hub.appendChild(E('h2','', M('title')));
  hub.appendChild(E('p','ml', M('lead')));
  if(plan) hub.appendChild(E('span','mp', M('plan').replace('{p}', plan === 'private' ? M('priv') : plan === 'elite' ? 'Elite' : 'Essential')));
  const g = E('div','mgrid'); hub.appendChild(g);
  g.appendChild(card('ta', {href:'#vip', main:true, onClick: e => { e.preventDefault(); openTA(); }}));
  ['macro','gex','roro'].forEach(k => g.appendChild(k === 'gex' ? gexCard() : k === 'macro' ? card('macro', {href:'#vip', onClick: e => { e.preventDefault(); openMac(); }}) : !full() ? card(k, {locked:true}) : card(k, {soon:true})));
  if(back) back.textContent = M('back');
  if(page.classList.contains('gx')) drawGex();
  if(page.classList.contains('mc')) drawMac();
  else (window.requestIdleCallback || setTimeout)(prefetchGex);
}
const FLAG = 'pleroma-m-ta';
/* ---- Gamma exposure : visible par tous. Elite / privé : rendu complet (table gex_posts, protégée).
   Les autres : la liste publique (actif + date, fonction gex_list) et un rendu flouté construit sur des données de démonstration,
   pour que les vrais chiffres ne soient jamais envoyés à un non-abonné. ---- */
const GXA = [['NQ','Nasdaq100 (NQ1)'],['ES','S&P500 (ES1)'],['GC','Gold (GC1)'],['CL','Crude Oil (CL1)'],['EU','EUR/USD (6E1)'],['GU','GBP/USD (6B1)']];
let gxBox = null, gxPosts = null, gxList = null, gxSel = null, gxReq = null, gxLReq = null, gxData = 'idle';
const GXC = 'pleroma-gex-v1', GXL = 'pleroma-gexl-v1';   /* caches locaux : affichage immédiat, puis mise à jour silencieuse */
const uid = () => { const t = token(); return t && t.user ? t.user.id : null; };
try{ const c = JSON.parse(localStorage.getItem(GXC) || 'null'); if(c && Array.isArray(c.p) && c.u && c.u === uid()) gxPosts = c.p; else localStorage.removeItem(GXC); }catch(e){}
try{ const c = JSON.parse(localStorage.getItem(GXL) || 'null'); if(c && Array.isArray(c.l)) gxList = c.l; }catch(e){}
function gexLib(){ return window.PleromaGex ? Promise.resolve() : (gexLib.p = gexLib.p || new Promise((ok, ko) => { const s = document.createElement('script'); s.src = 'gex-view.js?v=4'; s.onload = ok; s.onerror = () => { gexLib.p = null; ko(); }; document.head.appendChild(s); })); }
const once30 = (set) => setTimeout(() => set(null), 30000);   /* une seule requête par 30 s */
function fetchList(){
  if(gxLReq) return gxLReq;
  const t = token();
  gxLReq = fetch(SB_URL + '/rest/v1/rpc/gex_list', {method:'POST', headers:{apikey:SB_KEY, Authorization:'Bearer ' + (t ? t.access_token : SB_KEY), 'Content-Type':'application/json'}, body:'{}'})
    .then(async r => { if(!r.ok) throw 0; gxList = await r.json(); try{ localStorage.setItem(GXL, JSON.stringify({l: gxList})); }catch(e){} })
    .catch(() => {}).finally(() => once30(v => { gxLReq = v; }));
  return gxLReq;
}
function fetchData(retry){
  const t = token();
  if(!t){ gxPosts = null; gxData = 'none'; return Promise.resolve(); }
  if(gxReq) return gxReq;
  gxData = gxData === 'ok' ? 'ok' : 'load';
  gxReq = fetch(SB_URL + '/rest/v1/gex_posts?select=asset,label,posted_at,data&order=label', {headers:{apikey:SB_KEY, Authorization:'Bearer ' + t.access_token}})
    .then(async r => {
      if(r.status === 401 && !retry){ gxReq = null; await new Promise(z => setTimeout(z, 1200)); return fetchData(true); }
      if(!r.ok) throw 0;
      gxPosts = await r.json(); gxData = 'ok';
      try{ if(gxPosts.length) localStorage.setItem(GXC, JSON.stringify({u: uid(), p: gxPosts})); else localStorage.removeItem(GXC); }catch(e){}
    })
    .catch(() => { gxData = gxPosts ? 'ok' : 'none'; }).finally(() => once30(v => { gxReq = v; }));
  return gxReq;
}
function prefetchGex(){ gexLib().catch(() => {}); fetchList(); fetchData(); }
async function loadGex(){
  gexLib().then(drawGex, () => {});
  drawGex();
  await Promise.all([fetchList(), fetchData()]);
  drawGex();
}
/* rendu de démonstration, uniquement pour l'aperçu flouté : formes réalistes, chiffres fictifs */
function demo(){
  const prof = [], curve = [];
  for(let k = 900; k <= 1100; k += 5){
    const c = Math.round(40 + 260 * Math.exp(-((k - 1060) ** 2) / 900) + 140 * Math.exp(-((k - 1010) ** 2) / 300) + 30 * Math.abs(Math.sin(k)));
    const p = Math.round(30 + 240 * Math.exp(-((k - 980) ** 2) / 700) + 160 * Math.exp(-((k - 950) ** 2) / 300) + 30 * Math.abs(Math.cos(k)));
    prof.push([k, c, p, c * 3, p * 3]);
  }
  for(let i = 0; i <= 120; i++){ const x = 920 + i * 160 / 120; curve.push([x, Math.round(900 * Math.tanh((x - 975) / 40) + 120)]); }
  return {ref: 1000, dec: 0, flip: 975, regime: 'pos', gexNet: 1000, gexCall: 2500, gexPut: 1500, callWall: 1060, putWall: 980, putWall2: 950,
    dayLow: 985, dayHigh: 1015, weekLow: 960, weekHigh: 1040, weekDte: 7, weekCode: '', profile: prof, curve};
}
function drawGex(){
  if(!gxBox) return;
  gxBox.textContent = '';
  const b = E('button','mback', M('back')); b.type = 'button'; b.addEventListener('click', openHub); gxBox.appendChild(b);
  const h = E('div','gh'); h.appendChild(E('h2','', M('gxT'))); h.appendChild(E('p','', M('gxL'))); gxBox.appendChild(h);
  const note = txt => gxBox.appendChild(E('div','gxm', txt));
  const real = (planKnown && !full()) ? [] : (gxPosts || []);   /* abonnement terminé : on n'utilise plus le cache */
  const pub = {}; (gxList || []).forEach(x => { pub[x.asset] = x; }); real.forEach(x => { pub[x.asset] = pub[x.asset] || x; });
  if(!gxList && !real.length && (gxLReq || gxReq)) return note(M('gxLoad'));
  try{ const k = sessionStorage.getItem('pleroma-m-gex'); if(k && k !== '1' && !gxSel) gxSel = k; }catch(e){}
  if(!gxSel || !GXA.some(a => a[0] === gxSel)) gxSel = (GXA.find(a => pub[a[0]]) || GXA[0])[0];
  const loc = L() === 'en' ? 'en-US' : 'fr-FR';
  const bar = E('div','gxa'); gxBox.appendChild(bar);
  GXA.forEach(([k, lab]) => {
    const x = E('button', (k === gxSel ? 'on' : '') + (pub[k] ? '' : ' off')); x.type = 'button';
    x.appendChild(document.createTextNode(lab));
    x.appendChild(E('small','', pub[k] ? M('gxD').replace('{d}', new Date(pub[k].posted_at).toLocaleDateString(loc, {day:'numeric', month:'short'})) : M('gxSoon')));
    x.addEventListener('click', () => { gxSel = k; try{ sessionStorage.setItem('pleroma-m-gex', k); }catch(e){} drawGex(); });
    bar.appendChild(x);
  });
  const v = E('div'); gxBox.appendChild(v);
  const p = pub[gxSel], r = real.find(x => x.asset === gxSel);
  if(!p) return v.appendChild(E('div','gxm', M('gxNo')));
  if(!window.PleromaGex) return v.appendChild(E('div','gxm', M('gxLoad')));
  if(r && r.data) return window.PleromaGex.render(v, Object.assign({}, r.data, {label:r.label, postedAt:r.posted_at}), L());
  if(token() && gxData === 'load' && !(planKnown && !full())) return v.appendChild(E('div','gxm', M('gxLoad')));   /* abonné : on attend les vrais chiffres */
  window.PleromaGex.render(v, Object.assign(demo(), {label:p.label, postedAt:p.posted_at}), L(), {locked:true, href:'#offres'});
}
/* ---- Analyses macroéconomiques : onglet 1 = calendrier économique (fonction econ_events : mois en cours, mis en cache côté serveur) ---- */
const MC_CTRY = [['USD','US','États-Unis','United States'],['EUR','EU','Zone euro','Euro area'],['GBP','UK','Royaume-Uni','United Kingdom'],['JPY','JP','Japon','Japan'],['CNY','CN','Chine','China'],['CHF','CH','Suisse','Switzerland'],['CAD','CA','Canada','Canada'],['AUD','AU','Australie','Australia'],['NZD','NZ','Nouvelle-Zélande','New Zealand']];
const MC_IMP = {High:3, Medium:2, Low:1, Holiday:0};
const MC_TZ = [['Pacific/Honolulu','Honolulu'],['America/Los_Angeles','Los Angeles'],['America/Denver','Denver'],['America/Chicago','Chicago'],['America/New_York','New York, Montréal'],['America/Martinique','Martinique, Guadeloupe'],['America/Sao_Paulo','São Paulo'],['UTC','UTC'],['Africa/Abidjan','Dakar, Abidjan'],['Europe/London','Londres|London'],['Africa/Casablanca','Casablanca'],['Europe/Paris','Paris, Bruxelles, Berlin'],['Africa/Lagos','Lagos, Kinshasa'],['Europe/Athens','Athènes|Athens'],['Africa/Johannesburg','Johannesburg'],['Europe/Moscow','Moscou|Moscow'],['Asia/Dubai','Dubaï|Dubai'],['Indian/Reunion','La Réunion, Maurice|Réunion, Mauritius'],['Asia/Kolkata','Bombay|Mumbai'],['Asia/Bangkok','Bangkok'],['Asia/Singapore','Singapour, Hong Kong|Singapore, Hong Kong'],['Asia/Tokyo','Tokyo'],['Australia/Sydney','Sydney'],['Pacific/Noumea','Nouméa|Noumea'],['Pacific/Auckland','Auckland']];
const MCK = 'pleroma-econ-v2', MCF = 'pleroma-econ-f2';
const browserTz = (() => { try{ return Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC'; }catch(e){ return 'UTC'; } })();
let mcMo = 0;
let mcBox = null, mcEv = null, mcErr = false, mcDay = null, mcTimer = null, mcReq = null, mcSavedMsg = false;
let mcSaved = {c:['USD','EUR','GBP'], i:[3,2,1,0], tz: browserTz};
try{ const f = JSON.parse(localStorage.getItem(MCF) || 'null'); if(f && Array.isArray(f.c) && Array.isArray(f.i)) mcSaved = {c:f.c, i:f.i, tz:f.tz || browserTz}; }catch(e){}
let mcF = JSON.parse(JSON.stringify(mcSaved));
try{ const c = JSON.parse(localStorage.getItem(MCK) || 'null'); if(c && Array.isArray(c.e)) mcEv = c.e; }catch(e){}
const tzOk = tz => { try{ new Intl.DateTimeFormat('en', {timeZone: tz}); return true; }catch(e){ return false; } };
if(!tzOk(mcF.tz)) mcF.tz = 'UTC';
const keyIn = (d, tz) => { const p = new Intl.DateTimeFormat('en-CA', {timeZone: tz, year:'numeric', month:'2-digit', day:'2-digit'}).formatToParts(d); const g = t => p.find(x => x.type === t).value; return g('year') + '-' + g('month') + '-' + g('day'); };
const keyAdd = (k, n) => { const d = new Date(k + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
const offOf = tz => { try{ const p = new Intl.DateTimeFormat('en-US', {timeZone: tz, timeZoneName:'longOffset'}).formatToParts(new Date()); const v = (p.find(x => x.type === 'timeZoneName') || {}).value || 'GMT'; const m = v.match(/GMT([+-]\d{2}:\d{2})?/); return m && m[1] ? m[1] : '+00:00'; }catch(e){ return '+00:00'; } };
const offMin = o => (o[0] === '-' ? -1 : 1) * (parseInt(o.slice(1, 3)) * 60 + parseInt(o.slice(4, 6)));
function fetchEcon(){
  if(mcReq) return mcReq;
  mcReq = fetch(SB_URL + '/rest/v1/rpc/econ_events', {method:'POST', headers:{apikey:SB_KEY, Authorization:'Bearer ' + SB_KEY, 'Content-Type':'application/json'}, body:'{}'})
    .then(async r => { if(!r.ok) throw 0; const j = await r.json(); mcEv = (j && j.events) || []; mcErr = false; try{ localStorage.setItem(MCK, JSON.stringify({e: mcEv})); }catch(e){} })
    .catch(() => { mcErr = !mcEv; }).finally(() => { mcReq = null; });
  return mcReq;
}
const sameF = () => JSON.stringify(mcF) === JSON.stringify(mcSaved);
function drawMac(){
  if(!mcBox) return;
  mcBox.textContent = '';
  const loc = L() === 'en' ? 'en-GB' : 'fr-FR', en = L() === 'en', tz = mcF.tz;
  const b = E('button','mback', M('back')); b.type = 'button'; b.addEventListener('click', openHub); mcBox.appendChild(b);
  const h = E('div','gh'); h.appendChild(E('h2','', M('mcT'))); h.appendChild(E('p','', M('mcL'))); mcBox.appendChild(h);
  const tabs = E('div','mtabs'); mcBox.appendChild(tabs);
  const t1 = E('button','on', M('mcTab1')); t1.type = 'button'; tabs.appendChild(t1);
  const t2 = E('button','', M('mcTab2')); t2.type = 'button'; t2.disabled = true; tabs.appendChild(t2);
  const box = E('div','mcal'); mcBox.appendChild(box);
  /* filtres + fuseau + Save */
  const fb = E('div','mcf'); box.appendChild(fb);
  const change = () => { mcSavedMsg = false; drawMac(); };
  const g1 = E('div','grp'); g1.appendChild(E('span','', M('mcCountries'))); fb.appendChild(g1);
  MC_CTRY.forEach(([cur, code, fr, enn]) => { const x = E('button', mcF.c.includes(cur) ? 'on' : '', code); x.type = 'button'; x.title = en ? enn : fr;
    x.addEventListener('click', () => { mcF.c = mcF.c.includes(cur) ? mcF.c.filter(v => v !== cur) : mcF.c.concat(cur); change(); }); g1.appendChild(x); });
  const g2 = E('div','grp'); g2.appendChild(E('span','', M('mcImps'))); fb.appendChild(g2);
  [[3, M('mcHigh')], [2, M('mcMed')], [1, M('mcLow')], [0, M('mcHol')]].forEach(([lv, lab]) => { const x = E('button', mcF.i.includes(lv) ? 'on' : '', lab); x.type = 'button';
    x.addEventListener('click', () => { mcF.i = mcF.i.includes(lv) ? mcF.i.filter(v => v !== lv) : mcF.i.concat(lv); change(); }); g2.appendChild(x); });
  const g3 = E('div','grp'); g3.appendChild(E('span','', M('mcTz'))); fb.appendChild(g3);
  const sel = E('select'); sel.setAttribute('aria-label', M('mcTz'));
  const zones = MC_TZ.filter(z => tzOk(z[0])).map(z => z.slice());
  if(!zones.some(z => z[0] === tz)) zones.push([tz, tz.split('/').pop().replace(/_/g, ' ')]);
  if(tz !== browserTz && tzOk(browserTz) && !zones.some(z => z[0] === browserTz)) zones.push([browserTz, browserTz.split('/').pop().replace(/_/g, ' ')]);
  zones.map(z => ({id: z[0], city: (z[1].split('|')[en ? 1 : 0] || z[1].split('|')[0]), off: offOf(z[0])}))
    .sort((a, b2) => offMin(a.off) - offMin(b2.off) || (a.id === 'UTC' ? -1 : b2.id === 'UTC' ? 1 : 0))
    .forEach(z => { const o = E('option','', (z.id === 'UTC' ? 'UTC' : 'UTC' + z.off) + (z.id === 'UTC' ? '' : ' (' + z.city + ')')); o.value = z.id; if(z.id === tz) o.selected = true; sel.appendChild(o); });
  sel.addEventListener('change', () => { mcF.tz = sel.value; mcDay = null; change(); });
  g3.appendChild(sel);
  const sv = E('div','sv'); fb.appendChild(sv);
  if(mcSavedMsg) sv.appendChild(E('small','', M('mcSaved')));
  const sb = E('button','save', M('mcSave')); sb.type = 'button'; sb.disabled = sameF();
  sb.addEventListener('click', () => { mcSaved = JSON.parse(JSON.stringify(mcF)); try{ localStorage.setItem(MCF, JSON.stringify(mcSaved)); }catch(e){} mcSavedMsg = true; drawMac(); });
  sv.appendChild(sb);
  if(!mcEv){ box.appendChild(E('div','mcm', M(mcErr ? 'mcErr' : 'mcLoad'))); return; }
  /* événements filtrés, dans le fuseau choisi, triés par heure puis importance */
  const now = Date.now();
  const ev = mcEv.map(e => { const t = new Date(e.date); return {t, k: isNaN(t) ? '' : keyIn(t, tz), imp: MC_IMP[e.impact] != null ? MC_IMP[e.impact] : 1, cur: e.country, title: e.title, fc: (e.forecast || '').replace(/\|/g, ' · '), pr: (e.previous || '').replace(/\|/g, ' · ')}; })
    .filter(e => e.k && mcF.c.includes(e.cur) && mcF.i.includes(e.imp))
    .sort((a, b2) => a.t - b2.t || b2.imp - a.imp || a.title.localeCompare(b2.title));
  /* semaine du lundi au dimanche, dans le fuseau choisi */
  const today = keyIn(new Date(), tz);
  const days = [-2,-1,0,1,2,3,4].map(n => keyAdd(today, n)), month = today.slice(0, 7);
  if(!mcDay) mcDay = today;
  const lbl = (k, o) => new Date(k + 'T12:00:00Z').toLocaleDateString(loc, Object.assign({timeZone:'UTC'}, o));
  const rel = k => k === today ? M('mcToday') : k === keyAdd(today, 1) ? M('mcTom') : k === keyAdd(today, -1) ? M('mcYest') : null;
  const db = E('div','mcd'); box.appendChild(db);
  days.forEach(k => { const x = E('button', (k === mcDay ? 'on' : '') + (k === today ? ' today' : '')); x.type = 'button';
    const top = E('small','', rel(k) || lbl(k, {weekday:'short'}));
    if(ev.some(e => e.k === k && e.imp === 3)) top.appendChild(E('i'));
    x.appendChild(top); x.appendChild(E('b','', lbl(k, {day:'numeric'}))); x.appendChild(E('small','', lbl(k, {month:'short'})));
    x.addEventListener('click', () => { mcDay = k; drawMac(); }); db.appendChild(x); });
  db.appendChild(E('span','sep'));
  [['month', M('mcMonth')]].forEach(([v, lab]) => { const x = E('button', mcDay === v ? 'on' : ''); x.type = 'button';
    x.appendChild(E('small','', '')); x.appendChild(E('b','', lab)); x.appendChild(E('small','', v === 'month' ? lbl(today, {month:'long', year:'numeric'}) : ''));
    x.addEventListener('click', () => { mcDay = v; if(v === 'month') mcMo = 0; drawMac(); }); db.appendChild(x); });
  const mAdd = (m, n) => { const d = new Date(m + '-15T12:00:00Z'); d.setUTCMonth(d.getUTCMonth() + n); return d.toISOString().slice(0, 7); };
  if(mcDay === 'month'){
    const allK = mcEv.map(e => { const t = new Date(e.date); return isNaN(t) ? '' : keyIn(t, tz); }).filter(Boolean).sort();
    const minM = (allK[0] || today).slice(0, 7), maxM = (allK[allK.length - 1] || today).slice(0, 7);
    const shown = mAdd(month, mcMo);
    const nav = E('div','mcgh'); box.appendChild(nav);
    const pb = E('button','', '‹'); pb.type = 'button'; pb.title = M('mcPrevM'); pb.disabled = shown <= minM; pb.addEventListener('click', () => { mcMo--; drawMac(); });
    const nb = E('button','', '›'); nb.type = 'button'; nb.title = M('mcNextM'); nb.disabled = shown >= maxM; nb.addEventListener('click', () => { mcMo++; drawMac(); });
    nav.appendChild(pb); nav.appendChild(E('b','', lbl(shown + '-15', {month:'long', year:'numeric'}))); nav.appendChild(nb);
    const monthS = shown, first = shown + '-01', fdow = (new Date(first + 'T12:00:00Z').getUTCDay() + 6) % 7, start = keyAdd(first, -fdow);
    const g = E('table','mcg'), hr = E('tr'), th0 = E('thead'); th0.appendChild(hr); g.appendChild(th0);
    [0,1,2,3,4,5,6].forEach(n => hr.appendChild(E('th','', lbl(keyAdd(start, n), {weekday:'short'}))));
    const tbody = E('tbody'); g.appendChild(tbody);
    for(let w = 0; w < 6; w++){
      const wk0 = keyAdd(start, w * 7); if(w > 3 && wk0.slice(0, 7) !== monthS) break;
      const tr = E('tr'); tbody.appendChild(tr);
      for(let n = 0; n < 7; n++){
        const k = keyAdd(start, w * 7 + n), de = ev.filter(e => e.k === k);
        const td = E('td', (k.slice(0, 7) !== monthS ? 'out ' : '') + (k < today ? 'past ' : '') + (k === today ? 'today' : '')); tr.appendChild(td);
        const bt = E('button'); bt.type = 'button'; td.appendChild(bt);
        bt.appendChild(E('b','', lbl(k, {day:'numeric'})));
        if(de.length){
          const dots = E('span','dots'); de.filter(e => e.imp >= 2).slice(0, 8).forEach(e => dots.appendChild(E('i', e.imp === 3 ? 'h' : 'm'))); bt.appendChild(dots);
          bt.appendChild(E('small','', M('mcEvents').replace('{n}', de.length)));
        }
        bt.addEventListener('click', () => { const t = document.getElementById('mcd-' + k); if(t) t.scrollIntoView({behavior:'smooth', block:'start'}); else { mcDay = k; drawMac(); } });
      }
    }
    box.appendChild(g);
  }
  const list = mcDay === 'month' ? ev.filter(e => e.k.slice(0, 7) === mAdd(month, mcMo)) : ev.filter(e => e.k === mcDay);
  if(!list.length){ box.appendChild(E('div','mcm', M('mcNone'))); return; }
  const next = ev.find(e => e.t.getTime() > now && e.imp > 0);
  const byDay = {}; list.forEach(e => { (byDay[e.k] = byDay[e.k] || []).push(e); });
  Object.keys(byDay).sort().forEach(k => {
    const lab = lbl(k, {weekday:'long', day:'numeric', month:'long'});
    const r = rel(k); const hd = E('div','mcday', (r ? r + ' · ' : '') + lab.charAt(0).toUpperCase() + lab.slice(1)); hd.id = 'mcd-' + k; box.appendChild(hd);
    const tb = E('table','mct'), th = E('tr'); const cg = E('colgroup'); ['t','c','i','e','v','v pv'].forEach(c => cg.appendChild(E('col', c))); tb.appendChild(cg);
    [['mcTime',''],['mcCtry',''],['mcImp','i'],['mcEv',''],['mcFc','v'],['mcPr','v pv']].forEach(([key, cls]) => th.appendChild(E('th', cls, M(key))));
    const thead = E('thead'); thead.appendChild(th); tb.appendChild(thead); const body = E('tbody'); tb.appendChild(body);
    let lastT = null;
    byDay[k].forEach(e => {
      const tt = e.imp === 0 ? M('mcAll') : e.t.toLocaleTimeString(loc, {timeZone: tz, hour:'2-digit', minute:'2-digit'});
      const tr = E('tr', (tt === lastT ? 'grp ' : '') + (e.t.getTime() < now - 60000 ? 'past ' : '') + (e === next ? 'next ' : '') + (e.imp === 3 ? 'hi' : ''));
      lastT = tt;
      tr.appendChild(E('td','t', tt));
      const c = E('td','c'), cd = (MC_CTRY.find(x => x[0] === e.cur) || [0, e.cur])[1]; c.appendChild(E('span','cc', cd)); tr.appendChild(c);
      const ic = E('td','i'); const im = E('span', 'imp ' + (e.imp ? 'l' + e.imp : 'h')); if(e.imp){ im.appendChild(E('i')); im.appendChild(E('i')); im.appendChild(E('i')); } else im.textContent = M('mcHol');
      im.title = [M('mcHol'), M('mcLow'), M('mcMed'), M('mcHigh')][e.imp]; ic.appendChild(im); tr.appendChild(ic);
      const mi = im.cloneNode(true); mi.classList.add('mi'); c.appendChild(mi);
      const te = E('td','e', e.title);
      if(e === next){ const mins = Math.max(1, Math.round((e.t - now) / 60000)); const tx = mins < 60 ? mins + ' min' : mins < 1440 ? Math.floor(mins / 60) + ' h ' + String(mins % 60).padStart(2, '0') : Math.round(mins / 1440) + ' j';
        te.appendChild(E('b','', M('mcNext') + ' · ' + M('mcIn').replace('{t}', tx))); }
      tr.appendChild(te);
      tr.appendChild(E('td','v', e.fc || '—')); tr.appendChild(E('td','v pv', e.pr || '—'));
      body.appendChild(tr);
    });
    box.appendChild(tb);
  });
}
async function loadMac(){
  drawMac();
  await fetchEcon(); if(page.classList.contains('mc')) drawMac();
  clearInterval(mcTimer);
  mcTimer = setInterval(() => { if(!page.classList.contains('mc') || document.hidden) return; fetchEcon().then(() => { if(page.classList.contains('mc')) drawMac(); }); }, 5 * 60 * 1000);
}
function openMac(){ page.classList.remove('hub','gx'); page.classList.add('mc'); try{ sessionStorage.setItem('pleroma-m-mac','1'); sessionStorage.removeItem(FLAG); sessionStorage.removeItem('pleroma-m-gex'); }catch(e){} window.scrollTo(0, 0); loadMac(); }
function openGex(){ page.classList.remove('hub','mc'); page.classList.add('gx'); try{ sessionStorage.setItem('pleroma-m-gex', gxSel || '1'); sessionStorage.removeItem(FLAG); sessionStorage.removeItem('pleroma-m-mac'); }catch(e){} window.scrollTo(0, 0); loadGex(); }
function openTA(){ page.classList.remove('hub','gx','mc'); try{ sessionStorage.setItem(FLAG,'1'); sessionStorage.removeItem('pleroma-m-mac'); }catch(e){} window.scrollTo(0, 0); }
function openHub(){ page.classList.remove('gx','mc'); try{ sessionStorage.removeItem('pleroma-m-gex'); sessionStorage.removeItem('pleroma-m-mac'); }catch(e){} page.classList.add('hub'); try{ sessionStorage.removeItem(FLAG); }catch(e){} draw(); window.scrollTo(0, 0); }

if(page && wrap){
  hub = E('div'); hub.id = 'mHub';
  const head = wrap.querySelector('.head'); (head || wrap.firstChild).before(hub);
  back = E('button','mback', M('back')); back.type = 'button'; back.addEventListener('click', openHub);
  gxBox = E('div'); gxBox.id = 'mGex'; hub.after(gxBox);
  mcBox = E('div'); mcBox.id = 'mMac'; gxBox.after(mcBox);
  const tuto = wrap.querySelector('.tuto-cta'); (tuto || wrap.querySelector('#vipBox')).before(back);
  const show = () => { if(location.hash === '#vip'){ openHub(); loadPlan(); } };
  window.addEventListener('hashchange', show);
  document.querySelectorAll('.lang button').forEach(b => b.addEventListener('click', () => setTimeout(draw, 0)));
  page.classList.add('hub'); draw();
  /* au rechargement ou au retour de la connexion Google, on reste dans Analyses techniques si c'est là qu'on était */
  let ta = false; try{ ta = sessionStorage.getItem(FLAG) === '1'; }catch(e){}
  let gx = false; try{ gx = !!sessionStorage.getItem('pleroma-m-gex'); }catch(e){}
  let mc = false; try{ mc = sessionStorage.getItem('pleroma-m-mac') === '1'; }catch(e){}
  if(ta && location.hash === '#vip'){ page.classList.remove('hub'); loadPlan(); }
  else if(mc && location.hash === '#vip'){ page.classList.remove('hub'); page.classList.add('mc'); loadPlan(); loadMac(); }
  else if(gx && location.hash === '#vip'){ page.classList.remove('hub'); page.classList.add('gx'); loadPlan(); loadGex(); }
  else show();
  window.addEventListener('storage', e => { if(e.key === TOKEN_KEY){ loadPlan(); if(page.classList.contains('gx')) loadGex(); } });
}
}
