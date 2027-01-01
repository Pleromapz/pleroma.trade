/* ========= Espace VIP : connexion Google (Supabase) et analyses réservées ========= */
{
const SB_URL = 'https://sqmwcbydxiacabnasmws.supabase.co';
const SB_KEY = 'sb_publishable_ho8qvRNoJVnqQBcJyyGc1A_jNovTx-y'; // clé publique : la protection est assurée par les règles de la base

const VT = {
fr:{
 'vip.login':'Se connecter','vip.account':'Espace membre','vip.title':'Analyses techniques membres','nav.member':'Membre','hero.pillTag':'Membres','com.lead2':'Retrouvez-nous sur nos réseaux et échangez avec la communauté sur Discord.',
 'vip.lead':'Les zones et analyses réservées aux membres, publiées en temps réel.',
 'vip.gateT':'Espace réservé aux membres',
 'vip.gateP':'Connectez-vous avec Google pour consulter tout l’historique. Les analyses techniques en cours sont réservées aux abonnés.',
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
 'pv.topT':'Chaque zone ci-dessous a été publiée avant le mouvement.','pv.topP':'Les prochaines arrivent dans l’espace membre.','pv.go':'Accéder aux analyses techniques membres',
 'pv.endT':'Les prochaines zones sont publiées dans l’espace membre','pv.endP':'Toutes ces analyses y ont été partagées à l’avance, avant que le prix n’arrive sur la zone. Abonnez-vous pour recevoir les suivantes en temps réel.','pv.endS':'Connexion Google en un clic',
 'off.f1':'Accès à toutes les analyses techniques membres','off.f2':'Accès aux analyses macroéconomiques','off.f3':'Accès au Gamma exposure','off.f4':'RORO Index Indicator','off.f5':'Analyse macroéconomique et technique d’actions (Stock Picking)',
 'off.essD':'Toutes nos analyses de zones, en cours et historique.','off.preD':'Les analyses, plus la lecture macroéconomique et le sentiment de marché.','off.eliD':'L’offre complète, avec le Stock Picking.',
 'off.cmpT':'Comparer les offres','off.cmpF':'Contenu',
 'disc.t':'Avant de continuer','disc.p':'Contenu fourni à titre informatif et éducatif uniquement. Il ne constitue ni un conseil en investissement, ni une recommandation personnalisée, ni une incitation à acheter ou à vendre un instrument financier. Le trading de contrats à terme et de produits à effet de levier comporte un risque élevé de perte, pouvant dépasser le capital investi. Les performances passées ne préjugent pas des performances futures. Chacun reste seul responsable de ses décisions d’investissement et de leurs conséquences. Pleroma ne saurait être tenu responsable des pertes éventuelles.',
 'disc.chk':'J’ai lu et j’accepte ces conditions.','disc.ok':'J’accepte et je continue','disc.no':'Annuler',
 'lock.n1':'1 analyse en cours en ce moment','lock.n':'{n} analyses en cours en ce moment','lock.n0':'Les prochaines analyses arrivent ici',
 'lock.t':'Les analyses techniques en cours sont réservées aux abonnés','lock.exp':'Votre abonnement {p} a expiré le {d}',
 'lock.p':'Abonnez-vous pour recevoir chaque zone avant le mouvement, en temps réel. L’historique reste accessible avec votre compte.',
 'lock.go':'Voir les offres','lock.renew':'Renouveler mon abonnement','lock.hist':'Voir l’historique','sub.exp':'Expiré',
 'per.by':'Regrouper par','per.week':'Semaine','per.month':'Mois','per.day':'Jour','per.date':'Date précise','per.clear':'Effacer la date','per.none':'Aucune analyse publiée ce jour-là.','per.n1':'1 analyse','per.n':'{n} analyses','per.wk':'Semaine du {a} au {b}','per.wk2':'Semaine du {a} au {b}',
 'an.legal':'Cette analyse est fournie à titre indicatif. Elle ne constitue pas un conseil de PLEROMA sur l’évolution future de l’actif étudié. Il s’agit d’un outil d’aide à la décision. En tout état de cause, il vous appartient de procéder à une évaluation indépendante. En délivrant cette analyse, PLEROMA n’agit pas en tant que conseil.',
 'an.warn':'⚠️ Attention : ces zones sont conçues pour des conditions de marché normales. Elles ne doivent pas être utilisées les jours fériés bancaires (bank holidays), ni pendant les annonces économiques à impact moyen ou fort, où la volatilité peut rendre les niveaux inopérants.'
},
en:{
 'vip.login':'Sign in','vip.account':'Member area','vip.title':'Member technical analyses','nav.member':'Member','hero.pillTag':'Members','com.lead2':'Find us on our socials and talk with the community on Discord.',
 'vip.lead':'Members-only zones and analyses, published in real time.',
 'vip.gateT':'Members-only area',
 'vip.gateP':'Sign in with Google to browse the full history. Open technical analyses are reserved for subscribers.',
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
 'pv.topT':'Every zone below was posted before the move.','pv.topP':'The next ones land in the member area.','pv.go':'Access the member technical analyses',
 'pv.endT':'The next zones are posted in the member area','pv.endP':'Every analysis here was shared there in advance, before price reached the zone. Subscribe to get the next ones in real time.','pv.endS':'One-click Google sign-in',
 'off.f1':'Access to all member technical analyses','off.f2':'Access to macroeconomic analyses','off.f3':'Access to Gamma exposure','off.f4':'RORO Index Indicator','off.f5':'Macroeconomic and technical stock analysis (Stock Picking)',
 'off.essD':'All our zone analyses, open and history.','off.preD':'The analyses, plus macro reading and market sentiment.','off.eliD':'The complete plan, with Stock Picking.',
 'off.cmpT':'Compare plans','off.cmpF':'Content',
 'disc.t':'Before you continue','disc.p':'For informational and educational purposes only. This is not investment advice, a personal recommendation, or a solicitation to buy or sell any financial instrument. Trading futures and leveraged products involves a high risk of loss, which may exceed your initial investment. Past performance is not indicative of future results. You are solely responsible for your trading decisions and their consequences. Pleroma accepts no liability for any losses.',
 'disc.chk':'I have read and accept these terms.','disc.ok':'I accept and continue','disc.no':'Cancel',
 'lock.n1':'1 analysis open right now','lock.n':'{n} analyses open right now','lock.n0':'The next analyses land here',
 'lock.t':'Open technical analyses are reserved for subscribers','lock.exp':'Your {p} plan expired on {d}',
 'lock.p':'Subscribe to get every zone before the move, in real time. The history stays available with your account.',
 'lock.go':'See the plans','lock.renew':'Renew my plan','lock.hist':'View the history','sub.exp':'Expired',
 'per.by':'Group by','per.week':'Week','per.month':'Month','per.day':'Day','per.date':'Specific date','per.clear':'Clear date','per.none':'No analysis was posted on that day.','per.n1':'1 analysis','per.n':'{n} analyses','per.wk':'Week of {a} – {b}','per.wk2':'Week of {a} – {b}',
 'an.legal':'This analysis is provided for information purposes only. It does not constitute advice from PLEROMA on the future performance of the asset studied. It is a decision-support tool. In any event, it is your responsibility to carry out your own independent assessment. In providing this analysis, PLEROMA is not acting as an adviser.',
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
const PLAN = {essential:'Custom', premium:'Elite', elite:'Elite', custom:'Custom'};
const subOn = () => !!(sub && Date.parse(sub.paid_until) > Date.now());
/* analyses en cours : Elite, accès privé, ou Custom avec « Analyses techniques » */
const hasAccess = () => subOn() && (sub.plan !== 'custom' || (Array.isArray(sub.tools) && sub.tools.includes('ta')));
let pubRows = null, pubLoading = false, pubFailed = false;
const hf = {r:'all', a:'all', g:'week', d:''}, pf = {r:'all', a:'all', g:'week', d:''}, lf = {a:'all'};
/* Actifs du filtre : code affiché + mots reconnus dans le titre de l'analyse */
const ASSETS = [
  ['NQ1', /\bM?NQ1?!?(?![A-Za-z0-9])/, /nasdaq/i, 'Nasdaq', 'Nasdaq'],
  ['ES1', /\bM?ES1?!?(?![A-Za-z0-9])/, /s&p ?500/i, 'S&P 500', 'S&P 500'],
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
/* Session expirée (ordinateur en veille, onglet resté ouvert) : si une demande à la base revient « 401 » avec un ancien jeton,
   on rafraîchit la session une seule fois et on relance la même demande avec le nouveau jeton. Évite « Impossible de charger votre abonnement ». */
(function(){
  if(!sb || !window.fetch) return;
  const orig = window.fetch.bind(window);
  let pending = null;
  const fresh = () => pending || (pending = (async () => {
    try{
      let s = (await sb.auth.getSession()).data.session;
      if(!s || (s.expires_at || 0) * 1000 < Date.now() + 30000){ const r = await sb.auth.refreshSession(); s = r && r.data && r.data.session; }
      return s || null;
    }catch(e){ return null; }
    finally{ setTimeout(() => { pending = null; }, 1500); }
  })());
  window.PleromaFreshSession = fresh;
  window.fetch = async (input, init) => {
    const url = typeof input === 'string' ? input : '';
    if(!url.startsWith(SB_URL) || url.indexOf('/auth/v1/') >= 0 || !init || !init.headers) return orig(input, init);
    const res = await orig(input, init);
    if(res.status !== 401) return res;
    const h = new Headers(init.headers), auth = h.get('Authorization') || '';
    if(!/^Bearer /.test(auth) || auth === 'Bearer ' + SB_KEY) return res;
    const s = await fresh();
    if(!s || !s.access_token || 'Bearer ' + s.access_token === auth) return res;
    h.set('Authorization', 'Bearer ' + s.access_token);
    return orig(input, Object.assign({}, init, {headers: h}));
  };
  /* au retour sur l'onglet, on rafraîchit la session tout de suite si elle a expiré */
  document.addEventListener('visibilitychange', () => { if(document.visibilityState === 'visible') fresh(); });
})();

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
/* pas connecté : le bouton ouvre la fenêtre de connexion ; connecté : l'espace membre */
authBtn && authBtn.addEventListener('click', ()=>{ if(!session && window.PleromaAccount){ window.PleromaAccount.login(); return; } location.hash = 'vip'; });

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
/* utilisé par le menu du compte (compte.js) */
window.PleromaAuth = { signIn: btn => signIn(btn), signOut: () => signOut(), get session(){ return session; } };

/* ----- tri : du plus récent au plus ancien, selon la date affichée (publication ou résultat) ----- */
const tsOf = (a,k) => { const t = Date.parse(a[k] || a.created_at); return isNaN(t) ? 0 : t; };
const byDate = k => (a,b) => tsOf(b,k) - tsOf(a,k);
/* ----- données ----- */
async function load(){
  if(!sb || !session || loading) return;
  loading = true; failed = false; render();
  const [an, sb2, lc] = await Promise.all([
    sb.from('analyses').select('id,created_at,title,asset,timeframe,description,status,result,closed_at,zones,amplitude').order('created_at', { ascending:false }),
    sb.from('subscriptions').select('plan,tools,paid_until').maybeSingle(),
    sb.rpc('live_count')
  ]);
  loading = false;
  sub = sb2 && !sb2.error ? sb2.data : null;
  liveN = lc && !lc.error && typeof lc.data === 'number' ? lc.data : null;
  if(an.error){ failed = true; rows = null; } else { rows = an.data || []; }
  render();
}

/* ----- visuels : chargement différé et mis en cache (une requête par analyse, au moment où elle devient visible) ----- */
const imgCache = {};
async function getImgs(id){
  const k = id + ':' + L();
  if(!imgCache[k]) imgCache[k] = (async ()=>{
    const cols = L()==='en' ? 'image,result_image,result_image_en' : 'image,result_image';
    const { data, error } = await sb.from('analyses').select(cols).eq('id', id).maybeSingle();
    if(error){ delete imgCache[k]; throw error; }
    return data || {};
  })();
  return imgCache[k];
}
const io = 'IntersectionObserver' in window ? new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ io.unobserve(e.target); e.target._load && e.target._load(); } }), {rootMargin:'600px 0px'}) : null;
/* agrandissement d'un visuel de résultat : l'amplitude max reste affichée, en bas à droite */
function lbAmp(v){
  const el = document.getElementById('lbAmp'); if(!el) return;
  el.textContent = '';
  if(v==null || v===''){ el.hidden = true; return; }
  el.append(vEl('b','', Number(v).toLocaleString(L()==='en'?'en-US':'fr-FR')), vEl('span','', L()==='en' ? 'max ticks range' : 'ticks d’amplitude max'));
  el.hidden = false;
}
window.PleromaLbAmp = lbAmp;
function lazyMedia(media, a){
  media._load = async ()=>{
    let d; try{ d = await getImgs(a.id); }catch(e){ media.classList.remove('ph'); media.classList.add('err'); return; }
    media.classList.remove('ph');
    const res = (L()==='en' && d.result_image_en) || d.result_image;
    if(!d.image && !res){ media.remove(); return; }
    /* Analyse terminée avec screen du résultat : on montre la réaction d'abord, l'annonce reste à un clic */
    const two = a.status==='terminee' && d.image && res;
    const b = vEl('button','an-img'); b.type='button'; b.setAttribute('aria-label', V('vip.zoom'));
    const img = vEl('img'); img.src = two ? res : (d.image || res); img.alt = a.title || ''; img.decoding = 'async';
    b.appendChild(img);
    b.addEventListener('click', ()=>{ const lb=$('#lightbox'), li=$('#lbImg'); if(lb&&li){ li.src=img.src; lbAmp(a.status==='terminee' && !media.classList.contains('ann') ? a.amplitude : null); lb.style.display='flex'; } });
    media.appendChild(b);
    if(two){
      const tg = vEl('div','an-tog');
      [[V('vip.vRes'), res], [V('vip.vAnn'), d.image]].forEach(([t, src], i)=>{
        const x = vEl('button', i ? '' : 'on', t); x.type = 'button';
        x.addEventListener('click', e=>{ e.stopPropagation(); img.src = src; media.classList.toggle('ann', i===1); tg.querySelectorAll('button').forEach(y=>y.classList.toggle('on', y===x)); });
        tg.appendChild(x);
      });
      media.appendChild(tg);
    }
  };
  if(io) io.observe(media); else media._load();
}

/* ----- affichage ----- */
/* changement de filtre : on reste à la même date au lieu de remonter en haut de la liste */
function keepPlace(redraw){
  const bar = document.querySelector('#vipBox .vip-hist'), top = bar ? Math.max(0, bar.getBoundingClientRect().bottom) : 0;
  const cards = [...document.querySelectorAll('#vipBox article.an[data-id]')];
  const ref = cards.find(c => c.getBoundingClientRect().bottom > top + 10);
  const wasTop = !ref || window.scrollY < 40;
  const off = ref ? ref.getBoundingClientRect().top : 0, id = ref && ref.dataset.id, t = ref ? Date.parse(ref.dataset.t) : 0;
  const y0 = window.scrollY;
  redraw();
  if(wasTop) return;
  const now = [...document.querySelectorAll('#vipBox article.an[data-id]')];
  if(!now.length){ window.scrollTo(0, Math.min(y0, document.documentElement.scrollHeight)); return; }
  /* même analyse si elle est encore là, sinon la plus proche juste au-dessus (liste du plus récent au plus ancien) */
  let tg = now.find(c => c.dataset.id === id);
  if(!tg){ const up = now.filter(c => Date.parse(c.dataset.t) >= t); tg = up.length ? up[up.length - 1] : now[0]; }
  /* on se cale sur la date affichée au-dessus (en-tête de la semaine / du mois / du jour) */
  const grp = tg.closest('.vip-grp'), anchor = grp || tg;   /* le bloc, pas son en-tête collant */
  const bar2 = document.querySelector('#vipBox .vip-hist'), top2 = bar2 ? (parseFloat(getComputedStyle(bar2).top) || 0) + bar2.offsetHeight + 12 : 12;   /* place de la barre une fois collée */
  window.scrollTo(0, window.scrollY + anchor.getBoundingClientRect().top - top2);
}
function card(a){
  /* Présentation neutre : pas de validé / invalidé, seulement En cours ou Terminée */
  const c = vEl('article','an'); c.dataset.id = a.id; c.dataset.t = a.created_at || '';
  /* Les visuels sont chargés à part, seulement quand la carte arrive à l'écran : la liste s'affiche tout de suite */
  const media = vEl('div','an-media ph');
  c.appendChild(media);
  lazyMedia(media, a);
  /* zone terminée : amplitude max en ticks, en vert, en bas à droite du visuel (comme sur la page Preuves) */
  if(a.status==='terminee' && a.amplitude!=null && a.amplitude!==''){
    const bt = vEl('div','an-amp'); bt.append(vEl('b','', Number(a.amplitude).toLocaleString(L()==='en'?'en-US':'fr-FR')), vEl('span','', L()==='en' ? 'max ticks range' : 'ticks d’amplitude max')); media.appendChild(bt);
  }
  const body = vEl('div','an-body');
  const top = vEl('div','an-top');
  const st = a.status!=='terminee' ? ['st-live',V('vip.stLive')] : ['st-done',V('vip.stDone')];
  top.appendChild(vEl('span','status '+st[0], st[1]));
  body.appendChild(top);
  body.appendChild(vEl('h3','', a.title || ''));
  body.appendChild(vEl('div','an-time', V('vip.posted') + ' ' + fmtFull(a.created_at)));
  if(a.status==='terminee' && a.closed_at) body.appendChild(vEl('div','an-time', V('vip.closed') + ' ' + fmtFull(a.closed_at)));
  /* L'avertissement standard publié depuis l'artéfacte (en français) est affiché dans la langue choisie */
  /* + mention légale, en petit et en italique, sous l'avertissement standard (anciennes et nouvelles analyses) */
  if(a.description){
    const d = a.description.trim(), std = d === VT.fr['an.warn'] || d === VT.fr['an.warn'] + '\n\n' + VT.fr['an.legal'];
    body.appendChild(vEl('p','an-desc', std ? V('an.warn') : a.description));
    if(std) body.appendChild(vEl('p','an-legal', V('an.legal')));
  }
  c.appendChild(body);
  return c;
}

/* ----- filtre par actif (En cours, Historique, Preuves) ----- */
function assetBar(all, f, redraw){
  const fa = vEl('div','vip-assets');
  [['all',V('vip.allA'),zc(all)]].concat(ASSETS.map(([k,,,fr,en])=>[k,(L()==='en'?en:fr)+' ('+k+')',zc(all.filter(a=>assetOf(a)===k))])).forEach(([k,lbl,c])=>{
    const b = vEl('button', (k===f.a?'on':'') + (c?'':' zero')); b.type='button';
    b.appendChild(document.createTextNode(lbl)); b.appendChild(vEl('b','', String(c)));
    b.addEventListener('click', ()=>{ f.a=k; keepPlace(redraw); });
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
/* Présentation neutre, classée par date de publication affichée, regroupée par semaine (ou mois / jour) */
const TZ = 'Europe/Paris';
/* styles du regroupement par période (injectés ici pour garder vip.css inchangé) */
{ const st = document.createElement('style'); st.textContent = `.vip-period{flex-basis:100%;display:flex;align-items:center;justify-content:space-between;gap:12px 18px;flex-wrap:wrap;padding-top:14px;border-top:1px solid var(--line)}
.vp-l{font-size:12px;color:var(--dim);text-transform:uppercase;letter-spacing:.08em;margin-right:4px}
.vp-seg{display:flex;align-items:center;gap:6px;flex-wrap:wrap}
.vp-seg button{border:1px solid var(--line2);background:none;color:var(--muted);padding:6px 14px;border-radius:8px;font:13px var(--sans);cursor:pointer;min-height:34px}
.vp-seg button:hover{color:var(--text)}
.vp-seg button.on{border-color:var(--violet);color:var(--text);background:var(--violet-soft)}
.vp-date{display:flex;align-items:center;gap:8px;cursor:pointer}
.vp-date input{background:var(--bg);border:1px solid var(--line2);border-radius:8px;color:var(--text);font:13px var(--sans);padding:6px 10px;min-height:34px;color-scheme:dark}
.vp-date.on input{border-color:var(--violet);background:var(--violet-soft)}
.vp-x{border:1px solid var(--line2);background:none;color:var(--muted);width:34px;height:34px;border-radius:8px;font-size:18px;line-height:1;cursor:pointer}
.vp-x:hover{color:var(--text);border-color:var(--muted)}
.vip-grp{margin-bottom:34px}
.vg-h{position:sticky;top:68px;z-index:5;display:flex;align-items:baseline;justify-content:space-between;gap:12px;padding:14px 4px 12px;margin-bottom:16px;background:rgba(10,11,16,.92);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);border-bottom:1px solid var(--line2)}
.vg-h h3{font-family:var(--display);font-weight:400;font-size:21px;color:var(--text);margin:0}
.vg-h h3::before{content:"";display:inline-block;width:8px;height:8px;border-radius:50%;background:var(--violet-2);margin-right:12px;vertical-align:middle;box-shadow:0 0 10px var(--violet)}
.an-media.ph{aspect-ratio:16/9;background:linear-gradient(100deg,#0c0d13 30%,#15161f 50%,#0c0d13 70%) 0 0/300% 100%;animation:anph 1.3s linear infinite}
@keyframes anph{to{background-position:-150% 0}}
.an-media.err{aspect-ratio:16/9;background:#0c0d13}
#p-communaute .socials{grid-template-columns:repeat(3,1fr)}
#p-communaute .soc.discord{grid-column:1/-1}
@media (max-width:900px){#p-communaute .socials{grid-template-columns:1fr}}
.an-legal{margin-top:8px;font-size:11.5px;line-height:1.5;font-style:italic;color:var(--muted);opacity:.75}
.vg-n{font-family:var(--mono);font-size:12px;color:var(--dim);white-space:nowrap}
@media (max-width:760px){.vg-h h3{font-size:17px}.vip-period{align-items:flex-start}}`; document.head.appendChild(st); }
const dayKey = iso => { try{ return new Intl.DateTimeFormat('en-CA',{timeZone:TZ,year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date(iso)); }catch(e){ return ''; } };
const kDate = k => { const [y,m,d] = k.split('-').map(Number); return new Date(Date.UTC(y, m-1, d)); };
const kOf = dt => dt.toISOString().slice(0,10);
const loc = () => L()==='en' ? 'en-US' : 'fr-FR';
const fD = (dt, o) => dt.toLocaleDateString(loc(), Object.assign({timeZone:'UTC'}, o));
function weekLabel(mon){
  const sun = new Date(mon.getTime() + 6*864e5);
  const sm = mon.getUTCMonth()===sun.getUTCMonth(), sy = mon.getUTCFullYear()===sun.getUTCFullYear();
  let a, b;
  if(L()==='en'){
    a = fD(mon, sy ? {month:'short', day:'numeric'} : {month:'short', day:'numeric', year:'numeric'});
    b = (sm ? fD(sun, {day:'numeric'}) : fD(sun, {month:'short', day:'numeric'})) + ', ' + sun.getUTCFullYear();
  }else{
    a = fD(mon, sm ? {day:'numeric'} : sy ? {day:'numeric', month:'short'} : {day:'numeric', month:'short', year:'numeric'});
    b = fD(sun, {day:'numeric', month:'short', year:'numeric'});
  }
  return V('per.wk').replace('{a}', a).replace('{b}', b);
}
function groupOf(a, g){
  const k = dayKey(a.created_at); if(!k) return ['?', '—'];
  const dt = kDate(k);
  if(g==='day'){ const t = fD(dt, {weekday:'long', day:'numeric', month:'long', year:'numeric'}); return [k, t.charAt(0).toUpperCase() + t.slice(1)]; }
  if(g==='month'){ const t = fD(dt, {month:'long', year:'numeric'}); return [k.slice(0,7), t.charAt(0).toUpperCase() + t.slice(1)]; }
  const mon = new Date(dt.getTime() - ((dt.getUTCDay()+6)%7)*864e5);
  return [kOf(mon), weekLabel(mon)];
}
function periodBar(f, redraw){
  const bar = vEl('div','vip-period');
  const seg = vEl('div','vp-seg'); seg.appendChild(vEl('span','vp-l', V('per.by')));
  [['week','per.week'],['month','per.month'],['day','per.day']].forEach(([k,t])=>{
    const b = vEl('button', !f.d && f.g===k ? 'on' : '', V(t)); b.type='button';
    b.addEventListener('click', ()=>{ f.g=k; f.d=''; keepPlace(redraw); });
    seg.appendChild(b);
  });
  bar.appendChild(seg);
  const dw = vEl('label','vp-date' + (f.d ? ' on' : ''));
  dw.appendChild(vEl('span','vp-l', V('per.date')));
  const inp = vEl('input'); inp.type='date'; inp.value = f.d || '';
  /* On n'applique la date qu'une fois l'année complète (sinon la saisie de l'année est interrompue à chaque chiffre) */
  const apply = () => { const v = inp.value; if(v === f.d) return; if(v && +v.slice(0,4) < 2000) return; f.d = v; keepPlace(redraw); };
  inp.addEventListener('change', apply);
  inp.addEventListener('blur', apply);
  inp.addEventListener('keydown', e=>{ if(e.key==='Enter'){ e.preventDefault(); apply(); } });
  dw.appendChild(inp);
  if(f.d){ const x = vEl('button','vp-x','×'); x.type='button'; x.setAttribute('aria-label', V('per.clear')); x.addEventListener('click', e=>{ e.preventDefault(); f.d=''; keepPlace(redraw); }); dw.appendChild(x); }
  bar.appendChild(dw);
  return bar;
}
function histView(target, all, f, redraw){
  let list = (f.a==='all' ? all : all.filter(a=>assetOf(a)===f.a)).slice().sort(byDate('created_at'));
  const hd = vEl('div','vip-hist');
  const fa = assetBar(all, f, redraw); fa.classList.add('solo'); hd.appendChild(fa);
  hd.appendChild(periodBar(f, redraw));
  target.appendChild(hd);
  if(f.d) list = list.filter(a=>dayKey(a.created_at)===f.d);
  if(!list.length){ const e = vEl('div','vip-empty'); e.appendChild(document.createTextNode(V(f.d ? 'per.none' : 'vip.emptyF'))); target.appendChild(e); return; }
  const g = f.d ? 'day' : (f.g || 'week');
  const groups = [];
  list.forEach(a=>{ const [k, lbl] = groupOf(a, g); let G = groups[groups.length-1]; if(!G || G.k!==k){ G = {k, lbl, items:[]}; groups.push(G); } G.items.push(a); });
  groups.forEach(G=>{
    const sec = vEl('div','vip-grp');
    const h = vEl('div','vg-h'); h.appendChild(vEl('h3','', G.lbl));
    h.appendChild(vEl('span','vg-n', G.items.length===1 ? V('per.n1') : V('per.n').replace('{n}', G.items.length)));
    sec.appendChild(h);
    const grid = vEl('div','vip-list');
    G.items.forEach(a=>grid.appendChild(card(a)));
    sec.appendChild(grid);
    target.appendChild(sec);
  });
}

/* ----- page Preuves : historique public ----- */
async function loadPub(){
  if(pubLoading) return;
  if(!sb){ pubFailed = true; return; }   /* bibliothèque non chargée (bloqueur, réseau) : message d'erreur au lieu d'une boucle */
  pubLoading = true; pubFailed = false; renderPub();
  const { data, error } = await sb.from('analyses')
    .select('id,created_at,title,asset,timeframe,description,status,result,closed_at,zones,amplitude')
    .eq('status','terminee')
    .order('created_at', { ascending:false });
  pubLoading = false;
  if(error){ pubFailed = true; pubRows = null; } else { pubRows = (data || []).sort(byDate('closed_at')); }
  renderPub();
}
/* Appels vers le VIP sur la page Preuves : un juste après le filtre par actif (vu sans défiler), un en fin de liste (décision après avoir tout vu) */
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
    /* sans compte : même vue qu'un membre sans abonnement (En cours verrouillé, historique public) */
    const bar0 = vEl('div','vip-bar'), tabs0 = vEl('div','vip-sub');
    [['live',V('vip.live'),liveN],['done',V('vip.done'),pubRows ? pubRows.length : null]].forEach(([k,lbl,n])=>{
      const b = vEl('button', k===tab?'on':''); b.type='button';
      if(k==='live'){ const ic = vEl('span','lk'); ic.innerHTML = LOCK; b.appendChild(ic); }
      b.appendChild(document.createTextNode(lbl)); if(n!=null) b.appendChild(vEl('b','', String(n)));
      b.addEventListener('click', ()=>{ tab=k; render(); });
      tabs0.appendChild(b);
    });
    bar0.appendChild(tabs0); box.appendChild(bar0);
    if(liveN===null && sb && !render.lc){ render.lc = 1; sb.rpc('live_count').then(r=>{ if(r && typeof r.data==='number'){ liveN = r.data; if(!session) render(); } }); }
    if(tab==='live'){ lockView(box); return; }
    if(!pubRows){ box.appendChild(vEl('div', pubFailed ? 'vip-msg err' : 'vip-load', V(pubFailed ? 'vip.err' : 'vip.loading'))); if(!pubLoading && !pubFailed) loadPub().then(()=>{ if(!session) render(); }); return; }
    if(!pubRows.length){ const e = vEl('div','vip-empty'); e.appendChild(vEl('b','', V('vip.emptyDoneT'))); e.appendChild(document.createTextNode(V('vip.emptyDone'))); box.appendChild(e); return; }
    histView(box, pubRows, hf, render);
    return;
  }
  const live = (rows||[]).filter(a=>a.status!=='terminee').sort(byDate('created_at'));
  const done = (rows||[]).filter(a=>a.status==='terminee').sort(byDate('closed_at'));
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
  if(sub && PLAN[sub.plan]) user.appendChild(vEl('span', 'plan' + (subOn() ? '' : ' off'), PLAN[sub.plan] + (subOn() ? '' : ' · ' + V('sub.exp'))));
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
  const exp = sub && PLAN[sub.plan] && !subOn();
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
  window.openNotify = (plan, sel) => askDisc(()=>openPlan(plan, sel));
}
start();
}
