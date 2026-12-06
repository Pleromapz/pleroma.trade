/* ========= Espace VIP : connexion Google (Supabase) et analyses réservées ========= */
{
const SB_URL = 'https://sqmwcbydxiacabnasmws.supabase.co';
const SB_KEY = 'sb_publishable_ho8qvRNoJVnqQBcJyyGc1A_jNovTx-y'; // clé publique : la protection est assurée par les règles de la base

const VT = {
fr:{
 'vip.login':'Se connecter','vip.account':'Espace VIP','vip.title':'Analyses VIP',
 'vip.lead':'Les zones et analyses réservées aux membres, publiées en temps réel.',
 'vip.gateT':'Espace réservé aux membres',
 'vip.gateP':'Connectez-vous avec Google pour consulter tout l’historique. Les analyses en cours sont réservées aux abonnés.',
 'vip.google':'Continuer avec Google',
 'vip.legal':'En continuant, vous acceptez notre <a href="confidentialite.html">politique de confidentialité</a>. Nous recevons uniquement votre nom et votre adresse e-mail.',
 'vip.live':'En cours','vip.done':'Historique','vip.logout':'Se déconnecter',
 'vip.stLive':'En cours','vip.stDone':'Terminée','vip.result':'Résultat','vip.closed':'Résultat publié le','vip.posted':'Publiée le','vip.at':'à',
 'vip.emptyLiveT':'Aucune analyse en cours','vip.emptyLive':'Les nouvelles analyses apparaîtront ici dès leur publication.',
 'vip.emptyDoneT':'Historique vide','vip.emptyDone':'Les analyses terminées seront archivées ici.',
 'vip.loading':'Chargement des analyses…','vip.redirect':'Redirection vers Google…',
 'vip.err':'Impossible de charger les analyses. Vérifiez votre connexion puis rechargez la page.',
 'vip.errAuth':'La connexion n’a pas pu démarrer. Réessayez dans un instant.',
 'vip.zoom':'Agrandir le visuel',
 'vip.all':'Toutes','vip.allA':'Tous les actifs','vip.wins':'Validées','vip.losses':'Invalidées','vip.stWin':'✓ Validée','vip.stLose':'✕ Invalidée',
 'vip.rate':'Taux de réussite','vip.rateOf':'sur {n} zones clôturées','vip.zOk':'{v}/{n} zones validées','vip.zKo':'{v}/{n} zones invalidées','vip.zone':'Zone','vip.vRes':'Résultat','vip.vAnn':'Annonce','vip.emptyF':'Aucune analyse dans cette catégorie pour le moment.','tile.vip':'Analyses réservées aux membres.',
 'home.proofs':'Accéder aux preuves','tile.community':'Réseaux sociaux, équipe et FAQ.',
 'final.lead':'Connectez-vous en un clic pour consulter l’historique, puis choisissez une formule pour suivre les zones en temps réel.',
 'pv.topT':'Chaque zone ci-dessous a été publiée avant le mouvement.','pv.topP':'Les prochaines arrivent dans l’espace VIP.','pv.go':'Accéder aux analyses VIP',
 'pv.endT':'Les prochaines zones sont publiées dans l’espace VIP','pv.endP':'Toutes ces analyses y ont été partagées à l’avance, avant que le prix n’arrive sur la zone. Abonnez-vous pour recevoir les suivantes en temps réel.','pv.endS':'Connexion Google en un clic',
 'off.f1':'Accès à toutes les analyses VIP','off.f2':'Accès aux analyses macroéconomiques','off.f3':'Accès au Gamma exposure','off.f4':'RORO Index Indicator','off.f5':'Analyse macroéconomique et technique d’actions (Stock Picking)',
 'off.essD':'Toutes nos analyses de zones, en cours et historique.','off.preD':'Les analyses, plus la lecture macroéconomique et le sentiment de marché.','off.eliD':'L’offre complète, avec le Stock Picking.',
 'off.cmpT':'Comparer les offres','off.cmpF':'Contenu',
 'disc.t':'Avant de continuer','disc.p':'Contenu fourni à titre informatif et éducatif uniquement. Il ne constitue ni un conseil en investissement, ni une recommandation personnalisée, ni une incitation à acheter ou à vendre un instrument financier. Le trading de contrats à terme et de produits à effet de levier comporte un risque élevé de perte, pouvant dépasser le capital investi. Les performances passées ne préjugent pas des performances futures. Chacun reste seul responsable de ses décisions d’investissement et de leurs conséquences. Pleroma ne saurait être tenu responsable des pertes éventuelles.',
 'disc.chk':'J’ai lu et j’accepte ces conditions.','disc.ok':'J’accepte et je continue','disc.no':'Annuler',
 'lock.n1':'1 analyse en cours en ce moment','lock.n':'{n} analyses en cours en ce moment','lock.n0':'Les prochaines analyses arrivent ici',
 'lock.t':'Les analyses en cours sont réservées aux abonnés','lock.exp':'Votre abonnement {p} a expiré le {d}',
 'lock.p':'Abonnez-vous pour recevoir chaque zone avant le mouvement, en temps réel. L’historique reste accessible avec votre compte.',
 'lock.go':'Voir les offres','lock.renew':'Renouveler mon abonnement','lock.hist':'Voir l’historique','sub.exp':'Expiré',
 'an.warn':'⚠️ Attention : ces zones sont conçues pour des conditions de marché normales. Elles ne doivent pas être utilisées les jours fériés bancaires (bank holidays), ni pendant les annonces économiques à impact moyen ou fort, où la volatilité peut rendre les niveaux inopérants.'
},
en:{
 'vip.login':'Sign in','vip.account':'VIP area','vip.title':'VIP analyses',
 'vip.lead':'Members-only zones and analyses, published in real time.',
 'vip.gateT':'Members-only area',
 'vip.gateP':'Sign in with Google to browse the full history. Open analyses are reserved for subscribers.',
 'vip.google':'Continue with Google',
 'vip.legal':'By continuing, you accept our <a href="confidentialite.html">privacy policy</a> (in French). We only receive your name and email address.',
 'vip.live':'Open','vip.done':'History','vip.logout':'Sign out',
 'vip.stLive':'Open','vip.stDone':'Closed','vip.result':'Result','vip.closed':'Result posted on','vip.posted':'Posted on','vip.at':'at',
 'vip.emptyLiveT':'No open analysis','vip.emptyLive':'New analyses will appear here as soon as they are published.',
 'vip.emptyDoneT':'History is empty','vip.emptyDone':'Closed analyses will be archived here.',
 'vip.loading':'Loading analyses…','vip.redirect':'Redirecting to Google…',
 'vip.err':'Analyses could not be loaded. Check your connection and reload the page.',
 'vip.errAuth':'Sign-in could not start. Please try again in a moment.',
 'vip.zoom':'Enlarge the visual',
 'vip.all':'All','vip.allA':'All assets','vip.wins':'Validated','vip.losses':'Invalidated','vip.stWin':'✓ Validated','vip.stLose':'✕ Invalidated',
 'vip.rate':'Success rate','vip.rateOf':'out of {n} closed zones','vip.zOk':'{v}/{n} zones validated','vip.zKo':'{v}/{n} zones invalidated','vip.zone':'Zone','vip.vRes':'Result','vip.vAnn':'Call','vip.emptyF':'No analysis in this category yet.','tile.vip':'Members-only analyses.',
 'home.proofs':'See the track record','tile.community':'Socials, team and FAQ.',
 'final.lead':'Sign in with one click to browse the history, then pick a plan to follow zones in real time.',
 'pv.topT':'Every zone below was posted before the move.','pv.topP':'The next ones land in the VIP area.','pv.go':'Access the VIP analyses',
 'pv.endT':'The next zones are posted in the VIP area','pv.endP':'Every analysis here was shared there in advance, before price reached the zone. Subscribe to get the next ones in real time.','pv.endS':'One-click Google sign-in',
 'off.f1':'Access to all VIP analyses','off.f2':'Access to macroeconomic analyses','off.f3':'Access to Gamma exposure','off.f4':'RORO Index Indicator','off.f5':'Macroeconomic and technical stock analysis (Stock Picking)',
 'off.essD':'All our zone analyses, open and history.','off.preD':'The analyses, plus macro reading and market sentiment.','off.eliD':'The complete plan, with Stock Picking.',
 'off.cmpT':'Compare plans','off.cmpF':'Content',
 'disc.t':'Before you continue','disc.p':'For informational and educational purposes only. This is not investment advice, a personal recommendation, or a solicitation to buy or sell any financial instrument. Trading futures and leveraged products involves a high risk of loss, which may exceed your initial investment. Past performance is not indicative of future results. You are solely responsible for your trading decisions and their consequences. Pleroma accepts no liability for any losses.',
 'disc.chk':'I have read and accept these terms.','disc.ok':'I accept and continue','disc.no':'Cancel',
 'lock.n1':'1 analysis open right now','lock.n':'{n} analyses open right now','lock.n0':'The next analyses land here',
 'lock.t':'Open analyses are reserved for subscribers','lock.exp':'Your {p} plan expired on {d}',
 'lock.p':'Subscribe to get every zone before the move, in real time. The history stays available with your account.',
 'lock.go':'See the plans','lock.renew':'Renew my plan','lock.hist':'View the history','sub.exp':'Expired',
 'an.warn':'⚠️ Warning: these zones are designed for normal market conditions. They should not be used on bank holidays or during medium- or high-impact economic news releases, when volatility can make the levels ineffective.'
}};
const L = () => (document.documentElement.lang === 'en' ? 'en' : 'fr');
const V = k => VT[L()][k];

const $ = s => document.querySelector(s);
const page = $('#p-vip'), box = $('#vipBox'), authBtn = $('#authBtn');
const GICON = '<svg viewBox="0 0 48 48"><path fill="#FFC107" d="M43.6 20.1H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.6-.4-3.9z"/><path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.1H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.6-.4-3.9z"/></svg>';
const LOCK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>';

let sb = null, session = null, rows = null, tab = 'live', loading = false, failed = false, authMsg = '';
let sub = null, liveN = null;
const PLAN = {essential:'Essential', premium:'Premium', elite:'Elite'};
const hasAccess = () => !!(sub && Date.parse(sub.paid_until) > Date.now());
let pubRows = null, pubLoading = false, pubFailed = false;
const hf = {r:'all', a:'all'}, pf = {r:'all', a:'all'}, lf = {a:'all'};
/* Actifs du filtre : code affiché + mots reconnus dans le titre de l'analyse */
const ASSETS = [
  ['NQ1', /\bM?NQ1?!?(?![A-Za-z0-9])/, /nasdaq/i, 'Nasdaq', 'Nasdaq'],
  ['ES1', /\bM?ES1?!?(?![A-Za-z0-9])/, /s&p ?500/i, 'S&P 500', 'S&P 500'],
  ['YM1', /\bM?YM1?!?(?![A-Za-z0-9])/, /dow jones|\bdow\b|us30/i, 'Dow Jones', 'Dow Jones'],
  ['GC1', /\bM?GC1?!?(?![A-Za-z0-9])/, /\bgold\b|xau/i, 'Gold', 'Gold'],
  ['CL1', /\bM?CL1?!?(?![A-Za-z0-9])/, /crude|p[ée]trole|\bwti\b/i, 'Pétrole', 'Crude Oil'],
  ['6E1', /\bM?6E1?!?(?![A-Za-z0-9])/, /euro fx|eur\/?usd/i, 'EUR/USD', 'EUR/USD'],
  ['6B1', /\bM?6B1?!?(?![A-Za-z0-9])/, /british pound|livre sterling|gbp\/?usd/i, 'GBP/USD', 'GBP/USD']
];
const assetOf = a => { const t = [a.title, a.asset].filter(Boolean).join(' '); const m = ASSETS.find(([,c,n]) => c.test(t)) || ASSETS.find(([,,n]) => n.test(t)); return m ? m[0] : null; };
const proofBox = $('#proofBox');
/* Zones d'une analyse clôturée : chaque zone compte dans le taux de réussite */
const zonesOf = a => {
  let z = a.zones; if(typeof z === 'string'){ try{ z = JSON.parse(z); }catch(e){ z = null; } }
  if(Array.isArray(z) && z.length) return z.map((x,i)=>({n: x.n || i+1, result: x.result || null}));
  return [{n:1, result: a.result==='valide' || a.result==='invalide' ? a.result : null}];
};
const tally = a => { const z = zonesOf(a); return {n: z.length, v: z.filter(x=>x.result==='valide').length, i: z.filter(x=>x.result==='invalide').length, z}; };
/* Filtre par actif : on compte les zones, pas les analyses */
const zc = list => list.reduce((s, a) => s + tally(a).n, 0);
const fill = (k, v, n) => V(k).replace('{v}', v).replace('{n}', n);
try{
  if(window.supabase && window.supabase.createClient){
    sb = window.supabase.createClient(SB_URL, SB_KEY, {auth:{flowType:'pkce', detectSessionInUrl:true, persistSession:true, autoRefreshToken:true}});
  }
}catch(e){ sb = null; }

function initials(u){
  const n = (u && (u.user_metadata?.full_name || u.user_metadata?.name || u.email)) || '?';
  return String(n).trim().charAt(0).toUpperCase();
}
/* FR : « 06 déc. 2026 à 03:05 » · EN (format américain) : « Dec 6, 2026 at 3:05 AM » */
function fmtDate(iso){
  try{ return new Date(iso).toLocaleDateString(L()==='en'?'en-US':'fr-FR', L()==='en' ? {month:'short',day:'numeric',year:'numeric',timeZone:'Europe/Paris'} : {day:'2-digit',month:'short',year:'numeric',timeZone:'Europe/Paris'}); }catch(e){ return ''; }
}
/* Date + heure de Paris, avec le décalage du jour (UTC+1 en hiver, UTC+2 en été) */
function fmtFull(iso){
  try{
    const d = new Date(iso), tz = 'Europe/Paris';
    const time = L()==='en' ? d.toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit',timeZone:tz}) : d.toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit',timeZone:tz});
    const off = (new Intl.DateTimeFormat('en-US',{timeZone:tz,timeZoneName:'shortOffset'}).formatToParts(d).find(p=>p.type==='timeZoneName')||{}).value || '';
    return fmtDate(iso) + ' ' + V('vip.at') + ' ' + time + (off ? ' (' + off.replace('GMT','UTC') + ')' : '');
  }catch(e){ return fmtDate(iso); }
}
function vEl(tag, cls, text){ const e=document.createElement(tag); if(cls) e.className=cls; if(text!=null) e.textContent=text; return e; }

/* ----- textes statiques ----- */
function applyTexts(){
  document.querySelectorAll('[data-vi18n]').forEach(e=>{ const v=V(e.dataset.vi18n); if(v!=null) e.textContent=v; });
  renderAuthBtn();
  if(page.classList.contains('on')) render();
  renderPub();
}

/* ----- bouton du menu ----- */
function renderAuthBtn(){
  if(!authBtn) return;
  if(session){
    authBtn.innerHTML = '<span class="av"></span><span class="lbl"></span>';
    authBtn.querySelector('.av').textContent = initials(session.user);
    authBtn.querySelector('.lbl').textContent = V('vip.account');
    authBtn.setAttribute('aria-label', V('vip.account'));
  }else{
    authBtn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg><span class="lbl"></span>';
    authBtn.querySelector('.lbl').textContent = V('vip.login');
    authBtn.setAttribute('aria-label', V('vip.login'));
  }
}
authBtn && authBtn.addEventListener('click', ()=>{ location.hash = 'vip'; });

/* ----- connexion ----- */
async function signIn(btn){
  if(!sb){ authMsg = V('vip.errAuth'); render(); return; }
  try{ sessionStorage.setItem('pleroma-go-vip','1'); }catch(e){}
  if(btn){ btn.disabled = true; }
  authMsg = V('vip.redirect'); render();
  const { error } = await sb.auth.signInWithOAuth({ provider:'google', options:{ redirectTo: location.origin + '/' } });
  if(error){ authMsg = V('vip.errAuth'); render(); }
}
async function signOut(){
  if(sb) await sb.auth.signOut();
  session = null; rows = null; sub = null; liveN = null; render(); renderAuthBtn();
}

/* ----- données ----- */
async function load(){
  if(!sb || !session || loading) return;
  loading = true; failed = false; render();
  const [an, sb2, lc] = await Promise.all([
    sb.from('analyses').select('id,created_at,title,asset,timeframe,description,image,result_image,status,result,closed_at,zones').order('created_at', { ascending:false }),
    sb.from('subscriptions').select('plan,paid_until').maybeSingle(),
    sb.rpc('live_count')
  ]);
  loading = false;
  sub = sb2 && !sb2.error ? sb2.data : null;
  liveN = lc && !lc.error && typeof lc.data === 'number' ? lc.data : null;
  if(an.error){ failed = true; rows = null; } else { rows = an.data || []; }
  render();
}

/* ----- affichage ----- */
function card(a){
  const t = tally(a);
  /* Vert : au moins 50 % des zones validées · Orange : moins de 50 % · Rouge : aucune */
  const out = a.status!=='terminee' || !(t.v + t.i) ? '' : t.v === 0 ? 'lose' : t.v*2 >= t.v + t.i ? 'win' : 'mix';
  const lbl = out==='win' ? (t.n>1 ? '✓ '+fill('vip.zOk', t.v, t.n) : V('vip.stWin')) : out==='lose' ? (t.n>1 ? '✕ '+fill('vip.zKo', t.i, t.n) : V('vip.stLose')) : out==='mix' ? fill('vip.zOk', t.v, t.n) : '';
  const c = vEl('article','an' + (out ? ' an-'+out : ''));
  if(a.image || a.result_image){
    /* Analyse terminée avec screen du résultat : on montre la réaction d'abord, l'annonce reste à un clic */
    const two = a.status==='terminee' && a.image && a.result_image;
    const media = vEl('div','an-media');
    const b = vEl('button','an-img'); b.type='button'; b.setAttribute('aria-label', V('vip.zoom'));
    const img = vEl('img'); img.src = two ? a.result_image : (a.image || a.result_image); img.alt = a.title || ''; img.loading = 'lazy';
    b.appendChild(img);
    if(out) b.appendChild(vEl('span','an-stamp', lbl));
    b.addEventListener('click', ()=>{ const lb=$('#lightbox'), li=$('#lbImg'); if(lb&&li){ li.src=img.src; lb.style.display='flex'; } });
    media.appendChild(b);
    if(two){
      const tg = vEl('div','an-tog');
      [[V('vip.vRes'), a.result_image], [V('vip.vAnn'), a.image]].forEach(([t, src], i)=>{
        const x = vEl('button', i ? '' : 'on', t); x.type = 'button';
        x.addEventListener('click', e=>{ e.stopPropagation(); img.src = src; tg.querySelectorAll('button').forEach(y=>y.classList.toggle('on', y===x)); });
        tg.appendChild(x);
      });
      media.appendChild(tg);
    }
    c.appendChild(media);
  }
  const body = vEl('div','an-body');
  const top = vEl('div','an-top');
  const st = a.status!=='terminee' ? ['st-live',V('vip.stLive')] : out ? ['st-'+out, lbl] : ['st-done',V('vip.stDone')];
  top.appendChild(vEl('span','status '+st[0], st[1]));
  body.appendChild(top);
  if(a.status==='terminee' && t.n>1){
    const zl = vEl('div','an-zones');
    t.z.forEach(z=>zl.appendChild(vEl('span', z.result==='valide'?'ok':z.result==='invalide'?'ko':'', V('vip.zone')+' '+z.n+(z.result==='valide'?' ✓':z.result==='invalide'?' ✕':''))));
    body.appendChild(zl);
  }
  body.appendChild(vEl('h3','', a.title || ''));
  body.appendChild(vEl('div','an-time', V('vip.posted') + ' ' + fmtFull(a.created_at)));
  if(a.status==='terminee' && a.closed_at) body.appendChild(vEl('div','an-time', V('vip.closed') + ' ' + fmtFull(a.closed_at)));
  /* L'avertissement standard publié depuis l'artéfact (en français) est affiché dans la langue choisie */
  if(a.description) body.appendChild(vEl('p','an-desc', a.description.trim() === VT.fr['an.warn'] ? V('an.warn') : a.description));
  c.appendChild(body);
  return c;
}

/* ----- filtre par actif (En cours, Historique, Preuves) ----- */
function assetBar(all, f, redraw){
  const fa = vEl('div','vip-assets');
  [['all',V('vip.allA'),zc(all)]].concat(ASSETS.map(([k,,,fr,en])=>[k,(L()==='en'?en:fr)+' ('+k+')',zc(all.filter(a=>assetOf(a)===k))])).forEach(([k,lbl,c])=>{
    const b = vEl('button', (k===f.a?'on':'') + (c?'':' zero')); b.type='button';
    b.appendChild(document.createTextNode(lbl)); b.appendChild(vEl('b','', String(c)));
    b.addEventListener('click', ()=>{ f.a=k; redraw(); });
    fa.appendChild(b);
  });
  return fa;
}
/* ----- onglet En cours : filtre par actif puis les analyses ----- */
function liveView(target, all, f, redraw){
  const hd = vEl('div','vip-hist');
  const fa = assetBar(all, f, redraw); fa.classList.add('solo'); hd.appendChild(fa);
  target.appendChild(hd);
  const list = f.a==='all' ? all : all.filter(a=>assetOf(a)===f.a);
  if(!list.length){ const e = vEl('div','vip-empty'); e.appendChild(document.createTextNode(V('vip.emptyF'))); target.appendChild(e); return; }
  const grid = vEl('div','vip-list');
  list.forEach(a=>grid.appendChild(card(a)));
  target.appendChild(grid);
}

/* ----- historique (onglet VIP et page Preuves) ----- */
function histView(target, all, f, redraw){
  const done = f.a==='all' ? all : all.filter(a=>assetOf(a)===f.a);
  const T = done.map(tally), zv = T.reduce((s,t)=>s+t.v,0), zi = T.reduce((s,t)=>s+t.i,0);
  const wins = done.filter((a,k)=>T[k].v), losses = done.filter((a,k)=>T[k].i);
  const n = zv + zi;
  const hd = vEl('div','vip-hist');
  if(n){
    const st = vEl('div','vip-rate');
    st.appendChild(vEl('b','', Math.round(zv*100/n) + ' %'));
    const tx = vEl('div'); tx.appendChild(vEl('span','', V('vip.rate'))); tx.appendChild(vEl('small','', V('vip.rateOf').replace('{n}', n)));
    st.appendChild(tx);
    const bar = vEl('div','vip-meter'); const fi = vEl('i'); fi.style.width = (zv*100/n) + '%'; bar.appendChild(fi); st.appendChild(bar);
    hd.appendChild(st);
  }
  const fl = vEl('div','vip-filter');
  [['all',V('vip.all'),n],['win',V('vip.wins'),zv],['lose',V('vip.losses'),zi]].forEach(([k,lbl,c])=>{
    const b = vEl('button', 'f-'+k + (k===f.r?' on':'')); b.type='button';
    b.appendChild(document.createTextNode(lbl)); b.appendChild(vEl('b','', String(c)));
    b.addEventListener('click', ()=>{ f.r=k; redraw(); });
    fl.appendChild(b);
  });
  hd.appendChild(fl);
  hd.appendChild(assetBar(all, f, redraw));
  target.appendChild(hd);
  const list = f.r==='win' ? wins : f.r==='lose' ? losses : done;
  if(!list.length){ const e = vEl('div','vip-empty'); e.appendChild(document.createTextNode(V('vip.emptyF'))); target.appendChild(e); return; }
  const grid = vEl('div','vip-list');
  list.forEach(a=>grid.appendChild(card(a)));
  target.appendChild(grid);
}

/* ----- page Preuves : historique public ----- */
async function loadPub(){
  if(!sb || pubLoading) return;
  pubLoading = true; pubFailed = false; renderPub();
  const { data, error } = await sb.from('analyses')
    .select('id,created_at,title,asset,timeframe,description,image,result_image,status,result,closed_at,zones')
    .eq('status','terminee')
    .order('created_at', { ascending:false });
  pubLoading = false;
  if(error){ pubFailed = true; pubRows = null; } else { pubRows = data || []; }
  renderPub();
}
/* Appels vers le VIP sur la page Preuves : un juste après le taux de réussite (preuve la plus forte, vue sans défiler), un en fin de liste (décision après avoir tout vu) */
const STAR = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3Z"/></svg>';
function ctaTop(){
  const a = vEl('a','pv-cta'); a.href = '#vip';
  const ic = vEl('span','ic'); ic.innerHTML = STAR; a.appendChild(ic);
  const t = vEl('span'); t.appendChild(vEl('b','', V('pv.topT'))); t.appendChild(vEl('small','', V('pv.topP'))); a.appendChild(t);
  a.appendChild(vEl('span','go', V('pv.go') + ' →'));
  return a;
}
function ctaEnd(){
  const d = vEl('div','pv-end');
  d.appendChild(vEl('h3','', V('pv.endT')));
  d.appendChild(vEl('p','', V('pv.endP')));
  const a = vEl('a','btn primary'); a.href = '#vip'; a.innerHTML = STAR; a.appendChild(vEl('span','', V('pv.go'))); d.appendChild(a);
  return d;
}
function renderPub(){
  if(!proofBox) return;
  proofBox.textContent = '';
  if(!sb || pubFailed){ proofBox.appendChild(vEl('div','vip-msg err', V('vip.err'))); return; }
  if(!pubRows){ proofBox.appendChild(vEl('div','vip-load', V('vip.loading'))); return; }
  if(!pubRows.length){
    const e = vEl('div','vip-empty'); e.appendChild(vEl('b','', V('vip.emptyDoneT'))); e.appendChild(document.createTextNode(V('vip.emptyDone')));
    proofBox.appendChild(e); proofBox.appendChild(ctaEnd()); return;
  }
  histView(proofBox, pubRows, pf, renderPub);
  const hd = proofBox.querySelector('.vip-hist');
  if(hd) hd.after(ctaTop());
  proofBox.appendChild(ctaEnd());
}
function showProofs(){
  const blk = {'#faq':'faq-block','#equipe':'team-block'}[location.hash];
  if(blk){ location.replace('#communaute'); setTimeout(()=>{ const f=document.getElementById(blk); f && f.scrollIntoView(); }, 60); return; }
  if(location.hash !== '#preuves') return;
  renderPub();
  if(!pubRows) loadPub();
}
window.addEventListener('hashchange', showProofs);

function render(){
  if(!box) return;
  box.textContent = '';
  if(!session){
    const g = vEl('div','vip-gate');
    const lock = vEl('div','lock'); lock.innerHTML = LOCK; g.appendChild(lock);
    g.appendChild(vEl('h3','', V('vip.gateT')));
    g.appendChild(vEl('p','', V('vip.gateP')));
    const b = vEl('button','gbtn'); b.type='button'; b.innerHTML = GICON; b.appendChild(vEl('span','', V('vip.google')));
    b.addEventListener('click', ()=>signIn(b));
    g.appendChild(b);
    if(authMsg) g.appendChild(vEl('div','vip-msg', authMsg));
    const s = vEl('small'); s.innerHTML = V('vip.legal'); g.appendChild(s);
    box.appendChild(g);
    return;
  }
  const live = (rows||[]).filter(a=>a.status!=='terminee');
  const done = (rows||[]).filter(a=>a.status==='terminee');
  const bar = vEl('div','vip-bar');
  const tabsEl = vEl('div','vip-sub');
  const acc = hasAccess();
  [['live',V('vip.live'),acc ? live.length : liveN],['done',V('vip.done'),done.length]].forEach(([k,lbl,n])=>{
    const b = vEl('button', k===tab?'on':''); b.type='button';
    if(k==='live' && !acc){ const ic = vEl('span','lk'); ic.innerHTML = LOCK; b.appendChild(ic); }
    b.appendChild(document.createTextNode(lbl)); if(rows && n!=null) b.appendChild(vEl('b','', String(n)));
    b.addEventListener('click', ()=>{ tab=k; render(); });
    tabsEl.appendChild(b);
  });
  const user = vEl('div','vip-user');
  const av = vEl('span','av', initials(session.user));
  if(sub && PLAN[sub.plan]) user.appendChild(vEl('span', 'plan' + (acc ? '' : ' off'), PLAN[sub.plan] + (acc ? '' : ' · ' + V('sub.exp'))));
  const mail = vEl('span','', session.user?.email || '');
  const out = vEl('button','', V('vip.logout')); out.type='button'; out.addEventListener('click', signOut);
  user.append(av, mail, out);
  bar.append(tabsEl, user);
  box.appendChild(bar);

  if(loading && !rows){ box.appendChild(vEl('div','vip-load', V('vip.loading'))); return; }
  if(failed){ box.appendChild(vEl('div','vip-msg err', V('vip.err'))); return; }
  if(tab==='live' && !acc){ lockView(box); return; }
  if(tab==='done' && done.length){ histView(box, done, hf, render); return; }
  if(tab==='live' && live.length){ liveView(box, live, lf, render); return; }
  const list = tab==='live' ? live : done;
  if(!list.length){
    const e = vEl('div','vip-empty');
    e.appendChild(vEl('b','', tab==='live'?V('vip.emptyLiveT'):V('vip.emptyDoneT')));
    e.appendChild(document.createTextNode(tab==='live'?V('vip.emptyLive'):V('vip.emptyDone')));
    box.appendChild(e); return;
  }
  const grid = vEl('div','vip-list');
  list.forEach(a=>grid.appendChild(card(a)));
  box.appendChild(grid);
}

/* ----- En cours sans abonnement actif : encadré avec appel vers les offres ----- */
function lockView(target){
  const w = vEl('div','vip-lock');
  const cd = vEl('div','vl-card');
  const lk = vEl('div','vl-ic'); lk.innerHTML = LOCK; cd.appendChild(lk);
  cd.appendChild(vEl('div','vl-n', liveN ? (liveN===1 ? V('lock.n1') : V('lock.n').replace('{n}', liveN)) : V('lock.n0')));
  const exp = sub && PLAN[sub.plan];
  cd.appendChild(vEl('h3','', exp ? V('lock.exp').replace('{p}', PLAN[sub.plan]).replace('{d}', fmtDate(sub.paid_until)) : V('lock.t')));
  cd.appendChild(vEl('p','', V('lock.p')));
  const go = vEl('a','btn primary vl-go'); go.href = '#offres'; go.innerHTML = STAR; go.appendChild(vEl('span','', exp ? V('lock.renew') : V('lock.go'))); go.appendChild(vEl('span','ar','→'));
  cd.appendChild(go);
  const h = vEl('button','vl-hist', V('lock.hist')); h.type = 'button'; h.addEventListener('click', ()=>{ tab='done'; render(); window.scrollTo(0, page.offsetTop); });
  cd.appendChild(h);
  w.appendChild(cd);
  target.appendChild(w);
}

/* ----- navigation vers la page VIP ----- */
function showVip(){
  if(location.hash !== '#vip') return;
  document.querySelectorAll('.page').forEach(p=>p.classList.toggle('on', p.id==='p-vip'));
  document.querySelectorAll('a[data-page]').forEach(a=>a.classList.toggle('on', a.dataset.page==='vip'));
  window.scrollTo(0,0);
  render();
  if(session && !rows) load();
}
window.addEventListener('hashchange', showVip);
document.querySelectorAll('.lang button').forEach(b=>b.addEventListener('click', ()=>setTimeout(applyTexts,0)));

/* ----- session ----- */
async function start(){
  applyTexts();
  if(sb){
    const { data } = await sb.auth.getSession();
    session = data?.session || null;
    sb.auth.onAuthStateChange((ev, s)=>{
      session = s || null;
      if(!session) rows = null;
      renderAuthBtn();
      if(ev==='SIGNED_IN'){
        let go=false; try{ go = sessionStorage.getItem('pleroma-go-vip')==='1'; sessionStorage.removeItem('pleroma-go-vip'); }catch(e){}
        if(go && location.hash!=='#vip'){ location.hash='vip'; return; }
      }
      if(page.classList.contains('on')){ render(); if(session && !rows) load(); }
    });
    if(/[?&]code=/.test(location.search)){
      history.replaceState(null, '', location.pathname + (location.hash||''));
    }
    let go=false; try{ go = session && sessionStorage.getItem('pleroma-go-vip')==='1'; if(go) sessionStorage.removeItem('pleroma-go-vip'); }catch(e){}
    if(go && location.hash!=='#vip'){ location.hash='vip'; }
  }
  renderAuthBtn();
  showVip();
  showProofs();
}
/* ----- Avertissement à accepter au moment de prendre une offre ----- */
function askDisc(next){
  let lg = L();
  const ov = vEl('div','disc-ov'); ov.setAttribute('role','dialog'); ov.setAttribute('aria-modal','true');
  const bx = vEl('div','disc-box'); ov.appendChild(bx);
  const draw = () => {
    const T = k => VT[lg][k];
    bx.textContent = '';
    const hd = vEl('div','disc-hd'); hd.appendChild(vEl('h3','', T('disc.t')));
    const sw = vEl('div','disc-lang');
    ['fr','en'].forEach(k=>{ const b = vEl('button', k===lg?'on':'', k.toUpperCase()); b.type='button'; b.addEventListener('click', ()=>{ lg=k; draw(); }); sw.appendChild(b); });
    hd.appendChild(sw); bx.appendChild(hd);
    bx.appendChild(vEl('p','disc-txt', T('disc.p')));
    const lab = vEl('label','disc-chk'); const cb = vEl('input'); cb.type='checkbox'; lab.append(cb, vEl('span','', T('disc.chk'))); bx.appendChild(lab);
    const row = vEl('div','disc-row');
    const no = vEl('button','btn', T('disc.no')); no.type='button'; no.addEventListener('click', ()=>ov.remove());
    const ok = vEl('button','btn primary', T('disc.ok')); ok.type='button'; ok.disabled = true;
    cb.addEventListener('change', ()=>{ ok.disabled = !cb.checked; });
    ok.addEventListener('click', ()=>{ if(!cb.checked) return; ov.remove(); next(); });
    row.append(no, ok); bx.appendChild(row);
  };
  draw();
  ov.addEventListener('click', e=>{ if(e.target===ov) ov.remove(); });
  document.body.appendChild(ov);
}
if(typeof window.openNotify === 'function'){
  const openPlan = window.openNotify;
  window.openNotify = plan => askDisc(()=>openPlan(plan));
}
start();
}
