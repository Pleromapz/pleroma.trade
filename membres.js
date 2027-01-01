/* versions des fichiers chargés à la demande : réglées dans index.html (window.PLEROMA_V), pour ne pas avoir à republier ce fichier */
var PV = (k, d) => { try { return (window.PLEROMA_V && window.PLEROMA_V[k]) || d; } catch (e) { return d; } };
/* ========= Espace membre : page d'accueil avec choix de l'espace (comme l'artéfact) =========
   Analyses techniques → page actuelle (en cours + historique). Les autres espaces : Elite (contenu à venir).
   Essential ou sans abonnement : titres visibles, reste flouté avec un lien vers l'offre Elite. */
{
const SB_URL = window.PLEROMA_URL;   /* adresse du projet, définie dans config.js */
const SB_KEY = window.PLEROMA_KEY;   /* clé publique du projet, définie dans config.js */
const TOKEN_KEY = window.PLEROMA_SESSION;   /* nom de la session enregistrée, défini dans config.js */
const MT = {
fr:{ eyebrow:'Membre', title:'Espace membre', lead:'Choisissez votre espace.', open:'Ouvrir', soon:'Bientôt', back:'← Espace membre',
  up:'Passer à Elite', upT:'Inclus dans l’offre Elite', plan:'Votre formule : {p}', priv:'Accès privé',
  ta:['Analyses techniques','Zones de probabilité en cours et historique complet.'],
  macro:['Analyses macroéconomiques','Calendrier, données clés et lecture des marchés.'],
  gex:['Gamma exposure','Positionnement des options et niveaux clés du marché.'],
  roro:['RORO Index Indicator','Sentiment de marché risk-on / risk-off en temps réel.'],
  cal:['Calendrier économique','Les annonces économiques importantes du mois, avec prévision et chiffre précédent.'],
  mana:['Analyse macroéconomique','L’essentiel de la semaine, le décryptage macro et le ton des banques centrales.'],
  notif:['Notifications','Choisissez vos alertes : analyses, résultats, gamma exposure, banques centrales et macro.'],
  gxT:'Gamma exposure', gxLive:'En direct', gxM:'Le <b>Gamma Exposure</b> est calculé par nos algorithmes à partir des positions sur les options de chaque actif. Il repère les niveaux où les couvertures des teneurs de marché peuvent freiner ou accélérer le prix.', gxPick:'Sélectionnez l’actif que vous souhaitez analyser', gxL:'Choisissez un actif pour voir son positionnement d’options et ses niveaux clés.', gxNone:'Aucun rendu publié pour le moment.', gxLoad:'Chargement…', gxErr:'Impossible de charger les rendus. Réessayez dans un instant.', gxD:'mis à jour le {d}', mcT:'Analyses macroéconomiques', mcL:'Les publications économiques qui font bouger les marchés ce mois-ci.', mcBack:'← Analyses macroéconomiques', mcLoad:'Chargement du calendrier…', mcErr:'Le calendrier n’a pas pu se charger. Réessayez dans un instant.', mcNone:'Le calendrier du mois sera publié ici très bientôt.', anNone:'La prochaine analyse sera publiée ici très bientôt.', tabBc:'Banques centrales', tabNews:'Actualité', cbLoad:'Chargement des banques centrales…', cbErr:'Les banques centrales n’ont pas pu se charger. Réessayez dans un instant.', roL:'Le sentiment de marché risk-on / risk-off, actualisé en temps réel toutes les 15 minutes.', roM:'Le <b>RORO Index</b> est calculé en continu par un modèle quantitatif qui combine plusieurs grands marchés pour mesurer l’appétit pour le risque, utile pour l’investissement.', gxSoon:'à venir', gxNo:'Pas encore d’analyse publiée pour cet actif. Elle apparaîtra ici dès sa mise en ligne.' },
en:{ eyebrow:'Member', title:'Member area', lead:'Choose your space.', open:'Open', soon:'Coming soon', back:'← Member area',
  up:'Upgrade to Elite', upT:'Included in the Elite plan', plan:'Your plan: {p}', priv:'Private access',
  ta:['Technical analyses','Open probability zones and the full history.'],
  macro:['Macroeconomic analyses','Calendar, key data and market reading.'],
  gex:['Gamma exposure','Options positioning and key market levels.'],
  roro:['RORO Index Indicator','Real-time risk-on / risk-off market sentiment.'],
  cal:['Economic calendar','This month’s key economic releases, with forecast and previous figure.'],
  mana:['Macroeconomic analysis','The week in brief, our macro read and central bank stances.'],
  notif:['Notifications','Choose your alerts: analyses, results, gamma exposure, central banks and macro.'],
  gxT:'Gamma exposure', gxLive:'Live', gxM:'<b>Gamma Exposure</b> is calculated by our algorithms from the options positioning of each asset. It highlights the levels where market makers’ hedging may slow down or accelerate price.', gxPick:'Select the asset you want to analyse', gxL:'Choose an asset to see its options positioning and key levels.', gxNone:'Nothing published yet.', gxLoad:'Loading…', gxErr:'Could not load the reports. Please try again shortly.', gxD:'updated {d}', mcT:'Macroeconomic analyses', mcL:'The economic releases that move markets this month.', mcBack:'← Macroeconomic analyses', mcLoad:'Loading the calendar…', mcErr:'The calendar could not load. Please try again shortly.', mcNone:'This month’s calendar will be published here very soon.', anNone:'The next analysis will be published here very soon.', tabBc:'Central banks', tabNews:'News', cbLoad:'Loading central banks…', cbErr:'Central banks could not load. Please try again shortly.', roL:'Risk-on / risk-off market sentiment, updated in real time every 15 minutes.', roM:'The <b>RORO Index</b> is calculated continuously by a quantitative model that combines several major markets to measure risk appetite, useful for investing.', gxSoon:'coming soon', gxNo:'No analysis published for this asset yet. It will appear here as soon as it is online.' }};
const L = () => (document.documentElement.lang === 'en' ? 'en' : 'fr');
const M = k => MT[L()][k];
const E = (tag, cls, text) => { const e = document.createElement(tag); if(cls) e.className = cls; if(text != null) e.textContent = text; return e; };
const IC = {
  ta:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M5 4v16M12 3v18M19 5v14"/><rect x="3.5" y="8" width="3" height="6" rx=".6" fill="currentColor"/><rect x="10.5" y="6" width="3" height="8" rx=".6"/><rect x="17.5" y="9" width="3" height="5" rx=".6" fill="currentColor"/></svg>',
  macro:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3Z"/></svg>',
  gex:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 20h18"/><path d="M4 16c3 0 3.5-9 8-9s5 9 8 9"/><path d="M12 7v13" stroke-dasharray="2 2"/></svg>',
  cal:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 9.5h17M8 3v4M16 3v4"/><rect x="7" y="12" width="3" height="2.5" rx=".5" fill="currentColor"/><rect x="14" y="15.5" width="3" height="2.5" rx=".5" fill="currentColor"/></svg>',
  roro:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 17a8 8 0 1 1 16 0"/><path d="M12 17l4-5"/><circle cx="12" cy="17" r="1.4" fill="currentColor"/></svg>'
};
IC.mana = IC.macro;
IC.notif = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M6 8a6 6 0 1 1 12 0c0 7 3 8 3 8H3s3-1 3-8"/><path d="M10.3 20a1.9 1.9 0 0 0 3.4 0"/></svg>';
const LOCK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>';
const STAR = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3Z"/></svg>';

{ const st = document.createElement('style'); st.textContent = `
#p-vip.hub .head,#p-vip.hub .tuto-cta,#p-vip.hub #vipBox,#p-vip.hub .vip-disc{display:none!important}
#p-vip:not(.hub) #mHub{display:none}
.rom b{color:var(--violet-2);font-weight:600}
#p-vip.gx .head,#p-vip.gx .tuto-cta,#p-vip.gx #vipBox,#p-vip.gx #mHub,#p-vip.gx .wrap>.mback{display:none!important}
#p-vip:not(.gx) #mGex{display:none}
#p-vip.mc .head,#p-vip.mc .tuto-cta,#p-vip.mc #vipBox,#p-vip.mc #mHub,#p-vip.mc .wrap>.mback{display:none!important}
#p-vip:not(.mc) #mMac{display:none}
.mtabs{display:flex;gap:10px;flex-wrap:wrap;margin:0 0 18px}
.mtabs button{display:inline-flex;align-items:center;gap:8px;font:600 13px Inter,sans-serif;color:#8a8d99;border:1px solid #2a2e3e;background:transparent;border-radius:999px;padding:6px 14px;cursor:pointer;min-height:34px}
.mtabs button:hover{color:#d4bcf4;border-color:rgba(148,70,224,.45)}
.mtabs button.on{color:#d4bcf4;border-color:rgba(148,70,224,.55);background:rgba(148,70,224,.14)}
.mtabs button:focus-visible{outline:2px solid #b07cf0;outline-offset:2px}
.mtabs svg{width:15px;height:15px}
#p-vip.ro .head,#p-vip.ro .tuto-cta,#p-vip.ro #vipBox,#p-vip.ro #mHub,#p-vip.ro .wrap>.mback{display:none!important}
#p-vip:not(.ro) #mRoro{display:none}
#p-vip.nt .head,#p-vip.nt .tuto-cta,#p-vip.nt #vipBox,#p-vip.nt #mHub,#p-vip.nt .wrap>.mback{display:none!important}
#p-vip:not(.nt) #mNot{display:none}
.mnotb{display:flex;align-items:center;gap:16px;width:100%;margin-top:16px;border:1px solid var(--line2);border-radius:16px;background:var(--bg2);padding:16px 20px;color:var(--text);text-decoration:none;text-align:left;transition:border-color .2s}
.mnotb:hover{border-color:rgba(148,70,224,.6)}
.mnotb .ic{width:40px;height:40px;border-radius:11px;background:rgba(148,70,224,.12);display:grid;place-items:center;flex:none;color:var(--violet-2)}
.mnotb .ic svg{width:21px;height:21px}
.mnotb b{display:block;font:400 19px var(--display)}
.mnotb span.d{display:block;color:var(--muted);font-size:13.5px}
.mnotb .tx{flex:1}
.mnotb .go{color:var(--violet-2);font-size:14px;white-space:nowrap}
#mRoro .gh{margin:6px 0 22px}
#mRoro .gh h2{font:300 clamp(30px,4vw,44px) var(--display);margin:0 0 6px}
#mRoro .gh p{color:var(--muted);margin:0}
#mRoro .gh p.rom{margin-top:12px;max-width:820px;color:var(--text);font-size:15px;line-height:1.6;border-left:3px solid var(--violet);padding:4px 0 4px 14px}
#mRoro .mback{margin:-22px 0 18px}
#mMac .gh{margin:6px 0 22px}
#mMac .gh h2{font:300 clamp(30px,4vw,44px) var(--display);margin:0 0 6px}
#mMac .gh p{color:var(--muted);margin:0}
#mMac .mback{margin:-22px 0 18px}
.mbh{font:300 clamp(26px,3.2vw,36px) var(--display);margin:44px 0 16px;color:var(--text)}
.mgrid.two{grid-template-columns:repeat(2,1fr);max-width:820px;margin-top:8px}
@media (max-width:560px){.mgrid.two{grid-template-columns:1fr}}
#mGex .gh{margin:6px 0 22px}
#mGex .gh h2{font:300 clamp(30px,4vw,44px) var(--display);margin:0 0 6px}
#mGex .gh p{color:var(--muted);margin:0}
#mGex .mback{margin:-22px 0 18px}
.gxa{display:flex;gap:10px;flex-wrap:wrap;margin:0 0 22px}
#mGex .gh p.rom{margin-top:12px;max-width:820px;color:var(--text);font-size:15px;line-height:1.6;border-left:3px solid var(--violet);padding:4px 0 4px 14px}
#mGex .gxpk{font:500 16px Inter,sans-serif;color:var(--text);margin:26px 0 14px}
#mGex .gxg{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;margin:0 0 10px}
#mGex .gxg button{position:relative;display:flex;align-items:center;gap:16px;text-align:left;padding:20px;border-radius:18px;border:1px solid rgba(148,70,224,.4);background:radial-gradient(120% 140% at 0% 0%,rgba(148,70,224,.18),rgba(18,20,28,.9) 55%);color:var(--text);cursor:pointer;box-shadow:0 14px 40px -24px rgba(148,70,224,.8);transition:transform .15s,border-color .15s,box-shadow .15s}
#mGex .gxg button:hover{transform:translateY(-2px);border-color:var(--violet);box-shadow:0 18px 44px -20px rgba(148,70,224,.95)}
#mGex .gxg button.off{opacity:.55}
#mGex .gxg .ic{flex:none;width:52px;height:52px;border-radius:14px;display:flex;align-items:center;justify-content:center;background:rgba(148,70,224,.16);border:1px solid rgba(176,124,240,.35);color:var(--violet-2)}
#mGex .gxg .ic svg{width:28px;height:28px}
#mGex .gxg b{display:block;font:500 18px var(--display);margin:0 0 3px}
#mGex .gxg small{display:block;color:var(--muted);font-size:12.5px}
#mGex .gxg .go{margin-left:auto;color:var(--violet-2);font-size:18px}
#mGex .gxa.stk{position:sticky;top:76px;z-index:20;margin:0 -12px 22px;padding:10px 12px;background:rgba(9,10,14,.92);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);border-radius:0 0 14px 14px}
@media(max-width:820px){#mGex .gxg{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:560px){#mGex .gxg{gap:10px}#mGex .gxg button{flex-direction:column;align-items:flex-start;gap:10px;padding:16px}#mGex .gxg .go{display:none}#mGex .gxa.stk{top:64px;flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none}#mGex .gxa.stk::-webkit-scrollbar{display:none}#mGex .gxa.stk button{flex:none}}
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
#mHub .mcard,#mMac .mcard,.mcard.main{border-color:rgba(148,70,224,.85);box-shadow:0 0 0 1px rgba(148,70,224,.4),0 10px 40px -12px rgba(148,70,224,.6)}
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
let plan = null, tools = [], planKnown = false;   /* null = pas connecté / sans abonnement, 'custom', 'elite', 'private' ; tools = outils de l'offre Custom */
let hub = null, back = null;

function token(){ try{ const t = JSON.parse(localStorage.getItem(TOKEN_KEY) || 'null'); return t && t.access_token ? t : null; }catch(e){ return null; } }
async function loadPlan(retry){
  const t = token();
  if(!t){ plan = null; planKnown = true; draw(); return; }
  try{
    const r = await fetch(SB_URL + '/rest/v1/subscriptions?select=plan,tools,paid_until', {headers:{apikey:SB_KEY, Authorization:'Bearer ' + t.access_token}});
    if(r.status === 401 && !retry){ setTimeout(() => loadPlan(true), 1500); return; }   /* jeton en cours de renouvellement */
    const d = r.ok ? (await r.json())[0] : null;
    plan = d && Date.parse(d.paid_until) > Date.now() ? d.plan : null; tools = plan && Array.isArray(d.tools) ? d.tools : [];
  }catch(e){ plan = null; tools = []; }
  planKnown = true;
  draw();
}
const full = () => plan === 'elite' || plan === 'private';
/* accès à un outil : ta = analyses techniques, mc = macro, gx = gamma, ro = RORO */
const tool = k => full() || (plan === 'custom' && tools.includes(k)) || (plan === 'essential' && k === 'ta');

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
function roroCard(){
  const c = card('roro', {href:'#vip', onClick: e => { e.preventDefault(); openRoro(); }});
  ['pointerenter','touchstart','focus'].forEach(ev => c.addEventListener(ev, prefetchRoro, {once:true, passive:true}));
  return c;
}
function macroCard(){
  const c = card('macro', {href:'#vip', onClick: e => { e.preventDefault(); openMac(); }});
  ['pointerenter','touchstart','focus'].forEach(ev => c.addEventListener(ev, prefetchMac, {once:true, passive:true}));
  return c;
}
function draw(){
  if(!hub) return;
  hub.textContent = '';
  const logo = document.querySelector('.hero-mark svg.mark');
  if(logo){ const l = logo.cloneNode(true); l.setAttribute('class','mark mlogo'); hub.appendChild(l); }
  hub.appendChild(E('h2','', M('title')));
  hub.appendChild(E('p','ml', M('lead')));
  if(plan) hub.appendChild(E('span','mp', M('plan').replace('{p}', plan === 'private' ? M('priv') : plan === 'elite' ? 'Elite' : 'Custom')));
  const g = E('div','mgrid'); hub.appendChild(g);
  g.appendChild(card('ta', {href:'#vip', main:true, onClick: e => { e.preventDefault(); openTA(); }}));
  ['macro','gex','roro'].forEach(k => g.appendChild(k === 'gex' ? gexCard() : k === 'macro' ? macroCard() : roroCard()));
  { const [nt, nd] = M('notif'), b = E('a','mnotb'); b.href = '#vip'; b.innerHTML = '<span class="ic">' + IC.notif + '</span>'; const tx = E('span','tx'); tx.appendChild(E('b','', nt)); tx.appendChild(E('span','d', nd)); b.appendChild(tx); b.appendChild(E('span','go', M('open') + ' →')); b.addEventListener('click', e => { e.preventDefault(); openNotif(); }); b.addEventListener('pointerenter', notifLib, {once:true}); hub.appendChild(b); }
  if(back) back.textContent = M('back');
  if(page.classList.contains('gx')) drawGex();
  if(page.classList.contains('ro')) drawRoro();
  if(page.classList.contains('nt')) drawNotif();
  if(page.classList.contains('mc')) drawMac();
  else (window.requestIdleCallback || setTimeout)(() => { prefetchGex(); prefetchMac(); if(tool('ro')) prefetchRoro(); });
}
const FLAG = 'pleroma-m-ta';
/* ---- Gamma exposure : visible par tous. Elite / privé : rendu complet (table gex_posts, protégée).
   Les autres : la liste publique (actif + date, fonction gex_list) et un rendu flouté construit sur des données de démonstration,
   pour que les vrais chiffres ne soient jamais envoyés à un non-abonné. ---- */
/* icônes des actifs pour le premier choix */
const GXI = {
  NQ:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="6" width="12" height="12" rx="2"/><rect x="9.5" y="9.5" width="5" height="5" rx="1"/><path d="M9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3"/></svg>',
  ES:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20V10M10 20V6M16 20v-8M22 20H2"/><path d="M4 8l6-4 6 6 5-5"/></svg>',
  GC:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 18l3-7h12l3 7z"/><path d="M8 11l2-5h4l2 5"/><path d="M9 14.5h6"/></svg>',
  CL:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3c3.5 4.6 6 8 6 11a6 6 0 0 1-12 0c0-3 2.5-6.4 6-11z"/><path d="M9.5 15a2.5 2.5 0 0 0 2.5 2.5"/></svg>',
  EU:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M17.5 6.5A7 7 0 1 0 17.5 17.5"/><path d="M4 10h9M4 14h9"/></svg>',
  GU:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M16 7a3.5 3.5 0 0 0-7 .5V19"/><path d="M6 19h12"/><path d="M6 13h8"/></svg>'};
const GXA = [['NQ','Nasdaq100 (NQ1)'],['ES','S&P500 (ES1)'],['GC','Gold (GC1)'],['CL','Crude Oil (CL1)'],['EU','EUR/USD (6E1)'],['GU','GBP/USD (6B1)']];
let gxBox = null, gxPosts = null, gxList = null, gxSel = null, gxReq = null, gxLReq = null, gxData = 'idle';
const GXC = 'pleroma-gex-v1', GXL = 'pleroma-gexl-v1';   /* caches locaux : affichage immédiat, puis mise à jour silencieuse */
const uid = () => { const t = token(); return t && t.user ? t.user.id : null; };
try{ const c = JSON.parse(localStorage.getItem(GXC) || 'null'); if(c && Array.isArray(c.p) && c.u && c.u === uid()) gxPosts = c.p; else localStorage.removeItem(GXC); }catch(e){}
try{ const c = JSON.parse(localStorage.getItem(GXL) || 'null'); if(c && Array.isArray(c.l)) gxList = c.l; }catch(e){}
function gexLib(){ return window.PleromaGex ? Promise.resolve() : (gexLib.p = gexLib.p || new Promise((ok, ko) => { const s = document.createElement('script'); s.src = 'gex-view.js?v=' + PV('gex', 5); s.onload = ok; s.onerror = () => { gexLib.p = null; ko(); }; document.head.appendChild(s); })); }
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
  const h = E('div','gh'); { const h2 = E('h2','', M('gxT')), lv = E('span','lvb'); lv.appendChild(E('i')); lv.appendChild(document.createTextNode(M('gxLive'))); h2.appendChild(lv); h.appendChild(h2); }
  { const pm = E('p','rom'); pm.innerHTML = M('gxM'); h.appendChild(pm); } gxBox.appendChild(h);
  const note = txt => gxBox.appendChild(E('div','gxm', txt));
  const real = (planKnown && !tool('gx')) ? [] : (gxPosts || []);   /* abonnement terminé : on n'utilise plus le cache */
  const pub = {}; (gxList || []).forEach(x => { pub[x.asset] = x; }); real.forEach(x => { pub[x.asset] = pub[x.asset] || x; });
  if(!gxList && !real.length && (gxLReq || gxReq)) return note(M('gxLoad'));
  const loc = L() === 'en' ? 'en-US' : 'fr-FR';
  const dTxt = k => pub[k] ? M('gxD').replace('{d}', new Date(pub[k].posted_at).toLocaleDateString(loc, {day:'numeric', month:'short'})) : M('gxSoon');
  /* premier choix à chaque ouverture : 6 grandes cartes ; ensuite une barre simple qui suit l'écran */
  if(!gxSel || !GXA.some(a => a[0] === gxSel)){
    gxSel = null; gxBox.appendChild(E('p','gxpk', M('gxPick')));
    const g = E('div','gxg'); gxBox.appendChild(g);
    GXA.forEach(([k, lab]) => {
      const x = E('button', pub[k] ? '' : 'off'); x.type = 'button';
      const ic = E('span','ic'); ic.innerHTML = GXI[k] || ''; x.appendChild(ic);
      const tx = E('span'); tx.appendChild(E('b','', lab)); tx.appendChild(E('small','', dTxt(k))); x.appendChild(tx); x.appendChild(E('span','go','→'));
      x.addEventListener('click', () => { gxSel = k; drawGex(); const br = gxBox.querySelector('.gxa'); if(br) window.scrollTo({top: Math.max(0, br.getBoundingClientRect().top + scrollY - 90), behavior:'smooth'}); });
      g.appendChild(x);
    });
    return;
  }
  const bar = E('div','gxa stk'); gxBox.appendChild(bar);
  GXA.forEach(([k, lab]) => {
    const x = E('button', (k === gxSel ? 'on' : '') + (pub[k] ? '' : ' off')); x.type = 'button';
    x.appendChild(document.createTextNode(lab));
    x.appendChild(E('small','', dTxt(k)));
    x.addEventListener('click', () => { gxSel = k; drawGex(); });
    bar.appendChild(x);
  });
  const v = E('div'); gxBox.appendChild(v);
  const p = pub[gxSel], r = real.find(x => x.asset === gxSel);
  if(!p) return v.appendChild(E('div','gxm', M('gxNo')));
  if(!window.PleromaGex) return v.appendChild(E('div','gxm', M('gxLoad')));
  if(r && r.data) return window.PleromaGex.render(v, Object.assign({}, r.data, {label:r.label, postedAt:r.posted_at}), L(), {embed:true});
  if(token() && gxData === 'load' && !(planKnown && !tool('gx'))) return v.appendChild(E('div','gxm', M('gxLoad')));   /* abonné : on attend les vrais chiffres */
  window.PleromaGex.render(v, Object.assign(demo(), {label:p.label, postedAt:p.posted_at}), L(), {locked:true, href:'#offres', embed:true});
}
/* ---- Analyses macroéconomiques : onglet 1 = calendrier économique posté depuis l'outil (table econ_calendar, lisible par tous) ---- */
let mcView = 'choice', mcBox = null, mcCal = null, mcErr = false, mcReq = null, mcSel = null;
const MCK = 'pleroma-econcal-v1', ANK = 'pleroma-macro-v3', ANL = 'pleroma-macrol-v1';
/* analyse macro : contenu complet réservé Elite / privé (table protégée) ; les autres ne reçoivent que la liste (type + date) et voient un aperçu flouté */
let anData = null, anList = null, anErr = false, anReq = null, anLReq = null;
try{ const c = JSON.parse(localStorage.getItem(ANK) || 'null'); if(c && Array.isArray(c.r) && c.u && c.u === uid()) anData = c.r; else localStorage.removeItem(ANK); }catch(e){}
try{ const c = JSON.parse(localStorage.getItem(ANL) || 'null'); if(c && Array.isArray(c.l)) anList = c.l; }catch(e){}
function macroLib(){ return window.PleromaMacro ? Promise.resolve() : (macroLib.p = macroLib.p || new Promise((ok, ko) => { const s = document.createElement('script'); s.src = 'macro-view.js?v=' + PV('macro', 5); s.onload = ok; s.onerror = () => { macroLib.p = null; ko(); }; document.head.appendChild(s); })); }
function fetchAna(){
  if(anReq) return anReq;
  const t = token();
  anLReq = anLReq || fetch(SB_URL + '/rest/v1/rpc/macro_list', {method:'POST', headers:{apikey:SB_KEY, Authorization:'Bearer ' + (t ? t.access_token : SB_KEY), 'Content-Type':'application/json'}, body:'{}'})
    .then(async r => { if(!r.ok) throw 0; anList = await r.json(); try{ localStorage.setItem(ANL, JSON.stringify({l: anList})); }catch(e){} })
    .catch(() => {}).finally(() => { anLReq = null; });
  const real = !t ? Promise.resolve() : fetch(SB_URL + '/rest/v1/macro_posts?select=kind,data,posted_at', {headers:{apikey:SB_KEY, Authorization:'Bearer ' + t.access_token}})
    .then(async r => { if(!r.ok) throw 0; anData = await r.json(); try{ if(anData.length) localStorage.setItem(ANK, JSON.stringify({u: uid(), r: anData})); else localStorage.removeItem(ANK); }catch(e){} })
    .catch(() => {});
  anReq = Promise.all([anLReq, real]).then(() => { anErr = !anList && !anData; }).finally(() => { anReq = null; });
  return anReq;
}
try{ const c = JSON.parse(localStorage.getItem(MCK) || 'null'); if(c && Array.isArray(c.r)) mcCal = c.r; }catch(e){}
/* banques centrales : fiches mises à jour automatiquement (table cb_live, lisible par les Elite seulement) ; les autres ne reçoivent que l'heure de la dernière vérification */
let anTab = 'bc', cbRows = null, cbStat = null, cbErr = false, cbReq = null, cbEl = null, cbKey = '';
const CBK = 'pleroma-cb-v1';
try{ const c = JSON.parse(localStorage.getItem(CBK) || 'null'); if(c && Array.isArray(c.r) && c.u && c.u === uid()) cbRows = c.r; else localStorage.removeItem(CBK); }catch(e){}
function globeLib(){ return window.PleromaGlobe ? Promise.resolve() : (globeLib.p = globeLib.p || new Promise((ok, ko) => { const s = document.createElement('script'); s.src = 'bc-globe.js?v=' + PV('globe', 1); s.onload = ok; s.onerror = () => { globeLib.p = null; ko(); }; document.head.appendChild(s); })); }
function fetchCb(){
  if(cbReq) return cbReq;
  const t = token(), h = {apikey:SB_KEY, Authorization:'Bearer ' + (t ? t.access_token : SB_KEY)};
  const st = fetch(SB_URL + '/rest/v1/rpc/cb_status', {method:'POST', headers:Object.assign({'Content-Type':'application/json'}, h), body:'{}'})
    .then(async r => { if(!r.ok) throw 0; const x = await r.json(); cbStat = (x && x[0]) || {}; }).catch(() => {});
  const real = !t ? Promise.resolve() : fetch(SB_URL + '/rest/v1/cb_live?select=id,data,checked_at,updated_at&order=ord', {headers:h})
    .then(async r => { if(!r.ok) throw 0; cbRows = await r.json(); try{ if(cbRows.length) localStorage.setItem(CBK, JSON.stringify({u: uid(), r: cbRows})); else localStorage.removeItem(CBK); }catch(e){} })
    .catch(() => {});
  cbReq = Promise.all([st, real]).then(() => { cbErr = !cbStat && !cbRows; }).finally(() => { cbReq = null; });
  return cbReq;
}
const TABIC = {bc:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3Z"/></svg>',
  news:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M4 18l5-6 4 3 7-9"/><path d="M15 6h5v5"/></svg>'};
function drawBc(){
  const elite = tool('mc'), waitPlan = token() && !planKnown;
  if(!window.PleromaGlobe || waitPlan || (elite && !cbRows && cbReq) || (!elite && !cbStat && cbReq)){ mcBox.appendChild(E('div','gxm', M('cbLoad'))); return; }
  if(elite && !cbRows){ mcBox.appendChild(E('div','gxm', M('cbErr'))); return; }
  const rows = elite ? cbRows : [], chk = elite ? null : cbStat && cbStat.checked_at;
  const key = [L(), elite ? 1 : 0, rows.map(r => r.id + r.updated_at + r.checked_at).join('|'), chk].join('#');
  if(!cbEl || cbEl._dead || key !== cbKey){ if(cbEl && cbEl._destroy) cbEl._destroy(); cbEl = window.PleromaGlobe.mount(rows, L(), elite ? {} : {locked:true, href:'#offres', checkedAt:chk}); cbKey = key; }
  mcBox.appendChild(cbEl);
}
function econLib(){ return window.PleromaEcon ? Promise.resolve() : (econLib.p = econLib.p || new Promise((ok, ko) => { const s = document.createElement('script'); s.src = 'econ-view.js?v=' + PV('econ', 5); s.onload = ok; s.onerror = () => { econLib.p = null; ko(); }; document.head.appendChild(s); })); }
function fetchCal(){
  if(mcReq) return mcReq;
  mcReq = fetch(SB_URL + '/rest/v1/econ_calendar?select=month,data,posted_at&order=month', {headers:{apikey:SB_KEY, Authorization:'Bearer ' + SB_KEY}})
    .then(async r => { if(!r.ok) throw 0; mcCal = await r.json(); mcErr = false; try{ localStorage.setItem(MCK, JSON.stringify({r: mcCal})); }catch(e){} })
    .catch(() => { mcErr = !mcCal; }).finally(() => { mcReq = null; });
  return mcReq;
}
function drawMac(){
  if(!mcBox) return;
  mcBox.textContent = '';
  const inCal = mcView !== 'choice';
  const b = E('button','mback', M(inCal ? 'mcBack' : 'back')); b.type = 'button';
  b.addEventListener('click', inCal ? () => { mcView = 'choice'; try{ sessionStorage.setItem('pleroma-m-mac','1'); }catch(e){} drawMac(); window.scrollTo(0, 0); } : openHub); mcBox.appendChild(b);
  const h = E('div','gh'); h.appendChild(E('h2','', M('mcT'))); h.appendChild(E('p','', M('mcL'))); mcBox.appendChild(h);
  if(!inCal){
    const g = E('div','mgrid two'); mcBox.appendChild(g);
    g.appendChild(card('cal', {href:'#vip', main:true, onClick: e => { e.preventDefault(); openCal(); }}));
    g.appendChild(card('mana', {href:'#vip', onClick: e => { e.preventDefault(); openAna(); }}));
    return;
  }
  if(mcView === 'ana'){
    const tabs = E('div','mtabs'); tabs.setAttribute('role','tablist'); mcBox.appendChild(tabs);
    [['bc','tabBc'],['news','tabNews']].forEach(([k, lab]) => { const x = E('button', anTab === k ? 'on' : ''); x.type = 'button'; x.setAttribute('role','tab'); x.setAttribute('aria-selected', anTab === k ? 'true' : 'false');
      x.innerHTML = TABIC[k]; x.appendChild(document.createTextNode(M(lab)));
      x.addEventListener('click', () => { if(anTab === k) return; anTab = k; drawMac(); if(k === 'bc'){ globeLib().then(drawMac, () => {}); fetchCb().then(() => { if(page.classList.contains('mc') && mcView === 'ana' && anTab === 'bc') drawMac(); }); } });
      tabs.appendChild(x); });
    if(anTab === 'bc'){ drawBc(); return; }
    const elite = tool('mc'), waitPlan = token() && !planKnown;
    const rows = elite ? (anData || []) : [];
    if(!window.PleromaMacro || waitPlan || (elite ? !anData : !anList)){ mcBox.appendChild(E('div','gxm', M(anErr ? 'mcErr' : 'mcLoad'))); return; }
    const has = k => elite ? rows.find(x => x.kind === k) : (anList || []).find(x => x.kind === k);
    const lk = elite ? null : {locked: true, href: '#offres'};
    const sdm = has('sdm');
    if(sdm){ const v = E('div'); mcBox.appendChild(v);
      window.PleromaMacro.render(v, elite ? Object.assign({}, sdm.data, {postedAt: sdm.posted_at}) : window.PleromaMacro.demoSdm(sdm.date), L(), lk || {}); }
    else mcBox.appendChild(E('div','gxm', M('anNone')));
    return;
  }
  if(!mcCal || !window.PleromaEcon){ mcBox.appendChild(E('div','gxm', M(mcErr ? 'mcErr' : 'mcLoad'))); return; }
  if(!mcCal.length){ mcBox.appendChild(E('div','gxm', M('mcNone'))); return; }
  /* le mois en cours et les suivants (un mois d'avance) ; les mois passés ne sont plus proposés */
  const now = new Date().toISOString().slice(0, 7), allM = mcCal.map(x => x.month), months = allM.filter(m => m >= now).length ? allM.filter(m => m >= now) : allM.slice(-1);
  if(!mcSel || !months.includes(mcSel)) mcSel = months.includes(now) ? now : (months.find(m => m > now) || months[months.length - 1]);
  if(months.length > 1){
    const bar = E('div','gxa'); mcBox.appendChild(bar);
    const loc = L() === 'en' ? 'en-GB' : 'fr-FR';
    months.forEach(m => { const x = E('button', m === mcSel ? 'on' : ''); x.type = 'button';
      const lab = new Date(m + '-15T12:00:00Z').toLocaleDateString(loc, {month:'long', year:'numeric', timeZone:'UTC'});
      x.appendChild(document.createTextNode(lab.charAt(0).toUpperCase() + lab.slice(1)));
      x.addEventListener('click', () => { mcSel = m; drawMac(); }); bar.appendChild(x); });
  }
  const r = mcCal.find(x => x.month === mcSel), v = E('div'); mcBox.appendChild(v);
  window.PleromaEcon.render(v, Object.assign({}, r.data, {month: r.month, postedAt: r.posted_at}), L());
}
function prefetchRoro(){ if(!token()) return; roroLib().catch(() => {}); if(!tool('ro')) return; if(!roCache.y || !prefetchRoro.done){ prefetchRoro.done = 1; const r0 = roRange; roRange = 'y'; fetchRoro(); roRange = r0; } }
function prefetchMac(){ macroLib().catch(() => {}); econLib().catch(() => {}); fetchAna(); fetchCal(); }
function prefetchCb(){ globeLib().then(() => window.PleromaGlobe.preload()).catch(() => {}); fetchCb(); }
function openAna(){ mcView = 'ana'; anTab = 'bc'; try{ sessionStorage.setItem('pleroma-m-mac','ana'); }catch(e){} window.scrollTo(0, 0); loadMac(); }
function openCal(){ mcView = 'cal'; try{ sessionStorage.setItem('pleroma-m-mac','cal'); }catch(e){} window.scrollTo(0, 0); loadMac(); }
async function loadMac(){
  if(mcView === 'choice'){ drawMac(); econLib().catch(() => {}); macroLib().catch(() => {}); fetchCal(); fetchAna(); prefetchCb(); return; }
  if(mcView === 'ana'){ macroLib().then(drawMac, () => { anErr = true; drawMac(); }); globeLib().then(drawMac, () => { cbErr = true; drawMac(); }); drawMac(); await Promise.all([fetchAna(), fetchCb()]); if(page.classList.contains('mc') && mcView === 'ana') drawMac(); return; }
  econLib().then(drawMac, () => { mcErr = true; drawMac(); });
  drawMac();
  await fetchCal(); if(page.classList.contains('mc')) drawMac();
}
/* ---- RORO Index : Elite / privé. Points reçus de l'indicateur (table roro_points, protégée) ---- */
let roDaily = null, roBox = null, roPts = null, roErr = false, roReq = null, roRange = 'y', roTimer = null, roFor = null;
const RO_DAYS = {m: 31, q: 92, h: 183, y: 366, a: 0};
/* cache local (par compte) : la page s'affiche tout de suite avec les dernières données, puis se met à jour */
const ROC = 'pleroma-roro-v1';
let roCache = {};
try{ const c = JSON.parse(localStorage.getItem(ROC) || 'null'); if(c && c.u && c.u === uid()){ roCache = c.s || {}; roDaily = c.d || null; roPts = roCache.y || null; if(roPts) roFor = 'y'; } else localStorage.removeItem(ROC); }catch(e){}
const roSave = () => { try{ localStorage.setItem(ROC, JSON.stringify({u: uid(), s: roCache, d: roDaily})); }catch(e){} };
function roroLib(){ return window.PleromaRoro ? Promise.resolve() : (roroLib.p = roroLib.p || new Promise((ok, ko) => { const s = document.createElement('script'); s.src = 'roro-view.js?v=' + PV('roro', 9); s.onload = ok; s.onerror = () => { roroLib.p = null; ko(); }; document.head.appendChild(s); })); }
function fetchRoro(){
  const t = token();
  if(!t){ roPts = []; return Promise.resolve(); }
  if(planKnown && !tool('ro')) return Promise.resolve();   /* pas d'accès RORO : aperçu flouté avec des données fictives, rien à charger */
  if(roReq && roReq.rg === roRange) return roReq;
  if(!fetchRoro.d){ fetchRoro.d = 1; fetch(SB_URL + '/rest/v1/rpc/roro_daily', {method:'POST', headers:{apikey:SB_KEY, Authorization:'Bearer ' + t.access_token, 'Content-Type':'application/json'}, body:'{}'})
    .then(r => r.ok ? r.json() : null).then(d => { if(Array.isArray(d)){ roDaily = d; roSave(); if(page.classList.contains('ro')) drawRoro(); } }).catch(() => { fetchRoro.d = 0; }); }
  /* courbe adaptée à la période : détail en 15 min sur les périodes courtes, historique journalier sur « Tout » */
  const rg = roRange, d = RO_DAYS[rg] || 0, from = d ? new Date(Date.now() - (d + 3) * 864e5).toISOString() : null;
  roReq = fetch(SB_URL + '/rest/v1/rpc/roro_series', {method:'POST', headers:{apikey:SB_KEY, Authorization:'Bearer ' + t.access_token, 'Content-Type':'application/json'}, body: JSON.stringify({p_from: from})})
    .then(async r => { if(!r.ok) throw 0; const j = await r.json(); roCache[rg] = j; roSave(); if(roRange === rg){ roPts = j; roFor = rg; } roErr = false; })
    .catch(() => { roErr = !roPts; }).finally(() => { if(roReq && roReq.rg === rg) roReq = null; });
  roReq.rg = rg;
  return roReq;
}
function drawRoro(){
  if(!roBox) return;
  roBox.textContent = '';
  const b = E('button','mback', M('back')); b.type = 'button'; b.addEventListener('click', openHub); roBox.appendChild(b);
  const h = E('div','gh'); h.appendChild(E('h2','', M('roro')[0])); h.appendChild(E('p','', M('roL'))); { const pm = E('p','rom'); pm.innerHTML = M('roM'); h.appendChild(pm); } roBox.appendChild(h);
  if(planKnown && !tool('ro')){
    if(!window.PleromaRoro){ roBox.appendChild(E('div','gxm', M(roErr ? 'gxErr' : 'gxLoad'))); return; }
    const lv = E('div'); roBox.appendChild(lv);
    window.PleromaRoro.render(lv, [], L(), {locked: true, href: '#offres', range: roRange, onRange: r => { roRange = r; drawRoro(); }});
    return;
  }
  if(token() && !planKnown && !roPts){ roBox.appendChild(E('div','gxm', M('gxLoad'))); return; }
  if(!roPts || !window.PleromaRoro){ roBox.appendChild(E('div','gxm', M(roErr ? 'gxErr' : 'gxLoad'))); return; }
  const v = E('div'); roBox.appendChild(v);
  window.PleromaRoro.render(v, roPts, L(), {daily: roDaily, range: roRange, onRange: r => { roRange = r; if(roCache[r]){ roPts = roCache[r]; roFor = r; } drawRoro(); fetchRoro().then(() => { if(page.classList.contains('ro')) drawRoro(); }); }});
}
async function loadRoro(){
  roroLib().then(drawRoro, () => { roErr = true; drawRoro(); });
  drawRoro();
  await fetchRoro(); if(page.classList.contains('ro')) drawRoro();
  clearInterval(roTimer);
  roTimer = setInterval(() => { if(!page.classList.contains('ro') || document.hidden) return; fetchRoro().then(() => { if(page.classList.contains('ro')) drawRoro(); }); }, 60000);
}
function openRoro(){ roRange = 'y'; if(roCache.y){ roPts = roCache.y; roFor = 'y'; } page.classList.remove('hub','gx','mc','nt'); page.classList.add('ro'); try{ sessionStorage.setItem('pleroma-m-roro','1'); sessionStorage.removeItem('pleroma-m-not'); sessionStorage.removeItem(FLAG); sessionStorage.removeItem('pleroma-m-gex'); sessionStorage.removeItem('pleroma-m-mac'); }catch(e){} window.scrollTo(0, 0); loadRoro(); }
function openMac(){ mcView = 'choice'; page.classList.remove('hub','gx','ro','nt'); page.classList.add('mc'); try{ sessionStorage.setItem('pleroma-m-mac','1'); sessionStorage.removeItem(FLAG); sessionStorage.removeItem('pleroma-m-not'); sessionStorage.removeItem('pleroma-m-gex'); sessionStorage.removeItem('pleroma-m-roro'); }catch(e){} window.scrollTo(0, 0); loadMac(); }
function openGex(){ gxSel = null; page.classList.remove('hub','mc','ro','nt'); page.classList.add('gx'); try{ sessionStorage.setItem('pleroma-m-gex', '1'); sessionStorage.removeItem('pleroma-m-not'); sessionStorage.removeItem(FLAG); sessionStorage.removeItem('pleroma-m-mac'); sessionStorage.removeItem('pleroma-m-roro'); }catch(e){} window.scrollTo(0, 0); loadGex(); }
function openTA(){ page.classList.remove('hub','gx','mc','ro','nt'); try{ sessionStorage.removeItem('pleroma-m-not'); }catch(e){} try{ sessionStorage.setItem(FLAG,'1'); sessionStorage.removeItem('pleroma-m-mac'); sessionStorage.removeItem('pleroma-m-roro'); }catch(e){} window.scrollTo(0, 0); }
/* ---- Notifications : visible par tous, réglable par les membres (notif.js chargé à la demande) ---- */
let ntBox = null;
function notifLib(){ return window.PleromaNotif ? Promise.resolve() : (notifLib.p = notifLib.p || new Promise((ok, ko) => { const s = document.createElement('script'); s.src = 'notif.js?v=' + PV('notif', 4); s.onload = ok; s.onerror = () => { notifLib.p = null; ko(); }; document.head.appendChild(s); })); }
function drawNotif(){ if(!ntBox) return; notifLib().then(() => window.PleromaNotif.mount(ntBox, {url:SB_URL, key:SB_KEY, token, plan:() => plan, planKnown:() => planKnown, lang:L, back:openHub}), () => {}); }
function openNotif(){ page.classList.remove('hub','gx','mc','ro'); page.classList.add('nt'); try{ sessionStorage.setItem('pleroma-m-not','1'); sessionStorage.removeItem(FLAG); sessionStorage.removeItem('pleroma-m-gex'); sessionStorage.removeItem('pleroma-m-mac'); sessionStorage.removeItem('pleroma-m-roro'); }catch(e){} window.scrollTo(0, 0); drawNotif(); loadPlan(); }
function openHub(){ page.classList.remove('gx','mc','ro','nt'); try{ sessionStorage.removeItem('pleroma-m-not'); }catch(e){} try{ sessionStorage.removeItem('pleroma-m-gex'); sessionStorage.removeItem('pleroma-m-mac'); sessionStorage.removeItem('pleroma-m-roro'); }catch(e){} page.classList.add('hub'); try{ sessionStorage.removeItem(FLAG); }catch(e){} draw(); window.scrollTo(0, 0); }

if(page && wrap){
  hub = E('div'); hub.id = 'mHub';
  const head = wrap.querySelector('.head'); (head || wrap.firstChild).before(hub);
  back = E('button','mback', M('back')); back.type = 'button'; back.addEventListener('click', openHub);
  gxBox = E('div'); gxBox.id = 'mGex'; hub.after(gxBox);
  mcBox = E('div'); mcBox.id = 'mMac'; gxBox.after(mcBox);
  roBox = E('div'); roBox.id = 'mRoro'; mcBox.after(roBox);
  ntBox = E('div'); ntBox.id = 'mNot'; roBox.after(ntBox);
  const tuto = wrap.querySelector('.tuto-cta'); (tuto || wrap.querySelector('#vipBox')).before(back);
  const show = () => { if(location.hash === '#vip'){ openHub(); loadPlan(); } };
  /* connexion ou déconnexion : le bouton du compte est redessiné, on recharge la formule */
  const ab = document.getElementById('authBtn');
  let wasIn = !!token();
  if(ab && window.MutationObserver) new MutationObserver(() => { const now = !!token(); if(now !== wasIn){ wasIn = now; planKnown = false; loadPlan(); if(now) lgInit(); } }).observe(ab, {childList:true});
  window.addEventListener('hashchange', show);
  /* bouton du compte (en haut à droite) : toujours la page de choix de l'espace membre, même depuis une sous-page */
  const acct = document.getElementById('authBtn');
  if(acct) acct.addEventListener('click', () => { if(token() && location.hash === '#vip'){ openHub(); loadPlan(); } });
  document.querySelectorAll('.lang button').forEach(b => b.addEventListener('click', () => setTimeout(draw, 0)));
  page.classList.add('hub'); draw();
  prefetchMac();   /* analyse macro et calendrier chargés dès l'ouverture du site : affichage immédiat au clic */
  /* au rechargement ou au retour de la connexion Google, on reste dans Analyses techniques si c'est là qu'on était */
  try{ const q = new URLSearchParams(location.search), o = q.get('ouvrir');
    if(o){ ['pleroma-m-gex','pleroma-m-mac','pleroma-m-roro','pleroma-m-not',FLAG].forEach(k => sessionStorage.removeItem(k));
      if(o === 'ta') sessionStorage.setItem(FLAG,'1');
      else if(/^gx-[A-Z]{2}$/.test(o)) sessionStorage.setItem('pleroma-m-gex', o.slice(3));
      else if(o === 'bc' || o === 'mc'){ sessionStorage.setItem('pleroma-m-mac','ana'); if(o === 'mc') anTab = 'news'; }
      else if(o === 'notif') sessionStorage.setItem('pleroma-m-not','1');
      else if(o === 'cal') sessionStorage.setItem('pleroma-m-mac','cal');
      else if(o === 'ro') sessionStorage.setItem('pleroma-m-roro','1');
      q.delete('ouvrir'); history.replaceState(null, '', location.pathname + (q.toString() ? '?' + q : '') + '#vip'); } }catch(e){}
  let nt = false; try{ nt = sessionStorage.getItem('pleroma-m-not') === '1'; }catch(e){}
  let ta = false; try{ ta = sessionStorage.getItem(FLAG) === '1'; }catch(e){}
  let gx = false; try{ gx = !!sessionStorage.getItem('pleroma-m-gex'); }catch(e){}
  let ro = false; try{ ro = !!sessionStorage.getItem('pleroma-m-roro'); }catch(e){}
  let mc = false; try{ const v = sessionStorage.getItem('pleroma-m-mac'); mc = !!v; if(v === 'cal' || v === 'ana') mcView = v; }catch(e){}
  if(nt && location.hash === '#vip'){ page.classList.remove('hub'); page.classList.add('nt'); loadPlan(); drawNotif(); }
  else if(ta && location.hash === '#vip'){ page.classList.remove('hub'); loadPlan(); }
  else if(mc && location.hash === '#vip'){ page.classList.remove('hub'); page.classList.add('mc'); loadPlan(); loadMac(); }
  else if(ro && location.hash === '#vip'){ page.classList.remove('hub'); page.classList.add('ro'); loadPlan(); loadRoro(); }
  else if(gx && location.hash === '#vip'){ try{ const k = sessionStorage.getItem('pleroma-m-gex'); if(/^[A-Z]{2}$/.test(k || '')){ gxSel = k; sessionStorage.setItem('pleroma-m-gex','1'); } }catch(e){} page.classList.remove('hub'); page.classList.add('gx'); loadPlan(); loadGex(); }
  else show();
  /* langue du compte : utilisée pour les notifications ; sur un nouvel appareil, on reprend la dernière langue choisie */
  let lgSent = null;
  function lgSync(){ const t = token(); if(!t) return; const l = L(), k = l + (t.user ? t.user.id : ''); if(lgSent === k) return; lgSent = k;
    fetch(SB_URL + '/rest/v1/rpc/notif_lang_set', {method:'POST', headers:{apikey:SB_KEY, Authorization:'Bearer ' + t.access_token, 'Content-Type':'application/json'}, body:JSON.stringify({p_lang:l})}).catch(() => { lgSent = null; }); }
  async function lgInit(){ const t = token(); if(!t) return; let local = null; try{ local = localStorage.getItem('pleroma-lang'); }catch(e){}
    if(!local){ try{ const r = await fetch(SB_URL + '/rest/v1/notif_prefs?select=lang', {headers:{apikey:SB_KEY, Authorization:'Bearer ' + t.access_token}}); const d = r.ok ? (await r.json())[0] : null;
      if(d && (d.lang === 'fr' || d.lang === 'en')){ lgSent = d.lang + (t.user ? t.user.id : ''); if(d.lang !== L()){ const b = document.querySelector('.lang button[data-lang="' + d.lang + '"]'); if(b) b.click(); } return; } }catch(e){} }
    lgSync(); }
  if(window.MutationObserver) new MutationObserver(lgSync).observe(document.documentElement, {attributes:true, attributeFilter:['lang']});
  setTimeout(lgInit, 1500);
  window.addEventListener('storage', e => { if(e.key === TOKEN_KEY){ loadPlan(); fetchAna().then(() => { if(page.classList.contains('mc')) drawMac(); }); if(page.classList.contains('gx')) loadGex(); if(page.classList.contains('ro')) loadRoro(); } });
}
/* compte, abonnement et souscription */
{ const cs = document.createElement('script'); cs.src = 'compte.js?v=' + PV('compte', 4); document.head.appendChild(cs); }
}
