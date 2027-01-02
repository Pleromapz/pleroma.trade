/* ========= Page Offres : Custom (outil par outil) ou Elite (tout), code promo à la souscription =========
   Le prix affiché ici est indicatif : la base le recalcule et vérifie le code au moment de la commande. */
{
const TOOLS = ['ta','mc','gx','ro'];
const TP = {ta:50, mc:20, gx:30, ro:20}, ELITE = 99, SELK = 'pleroma-offer-sel';
const OT = {
fr:{
  'lead':'Composez votre formule outil par outil, ou prenez tout avec Elite.',
  'subBtn':'Souscrire', 'subCu':'Souscrire · {v} / mois', 'pickOne':'Cochez au moins un outil',
  'top':'Le plus complet',
  'lock':'Prix conservé tant que vous restez abonné',
  'month':' / mois',
  'cuD':'Choisissez uniquement les outils qui vous intéressent.',
  'eliD':'Tous nos outils réunis : analyses, lecture macroéconomique, Zones clés et RORO Index.',
  'sep':'Séparément', 'nTools':'{n} outil', 'nToolsP':'{n} outils',
  'nudge':'<b>Elite vous revient moins cher</b> et contient tous les outils pour 99 €/mois.', 'nudgeGo':'Passer à Elite',
  'pq':'Vous avez un code promo ?', 'pApply':'Appliquer', 'pPh':'CODE',
  'pOk':'Code valide : −{p} %, appliqué automatiquement à vos 3 premiers outils cochés, et conservé tant que vous restez abonné.',
  'pPick':'Choisissez jusqu’à <b>3 outils</b> sur lesquels appliquer la réduction :',
  'pBad':'Ce code n’existe pas ou n’est plus valable.', 'pUsed':'Vous avez déjà utilisé ce code sur votre compte.',
  'pAuth':'Connectez-vous pour utiliser un code promo.', 'pLogin':'Se connecter', 'pErr':'Vérification impossible pour le moment. Réessayez dans un instant.',
  'pNone':'Choisissez au moins un outil pour la réduction, ou retirez le code.',
  'cmpT':'Comparer les offres','cmpF':'Contenu', 'cmpSel':'selon vos choix', 'cmpTot':'Total',
  'fine':'Le prix auquel vous souscrivez, réduction comprise, reste le vôtre tant que votre abonnement reste actif sans interruption. Un code promo s’utilise une seule fois par compte, à la souscription de l’offre Custom. Ajouter un outil ou passer à Elite : c’est immédiat, vous payez seulement la différence pour les jours restants du mois. Retirer un outil : à votre prochaine échéance mensuelle. Un outil retiré perd définitivement sa réduction.',
  'secT':'Paiement sécurisé par Stripe',
  'secP':'Votre carte est saisie directement sur la page de Stripe, prestataire certifié au plus haut niveau de sécurité du secteur bancaire (PCI DSS niveau 1). Vos coordonnées bancaires ne passent jamais par Pleroma et ne sont jamais conservées par Pleroma.',
  'tile':'Custom ou Elite, et leur comparatif.',
  'tileStats':'Activité, marchés suivis et amplitudes.',
  'tileCom':'Réseaux sociaux et équipe.',
  'faq1':'Connectez-vous avec Google, puis choisissez une formule : Custom, avec les outils de votre choix, ou Elite, avec tous les outils. L’historique complet est consultable dès la connexion.',
  'faq4':'Un indicateur propriétaire qui mesure le sentiment de marché (risk-on / risk-off), mis à jour chaque jour de semaine. Il est inclus dans Elite, et disponible seul dans l’offre Custom.'
},
en:{
  'lead':'Build your plan tool by tool, or get everything with Elite.',
  'subBtn':'Subscribe', 'subCu':'Subscribe · {v} / month', 'pickOne':'Tick at least one tool',
  'top':'Most complete',
  'lock':'Price kept while you stay subscribed',
  'month':' / month',
  'cuD':'Pick only the tools you are interested in.',
  'eliD':'All our tools together: analyses, macro reading, Key zones and RORO Index.',
  'sep':'Separately', 'nTools':'{n} tool', 'nToolsP':'{n} tools',
  'nudge':'<b>Elite works out cheaper</b> and includes every tool for €99/month.', 'nudgeGo':'Switch to Elite',
  'pq':'Have a promo code?', 'pApply':'Apply', 'pPh':'CODE',
  'pOk':'Valid code: −{p}%, applied automatically to the first 3 tools you ticked, and kept as long as you stay subscribed.',
  'pPick':'Choose up to <b>3 tools</b> to apply the discount to:',
  'pBad':'This code does not exist or is no longer valid.', 'pUsed':'You have already used this code on your account.',
  'pAuth':'Sign in to use a promo code.', 'pLogin':'Sign in', 'pErr':'Cannot check the code right now. Please try again shortly.',
  'pNone':'Choose at least one tool for the discount, or remove the code.',
  'cmpT':'Compare plans','cmpF':'Content', 'cmpSel':'your choice', 'cmpTot':'Total',
  'fine':'The price you subscribe at, discount included, stays yours as long as your subscription stays active without interruption. A promo code can be used once per account, when subscribing to the Custom plan. Adding a tool or moving to Elite is immediate: you only pay the difference for the rest of the month. Removing a tool: at your next monthly renewal. A removed tool permanently loses its discount.',
  'secT':'Secure payment by Stripe',
  'secP':'You enter your card directly on Stripe’s page, a provider certified to the highest security level of the banking industry (PCI DSS Level 1). Your bank details never go through Pleroma and are never stored by Pleroma.',
  'tile':'Custom or Elite, side by side.',
  'tileStats':'Activity, markets covered and ranges.',
  'tileCom':'Socials and team.',
  'faq1':'Sign in with Google, then pick a plan: Custom, with the tools of your choice, or Elite, with every tool. The full history is available as soon as you sign in.',
  'faq4':'A proprietary indicator measuring market sentiment (risk-on / risk-off), updated every weekday. It is included in Elite, and available on its own in the Custom plan.'
}};
const L = () => (document.documentElement.lang === 'en' ? 'en' : 'fr');
const O = k => OT[L()][k];
const TN = {fr:{ta:'Analyses techniques', mc:'Analyse macroéconomique', gx:'Zones clés', ro:'RORO Index'}, en:{ta:'Technical analyses', mc:'Macroeconomic analysis', gx:'Key zones', ro:'RORO Index'}};
const N = k => TN[L()][k];
/* courte description de chaque outil dans la carte Elite */
const TDS = {fr:{ta:'Zones de réaction probables, en direct.', mc:'Calendrier et banques centrales.', gx:'Niveaux à surveiller, par actif.', ro:'Appétit pour le risque des marchés.'},
  en:{ta:'Probable reaction zones, live.', mc:'Calendar and central banks.', gx:'Levels to watch, per asset.', ro:'Market risk appetite.'}};
const E = (tag, cls, text) => { const e = document.createElement(tag); if(cls) e.className = cls; if(text != null) e.textContent = text; return e; };
const CHECK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12l5 5L20 7"/></svg>';
const LOCKI = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>';

/* textes partagés avec le reste du site (lead, tuile d'accueil, FAQ) */
function patchTexts(){
  if(typeof I18N === 'undefined') return;
  ['fr','en'].forEach(l=>{ const o = OT[l];
    I18N[l]['offers.lead'] = o.lead; I18N[l]['tile.offers'] = o.tile; I18N[l]['tile.stats'] = o.tileStats; I18N[l]['tile.community'] = o.tileCom; I18N[l]['faq.a1'] = o.faq1; I18N[l]['faq.a4'] = o.faq4; });
  if(typeof apply === 'function') apply();
}

{ const st = document.createElement('style'); st.textContent = `
.of-plans{display:grid;grid-template-columns:repeat(2,1fr);gap:20px;max-width:920px;margin:0 auto}
.of-plan{position:relative;border:1px solid var(--line2);border-radius:16px;background:var(--bg2);padding:30px 30px 28px;display:flex;flex-direction:column}
.of-plan.top{border-color:rgba(148,70,224,.85);box-shadow:0 0 0 1px rgba(148,70,224,.4),0 10px 40px -12px rgba(148,70,224,.6);
  background:linear-gradient(180deg,rgba(148,70,224,.10),rgba(148,70,224,0) 45%),var(--bg2)}
.of-badge{position:absolute;top:-12px;left:30px;font:500 11px var(--mono);letter-spacing:.12em;text-transform:uppercase;background:var(--violet);color:#fff;border-radius:999px;padding:5px 12px}
.of-plan .nm{font:400 22px var(--display);letter-spacing:.04em;color:var(--text)}
.of-plan .ds{color:var(--muted);font-size:14px;margin:6px 0 20px;min-height:44px}
.of-now{display:flex;align-items:baseline;gap:6px;margin:2px 0 6px}
.of-now b{font:300 58px/1 var(--display);color:var(--text)}
.of-plan.top .of-now b{color:#fff}
.of-now span{color:var(--muted);font-size:15px}
.of-lock{display:flex;align-items:center;gap:8px;font:13px var(--sans);color:var(--violet-2);margin-bottom:6px}
.of-lock svg{width:15px;height:15px;flex:0 0 auto}
.of-plan ul{list-style:none;margin:0 0 24px;padding:20px 0 0;border-top:1px solid var(--line);display:grid;gap:11px}
.of-plan li{display:flex;gap:10px;align-items:flex-start;font-size:14.5px;color:var(--text)}
.of-plan li svg{width:17px;height:17px;flex:0 0 auto;color:#7CFFA0;margin-top:2px}
.of-plan .btn{margin-top:auto;justify-content:center;width:100%}
/* Elite : la liste des outils occupe toute la hauteur de la carte, en cases comme celles de Custom */
.of-plan ul.of-eli{flex:1;grid-auto-rows:1fr;gap:10px;margin:14px 0 18px;padding:0;border-top:0}
.of-eli li{align-items:center;gap:14px;border:1px solid rgba(148,70,224,.45);border-radius:12px;padding:10px 14px;background:linear-gradient(90deg,rgba(148,70,224,.14),rgba(148,70,224,.03))}
.of-eli li svg{margin-top:0;width:19px;height:19px}
.of-eli .tx{flex:1;min-width:0}.of-eli .tx b{display:block;font-weight:500;font-size:15px;color:var(--text)}
.of-eli .tx span{display:block;font-size:12.5px;line-height:1.4;color:var(--muted);margin-top:2px}
.of-eli .p{font:500 13px var(--mono);color:var(--dim);white-space:nowrap}
.of-plan .btn:disabled{opacity:.55;cursor:not-allowed}
.of-sec{max-width:920px;margin:24px auto 0;display:flex;gap:14px;align-items:flex-start;border:1px solid rgba(124,255,160,.7);border-radius:12px;padding:14px 18px;
  background:radial-gradient(120% 160% at 0% 0%,rgba(124,255,160,.10),rgba(124,255,160,0) 55%),var(--bg2);box-shadow:0 0 0 1px rgba(124,255,160,.3),0 10px 40px -12px rgba(124,255,160,.5)}
.of-sec svg{width:20px;height:20px;flex:0 0 auto;color:#7CFFA0;margin-top:2px}
.of-sec b{display:block;font:500 14px var(--sans);color:var(--text);margin-bottom:2px}
.of-sec span{font-size:13px;line-height:1.55;color:var(--muted)}
.of-fine{max-width:920px;margin:14px auto 0;font-size:11.5px;font-style:italic;color:var(--dim);text-align:center}
#offersBox .cmp{max-width:920px;margin:56px auto 0}
@media (max-width:620px){#offersBox .cmp table{min-width:0;font-size:14px}#offersBox .cmp th,#offersBox .cmp td{padding:13px 10px}}
@media (max-width:860px){.of-plans{grid-template-columns:1fr}.of-plan .ds{min-height:0}.of-plan.top{order:-1}}
@media (max-width:560px){.of-now b{font-size:50px}}

.of-plan.cu{border-color:rgba(148,70,224,.5);background:linear-gradient(180deg,rgba(148,70,224,.07),rgba(148,70,224,0) 45%),var(--bg2)}
.of-tools{display:grid;gap:8px;margin:14px 0 16px}
.of-tool{display:grid;grid-template-columns:22px 1fr auto;align-items:center;gap:12px;border:1px solid var(--line2);border-radius:12px;padding:12px 14px;cursor:pointer;transition:border-color .15s,background .15s;user-select:none;background:none;color:var(--text);font:inherit;text-align:left;width:100%}
.of-tool:hover{border-color:rgba(148,70,224,.6)}
.of-tool.on{border-color:rgba(148,70,224,.9);background:rgba(148,70,224,.12)}
.of-tool .bx{width:20px;height:20px;border-radius:6px;border:1.5px solid var(--line2);display:grid;place-items:center}
.of-tool.on .bx{background:var(--violet);border-color:var(--violet)}
.of-tool .bx svg{width:13px;height:13px;color:#fff;opacity:0}.of-tool.on .bx svg{opacity:1}
.of-tool .n{font-weight:500;font-size:14.5px}
.of-tool .p{font:500 14px var(--mono);color:var(--muted);text-align:right;white-space:nowrap}
.of-tool .p s{color:var(--dim);margin-right:6px;font-size:12.5px}.of-tool .p em{font-style:normal;color:#7CFFA0}
.of-tag{display:inline-block;font:600 11px var(--sans);color:#7CFFA0;border:1px solid rgba(124,255,160,.5);border-radius:5px;padding:0 6px;margin-left:8px;vertical-align:1px}
.of-promo{border-top:1px solid var(--line);padding-top:16px;margin-top:2px}
.of-promo label{display:block;font-size:13.5px;color:var(--muted);margin-bottom:8px}
.of-prow{display:flex;gap:8px}
.of-prow input{flex:1;min-width:0;background:var(--bg);border:1px solid var(--line2);border-radius:10px;color:var(--text);font:500 14px var(--mono);letter-spacing:.08em;text-transform:uppercase;padding:11px 12px}
.of-prow button{background:none;border:1px solid var(--line2);border-radius:10px;color:var(--text);font:500 14px var(--sans);padding:0 16px;cursor:pointer}
.of-prow button:hover{border-color:var(--violet-2)}
.of-pmsg{font-size:13px;margin-top:8px;min-height:18px}.of-pmsg.ok{color:#7CFFA0}.of-pmsg.ko{color:#ff8fa8}
.of-pmsg button{margin-left:8px;background:none;border:1px solid var(--line2);border-radius:8px;color:var(--text);font:500 12.5px var(--sans);padding:4px 10px;cursor:pointer}
.of-pick{margin-top:6px;font-size:13px;color:var(--muted)}
.of-chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}
.of-chip{border:1px solid var(--line2);border-radius:999px;padding:6px 12px;font-size:13px;cursor:pointer;color:var(--text);background:none}
.of-chip.on{border-color:#7CFFA0;color:#7CFFA0;background:rgba(124,255,160,.08)}
.of-chip:disabled{opacity:.35;cursor:not-allowed}
.of-nudge{margin:14px 0 0;border:1px solid rgba(124,255,160,.45);background:rgba(124,255,160,.06);border-radius:12px;padding:12px 14px;font-size:13.5px;color:var(--text);display:flex;align-items:center;justify-content:space-between;gap:12px}
.of-nudge button{background:#7CFFA0;color:#0a1a10;border:0;border-radius:8px;font:600 13px var(--sans);padding:8px 12px;cursor:pointer;white-space:nowrap}
.of-sum{display:flex;justify-content:space-between;color:var(--muted);font-size:13px;margin:12px 0 0}.of-sum b{color:var(--text);font-weight:500}
.of-plan .btn:disabled{opacity:.45;cursor:not-allowed}
.of-plan .btn{margin-top:16px}
#offersBox .cmp td.px{font:500 13.5px var(--mono);color:var(--muted)}
`; document.head.appendChild(st); }

const box = document.getElementById('offersBox');
/* sélection Custom, gardée le temps d'une connexion */
let st = {tools:[], code:'', pct:null, pt:[], msg:null};   /* aucun outil coché à l'arrivée */
/* sélection gardée seulement le temps d'une connexion Google (15 min) ; sinon la page s'ouvre sans outil coché */
try{ const x = JSON.parse(sessionStorage.getItem(SELK) || 'null'); if(x && Array.isArray(x.tools) && x.at && Date.now() - x.at < 15 * 60000) st = Object.assign(st, x, {msg:null}); }catch(e){}
const save = () => { try{ sessionStorage.setItem(SELK, JSON.stringify({tools:st.tools, code:st.code, pct:st.pct, pt:st.pt, at:Date.now()})); }catch(e){} };
const sel = () => TOOLS.filter(k => st.tools.includes(k));
/* réduction appliquée automatiquement aux 3 premiers outils cochés (dans l'ordre où ils ont été cochés) */
const autoPt = () => { st.pt = st.pct ? st.tools.filter(k => TOOLS.includes(k)).slice(0, 3) : []; };
autoPt();
const priceT = k => st.pct && st.pt.includes(k) ? Math.round(TP[k] * (100 - st.pct)) / 100 : TP[k];
const total = () => sel().reduce((x, k) => x + priceT(k), 0);
const eur = v => { const n = Number(v).toLocaleString(L()==='en' ? 'en-US' : 'fr-FR', {minimumFractionDigits: v % 1 ? 2 : 0, maximumFractionDigits: 2}); return L()==='en' ? '€' + n : n + ' €'; };
const go = (plan, s) => { if(typeof openNotify === 'function') openNotify(plan, s); };
async function applyCode(code){
  st.code = String(code || '').trim().toUpperCase(); st.pct = null; st.pt = [];
  if(!st.code){ st.msg = null; save(); return render(); }
  st.msg = {k:'', t:'…'}; render();
  let r = null;
  try{ r = window.PleromaPromo ? await window.PleromaPromo(st.code) : null; }catch(e){ r = null; }
  if(r && r.ok){ st.pct = r.pct; autoPt(); st.msg = {k:'ok', t:O('pOk').replace('{p}', r.pct)}; }
  else if(r && r.why === 'auth') st.msg = {k:'ko', t:O('pAuth'), login:true};
  else if(r && r.why === 'used') st.msg = {k:'ko', t:O('pUsed')};
  else if(r) st.msg = {k:'ko', t:O('pBad')};
  else st.msg = {k:'ko', t:O('pErr')};
  save(); render();
}
function render(){
  if(!box) return;
  const ae = document.activeElement, keepCode = ae && ae.id === 'ofCode' ? ae.value : null;
  box.textContent = '';
  const grid = E('div','of-plans'); box.appendChild(grid);
  /* --- Custom --- */
  const c = E('div','of-plan cu');
  c.append(E('div','nm','Custom'), E('div','ds',O('cuD')));
  const t0 = total();
  const n = E('div','of-now'); n.append(E('b','',eur(t0)), E('span','',O('month'))); c.appendChild(n);
  const lk = E('div','of-lock'); lk.innerHTML = LOCKI; lk.appendChild(document.createTextNode(O('lock'))); c.appendChild(lk);
  const tl = E('div','of-tools');
  TOOLS.forEach(k => {
    const on = st.tools.includes(k), dis = on && st.pct && st.pt.includes(k);
    const b = E('button','of-tool' + (on ? ' on' : '')); b.type = 'button'; b.setAttribute('aria-pressed', on ? 'true' : 'false');
    const bx = E('span','bx'); bx.innerHTML = CHECK;
    const nm = E('span','n', N(k)); if(dis) nm.appendChild(E('span','of-tag','−' + st.pct + ' %'));
    const pr = E('span','p'); if(dis){ pr.append(E('s','',eur(TP[k])), E('em','',eur(priceT(k)))); } else pr.textContent = eur(TP[k]);
    b.append(bx, nm, pr);
    b.addEventListener('click', () => { st.tools = on ? st.tools.filter(x => x !== k) : st.tools.concat(k); autoPt(); save(); render(); });
    tl.appendChild(b);
  });
  c.appendChild(tl);
  /* code promo */
  const pm = E('div','of-promo'); const lb = E('label','',O('pq')); lb.htmlFor = 'ofCode'; pm.appendChild(lb);
  const row = E('div','of-prow'); const inp = E('input'); inp.id = 'ofCode'; inp.placeholder = O('pPh'); inp.autocomplete = 'off'; inp.spellcheck = false; inp.maxLength = 30; inp.value = keepCode != null ? keepCode : st.code;   /* vide par défaut */
  const ap = E('button','',O('pApply')); ap.type = 'button'; ap.addEventListener('click', () => applyCode(inp.value));
  inp.addEventListener('keydown', e => { if(e.key === 'Enter'){ e.preventDefault(); applyCode(inp.value); } });
  row.append(inp, ap); pm.appendChild(row);
  const ms = E('div','of-pmsg' + (st.msg && st.msg.k ? ' ' + st.msg.k : ''), st.msg ? st.msg.t : '');
  if(st.msg && st.msg.login){ const lg = E('button','',O('pLogin')); lg.type = 'button'; lg.addEventListener('click', () => { if(window.PleromaLogin) window.PleromaLogin(); }); ms.appendChild(lg); }
  pm.appendChild(ms);
  c.appendChild(pm);
  if(sel().length && t0 >= ELITE){ const nd = E('div','of-nudge'); const tx = E('span'); tx.innerHTML = O('nudge'); const b = E('button','',O('nudgeGo')); b.type = 'button';
    b.addEventListener('click', () => go('elite'));   /* même chose que « Souscrire » sur Elite */ nd.append(tx, b); c.appendChild(nd); }
  const k = sel().length;
  if(k){ const sm = E('div','of-sum'); sm.append(E('span','',(k > 1 ? O('nToolsP') : O('nTools')).replace('{n}', k)), E('b','',eur(t0) + O('month'))); c.appendChild(sm); }
  const bt = E('button','btn primary', k ? O('subCu').replace('{v}', eur(t0)) : O('pickOne')); bt.type = 'button'; bt.disabled = !k;
  bt.addEventListener('click', () => {
    go('custom', {tools: sel(), promo: st.pct ? st.code : null, pct: st.pct, promoTools: st.pct ? st.pt : []});
  });
  c.appendChild(bt); grid.appendChild(c);
  /* --- Elite --- */
  const e = E('div','of-plan top');
  e.appendChild(E('div','of-badge',O('top')));
  e.append(E('div','nm','Elite'), E('div','ds',O('eliD')));
  const n2 = E('div','of-now'); n2.append(E('b','',eur(ELITE)), E('span','',O('month'))); e.appendChild(n2);
  const lk2 = E('div','of-lock'); lk2.innerHTML = LOCKI; lk2.appendChild(document.createTextNode(O('lock'))); e.appendChild(lk2);
  const ul = E('ul','of-eli'); TOOLS.forEach(t => { const li = E('li'); li.innerHTML = CHECK; const tx = E('div','tx'); tx.append(E('b','',N(t)), E('span','',TDS[L()][t])); li.append(tx, E('span','p',eur(TP[t]))); ul.appendChild(li); }); e.appendChild(ul);
  const sm2 = E('div','of-sum'); sm2.append(E('span','',O('sep')), E('b','',eur(TOOLS.reduce((x, t) => x + TP[t], 0)) + O('month'))); e.appendChild(sm2);
  const b2 = E('button','btn primary',O('subBtn')); b2.type = 'button'; b2.addEventListener('click', () => go('elite')); e.appendChild(b2);
  grid.appendChild(e);
  /* paiement sécurisé : la carte est saisie chez Stripe, jamais sur le site */
  const sec = E('div','of-sec'); sec.innerHTML = LOCKI; const sx = E('div'); sx.append(E('b','',O('secT')), E('span','',O('secP'))); sec.appendChild(sx); box.appendChild(sec);
  box.appendChild(E('p','of-fine',O('fine')));
  /* comparatif */
  const cmp = E('div','cmp'); cmp.appendChild(E('h3','',O('cmpT')));
  const wr = E('div','cmp-wrap'), tb = E('table'), th = E('thead'), tr = E('tr');
  tr.append(E('th','',O('cmpF')), E('th','','Custom'), E('th','hl','Elite')); th.appendChild(tr); tb.appendChild(th);
  const bd = E('tbody');
  TOOLS.forEach(t => { const r = E('tr'); r.appendChild(E('td','',N(t))); r.appendChild(E('td','px',eur(TP[t]) + O('month')));
    const td = E('td','hl'); const y = E('span','yes'); y.innerHTML = CHECK; td.appendChild(y); r.appendChild(td); bd.appendChild(r); });
  const rt = E('tr'); const t1 = E('td'); t1.appendChild(E('b','',O('cmpTot'))); rt.append(t1, E('td','px',O('cmpSel'))); const t2 = E('td','hl'); t2.appendChild(E('b','',eur(ELITE) + O('month'))); rt.appendChild(t2); bd.appendChild(rt);
  tb.appendChild(bd); wr.appendChild(tb); cmp.appendChild(wr); box.appendChild(cmp);
  if(keepCode != null){ const i2 = document.getElementById('ofCode'); if(i2){ i2.focus(); i2.setSelectionRange(i2.value.length, i2.value.length); } }
}
patchTexts();
render();
document.querySelectorAll('.lang button').forEach(b=>b.addEventListener('click', ()=>setTimeout(()=>{ if(st.msg && st.msg.k === 'ok' && st.pct) st.msg.t = O('pOk').replace('{p}', st.pct); render(); }, 0)));
}
