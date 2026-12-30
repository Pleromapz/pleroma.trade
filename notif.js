/* Pleroma : écran Notifications de l'espace membre (choix des alertes + activation sur l'appareil) */
(() => {
const VAPID = 'BFJzFKL67qT2nTCtt3v1HaXD9Iqc8DE6-U8H_6ZVxrQfDPb_yb7T_12XJQbRQp5WvfgX9xkDlyRRgKeHS6bXxOE';
const ASSETS = [['NQ','Nasdaq100','NQ1'],['ES','S&P500','ES1'],['GC','Gold','GC1'],['CL','Crude Oil','CL1'],['EU','EUR/USD','6E1'],['GU','GBP/USD','6B1']];
const BANKS = {fr:[['fed','Fed','États-Unis'],['bce','BCE','Zone euro'],['boe','BoE','Royaume-Uni'],['boj','BoJ','Japon'],['bns','BNS','Suisse'],['boc','BoC','Canada'],['rba','RBA','Australie'],['pboc','PBoC','Chine']],
  en:[['fed','Fed','United States'],['bce','ECB','Euro area'],['boe','BoE','United Kingdom'],['boj','BoJ','Japan'],['bns','SNB','Switzerland'],['boc','BoC','Canada'],['rba','RBA','Australia'],['pboc','PBoC','China']]};
/* pays du calendrier économique (codes utilisés dans le calendrier) */
const CALC = [['USD', 'US', 'États-Unis', 'United States'], ['EUR', 'EU', 'Zone euro', 'Euro area'], ['DEU', 'DE', 'Allemagne', 'Germany'], ['FRA', 'FR', 'France', 'France'], ['GBP', 'UK', 'Royaume-Uni', 'United Kingdom']];
const DEF = () => ({ta:{on:true,res:true,a:ASSETS.map(x => x[0])}, gx:{on:true,a:ASSETS.map(x => x[0])}, bc:{b:BANKS.fr.map(x => x[0]), t:{dec:true,inf:true,press:true,tone:true,next:true,rem:true}}, mc:{ess:true,dec:true}, cal:{m1:true,m10:true,m60:true,i3:true,i2:true,a:CALC.map(x => x[0])}, ro:{ext:true}});
const T = {
fr:{back:'← Espace membre', h:'Notifications', lead:'Choisissez ce que vous voulez recevoir. La notification vous prévient qu’une nouveauté est publiée ; le contenu, lui, reste sur le site.',
  gateT:'Les notifications sont réservées aux membres.', gateS:'Souscrivez à une offre pour choisir vos alertes et les recevoir sur votre téléphone ou votre ordinateur.', offers:'Voir les offres', load:'Chargement…',
  dev:'Sur cet appareil', off:'Désactivées', on:'Activées', blocked:'Bloquées', offS:'Activez les notifications pour recevoir vos choix sur cet appareil. Vous pouvez les activer sur plusieurs appareils.',
  onS:'Vous recevez ici les notifications choisies ci-dessous.', blockedS:'Les notifications sont bloquées pour pleroma.trade dans les réglages de votre navigateur. Autorisez-les, puis rechargez la page.',
  unsup:'Ce navigateur ne prend pas en charge les notifications. Essayez Chrome, Edge, Firefox ou Safari.', act:'Activer les notifications', test:'Envoyer un test', stop:'Désactiver sur cet appareil', wait:'Un instant…', testOk:'Test envoyé : la notification arrive dans quelques secondes.', err:'Une erreur est survenue. Réessayez dans un instant.',
  ios:'<b>Sur iPhone ou iPad :</b> ajoutez d’abord Pleroma à l’écran d’accueil (Partager, puis « Sur l’écran d’accueil »), ouvrez-le depuis l’icône, puis activez ici.',
  tutoL:'Sur iPhone ou iPad :', tutoB:'Tuto', tutoT:'Installer Pleroma sur l’écran d’accueil', tutoS:['Allez sur le site Pleroma avec votre iPhone ou iPad, dans Safari.','Appuyez sur le bouton Partager (ou sur « ••• » puis Partager).','Choisissez « Sur l’écran d’accueil », puis appuyez sur Ajouter.','Le site apparaît désormais sous forme d’application. Ouvrez-le depuis cette icône, puis activez les notifications ici : grâce à cette manipulation, vous recevrez les notifications Pleroma directement sur votre iPhone ou iPad, comme pour n’importe quelle application.'], tutoR:'Résultat',
  iosNow:'Sur iPhone et iPad, les notifications fonctionnent uniquement depuis l’icône Pleroma de l’écran d’accueil : bouton Partager, puis « Sur l’écran d’accueil », puis ouvrez Pleroma depuis cette icône.',
  ta:'Analyses techniques', taOn:['Nouvelle analyse publiée','Une nouvelle zone de probabilité est en ligne'], taRes:['Résultat publié','L’amplitude maximale de la zone est mesurée'],
  gx:'Gamma exposure', gxOn:['Nouvelle analyse gamma exposure','Un nouveau rendu est publié pour l’actif'],
  bc:'Banques centrales', banks:'BANQUES SUIVIES', when:'ÊTRE PRÉVENU QUAND…',
  bct:{dec:['Décision de taux publiée','Hausse, baisse ou maintien'], inf:['Inflation mise à jour','Nouveau chiffre d’inflation'], press:['Nouvelle déclaration d’un dirigeant','Officielle ou rapportée par la presse : la notification le précise'], tone:['Ton et point de situation mis à jour','Lecture de la banque mise à jour'], next:['Date de la prochaine réunion','Annoncée ou modifiée'], rem:['Rappel 1 h avant la décision','Pour ne pas la manquer']},
  cal:'Calendrier économique', calI:'Recevez un rappel avant chaque annonce du calendrier économique. Cochez un ou plusieurs délais : vous êtes prévenu 1 minute, 10 minutes et/ou 1 heure avant l’heure de l’annonce. L’heure s’adapte automatiquement à votre fuseau horaire et aux changements d’heure.', calCT:'PAYS', calImpT:'ANNONCES CONCERNÉES', calImp:{i3:['Impact fort','Les annonces les plus importantes du mois'], i2:['Impact moyen','Les annonces d’importance moyenne']}, calM:{m1:['1 minute avant','Juste avant la publication'], m10:['10 minutes avant','Le temps de se préparer'], m60:['1 heure avant','Pour anticiper']},
  ro:'RORO Index', roExt:['Alerte en cas d’extrême','Quand le score atteint l’euphorie excessive (+1,75) ou la panique (−2)'],
  sumOn:'{n} alertes actives', sumOne:'1 alerte active', sumOff:'Aucune alerte', sumLock:'Offre Elite',
  mc:'Analyse macroéconomique', mcEss:['L’essentiel de la semaine mis à jour','Le résumé des faits marquants de la semaine'], mcDec:['Décryptage macro mis à jour','Nouvelle lecture ou nouvelles informations'],
  assets:'ACTIFS', all:'Tous', none:'Aucun', allF:'Toutes', noneF:'Aucune', elite:'Inclus dans l’offre Elite', up:'Passer à Elite',
  saved:'Enregistré', foot:'Vos choix sont enregistrés automatiquement et valent pour tous vos appareils. Si plusieurs nouveautés arrivent en même temps, elles sont regroupées en une seule notification.'},
en:{back:'← Member area', h:'Notifications', lead:'Choose what you want to receive. A notification tells you something new is posted; the content itself stays on the site.',
  gateT:'Notifications are for members.', gateS:'Subscribe to a plan to choose your alerts and get them on your phone or computer.', offers:'See plans', load:'Loading…',
  dev:'On this device', off:'Off', on:'On', blocked:'Blocked', offS:'Turn on notifications to receive your choices on this device. You can turn them on on several devices.',
  onS:'You receive the notifications chosen below here.', blockedS:'Notifications are blocked for pleroma.trade in your browser settings. Allow them, then reload the page.',
  unsup:'This browser does not support notifications. Try Chrome, Edge, Firefox or Safari.', act:'Turn on notifications', test:'Send a test', stop:'Turn off on this device', wait:'One moment…', testOk:'Test sent: the notification will arrive in a few seconds.', err:'Something went wrong. Please try again.',
  ios:'<b>On iPhone or iPad:</b> first add Pleroma to your Home Screen (Share, then “Add to Home Screen”), open it from the icon, then turn notifications on here.',
  tutoL:'On iPhone or iPad:', tutoB:'Guide', tutoT:'Add Pleroma to your Home Screen', tutoS:['Go to the Pleroma website on your iPhone or iPad, in Safari.','Tap the Share button (or “•••” then Share).','Choose “Add to Home Screen”, then tap Add.','The site now appears as an app. Open it from this icon, then turn on notifications here: thanks to this step, you will receive Pleroma notifications directly on your iPhone or iPad, just like any other app.'], tutoR:'Result',
  iosNow:'On iPhone and iPad, notifications only work from the Pleroma icon on your Home Screen: Share button, then “Add to Home Screen”, then open Pleroma from that icon.',
  ta:'Technical analyses', taOn:['New analysis posted','A new probability zone is online'], taRes:['Result posted','The zone’s maximum amplitude is measured'],
  gx:'Gamma exposure', gxOn:['New gamma exposure analysis','A new chart is posted for the asset'],
  bc:'Central banks', banks:'BANKS FOLLOWED', when:'NOTIFY ME WHEN…',
  bct:{dec:['Rate decision posted','Hike, cut or hold'], inf:['Inflation updated','New inflation figure'], press:['New statement by a policymaker','Official or reported by the press: the notification says which'], tone:['Tone and outlook updated','The bank’s reading is updated'], next:['Next meeting date','Announced or changed'], rem:['Reminder 1 h before the decision','So you don’t miss it']},
  cal:'Economic calendar', calI:'Get a reminder before each release in the economic calendar. Tick one or more lead times: you are notified 1 minute, 10 minutes and/or 1 hour before the release time. Times adjust automatically to your time zone and to daylight saving changes.', calCT:'COUNTRIES', calImpT:'RELEASES INCLUDED', calImp:{i3:['High impact','The most important releases of the month'], i2:['Medium impact','Medium-importance releases']}, calM:{m1:['1 minute before','Right before the release'], m10:['10 minutes before','Time to get ready'], m60:['1 hour before','To plan ahead']},
  ro:'RORO Index', roExt:['Extreme alert','When the score reaches excessive euphoria (+1.75) or panic (−2)'],
  sumOn:'{n} active alerts', sumOne:'1 active alert', sumOff:'No alerts', sumLock:'Elite plan',
  mc:'Macroeconomic analysis', mcEss:['The week in brief updated','A summary of the week’s key events'], mcDec:['Macro analysis updated','New reading or new information'],
  assets:'ASSETS', all:'All', none:'None', allF:'All', noneF:'None', elite:'Included in the Elite plan', up:'Upgrade to Elite',
  saved:'Saved', foot:'Your choices are saved automatically and apply to all your devices. If several updates arrive at once, they are grouped into a single notification.'}};

const CSS = `
#mNot .nb{display:flex;width:fit-content;align-items:center;margin:0 0 16px;font-size:14px;color:var(--muted);background:none;border:1px solid var(--line2);border-radius:999px;padding:8px 14px;cursor:pointer}
#mNot .nb:hover{color:var(--text);border-color:var(--muted)}
#mNot h2{font:300 clamp(30px,4vw,44px) var(--display);margin:6px 0 6px}
#mNot .nl{color:var(--muted);max-width:640px;margin:0 0 24px}
#mNot .ngate{display:flex;gap:16px;align-items:center;flex-wrap:wrap;border:1px solid rgba(148,70,224,.5);background:rgba(148,70,224,.12);border-radius:14px;padding:16px 18px;margin-bottom:20px}
#mNot .ngate p{margin:0;flex:1 1 280px}#mNot .ngate strong{display:block;font-weight:600;margin-bottom:2px}#mNot .ngate span{color:#c9bfe0;font-size:14px}
#mNot .nbtn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:44px;padding:0 18px;border-radius:8px;border:1px solid var(--line2);background:none;color:var(--text);cursor:pointer;font:500 14px var(--sans);text-decoration:none}
#mNot .nbtn.p{background:var(--violet);border-color:var(--violet);color:#fff}#mNot .nbtn.p:hover{background:#a259ec}#mNot .nbtn:disabled{opacity:.45;cursor:not-allowed}
#mNot .ndev{display:flex;gap:16px;align-items:center;flex-wrap:wrap;border:1px solid var(--line2);background:linear-gradient(120deg,rgba(148,70,224,.12),transparent 60%),var(--bg2);border-radius:14px;padding:16px 18px;margin-bottom:12px}
#mNot .ndev .ic{width:44px;height:44px;border-radius:12px;background:rgba(148,70,224,.12);display:grid;place-items:center;flex:none}
#mNot .ndev .ic svg{width:22px;height:22px;color:var(--violet-2)}
#mNot .ndev .t{flex:1 1 260px}#mNot .ndev .t strong{display:block;font-weight:600}#mNot .ndev .t small{color:var(--muted);font-size:13px;display:block}
#mNot .nst{display:inline-flex;align-items:center;gap:7px;font:500 12px var(--mono);color:var(--muted)}#mNot .nst i{width:8px;height:8px;border-radius:50%;background:var(--dim)}
#mNot .nst.ok{color:var(--up)}#mNot .nst.ok i{background:var(--up)}#mNot .nst.ko{color:#e0645c}#mNot .nst.ko i{background:#e0645c}
#mNot .nacts{display:flex;gap:10px;flex-wrap:wrap;align-items:center}
#mNot .nlink{background:none;border:0;color:var(--muted);text-decoration:underline;cursor:pointer;font:400 13px var(--sans);padding:8px 0;min-height:36px}
#mNot .nmsg{font-size:13px;color:var(--violet-2);min-height:18px;margin:0 0 6px}
#mNot .nios{font-size:13px;color:var(--muted);margin:0 0 22px;display:flex;align-items:center;gap:10px;flex-wrap:wrap}#mNot .nios b{color:var(--text);font-weight:500}
#mNot .ntb{display:inline-flex;align-items:center;gap:6px;min-height:34px;padding:0 14px;border-radius:999px;border:1px solid rgba(148,70,224,.6);background:rgba(148,70,224,.14);color:#d4bcf4;font:600 13px var(--sans);cursor:pointer}
#mNot .ntb:hover{background:rgba(148,70,224,.24)}#mNot .ntb svg{width:15px;height:15px}
#mNot .ntuto{border:1px solid var(--line2);background:var(--bg2);border-radius:14px;padding:18px;margin:-8px 0 22px}
#mNot .ntuto h3{font:400 20px var(--display);margin:0 0 14px}
#mNot .nsteps{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px}
@media (max-width:900px){#mNot .nsteps{grid-template-columns:repeat(2,minmax(0,1fr))}}
#mNot .nstep{display:flex;flex-direction:column;gap:10px}
#mNot .nstep svg{width:100%;max-width:170px;height:auto;margin:0 auto;display:block}
#mNot .nstep p{margin:0;font-size:13.5px;line-height:1.45;color:var(--text)}
#mNot .nstep p b{display:inline-grid;place-items:center;width:22px;height:22px;border-radius:50%;background:var(--violet);color:#fff;font:600 12px var(--sans);margin-right:6px}
#mNot .nstep.res p b{background:var(--up);color:#0a0b10}
#mNot .nlay{max-width:820px;margin-bottom:20px}
#mNot .ncards{display:grid;gap:14px;min-width:0}
#mNot .ncard{border:1px solid var(--line2);background:var(--bg2);border-radius:14px;padding:18px;position:relative;min-width:0}
#mNot .ncard{padding:0}#mNot .nacc{display:flex;align-items:center;gap:12px;width:100%;background:none;border:0;color:var(--text);cursor:pointer;text-align:left;padding:16px 18px;min-height:60px;border-radius:14px}
#mNot .nacc:focus-visible{outline:2px solid var(--violet-2);outline-offset:-2px}#mNot .nacc svg{width:20px;height:20px;color:var(--violet-2);flex:none}
#mNot .nacc .tt{flex:1;min-width:0}#mNot .nacc h3{font:400 20px var(--display);margin:0}#mNot .nacc small{display:block;color:var(--muted);font-size:12.5px;margin-top:1px}#mNot .nacc small.on{color:var(--up)}
#mNot .nacc .chev{width:18px;height:18px;color:var(--muted);transition:transform .2s}#mNot .ncard.open .nacc .chev{transform:rotate(180deg)}
#mNot .nbody{padding:0 18px 18px;position:relative}#mNot .ncard:not(.open) .nbody{display:none}
#mNot .ninfo{font-size:13.5px;color:var(--muted);margin:0 0 6px;line-height:1.5}
#mNot .nch{display:flex;align-items:center;gap:12px;margin-bottom:10px}#mNot .nch svg{width:20px;height:20px;color:var(--violet-2);flex:none}
#mNot .nch h3{font:400 20px var(--display);margin:0;flex:1}
#mNot .ntag{font:500 11px var(--mono);letter-spacing:.06em;color:#d4bcf4;border:1px solid rgba(148,70,224,.5);border-radius:999px;padding:3px 9px}
#mNot .nrow{display:flex;align-items:center;gap:12px;padding:10px 0;border-top:1px solid var(--line);cursor:pointer}
#mNot .nrow.first{border-top:0}#mNot .nrow .l{flex:1}#mNot .nrow .l small{display:block;color:var(--muted);font-size:12.5px}
#mNot .nsw{appearance:none;-webkit-appearance:none;width:44px;height:26px;border-radius:999px;background:#2a2e3e;position:relative;cursor:pointer;flex:none;transition:background .2s;margin:0;border:0}
#mNot .nsw::after{content:"";position:absolute;top:3px;left:3px;width:20px;height:20px;border-radius:50%;background:#cfcfd8;transition:transform .2s}
#mNot .nsw:checked{background:var(--violet)}#mNot .nsw:checked::after{transform:translateX(18px);background:#fff}
#mNot .nsw:focus-visible,#mNot .nchip:focus-visible{outline:2px solid var(--violet-2);outline-offset:2px}
#mNot .nsub{font:500 11.5px var(--mono);letter-spacing:.08em;color:var(--muted);margin:14px 0 8px;display:flex;justify-content:space-between;align-items:center}
#mNot .nsub button{background:none;border:0;color:var(--violet-2);cursor:pointer;font:500 12px var(--sans);padding:6px 0;min-height:32px}
#mNot .nchips{display:flex;gap:8px;flex-wrap:wrap}
#mNot .nchip{position:relative;border:1px solid var(--line2);background:var(--surface);color:var(--text);border-radius:10px;padding:7px 26px 7px 12px;cursor:pointer;min-height:44px;display:flex;flex-direction:column;align-items:flex-start;justify-content:center;font:500 14px var(--sans);transition:.15s}
#mNot .nchip small{font:400 11.5px var(--sans);color:var(--muted)}
#mNot .nchip[aria-pressed=true]{border-color:rgba(148,70,224,.7);background:rgba(148,70,224,.14);color:#ead9ff}
#mNot .nchip[aria-pressed=true]::after{content:"✓";position:absolute;top:5px;right:8px;font-size:12px;color:var(--violet-2)}
#mNot .ndim{opacity:.45;pointer-events:none}
#mNot .nlock{position:absolute;inset:0;border-radius:0 0 14px 14px;background:rgba(10,11,16,.74);backdrop-filter:blur(2px);-webkit-backdrop-filter:blur(2px);display:flex;align-items:center;justify-content:center;flex-direction:column;gap:10px;text-align:center;padding:20px}
#mNot .nlock p{margin:0;font-size:14px;color:#d8cdef}#mNot .nlock svg{width:22px;height:22px;color:var(--violet-2)}
#mNot .nro .nbody{pointer-events:none;opacity:.5}
#mNot .nside{position:sticky;top:84px;border:1px solid var(--line2);border-radius:18px;background:#07080c;padding:16px}
#mNot .nside h4{font:400 18px var(--display);margin:0 0 4px}#mNot .nside>p{color:var(--muted);font-size:13px;margin:0 0 14px}
#mNot .nt{display:flex;gap:11px;background:rgba(40,40,52,.72);border:1px solid #2c2c3a;border-radius:16px;padding:11px 12px;margin-bottom:9px}
#mNot .nt .ap{width:34px;height:34px;border-radius:9px;background:#0a0b10;display:grid;place-items:center;flex:none;border:1px solid #2a2e3e;overflow:hidden}
#mNot .nt .ap img{width:30px;height:30px}
#mNot .nt .b{flex:1;min-width:0}#mNot .nt .h{display:flex;justify-content:space-between;font-size:11.5px;color:#a6a6b5}#mNot .nt strong{display:block;font-size:14px;font-weight:600;margin:1px 0}#mNot .nt span{font-size:13px;color:#cfcfda}
#mNot .nfoot{font-size:12.5px;color:var(--muted);margin:0 0 30px}
#mNot .nsaved{font:500 12px var(--mono);color:var(--up);margin-left:8px;opacity:0;transition:opacity .3s}#mNot .nsaved.on{opacity:1}
`;
const IC = {cal:'<rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 9.5h17M8 3v4M16 3v4"/>', ro:'<path d="M4 17a8 8 0 1 1 16 0"/><path d="M12 17l4-5"/>', bell:'<path d="M6 8a6 6 0 1 1 12 0c0 7 3 8 3 8H3s3-1 3-8"/><path d="M10.3 20a1.9 1.9 0 0 0 3.4 0"/>', ta:'<path d="M4 19V5M4 19h16"/><path d="m7 14 4-4 3 3 5-6"/>', gx:'<circle cx="12" cy="12" r="8"/><path d="M12 4v16M4 12h16"/>', bc:'<path d="M3 10h18L12 4 3 10Z"/><path d="M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20h18"/>', mc:'<path d="M5 4h11l3 3v13H5z"/><path d="M8 10h8M8 14h8M8 18h5"/>', lock:'<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>'};
const svg = k => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7">${IC[k]}</svg>`;
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const u8 = b => { const p = '='.repeat((4 - b.length % 4) % 4), r = atob((b + p).replace(/-/g, '+').replace(/_/g, '/')); return Uint8Array.from(r, c => c.charCodeAt(0)); };
const isIOS = () => /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const standalone = () => !!(navigator.standalone || (window.matchMedia && matchMedia('(display-mode: standalone)').matches));
const supported = () => 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;

let tutoOpen = null;
let ctx = null, box = null, S = null, prefsFor = null, devState = 'off', busy = false, note = '', saveT = null;
function L(){ return ctx.lang() === 'en' ? 'en' : 'fr'; }
function M(k){ return T[L()][k]; }
async function rpc(fn, args){
  const t = ctx.token(); if(!t) throw new Error('auth');
  const r = await fetch(ctx.url + '/rest/v1/rpc/' + fn, {method:'POST', headers:{apikey:ctx.key, Authorization:'Bearer ' + t.access_token, 'Content-Type':'application/json'}, body:JSON.stringify(args || {})});
  if(!r.ok) throw new Error(fn + ' ' + r.status);
  const x = await r.text(); return x ? JSON.parse(x) : null;
}
async function loadPrefs(){
  const t = ctx.token(); if(!t) return;
  const uid = t.user && t.user.id; if(prefsFor === uid && S) return;
  S = DEF(); prefsFor = uid;
  try{
    const r = await fetch(ctx.url + '/rest/v1/notif_prefs?select=prefs', {headers:{apikey:ctx.key, Authorization:'Bearer ' + t.access_token}});
    const d = r.ok ? (await r.json())[0] : null;
    if(d && d.prefs && typeof d.prefs === 'object'){ const p = d.prefs, D = DEF();
      S = {ta:Object.assign(D.ta, p.ta || {}), gx:Object.assign(D.gx, p.gx || {}), bc:Object.assign(D.bc, p.bc || {}), mc:Object.assign(D.mc, p.mc || {}), cal:Object.assign(D.cal, p.cal || {}), ro:Object.assign(D.ro, p.ro || {})};
      S.bc.t = Object.assign(DEF().bc.t, (p.bc && p.bc.t) || {}); }
  }catch(e){}
}
function save(){
  clearTimeout(saveT);
  saveT = setTimeout(async () => { try{ if(await rpc('notif_prefs_set', {p:S, p_lang:L()})){ const s = box.querySelector('.nsaved'); if(s){ s.classList.add('on'); setTimeout(() => s.classList.remove('on'), 1600); } } }catch(e){} }, 500);
}
async function regSub(){
  if(!supported()) return null;
  const r = await navigator.serviceWorker.getRegistration('/'); if(!r) return null;
  return r.pushManager.getSubscription();
}
async function refreshDev(){
  if(!supported()){ devState = isIOS() && !standalone() ? 'ios' : 'unsup'; return; }
  if(Notification.permission === 'denied'){ devState = 'blocked'; return; }
  try{ const s = await regSub(); devState = s && Notification.permission === 'granted' ? 'on' : 'off'; if(s && devState === 'on') rpc('push_subscribe', subArgs(s)).catch(() => {}); }catch(e){ devState = 'off'; }
}
function subArgs(s){ const j = s.toJSON(); return {p_endpoint:j.endpoint, p_p256dh:j.keys.p256dh, p_auth:j.keys.auth, p_ua:navigator.userAgent.slice(0, 200)}; }
async function activate(){
  busy = true; note = ''; draw();
  try{
    const perm = await Notification.requestPermission();
    if(perm !== 'granted'){ devState = perm === 'denied' ? 'blocked' : 'off'; return; }
    const reg = await navigator.serviceWorker.register('/sw.js', {scope:'/'});
    await navigator.serviceWorker.ready;
    let s = await reg.pushManager.getSubscription();
    if(!s) s = await reg.pushManager.subscribe({userVisibleOnly:true, applicationServerKey:u8(VAPID)});
    if(!(await rpc('push_subscribe', subArgs(s)))) throw new Error('sub');
    await rpc('notif_prefs_set', {p:S, p_lang:L()}).catch(() => {});
    devState = 'on';
  }catch(e){ note = M('err'); }
  finally{ busy = false; draw(); }
}
async function stop(){
  busy = true; draw();
  try{ const s = await regSub(); if(s){ await rpc('push_unsubscribe', {p_endpoint:s.endpoint}).catch(() => {}); await s.unsubscribe(); } devState = 'off'; }catch(e){ note = M('err'); }
  finally{ busy = false; draw(); }
}
async function test(){ busy = true; draw(); try{ note = (await rpc('push_test')) ? M('testOk') : M('err'); }catch(e){ note = M('err'); } finally{ busy = false; draw(); } }

/* petites illustrations d'iPhone pour le tuto (dessinées, pas de vraies captures) */
function phone(inner){ return `<svg viewBox="0 0 160 300" role="img" aria-hidden="true"><rect x="4" y="4" width="152" height="292" rx="26" fill="#05060a" stroke="#3a3550" stroke-width="3"/><rect x="58" y="12" width="44" height="12" rx="6" fill="#1b1a24"/>${inner}</svg>`; }
const MARKS = (x, y, r) => `<g transform="translate(${x} ${y})" stroke="#fff" stroke-width="${r / 9}" stroke-linecap="round"><path d="M0 ${-r}v${2 * r}M${-r} 0h${2 * r}M${-r * .7} ${-r * .7}l${1.4 * r} ${1.4 * r}M${r * .7} ${-r * .7}l${-1.4 * r} ${1.4 * r}"/><circle r="${r * .34}" fill="#0a0b10" stroke="#b07cf0"/></g>`;
const SHARE = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})" fill="none" stroke="${c}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M-7 -1v9h14v-9"/><path d="M0 4v-14M-4.5 -6l4.5 -4.5 4.5 4.5"/></g>`;
function tuto(){
  const S = M('tutoS');
  const site = `<rect x="14" y="32" width="132" height="210" rx="8" fill="#0d0f15"/>${MARKS(80, 100, 22)}<text x="80" y="150" fill="#e8e8ec" font-family="Jost,sans-serif" font-size="13" letter-spacing="3" text-anchor="middle">PLEROMA</text><rect x="38" y="168" width="84" height="6" rx="3" fill="#2a2e3e"/><rect x="48" y="182" width="64" height="6" rx="3" fill="#2a2e3e"/>`;
  const bar = hi => `<rect x="14" y="248" width="132" height="34" rx="17" fill="#1b1d27"/><text x="62" y="269" fill="#cfcfda" font-family="Inter,sans-serif" font-size="10.5" text-anchor="middle">pleroma.trade</text>${SHARE(122, 264, 1, hi ? '#fff' : '#9a96ad')}${hi ? '<circle cx="122" cy="264" r="15" fill="none" stroke="#9446e0" stroke-width="3"/><circle cx="133" cy="278" r="5" fill="#b07cf0" opacity=".85"/>' : ''}`;
  const sheet = `<rect x="14" y="32" width="132" height="250" rx="8" fill="#0d0f15" opacity=".5"/><rect x="10" y="108" width="140" height="178" rx="16" fill="#1d1f2a"/><rect x="66" y="116" width="28" height="4" rx="2" fill="#3a3550"/>
    ${[['Copier', 132], ['Ajouter aux favoris', 166], ['Sur l’écran d’accueil', 200], ['Imprimer', 234]].map(([t, y], i) => `<rect x="18" y="${y}" width="124" height="28" rx="8" fill="${i === 2 ? 'rgba(148,70,224,.28)' : '#252836'}" ${i === 2 ? 'stroke="#9446e0" stroke-width="2"' : ''}/><text x="28" y="${y + 18}" fill="${i === 2 ? '#fff' : '#bdbcc8'}" font-family="Inter,sans-serif" font-size="${i === 2 ? 8.6 : 9.5}" font-weight="${i === 2 ? 600 : 400}">${t}</text>${i === 2 ? `<rect x="125" y="${y + 7.5}" width="12" height="12" rx="3" fill="none" stroke="#fff" stroke-width="1.5"/><path d="M131 ${y + 10.5}v6M128 ${y + 13.5}h6" stroke="#fff" stroke-width="1.5"/>` : ''}`).join('')}<circle cx="132" cy="222" r="5" fill="#b07cf0" opacity=".85"/>`;
  const home = `<rect x="14" y="32" width="132" height="250" rx="8" fill="#141224"/>${[0, 1, 2, 3].map(c => [0, 1, 2, 3].map(r => (c === 1 && r === 2) ? '' : `<rect x="${24 + c * 31}" y="${50 + r * 46}" width="22" height="22" rx="6" fill="${['#2b3446', '#3a2f4a', '#24392f', '#463226'][(c + r) % 4]}"/>`).join('')).join('')}
    <rect x="55" y="142" width="22" height="22" rx="6" fill="#0a0b10" stroke="#9446e0" stroke-width="2"/>${MARKS(66, 153, 7)}<text x="66" y="176" fill="#fff" font-family="Inter,sans-serif" font-size="7.5" text-anchor="middle" font-weight="600">Pleroma</text><circle cx="66" cy="153" r="20" fill="none" stroke="#7cffa0" stroke-width="2" stroke-dasharray="4 4"/>`;
  const pics = [phone(site + bar(false)), phone(site + bar(true)), phone(sheet), phone(home)];
  return `<div class="ntuto"><h3>${esc(M('tutoT'))}</h3><div class="nsteps">${S.map((t, i) => `<div class="nstep${i === 3 ? ' res' : ''}">${pics[i]}<p><b>${i === 3 ? '✓' : i + 1}</b>${esc(t)}</p></div>`).join('')}</div></div>`;
}
function sw(id, on, t, d, first){ return `<label class="nrow${first ? ' first' : ''}"><span class="l">${esc(t)}<small>${esc(d)}</small></span><input type="checkbox" role="switch" class="nsw" data-s="${id}" ${on ? 'checked' : ''}></label>`; }
function chips(g, list, sel){ return `<div class="nchips">${list.map(([k, a, b]) => `<button type="button" class="nchip" data-g="${g}" data-k="${k}" aria-pressed="${sel.includes(k)}">${esc(a)}<small>${esc(b)}</small></button>`).join('')}</div>`; }
const openSec = new Set(); let curMember = false;
const CHEV = '<svg class="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 9 6 6 6-6"/></svg>';
function sec(id, ic, title, el, n, locked, body){
  const o = openSec.has(id), sum = locked ? M('sumLock') : !curMember ? '' : n === 1 ? M('sumOne') : n ? M('sumOn').replace('{n}', n) : M('sumOff');
  return `<section class="ncard${o ? ' open' : ''}"><button type="button" class="nacc" data-sec="${id}" aria-expanded="${o}">${svg(ic)}<span class="tt"><h3>${esc(title)}</h3><small class="${n && !locked ? 'on' : ''}">${esc(sum)}</small></span>${el ? '<span class="ntag">ELITE</span>' : ''}${CHEV}</button><div class="nbody">${body}${locked ? lock() : ''}</div></section>`;
}
function head(ic, t, el){ return `<div class="nch">${svg(ic)}<h3>${esc(t)}</h3>${el ? '<span class="ntag">ELITE</span>' : ''}</div>`; }
function lock(){ return `<div class="nlock">${svg('lock')}<p>${esc(M('elite'))}</p><a class="nbtn p" href="#offres">${esc(M('up'))}</a></div>`; }
function allBtn(g, n, total, fem){ return `<button type="button" data-all="${g}">${esc(n === total ? M(fem ? 'noneF' : 'none') : M(fem ? 'allF' : 'all'))}</button>`; }
function nt(t, b){ return `<div class="nt"><div class="ap"><img src="/favicon-192.png" alt=""></div><div class="b"><div class="h"><span>PLEROMA</span><span>${L() === 'en' ? 'now' : 'maintenant'}</span></div><strong>${esc(t)}</strong><span>${esc(b)}</span></div></div>`; }
function examples(member, elite){
  const en = L() === 'en', A = k => ASSETS.find(x => x[0] === k), B = BANKS[L()];
  const s = S || DEF(), out = [];
  if(!member) return nt(en ? 'Technical analysis posted' : 'Analyse technique publiée', 'EUR/USD (6E1) · ' + (en ? 'A new probability zone is available.' : 'Nouvelle zone de probabilité disponible.'));
  const a1 = s.ta.a[0] && A(s.ta.a[0]), a2 = (s.ta.a[1] && A(s.ta.a[1])) || a1;
  if(s.ta.on && a1) out.push(nt(en ? 'Technical analysis posted' : 'Analyse technique publiée', `${a1[1]} (${a1[2]}) · ${en ? 'A new probability zone is available.' : 'Nouvelle zone de probabilité disponible.'}`));
  if(s.ta.res && a2) out.push(nt(en ? 'Result posted' : 'Résultat publié', `${a2[1]} (${a2[2]}) · ${en ? 'The zone’s maximum amplitude is available.' : 'L’amplitude maximale de la zone est disponible.'}`));
  if(elite){
    const g = s.gx.a[0] && A(s.gx.a[0]); if(s.gx.on && g) out.push(nt(en ? 'Gamma exposure posted' : 'Gamma exposure publié', `${en ? 'New gamma exposure analysis for' : 'Nouvelle analyse gamma exposure pour'} ${g[1]} (${g[2]}).`));
    const on = Object.keys(T[L()].bct).filter(k => s.bc.t[k]);
    s.bc.b.slice(0, 2).forEach((k, i) => { const b = B.find(x => x[0] === k), t = on[i % (on.length || 1)]; if(b && t) out.push(nt(`${b[1]} · ${t === 'rem' ? (en ? 'Decision in 1 hour' : 'Décision dans 1 heure') : T[L()].bct[t][0]}`, en ? 'Details are on the Central banks page.' : 'Le détail est disponible sur la page Banques centrales.')); });
    if(s.mc.ess) out.push(nt(T[L()].mcEss[0], en ? 'This week’s key events are available.' : 'Les faits marquants de la semaine sont disponibles.'));
    else if(s.mc.dec) out.push(nt(T[L()].mcDec[0], en ? 'New information is available.' : 'De nouvelles informations sont disponibles.'));
  }
  return out.length ? out.slice(0, 6).join('') : `<p style="color:var(--muted);font-size:13px">—</p>`;
}
function draw(){
  if(!box) return;
  if(tutoOpen === null) tutoOpen = isIOS() && !standalone();
  const tok = ctx.token(), known = ctx.planKnown(), plan = ctx.plan(), member = !!(tok && plan), elite = plan === 'elite' || plan === 'private';
  if(tok && !known){ box.innerHTML = `<button class="nb" type="button">${esc(M('back'))}</button><h2>${esc(M('h'))}</h2><p class="nl">${esc(M('load'))}</p>`; box.querySelector('.nb').onclick = ctx.back; return; }
  const s = member ? S || DEF() : DEF(); curMember = member;
  const st = {on:['ok', M('on'), M('onS')], off:['', M('off'), M('offS')], blocked:['ko', M('blocked'), M('blockedS')], unsup:['', M('off'), M('unsup')], ios:['', M('off'), M('iosNow')]}[devState] || ['', M('off'), M('offS')];
  const B = BANKS[L()];
  let acts = '';
  if(member && devState === 'off') acts = `<button class="nbtn p" type="button" data-a="act" ${busy ? 'disabled' : ''}>${esc(busy ? M('wait') : M('act'))}</button>`;
  if(member && devState === 'on') acts = `<button class="nbtn" type="button" data-a="test" ${busy ? 'disabled' : ''}>${esc(M('test'))}</button><button class="nlink" type="button" data-a="stop">${esc(M('stop'))}</button>`;
  if(!member) acts = `<button class="nbtn p" type="button" disabled>${esc(M('act'))}</button>`;
  box.innerHTML = `<button class="nb" type="button">${esc(M('back'))}</button>
  <h2>${esc(M('h'))}</h2><p class="nl">${esc(M('lead'))}</p>
  ${member ? '' : `<div class="ngate"><p><strong>${esc(M('gateT'))}</strong><span>${esc(M('gateS'))}</span></p><a class="nbtn p" href="#offres">${esc(M('offers'))}</a></div>`}
  <div class="ndev"><div class="ic">${svg('bell')}</div><div class="t"><strong>${esc(M('dev'))}</strong><span class="nst ${st[0]}"><i></i>${esc(st[1])}</span><small>${esc(st[2])}</small></div><div class="nacts">${acts}</div></div>
  <p class="nmsg" aria-live="polite">${esc(note)}</p>
  <p class="nios"><b>${esc(M('tutoL'))}</b><button type="button" class="ntb" data-a="tuto" aria-expanded="${tutoOpen}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/></svg>${esc(M('tutoB'))}</button></p>
  ${tutoOpen ? tuto() : ''}
  <div class="nlay"><div class="ncards ${member ? '' : 'nro'}">
    ${sec('ta', 'ta', M('ta'), 0, (s.ta.on ? 1 : 0) + (s.ta.res ? 1 : 0), false, `${sw('ta.on', s.ta.on, ...M('taOn'), 1)}${sw('ta.res', s.ta.res, ...M('taRes'))}
      <div class="${s.ta.on || s.ta.res ? '' : 'ndim'}"><div class="nsub">${esc(M('assets'))}${allBtn('ta', s.ta.a.length, ASSETS.length)}</div>${chips('ta', ASSETS.map(x => [x[0], x[1], x[2]]), s.ta.a)}</div>`)}
    ${sec('cal', 'cal', M('cal'), 0, ['m1', 'm10', 'm60'].filter(k => s.cal[k]).length, false, `<p class="ninfo">${esc(M('calI'))}</p>${Object.entries(M('calM')).map(([k, [t, d]], i) => sw('cal.' + k, s.cal[k], t, d, i === 0)).join('')}<div class="nsub">${esc(M('calCT'))}${allBtn('cal', s.cal.a.length, CALC.length)}</div>${chips('cal', CALC.map(x => [x[0], x[1], L() === 'en' ? x[3] : x[2]]), s.cal.a)}<div class="nsub">${esc(M('calImpT'))}</div>${Object.entries(M('calImp')).map(([k, [t, d]], i) => sw('cal.' + k, s.cal[k] !== false, t, d, i === 0)).join('')}`)}
    ${sec('gx', 'gx', M('gx'), 1, s.gx.on ? 1 : 0, member && !elite, `${sw('gx.on', s.gx.on, ...M('gxOn'), 1)}
      <div class="${s.gx.on ? '' : 'ndim'}"><div class="nsub">${esc(M('assets'))}${allBtn('gx', s.gx.a.length, ASSETS.length)}</div>${chips('gx', ASSETS, s.gx.a)}</div>`)}
    ${sec('bc', 'bc', M('bc'), 1, s.bc.b.length ? Object.values(s.bc.t).filter(Boolean).length : 0, member && !elite, `<div class="nsub" style="margin-top:0">${esc(M('banks'))}${allBtn('bc', s.bc.b.length, B.length, 1)}</div>${chips('bc', B, s.bc.b)}
      <div class="nsub">${esc(M('when'))}</div>${Object.entries(T[L()].bct).map(([k, [t, d]], i) => sw('bc.t.' + k, s.bc.t[k], t, d, i === 0)).join('')}`)}
    ${sec('mc', 'mc', M('mc'), 1, (s.mc.ess ? 1 : 0) + (s.mc.dec ? 1 : 0), member && !elite, `${sw('mc.ess', s.mc.ess, ...M('mcEss'), 1)}${sw('mc.dec', s.mc.dec, ...M('mcDec'))}`)}
    ${sec('ro', 'ro', M('ro'), 1, s.ro.ext ? 1 : 0, member && !elite, `${sw('ro.ext', s.ro.ext, ...M('roExt'), 1)}`)}
  </div>
  </div>
  <p class="nfoot">${esc(M('foot'))}${member ? `<span class="nsaved">✓ ${esc(M('saved'))}</span>` : ''}</p>`;
  box.querySelector('.nb').onclick = ctx.back;
}
function onClick(e){
  const a = e.target.closest('[data-a]'), c = e.target.closest('.nchip'), all = e.target.closest('[data-all]');
  if(a && a.dataset.a === 'tuto'){ tutoOpen = !tutoOpen; draw(); return; }
  const sc = e.target.closest('[data-sec]'); if(sc){ const id = sc.dataset.sec; openSec.has(id) ? openSec.delete(id) : openSec.add(id); draw(); const b = box.querySelector(`[data-sec="${id}"]`); if(b) b.focus(); return; }
  if(!S || !(ctx.token() && ctx.plan())) return;
  if(a){ if(busy) return; const k = a.dataset.a; if(k === 'act') activate(); else if(k === 'test') test(); else if(k === 'stop') stop(); return; }
  if(c){ const g = c.dataset.g, arr = g === 'bc' ? S.bc.b : (g === 'cal' && !Array.isArray(S.cal.a) ? (S.cal.a = CALC.map(x => x[0])) : S[g].a), k = c.dataset.k, i = arr.indexOf(k); i < 0 ? arr.push(k) : arr.splice(i, 1); draw(); save(); return; }
  if(all){ const g = all.dataset.all, list = g === 'bc' ? BANKS.fr : g === 'cal' ? CALC : ASSETS, arr = g === 'bc' ? S.bc.b : S[g].a, full = arr.length === list.length; arr.length = 0; if(!full) list.forEach(x => arr.push(x[0])); draw(); save(); }
}
function onChange(e){
  const k = e.target.dataset && e.target.dataset.s; if(!k || !S) return;
  const p = k.split('.'); let o = S; for(let i = 0; i < p.length - 1; i++) o = o[p[i]]; o[p[p.length - 1]] = e.target.checked;
  draw(); save(); const el = box.querySelector(`[data-s="${k}"]`); if(el) el.focus();
}
window.PleromaNotif = {
  async mount(el, c){
    ctx = c;
    if(!document.getElementById('notif-css')){ const st = document.createElement('style'); st.id = 'notif-css'; st.textContent = CSS; document.head.appendChild(st); }
    if(box !== el){ box = el; box.addEventListener('click', onClick); box.addEventListener('change', onChange); }
    draw();
    await Promise.all([refreshDev(), ctx.token() && ctx.plan() ? loadPrefs() : null]);
    draw();
  },
  redraw(){ if(box) draw(); }
};
})();
