/* ========= Page Offres : 2 formules, tarif de lancement conservé tant que l'abonnement reste actif + compte à rebours =========
   Script autonome. Après la date limite, les nouveaux tarifs s'affichent automatiquement. */
{
const DEADLINE = Date.parse('2027-01-30T00:00:00+01:00');
const PLANS = [
  {id:'Essential', now:30, next:50, feats:['off.f1']},
  {id:'Elite', now:100, next:150, feats:['off.f1','off.f2','off.f3','off.f4'], top:true}
];
const FEATS = ['off.f1','off.f2','off.f3','off.f4'];
const OT = {
fr:{
  'lead':'Deux formules, selon ce que vous voulez suivre.',
  'subBtn':'Souscrire',
  'pill':'Tarif de lancement',
  'hTitle':'Le prix d’aujourd’hui reste le vôtre.',
  'hSub':'Les tarifs sont amenés à évoluer. Le prix auquel vous souscrivez reste le vôtre tant que votre abonnement reste actif.',
  'cdL':'Fin du tarif de lancement dans',
  'd':'jours','h':'heures','m':'min','s':'sec',
  'cdDate':'Passage aux nouveaux tarifs le 30 janvier 2027',
  'top':'Le plus complet',
  'from':'dès le 30/01/2027',
  'then':'Puis {p} € / mois pour les nouveaux membres',
  'save':'{s} € économisés chaque année',
  'lock':'Prix conservé tant que vous restez abonné',
  'month':' / mois',
  'essD':'Toutes nos analyses de zones, en cours et historique.',
  'eliD':'L’offre complète : analyses, lecture macroéconomique, Gamma exposure et RORO Index.',
  'tlT':'Comment évoluent les prix',
  'tl1t':'Aujourd’hui','tl1d':'Tarif de lancement : 30 € et 100 € par mois.',
  'tl2t':'30 janvier 2027','tl2d':'Les tarifs passent à 50 € et 150 € par mois.',
  'tl3t':'Ensuite','tl3d':'Hausses progressives au fil des nouveautés.',
  'tlLock':'Vous conservez votre prix de souscription, même si les tarifs changent, tant que votre abonnement reste actif.',
  'cmpT':'Comparer les offres','cmpF':'Contenu',
  'fine':'Vous conservez votre prix de souscription, même si les tarifs changent, tant que votre abonnement reste actif sans interruption. Si l’abonnement prend fin, une nouvelle souscription se fait au tarif alors affiché. Passage d’Essential à Elite : c’est le tarif Elite affiché le jour du changement qui s’applique, puis il est conservé dans les mêmes conditions.',
  'secT':'Paiement sécurisé par Stripe',
  'secP':'Votre carte est saisie directement sur la page de Stripe, prestataire certifié au plus haut niveau de sécurité du secteur bancaire (PCI DSS niveau 1). Vos coordonnées bancaires ne passent jamais par Pleroma et ne sont jamais conservées par Pleroma.',
  'after':'Nouveaux tarifs en vigueur',
  'tile':'Les deux formules et leur comparatif.',
  'tileStats':'Activité, marchés suivis et amplitudes.',
  'tileCom':'Réseaux sociaux et équipe.',
  'faq1':'Connectez-vous avec Google, puis choisissez une formule : Essential ou Elite. L’historique complet est consultable dès la connexion.',
  'faq4':'Un indicateur propriétaire qui mesure le sentiment de marché (risk-on / risk-off) en temps réel. Il est inclus dans la formule Elite.'
},
en:{
  'lead':'Two plans, depending on what you want to follow.',
  'subBtn':'Subscribe',
  'pill':'Launch pricing',
  'hTitle':'Today’s price stays yours.',
  'hSub':'Prices are likely to change over time. The price you subscribe at stays yours as long as your subscription stays active.',
  'cdL':'Launch pricing ends in',
  'd':'days','h':'hours','m':'min','s':'sec',
  'cdDate':'New prices from January 30, 2027',
  'top':'Most complete',
  'from':'from 01/30/2027',
  'then':'Then €{p} / month for new members',
  'save':'€{s} saved every year',
  'lock':'Price kept while you stay subscribed',
  'month':' / month',
  'essD':'All our zone analyses, open and history.',
  'eliD':'The complete plan: analyses, macro reading, Gamma exposure and RORO Index.',
  'tlT':'How prices will change',
  'tl1t':'Today','tl1d':'Launch pricing: €30 and €100 per month.',
  'tl2t':'January 30, 2027','tl2d':'Prices move to €50 and €150 per month.',
  'tl3t':'After that','tl3d':'Gradual increases as new features arrive.',
  'tlLock':'You keep your subscription price, even if prices change, as long as your subscription stays active.',
  'cmpT':'Compare plans','cmpF':'Content',
  'fine':'You keep your subscription price, even if prices change, as long as your subscription stays active without interruption. If the subscription ends, a new subscription is charged at the price shown at that time. Upgrading from Essential to Elite: the Elite price shown on the day of the change applies, then it is kept under the same conditions.',
  'secT':'Secure payment by Stripe',
  'secP':'You enter your card directly on Stripe’s page, a provider certified to the highest security level of the banking industry (PCI DSS Level 1). Your bank details never go through Pleroma and are never stored by Pleroma.',
  'after':'New prices in effect',
  'tile':'Both plans side by side.',
  'tileStats':'Activity, markets covered and ranges.',
  'tileCom':'Socials and team.',
  'faq1':'Sign in with Google, then pick a plan: Essential or Elite. The full history is available as soon as you sign in.',
  'faq4':'A proprietary indicator measuring market sentiment (risk-on / risk-off) in real time. It is included in the Elite plan.'
}};
const L = () => (document.documentElement.lang === 'en' ? 'en' : 'fr');
const O = k => OT[L()][k];
const FT = {fr:{'off.f1':'Accès à toutes les analyses techniques membres','off.f2':'Accès aux analyses macroéconomiques','off.f3':'Accès au Gamma exposure','off.f4':'RORO Index Indicator'},
            en:{'off.f1':'Access to all member technical analyses','off.f2':'Access to macroeconomic analyses','off.f3':'Access to Gamma exposure','off.f4':'RORO Index Indicator'}};
const F = k => FT[L()][k];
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
.of-hero{position:relative;overflow:hidden;max-width:920px;margin-left:auto;margin-right:auto;border:1px solid rgba(148,70,224,.85);border-radius:16px;padding:34px 36px;margin-bottom:32px;
  background:radial-gradient(120% 140% at 0% 0%,rgba(148,70,224,.22),rgba(148,70,224,0) 55%),var(--bg2);
  box-shadow:0 0 0 1px rgba(148,70,224,.4),0 10px 40px -12px rgba(148,70,224,.6);display:grid;grid-template-columns:1.25fr 1fr;gap:34px;align-items:center}
.of-pill{display:inline-flex;align-items:center;gap:8px;font:500 11.5px var(--mono);letter-spacing:.14em;text-transform:uppercase;color:#7CFFA0;
  border:1px solid rgba(124,255,160,.35);background:rgba(124,255,160,.07);border-radius:999px;padding:5px 12px;margin-bottom:16px}
.of-pill i{width:7px;height:7px;border-radius:50%;background:#7CFFA0;box-shadow:0 0 0 0 rgba(124,255,160,.6);animation:ofp 1.8s infinite}
@keyframes ofp{0%{box-shadow:0 0 0 0 rgba(124,255,160,.55)}70%{box-shadow:0 0 0 9px rgba(124,255,160,0)}100%{box-shadow:0 0 0 0 rgba(124,255,160,0)}}
.of-hero h3{font:300 clamp(26px,3.2vw,36px)/1.15 var(--display);margin:0 0 12px;color:var(--text)}
.of-hero p{color:var(--muted);font-size:15px;line-height:1.6;margin:0;max-width:52ch}
.of-cd{text-align:center}
.of-cd small{display:block;font:12px var(--sans);color:var(--muted);margin-bottom:12px;letter-spacing:.02em}
.of-cd .u{display:grid;grid-template-columns:repeat(4,1fr);gap:10px}
.of-cd .u div{border:1px solid var(--line2);background:rgba(10,11,16,.6);border-radius:12px;padding:14px 6px 10px}
.of-cd .u b{display:block;font:300 clamp(28px,3.4vw,40px)/1 var(--display);color:var(--text);font-variant-numeric:tabular-nums}
.of-cd .u span{display:block;font:11px var(--sans);color:var(--dim);margin-top:7px;text-transform:uppercase;letter-spacing:.1em}
.of-cd em{display:block;font:italic 12px var(--sans);color:var(--dim);margin-top:12px}
.of-plans{display:grid;grid-template-columns:repeat(2,1fr);gap:20px;max-width:920px;margin:0 auto}
.of-plan{position:relative;border:1px solid var(--line2);border-radius:16px;background:var(--bg2);padding:30px 30px 28px;display:flex;flex-direction:column}
.of-plan.top{border-color:rgba(148,70,224,.85);box-shadow:0 0 0 1px rgba(148,70,224,.4),0 10px 40px -12px rgba(148,70,224,.6);
  background:linear-gradient(180deg,rgba(148,70,224,.10),rgba(148,70,224,0) 45%),var(--bg2)}
.of-badge{position:absolute;top:-12px;left:30px;font:500 11px var(--mono);letter-spacing:.12em;text-transform:uppercase;background:var(--violet);color:#fff;border-radius:999px;padding:5px 12px}
.of-plan .nm{font:400 22px var(--display);letter-spacing:.04em;color:var(--text)}
.of-plan .ds{color:var(--muted);font-size:14px;margin:6px 0 20px;min-height:44px}
.of-was{display:flex;align-items:baseline;gap:8px;font:13px var(--sans);color:var(--dim)}
.of-was s{position:relative;display:inline-block;font:400 21px var(--display);color:#b9bcc8;text-decoration:none;padding:0 2px}
.of-was s::after{content:"";position:absolute;left:-3px;right:-3px;top:50%;height:2px;border-radius:2px;background:#ff6b7f;transform:rotate(-18deg);transform-origin:center}
.of-now{display:flex;align-items:baseline;gap:6px;margin:2px 0 6px}
.of-now b{font:300 58px/1 var(--display);color:var(--text)}
.of-plan.top .of-now b{color:#fff}
.of-now span{color:var(--muted);font-size:15px}
.of-save{display:inline-flex;align-self:flex-start;font:500 12.5px var(--sans);color:#7CFFA0;background:rgba(124,255,160,.08);border:1px solid rgba(124,255,160,.25);border-radius:6px;padding:4px 10px;margin-bottom:10px}
.of-lock{display:flex;align-items:center;gap:8px;font:13px var(--sans);color:var(--violet-2);margin-bottom:6px}
.of-lock svg{width:15px;height:15px;flex:0 0 auto}
.of-then{font-size:12px;color:var(--dim);margin-bottom:20px}
.of-plan ul{list-style:none;margin:0 0 24px;padding:20px 0 0;border-top:1px solid var(--line);display:grid;gap:11px}
.of-plan li{display:flex;gap:10px;align-items:flex-start;font-size:14.5px;color:var(--text)}
.of-plan li svg{width:17px;height:17px;flex:0 0 auto;color:#7CFFA0;margin-top:2px}
.of-plan .btn{margin-top:auto;justify-content:center;width:100%}
.of-tl{max-width:920px;margin:44px auto 0;border:1px solid var(--line);border-radius:14px;background:var(--bg2);padding:26px 28px}
.of-tl h4{font:300 22px var(--display);margin:0 0 20px;color:var(--text)}
.of-steps{display:grid;grid-template-columns:repeat(3,1fr);gap:0;position:relative}
.of-steps::before{content:"";position:absolute;left:8px;right:8px;top:7px;height:2px;background:linear-gradient(90deg,#7CFFA0,var(--violet) 50%,var(--line2))}
.of-steps div{position:relative;padding:26px 14px 0 0}
.of-steps div::before{content:"";position:absolute;top:0;left:0;width:16px;height:16px;border-radius:50%;background:var(--bg2);border:2px solid var(--line2)}
.of-steps div:nth-child(1)::before{border-color:#7CFFA0;background:#7CFFA0;box-shadow:0 0 0 5px rgba(124,255,160,.15)}
.of-steps div:nth-child(2)::before{border-color:var(--violet)}
.of-steps b{display:block;font:500 13.5px var(--sans);color:var(--text);margin-bottom:4px}
.of-steps span{font-size:13px;color:var(--muted);line-height:1.5}
.of-tl p{display:flex;gap:10px;align-items:center;margin:22px 0 0;padding-top:18px;border-top:1px solid var(--line);font-size:14px;color:var(--violet-2)}
.of-tl p svg{width:17px;height:17px;flex:0 0 auto}
.of-sec{max-width:920px;margin:24px auto 0;display:flex;gap:14px;align-items:flex-start;border:1px solid rgba(124,255,160,.7);border-radius:12px;padding:14px 18px;
  background:radial-gradient(120% 160% at 0% 0%,rgba(124,255,160,.10),rgba(124,255,160,0) 55%),var(--bg2);box-shadow:0 0 0 1px rgba(124,255,160,.3),0 10px 40px -12px rgba(124,255,160,.5)}
.of-sec svg{width:20px;height:20px;flex:0 0 auto;color:#7CFFA0;margin-top:2px}
.of-sec b{display:block;font:500 14px var(--sans);color:var(--text);margin-bottom:2px}
.of-sec span{font-size:13px;line-height:1.55;color:var(--muted)}
.of-fine{max-width:920px;margin:14px auto 0;font-size:11.5px;font-style:italic;color:var(--dim);text-align:center}
#offersBox .cmp{max-width:920px;margin:56px auto 0}
@media (max-width:620px){#offersBox .cmp table{min-width:0;font-size:14px}#offersBox .cmp th,#offersBox .cmp td{padding:13px 10px}}
@media (max-width:860px){.of-hero{grid-template-columns:1fr;padding:26px 22px;gap:24px}.of-plans{grid-template-columns:1fr}.of-plan .ds{min-height:0}}
@media (max-width:560px){.of-steps{grid-template-columns:1fr;gap:18px}.of-steps::before{left:7px;right:auto;top:8px;bottom:8px;width:2px;height:auto;background:linear-gradient(180deg,#7CFFA0,var(--violet) 50%,var(--line2))}
  .of-steps div{padding:0 0 0 30px}.of-now b{font-size:50px}}
`; document.head.appendChild(st); }

const box = document.getElementById('offersBox');
let timer = null, cdEls = null;
const pad = n => String(n).padStart(2, '0');
function tick(){
  if(!cdEls) return;
  const ms = DEADLINE - Date.now();
  if(ms <= 0){ clearInterval(timer); timer = null; render(); return; }
  const s = Math.floor(ms / 1000);
  cdEls[0].textContent = Math.floor(s / 86400);
  cdEls[1].textContent = pad(Math.floor(s % 86400 / 3600));
  cdEls[2].textContent = pad(Math.floor(s % 3600 / 60));
  cdEls[3].textContent = pad(s % 60);
}
function render(){
  if(!box) return;
  const launch = Date.now() < DEADLINE, loc = L()==='en' ? 'en-US' : 'fr-FR';
  const eur = v => L()==='en' ? '€' + v : v + ' €';
  box.textContent = ''; cdEls = null;
  /* 1) bandeau tarif de lancement + compte à rebours */
  if(launch){
    const h = E('div','of-hero'), a = E('div');
    const pill = E('div','of-pill'); pill.appendChild(E('i')); pill.appendChild(document.createTextNode(O('pill')));
    a.append(pill, E('h3','',O('hTitle')), E('p','',O('hSub')));
    const cd = E('div','of-cd'); cd.appendChild(E('small','',O('cdL')));
    const u = E('div','u'); cdEls = [];
    ['d','h','m','s'].forEach(k=>{ const c = E('div'); const b = E('b','','–'); cdEls.push(b); c.append(b, E('span','',O(k))); u.appendChild(c); });
    cd.append(u, E('em','',O('cdDate')));
    h.append(a, cd); box.appendChild(h);
  }
  /* 2) les deux formules */
  const grid = E('div','of-plans'); box.appendChild(grid);
  PLANS.forEach(p=>{
    const c = E('div','of-plan' + (p.top ? ' top' : ''));
    if(p.top) c.appendChild(E('div','of-badge',O('top')));
    c.append(E('div','nm',p.id), E('div','ds',O(p.top ? 'eliD' : 'essD')));
    if(launch){
      const w = E('div','of-was'); w.appendChild(E('s','',eur(p.next))); w.appendChild(document.createTextNode(O('from'))); c.appendChild(w);
    }
    const n = E('div','of-now'); n.append(E('b','',eur(launch ? p.now : p.next)), E('span','',O('month'))); c.appendChild(n);
    if(launch){
      c.appendChild(E('div','of-save',O('save').replace('{s}',((p.next - p.now) * 12).toLocaleString(loc))));
      const lk = E('div','of-lock'); lk.innerHTML = LOCKI; lk.appendChild(document.createTextNode(O('lock'))); c.appendChild(lk);
      c.appendChild(E('div','of-then',O('then').replace('{p}',p.next)));
    }
    const ul = E('ul'); p.feats.forEach(f=>{ const li = E('li'); li.innerHTML = CHECK; li.appendChild(E('span','',F(f))); ul.appendChild(li); }); c.appendChild(ul);
    const bt = E('button','btn' + (p.top ? ' primary' : ''), O('subBtn')); bt.type = 'button';
    bt.addEventListener('click', ()=>{ if(typeof openNotify === 'function') openNotify(p.id); });
    c.appendChild(bt); grid.appendChild(c);
  });
  /* paiement sécurisé : la carte est saisie chez Stripe, jamais sur le site */
  const sec = E('div','of-sec'); sec.innerHTML = LOCKI; const sx = E('div'); sx.append(E('b','',O('secT')), E('span','',O('secP'))); sec.appendChild(sx); box.appendChild(sec);
  /* 3) frise d'évolution des prix */
  if(launch){
    const tl = E('div','of-tl'); tl.appendChild(E('h4','',O('tlT')));
    const st = E('div','of-steps');
    [1,2,3].forEach(i=>{ const d = E('div'); d.append(E('b','',O('tl'+i+'t')), E('span','',O('tl'+i+'d'))); st.appendChild(d); });
    tl.appendChild(st);
    const pl = E('p'); pl.innerHTML = LOCKI; pl.appendChild(document.createTextNode(O('tlLock'))); tl.appendChild(pl);
    box.appendChild(tl);
  }
  box.appendChild(E('p','of-fine',O('fine')));
  /* 4) comparatif */
  const cmp = E('div','cmp'); cmp.appendChild(E('h3','',O('cmpT')));
  const wr = E('div','cmp-wrap'), tb = E('table'), th = E('thead'), tr = E('tr');
  tr.append(E('th','',O('cmpF')), E('th','','Essential'), E('th','hl','Elite')); th.appendChild(tr); tb.appendChild(th);
  const bd = E('tbody');
  FEATS.forEach(f=>{ const r = E('tr'); r.appendChild(E('td','',F(f)));
    PLANS.forEach(p=>{ const td = E('td', p.top ? 'hl' : ''); if(p.feats.includes(f)){ const y = E('span','yes'); y.innerHTML = CHECK; td.appendChild(y); } else td.appendChild(E('span','no','—')); r.appendChild(td); });
    bd.appendChild(r); });
  tb.appendChild(bd); wr.appendChild(tb); cmp.appendChild(wr); box.appendChild(cmp);
  if(launch){ tick(); if(!timer) timer = setInterval(tick, 1000); }
}
patchTexts();
render();
document.querySelectorAll('.lang button').forEach(b=>b.addEventListener('click', ()=>setTimeout(render, 0)));
}
