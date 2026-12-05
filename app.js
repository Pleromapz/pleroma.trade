/* ========= CONFIG : remplacez par vos liens ========= */
const LINKS = {
  discord:   '#',   // ex: https://discord.gg/xxxx
  youtube:   'https://www.youtube.com/channel/UCnSc-9H0EcJMqbmo633Ru9Q',   // ex: https://youtube.com/@pleroma
  tiktok:    'https://www.tiktok.com/@pleroma.pz',
  instagram: 'https://www.instagram.com/pleroma_pz/'
};

/* ========= Logo (tracé d'après le logo officiel) ========= */
const LOGO={
 long:[[546,218,546,348],[546,544,546,672],[349,332,460,397],[742,332,631,397],[349,560,460,495],[742,560,631,495]],
 short:[[515,299,525,349,'#b4b4ba'],[489,318,506,356,'#c4c4c8'],[466,336,488,366,'#d0d0d4'],[431,342,473,380,'#c4c4c8'],
        [579,286,566,350,'#b4b4ba'],[603,315,586,355,'#9a9aa2'],[623,340,604,366,'#c4c4c8'],[656,347,619,380,'#d0d0d4'],
        [386,393,452,415,'#9a9aa2'],[414,432,447,436,'#b4b4ba'],[406,461,447,456,'#c4c4c8'],[405,492,452,476,'#b4b4ba'],
        [705,394,639,415,'#b4b4ba'],[675,432,644,436,'#c4c4c8'],[675,459,644,456,'#9a9aa2'],[698,495,639,476,'#b4b4ba'],
        [472,511,427,552,'#9a9aa2'],[489,525,465,558,'#c4c4c8'],[506,535,491,569,'#b4b4ba'],[525,542,515,591,'#c4c4c8'],
        [619,511,674,561,'#b4b4ba'],[604,525,627,557,'#d0d0d4'],[586,535,598,563,'#9a9aa2'],[566,542,580,605,'#9a9aa2']],
 ring:{cx:546,cy:446,r:64}
};
const NS='http://www.w3.org/2000/svg';
function el(svg,tag,attrs){const e=document.createElementNS(NS,tag);for(const k in attrs)e.setAttribute(k,attrs[k]);svg.appendChild(e);return e;}
function ringArcs(svg,cx,cy,r,w){ // two arcs with the logo's gaps (top + lower-right)
  const P=Math.PI/180,pt=a=>[cx+Math.cos(a*P)*r,cy-Math.sin(a*P)*r];
  const [a1,a2]=[pt(115),pt(270)],[b1,b2]=[pt(90),pt(-65)];
  el(svg,'path',{d:`M${a1} A${r} ${r} 0 0 0 ${a2}`,fill:'none',stroke:'#9446e0','stroke-width':w,'stroke-linecap':'butt'});
  el(svg,'path',{d:`M${b1} A${r} ${r} 0 0 1 ${b2}`,fill:'none',stroke:'#9446e0','stroke-width':w,'stroke-linecap':'butt'});
}
function drawMark(svg){
  const k=+(svg.dataset.k||1);
  svg.setAttribute('viewBox','311 211 470 470');
  LOGO.long.forEach(([x1,y1,x2,y2])=>el(svg,'line',{x1,y1,x2,y2,stroke:'#ececf0','stroke-width':4.2*k}));
  LOGO.short.forEach(([x1,y1,x2,y2,c])=>el(svg,'line',{x1,y1,x2,y2,stroke:c,'stroke-width':3.2*k}));
  ringArcs(svg,LOGO.ring.cx,LOGO.ring.cy,LOGO.ring.r,4.2*k);
}
function drawWord(svg){
  const k=+(svg.dataset.k||1), w=3*k, c='#e8e8ec';
  svg.setAttribute('viewBox','200 798 692 102');
  const path=d=>el(svg,'path',{d,fill:'none',stroke:c,'stroke-width':w});
  path('M211 889 V812'); path('M214 810 H240 A20 20 0 0 1 240 850 H223');          // P
  path('M308 810 V889'); path('M322 889 H352');                                    // L
  path('M399 810 V843 M399 856 V889'); path('M399 810 H446 M414 850 H437 M399 889 H446'); // E
  path('M493 810 V889'); path('M496 810 H522 A20 20 0 0 1 522 850 H505'); path('M521 858 L542 889'); // R
  ringArcs(svg,628,850,39,w);                                                      // O
  path('M713 889 V808 L745 856 L776 808 V838 M776 856 V889');                      // M
  path('M823 889 L852 808 L872 861 M876 875 L881 889');                            // A
}
document.querySelectorAll('svg.mark').forEach(drawMark);
document.querySelectorAll('svg.wm').forEach(drawWord);

/* ========= Translations ========= */
const I18N = {
fr:{
 'cases.label':'Exemples réels — zones annoncées puis respectées','cases.tableLabel':'Historique complet','cases.zoom':'Agrandir',
 'cases.asset':'Actif','cases.tf':'Unité de temps','cases.type':'Type de zone','cases.status':'Statut','cases.src':'Capture TradingView · zones tracées avant le mouvement',
 'cases.c1t':'Nasdaq 100 — rejet en résistance, rebond sur support','cases.c1type':'Résistance + support',
 'cases.c1d':'La résistance a rejeté le prix à 10h30, puis à nouveau en fin de séance. Le support, touché par une mèche à 16h, a lancé un rebond d’environ 200 points.',
 'cases.c2t':'Nasdaq 100 — range entre deux zones','cases.c2type':'Range',
 'cases.c2d':'Le prix est resté contenu entre les deux zones toute la séance. Testé à 15h, le support a servi de point de départ à une impulsion haussière d’environ 190 points.',
 'cases.c3t':'Livre sterling — rejet sur zone d’offre','cases.c3type':'Zone d’offre',
 'cases.c3d':'Zone d’offre retestée à 9h : rejet immédiat, puis baisse d’environ 25 pips sur le reste de la séance.',
 'nav.home':'Accueil','nav.how':'Méthode','common.back':'Accueil','home.explore':'Explorer','home.more':'Continuer la visite','tab.stats':'Stats','tab.community':'Réseaux','next.proofs':'Voir les preuves',
 'tile.how':'Comment les zones sont annoncées, suivies et évaluées.','tile.proofs':'Exemples réels et historique complet des zones.','tile.stats':'Winrate, performance et probabilités.','tile.offers':'Accès gratuit et formules à venir.','tile.community':'Discord, YouTube, TikTok et Instagram.','tile.team':'Notre mission et les personnes derrière Pleroma.','tile.faq':'Les réponses aux questions fréquentes.',
 'nav.proofs':'Preuves','nav.stats':'Statistiques','nav.offers':'Offres','nav.community':'Communauté','nav.team':'Équipe','nav.cta':'Rejoindre le Discord',
 'hero.pillTag':'GRATUIT','hero.pill':'Analyses offertes jusqu’au 31/12/2026',
 'hero.title':'Des zones précises.<br><em>Adaptables à toutes les stratégies.</em>',
 'hero.lead':'Les zones Pleroma ne remplacent pas votre méthode, elles la complètent. Quelle que soit votre stratégie, elles apportent une confirmation supplémentaire avant de prendre position. Chaque zone est annoncée à l’avance, puis validée ou invalidée publiquement.','hero.compat':'Compatible avec','hero.ta':'Analyse fondamentale',
 'hero.cta1':'Accéder aux analyses','hero.cta2':'Voir l’historique',
 'kpi.wr':'Winrate global des zones','kpi.zones':'Zones partagées et suivies','kpi.rr':'Ratio risque / rendement moyen','kpi.recaps':'Récaps hebdomadaires publiés',
 'common.sample':'* Données illustratives — seront remplacées par les données réelles.',
 'how.eyebrow':'Méthode','how.title':'Un processus simple et auditable','how.lead':'Chaque zone est annoncée avant le mouvement, horodatée, puis évaluée selon des critères fixés à l’avance.',
 'how.s1t':'Annonce','how.s1d':'Les zones sont publiées sur le Discord avant l’ouverture, avec actif, niveau, direction et invalidation.',
 'how.s2t':'Suivi','how.s2d':'Chaque zone est suivie jusqu’à validation ou invalidation, sans modification a posteriori.',
 'how.s3t':'Bilan','how.s3d':'Un récap vidéo chaque semaine sur YouTube : zones validées, invalidées et winrate de la période.',
 'proofs.eyebrow':'Preuves','proofs.title':'Historique des zones','proofs.lead':'Toutes les zones partagées, avec leur résultat. Aucune n’est retirée de l’historique.',
 'proofs.fAll':'Toutes','proofs.fOk':'Validées','proofs.fKo':'Invalidées','proofs.fWait':'En cours',
 'proofs.date':'Date','proofs.asset':'Actif','proofs.dir':'Direction','proofs.zone':'Zone','proofs.res':'Résultat','proofs.status':'Statut',
 'proofs.ok':'Validée','proofs.ko':'Invalidée','proofs.wait':'En cours','proofs.yt':'Voir les récaps vidéo',
 'stats.eyebrow':'Statistiques','stats.title':'Les chiffres, sans filtre','stats.lead':'Métriques de performance, distributions et probabilités calculées sur l’ensemble des zones publiées.',
 'stats.t1':'Winrate 12 mois','stats.vsPrev':'vs période précédente','stats.t2':'Profit factor','stats.t2d':'Gains bruts / pertes brutes','stats.t3':'Drawdown max','stats.t3d':'Plus forte baisse consécutive','stats.t4':'Performance cumulée','stats.t4d':'En multiples du risque (R)',
 'stats.c1':'Winrate mensuel','stats.c1s':'Part des zones validées par mois','stats.c2':'Performance cumulée','stats.c2s':'En R, depuis le lancement',
 'stats.c3':'Probabilités par configuration','stats.c3s':'Taux de réussite observé selon le type de zone','stats.c4':'Winrate par classe d’actifs','stats.c4s':'Sur 12 mois glissants',
 'stats.cfg':'Configuration','stats.n':'Occurr.','stats.p':'Proba.',
 'stats.k1':'Zone de demande H4','stats.k2':'Zone d’offre H4','stats.k3':'Retest de cassure','stats.k4':'Confluence multi-UT','stats.k5':'Zone + sentiment aligné',
 'stats.assets':['Forex','Indices','Matières 1res','Crypto'],
 'offers.eyebrow':'Offres','offers.title':'Commencez gratuitement','offers.lead':'L’accès aux analyses est offert jusqu’au 31 décembre 2026. Les formules payantes arriveront ensuite.',
 'offers.freeTag':'Disponible','offers.freeName':'Accès Discord','offers.until':' jusqu’au 31/12/2026','offers.freeDesc':'Toutes les analyses partagées, sans engagement ni carte bancaire.',
 'offers.f1':'Zones partagées chaque semaine','offers.f2':'Récap hebdo et historique complet','offers.f3':'Communauté et échanges avec l’équipe','offers.freeCta':'Rejoindre gratuitement',
 'offers.soon':'Bientôt','offers.month':' / mois','offers.essDesc':'Les zones à haute probabilité, pour un suivi régulier des marchés.',
 'offers.e1':'Zones partagées avec un winrate historique de 70 à 80 %','offers.e2':'Alertes en temps réel','offers.e3':'Accès aux statistiques détaillées',
 'offers.preDesc':'L’offre complète, avec nos zones les plus sélectives et le sentiment de marché.',
 'offers.p0':'Tout le contenu Essential','offers.p1':'Zones à 95 % de winrate historique','offers.p2':'<b>Indicateur RORO Index</b> — sentiment risk-on / risk-off actualisé en temps réel',
 'offers.notify':'Être prévenu','offers.wrNote':'Les winrates indiqués sont historiques et ne garantissent pas les résultats futurs.',
 'com.eyebrow':'Communauté','com.title':'Suivez-nous partout','com.lead':'Les analyses sur Discord, les bilans sur YouTube, l’essentiel en format court sur TikTok et Instagram.',
 'com.yt':'Chaque semaine, le récap des zones annoncées : celles qui ont été validées, celles qui ne l’ont pas été, et le winrate de la semaine.',
 'com.ytWeek':'Semaine','com.ytZones':'Zones annoncées','com.ytValid':'Zones validées','com.ytGo':'Voir la chaîne',
 'com.tt':'Les zones et résultats marquants, en format court.','com.ig':'Visuels des zones, résultats et coulisses de l’analyse.','com.follow':'Suivre',
 'com.dc':'Notre plateforme d’analyses : zones en temps réel, historique, échanges avec l’équipe. Accès offert jusqu’au 31/12/2026.',
 'team.eyebrow':'À propos','team.title':'L’équipe et notre mission',
 'team.quote':'Rendre l’analyse des marchés lisible, mesurable et vérifiable — pour que chaque décision repose sur des faits, pas sur des promesses.',
 'team.v1t':'Transparence','team.v1d':'Chaque zone est publiée avant le mouvement et reste dans l’historique, quel que soit son résultat.',
 'team.v2t':'Rigueur statistique','team.v2d':'Nos méthodes sont testées, mesurées et ajustées à partir des données.',
 'team.v3t':'Sobriété','team.v3d':'Pas de promesses de gains. Des analyses, des chiffres et une gestion du risque claire.',
 'team.m1n':'Prénom Nom','team.m1r':'Fondateur · Analyste','team.m1d':'X ans d’expérience sur les marchés. Spécialiste de l’analyse technique et des zones de liquidité.',
 'team.m2n':'Prénom Nom','team.m2r':'Quant · Data','team.m2d':'Responsable des statistiques, du backtesting et du suivi de la performance.',
 'team.m3n':'Prénom Nom','team.m3r':'Macro · Sentiment','team.m3d':'Analyse macroéconomique et conception de l’indicateur RORO Index.',
 'faq.title':'Questions fréquentes',
 'faq.q1':'L’accès est-il vraiment gratuit ?','faq.a1':'Oui. Toutes les analyses partagées sur le Discord sont offertes jusqu’au 31 décembre 2026, sans carte bancaire.',
 'faq.q2':'Comment est calculé le winrate ?','faq.a2':'Une zone est validée si le prix atteint l’objectif avant l’invalidation définie à l’annonce. Le winrate est le rapport entre zones validées et zones clôturées.',
 'faq.q3':'Quels marchés analysez-vous ?','faq.a3':'Principalement le Forex, les indices, les matières premières et les principales cryptomonnaies.',
 'faq.q4':'Qu’est-ce que le RORO Index ?','faq.a4':'Un indicateur propriétaire qui mesure le sentiment de marché (risk-on / risk-off) en temps réel. Il sera inclus dans la formule Premium.',
 'faq.q5':'S’agit-il de conseils en investissement ?','faq.a5':'Non. Nos contenus sont des analyses à caractère éducatif et informatif. Chacun reste responsable de ses décisions.',
 'final.title':'Accédez aux analyses dès aujourd’hui','final.lead':'Rejoignez le Discord et suivez les zones en temps réel. Offert jusqu’au 31 décembre 2026.',
 'cd':['jours','heures','min','sec'],
 'footer.risk':'Avertissement : le trading sur les marchés financiers comporte un risque élevé de perte en capital. Les performances passées ne préjugent pas des performances futures. Les contenus Pleroma sont fournis à titre informatif et éducatif et ne constituent pas un conseil en investissement personnalisé.',
 'footer.rights':'Tous droits réservés',
 'notify.title':'Formule ','notify.desc':'Laissez votre email, nous vous préviendrons au lancement.','notify.send':'Me prévenir','notify.cancel':'Annuler','notify.ok':'Merci, c’est noté.',
 'months':['Déc','Jan','Fév','Mar','Avr','Mai','Juin','Juil','Août','Sep','Oct','Nov']
},
en:{
 'cases.label':'Real examples — zones announced, then respected','cases.tableLabel':'Full history','cases.zoom':'Enlarge',
 'cases.asset':'Asset','cases.tf':'Timeframe','cases.type':'Zone type','cases.status':'Status','cases.src':'TradingView capture · zones drawn before the move',
 'cases.c1t':'Nasdaq 100 — resistance rejection, support bounce','cases.c1type':'Resistance + support',
 'cases.c1d':'Resistance rejected price at 10:30, then again late in the session. Support, tagged by a wick at 16:00, triggered a bounce of roughly 200 points.',
 'cases.c2t':'Nasdaq 100 — range between two zones','cases.c2type':'Range',
 'cases.c2d':'Price stayed contained between both zones all session. Tested at 15:00, support became the launch point for a bullish move of roughly 190 points.',
 'cases.c3t':'British pound — supply zone rejection','cases.c3type':'Supply zone',
 'cases.c3d':'Supply zone retested at 09:00: immediate rejection, followed by a drop of roughly 25 pips through the rest of the session.',
 'nav.home':'Home','nav.how':'Method','common.back':'Home','home.explore':'Explore','home.more':'Keep exploring','tab.stats':'Stats','tab.community':'Social','next.proofs':'See the track record',
 'tile.how':'How zones are announced, tracked and assessed.','tile.proofs':'Real examples and the full zone history.','tile.stats':'Win rate, performance and probabilities.','tile.offers':'Free access and upcoming plans.','tile.community':'Discord, YouTube, TikTok and Instagram.','tile.team':'Our mission and the people behind Pleroma.','tile.faq':'Answers to common questions.',
 'nav.proofs':'Track record','nav.stats':'Statistics','nav.offers':'Plans','nav.community':'Community','nav.team':'Team','nav.cta':'Join the Discord',
 'hero.pillTag':'FREE','hero.pill':'Analyses free until 12/31/2026',
 'hero.title':'Precise zones.<br><em>Built to fit any strategy.</em>',
 'hero.lead':'Pleroma zones don’t replace your method, they complement it. Whatever your strategy, they add an extra confirmation before you take a position. Every zone is announced in advance, then publicly validated or invalidated.','hero.compat':'Works with','hero.ta':'Fundamental analysis',
 'hero.cta1':'Access the analyses','hero.cta2':'View the track record',
 'kpi.wr':'Overall zone win rate','kpi.zones':'Zones shared and tracked','kpi.rr':'Average risk / reward','kpi.recaps':'Weekly recaps published',
 'common.sample':'* Illustrative data — to be replaced with real data.',
 'how.eyebrow':'Method','how.title':'A simple, auditable process','how.lead':'Each zone is announced before the move, timestamped, then assessed against criteria set in advance.',
 'how.s1t':'Announce','how.s1d':'Zones are posted on Discord before the open, with asset, level, direction and invalidation.',
 'how.s2t':'Track','how.s2d':'Each zone is tracked until validated or invalidated, with no after-the-fact edits.',
 'how.s3t':'Review','how.s3d':'A weekly video recap on YouTube: validated zones, invalidated zones and the period’s win rate.',
 'proofs.eyebrow':'Track record','proofs.title':'Zone history','proofs.lead':'Every zone we share, with its outcome. None is ever removed from the record.',
 'proofs.fAll':'All','proofs.fOk':'Validated','proofs.fKo':'Invalidated','proofs.fWait':'Open',
 'proofs.date':'Date','proofs.asset':'Asset','proofs.dir':'Direction','proofs.zone':'Zone','proofs.res':'Result','proofs.status':'Status',
 'proofs.ok':'Validated','proofs.ko':'Invalidated','proofs.wait':'Open','proofs.yt':'Watch the video recaps',
 'stats.eyebrow':'Statistics','stats.title':'The numbers, unfiltered','stats.lead':'Performance metrics, distributions and probabilities computed across every published zone.',
 'stats.t1':'12-month win rate','stats.vsPrev':'vs previous period','stats.t2':'Profit factor','stats.t2d':'Gross gains / gross losses','stats.t3':'Max drawdown','stats.t3d':'Largest consecutive decline','stats.t4':'Cumulative performance','stats.t4d':'In multiples of risk (R)',
 'stats.c1':'Monthly win rate','stats.c1s':'Share of zones validated each month','stats.c2':'Cumulative performance','stats.c2s':'In R, since launch',
 'stats.c3':'Probabilities by setup','stats.c3s':'Observed success rate by zone type','stats.c4':'Win rate by asset class','stats.c4s':'Rolling 12 months',
 'stats.cfg':'Setup','stats.n':'Count','stats.p':'Prob.',
 'stats.k1':'H4 demand zone','stats.k2':'H4 supply zone','stats.k3':'Breakout retest','stats.k4':'Multi-timeframe confluence','stats.k5':'Zone + aligned sentiment',
 'stats.assets':['Forex','Indices','Commodities','Crypto'],
 'offers.eyebrow':'Plans','offers.title':'Start for free','offers.lead':'Access to our analyses is free until December 31, 2026. Paid plans will follow.',
 'offers.freeTag':'Available','offers.freeName':'Discord access','offers.until':' until 12/31/2026','offers.freeDesc':'Every shared analysis, no commitment, no credit card.',
 'offers.f1':'Zones shared every week','offers.f2':'Weekly recap and full history','offers.f3':'Community and direct exchange with the team','offers.freeCta':'Join for free',
 'offers.soon':'Coming soon','offers.month':' / month','offers.essDesc':'High-probability zones for consistent market coverage.',
 'offers.e1':'Shared zones with a 70–80% historical win rate','offers.e2':'Real-time alerts','offers.e3':'Access to detailed statistics',
 'offers.preDesc':'The complete offer, with our most selective zones and market sentiment.',
 'offers.p0':'Everything in Essential','offers.p1':'Zones with a 95% historical win rate','offers.p2':'<b>RORO Index indicator</b> — risk-on / risk-off sentiment updated in real time',
 'offers.notify':'Get notified','offers.wrNote':'Win rates shown are historical and do not guarantee future results.',
 'com.eyebrow':'Community','com.title':'Follow us everywhere','com.lead':'Analyses on Discord, reviews on YouTube, the highlights in short format on TikTok and Instagram.',
 'com.yt':'Every week, a recap of the zones we announced: which were validated, which weren’t, and the week’s win rate.',
 'com.ytWeek':'Week','com.ytZones':'Zones announced','com.ytValid':'Zones validated','com.ytGo':'Visit the channel',
 'com.tt':'Key zones and results, in short format.','com.ig':'Zone visuals, results and behind-the-scenes analysis.','com.follow':'Follow',
 'com.dc':'Our analysis platform: real-time zones, history, direct exchange with the team. Free access until 12/31/2026.',
 'team.eyebrow':'About','team.title':'The team and our mission',
 'team.quote':'Make market analysis readable, measurable and verifiable — so every decision rests on facts, not promises.',
 'team.v1t':'Transparency','team.v1d':'Every zone is published before the move and stays in the record, whatever the outcome.',
 'team.v2t':'Statistical rigor','team.v2d':'Our methods are tested, measured and refined from the data.',
 'team.v3t':'Restraint','team.v3d':'No profit promises. Analyses, numbers and clear risk management.',
 'team.m1n':'First Last','team.m1r':'Founder · Analyst','team.m1d':'X years of market experience. Specialist in technical analysis and liquidity zones.',
 'team.m2n':'First Last','team.m2r':'Quant · Data','team.m2d':'Leads statistics, backtesting and performance tracking.',
 'team.m3n':'First Last','team.m3r':'Macro · Sentiment','team.m3d':'Macroeconomic analysis and design of the RORO Index indicator.',
 'faq.title':'Frequently asked questions',
 'faq.q1':'Is access really free?','faq.a1':'Yes. Every analysis shared on Discord is free until December 31, 2026, no credit card required.',
 'faq.q2':'How is the win rate calculated?','faq.a2':'A zone is validated if price reaches the target before the invalidation level set at announcement. Win rate is validated zones divided by closed zones.',
 'faq.q3':'Which markets do you cover?','faq.a3':'Mainly Forex, indices, commodities and the major cryptocurrencies.',
 'faq.q4':'What is the RORO Index?','faq.a4':'A proprietary indicator measuring market sentiment (risk-on / risk-off) in real time. It will be included in the Premium plan.',
 'faq.q5':'Is this investment advice?','faq.a5':'No. Our content is educational and informational analysis. Everyone remains responsible for their own decisions.',
 'final.title':'Access the analyses today','final.lead':'Join the Discord and follow zones in real time. Free until December 31, 2026.',
 'cd':['days','hours','min','sec'],
 'footer.risk':'Risk warning: trading financial markets carries a high risk of capital loss. Past performance is not indicative of future results. Pleroma content is provided for informational and educational purposes and does not constitute personalized investment advice.',
 'footer.rights':'All rights reserved',
 'notify.title':'Plan ','notify.desc':'Leave your email and we’ll let you know at launch.','notify.send':'Notify me','notify.cancel':'Cancel','notify.ok':'Thanks, you’re on the list.',
 'months':['Dec','Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov']
}};
let lang='fr';
try{ const s=localStorage.getItem('pleroma-lang'); if(s) lang=s; else if(!(navigator.language||'fr').startsWith('fr')) lang='en'; }catch(e){}
const T=k=>I18N[lang][k];

/* ========= Proof data (exemple) ========= */
const PROOFS=[
 ['12/11','EUR/USD','long','1.0712 – 1.0698','+2.6R','ok'],
 ['12/11','NAS100','short','20 940 – 20 985','—','wait'],
 ['11/11','XAU/USD','long','2 612 – 2 604','+3.1R','ok'],
 ['10/11','GBP/USD','short','1.2955 – 1.2970','+1.8R','ok'],
 ['07/11','US30','long','43 120 – 43 060','−1R','ko'],
 ['06/11','BTC/USD','long','68 400 – 67 900','+2.2R','ok'],
 ['05/11','USD/JPY','short','152.40 – 152.75','+2.0R','ok'],
 ['04/11','GER40','long','19 180 – 19 120','+1.5R','ok'],
 ['31/10','EUR/USD','short','1.0890 – 1.0905','−1R','ko'],
 ['30/10','XAU/USD','long','2 740 – 2 731','+2.8R','ok'],
 ['29/10','SPX500','long','5 805 – 5 790','+1.9R','ok'],
 ['28/10','WTI','short','71.40 – 71.85','+2.4R','ok']
];
let filter='all';
function renderProofs(){
  const head=`<div class="trow th"><span>${T('proofs.date')}</span><span>${T('proofs.asset')}</span><span>${T('proofs.dir')}</span><span class="hide-m">${T('proofs.zone')}</span><span>${T('proofs.status')}</span></div>`;
  const rows=PROOFS.filter(r=>filter==='all'||r[5]===filter).map(r=>`<div class="trow"><span class="mono" style="color:var(--muted)">${r[0]}/2026</span><span class="asset">${r[1]}</span><span class="dir ${r[2]}">${r[2]==='long'?'▲ LONG':'▼ SHORT'}</span><span class="mono hide-m">${r[3]}</span><span><span class="status ${r[5]}">${T('proofs.'+r[5])}</span></span></div>`).join('');
  document.getElementById('proofTable').innerHTML=head+rows;
}
document.querySelectorAll('#filters .chip').forEach(b=>b.onclick=()=>{
  document.querySelectorAll('#filters .chip').forEach(x=>x.classList.remove('on'));b.classList.add('on');filter=b.dataset.f;renderProofs();});


/* ========= Cases ========= */
const CASES=[
 {img:'nq-1.webp',sym:'NQ1!',name:'Nasdaq 100 E-mini',tf:'5 min',k:'c1'},
 {img:'nq-2.webp',sym:'NQ1!',name:'Nasdaq 100 E-mini',tf:'5 min',k:'c2'},
 {img:'gbp-1.webp',sym:'6B1!',name:'British Pound Futures',tf:'15 min',k:'c3'}
];
let caseIdx=0;
function renderCases(){
  document.getElementById('caseTabs').innerHTML=CASES.map((c,i)=>`<button class="case-tab ${i===caseIdx?'on':''}" data-i="${i}"><b>${c.sym} · ${c.tf}</b><span>${T('cases.'+c.k+'type')}</span></button>`).join('');
  document.querySelectorAll('.case-tab').forEach(b=>b.onclick=()=>{caseIdx=+b.dataset.i;renderCases();});
  const c=CASES[caseIdx], img=document.getElementById('caseImg');
  img.src=c.img; img.alt=T('cases.'+c.k+'t');
  document.getElementById('caseInfo').innerHTML=`<h3>${T('cases.'+c.k+'t')}</h3>
    <div class="meta"><div><span>${T('cases.asset')}</span><b>${c.name}</b></div><div><span>${T('cases.tf')}</span><b>${c.tf}</b></div>
    <div><span>${T('cases.type')}</span><b>${T('cases.'+c.k+'type')}</b></div><div><span>${T('cases.status')}</span><b><span class="status ok">${T('proofs.ok')}</span></b></div></div>
    <p>${T('cases.'+c.k+'d')}</p><div class="src">${T('cases.src')}</div>`;
}
document.getElementById('caseFig').onclick=()=>{document.getElementById('lbImg').src=CASES[caseIdx].img;document.getElementById('lightbox').style.display='flex';};
document.addEventListener('keydown',e=>{if(e.key==='Escape')document.getElementById('lightbox').style.display='none';});

/* ========= Probabilities ========= */
const PROBS=[['stats.k1',86,81],['stats.k2',74,77],['stats.k3',58,72],['stats.k4',41,88],['stats.k5',22,95]];
function renderProbs(){
  document.getElementById('probTable').innerHTML=`<tr><th>${T('stats.cfg')}</th><th>${T('stats.n')}</th><th>${T('stats.p')}</th></tr>`+
   PROBS.map(([k,n,p])=>`<tr><td>${T(k)}<div class="bar"><span style="width:${p}%"></span></div></td><td>${n}</td><td style="color:var(--text)">${p}%</td></tr>`).join('');
}

/* ========= Charts ========= */
let charts=[];
function renderCharts(){
  if(!window.Chart) return;
  charts.forEach(c=>c.destroy());charts=[];
  Chart.defaults.color='#8a8d99';Chart.defaults.font.family="'IBM Plex Mono', monospace";Chart.defaults.font.size=11;
  const grid={color:'#1f2230',drawTicks:false},border={display:false};
  const tip={backgroundColor:'#171a24',borderColor:'#2a2e3e',borderWidth:1,padding:10,titleColor:'#e8e8ec',bodyColor:'#e8e8ec',displayColors:false};
  const months=T('months'), wr=[74,79,72,81,76,83,77,80,75,82,78,79];
  charts.push(new Chart(chWr,{type:'bar',data:{labels:months,datasets:[{data:wr,backgroundColor:wr.map((v,i)=>i===11?'#9446e0':'rgba(148,70,224,.38)'),borderRadius:3,maxBarThickness:26}]},
    options:{maintainAspectRatio:false,plugins:{legend:{display:false},tooltip:{...tip,callbacks:{label:c=>c.raw+'%'}}},scales:{y:{min:50,max:100,grid,border,ticks:{callback:v=>v+'%',padding:8,stepSize:10}},x:{grid:{display:false},border}}}}));
  let cum=0; const cumData=[12,14,9,18,13,20,15,17,12,19,16,21].map(v=>cum+=v);
  charts.push(new Chart(chCum,{type:'line',data:{labels:months,datasets:[{data:cumData,borderColor:'#b07cf0',borderWidth:2,pointRadius:0,pointHoverRadius:4,tension:.3,fill:true,
    backgroundColor:ctx=>{const g=ctx.chart.ctx.createLinearGradient(0,0,0,260);g.addColorStop(0,'rgba(148,70,224,.25)');g.addColorStop(1,'rgba(148,70,224,0)');return g;}}]},
    options:{maintainAspectRatio:false,plugins:{legend:{display:false},tooltip:{...tip,mode:'index',intersect:false,callbacks:{label:c=>'+'+c.raw+'R'}}},interaction:{mode:'index',intersect:false},scales:{y:{grid,border,ticks:{callback:v=>v+'R',padding:8}},x:{grid:{display:false},border,ticks:{maxTicksLimit:6}}}}}));
  charts.push(new Chart(chAsset,{type:'bar',data:{labels:T('stats.assets'),datasets:[{data:[80,77,79,71],backgroundColor:'rgba(148,70,224,.55)',hoverBackgroundColor:'#9446e0',borderRadius:3,maxBarThickness:22}]},
    options:{indexAxis:'y',maintainAspectRatio:false,plugins:{legend:{display:false},tooltip:{...tip,callbacks:{label:c=>c.raw+'%'}}},scales:{x:{min:50,max:100,grid,border,ticks:{callback:v=>v+'%',padding:6}},y:{grid:{display:false},border,ticks:{font:{family:"'Inter', sans-serif",size:12}}}}}}));
}

/* ========= Countdown to 31/12/2026 ========= */
function tick(){
  const end=new Date('2026-12-31T23:59:59+01:00'), d=Math.max(0,end-new Date()), L=T('cd');
  const v=[Math.floor(d/864e5),Math.floor(d/36e5)%24,Math.floor(d/6e4)%60,Math.floor(d/1e3)%60];
  document.getElementById('countdown').innerHTML=v.map((x,i)=>`<div><b>${String(x).padStart(2,'0')}</b><span>${L[i]}</span></div>`).join('');
}
setInterval(tick,1000);

/* ========= Apply language ========= */
function apply(){
  document.documentElement.lang=lang;
  document.querySelectorAll('[data-i18n]').forEach(el=>{const v=T(el.dataset.i18n);if(v!=null)el.textContent=v;});
  document.querySelectorAll('[data-i18n-html]').forEach(el=>{el.innerHTML=T(el.dataset.i18nHtml);});
  document.querySelectorAll('.lang button').forEach(b=>b.classList.toggle('on',b.dataset.lang===lang));
  document.querySelectorAll('[data-i18n-back]').forEach(el=>{el.textContent='← '+T('common.back');});
  renderProofs();renderCases();renderProbs();if(current==='stats')renderCharts();tick();
}
document.querySelectorAll('.lang button').forEach(b=>b.onclick=()=>{lang=b.dataset.lang;try{localStorage.setItem('pleroma-lang',lang)}catch(e){};apply();});

/* ========= Links ========= */
document.querySelectorAll('.discord-link').forEach(a=>a.href=LINKS.discord);
[['#lnk-yt, .lnk-yt2','youtube'],['#lnk-tt, .lnk-tt2','tiktok'],['#lnk-ig, .lnk-ig2','instagram']].forEach(([s,k])=>document.querySelectorAll(s).forEach(a=>a.href=LINKS[k]));
document.querySelectorAll('a[href^="http"]').forEach(a=>{a.target='_blank';a.rel='noopener'});

/* ========= Notify modal ========= */
const notifyEl=document.getElementById('notify'), notifyHTML=notifyEl.innerHTML;
function openNotify(p){notifyEl.innerHTML=notifyHTML;apply();document.getElementById('notifyTitle').textContent=T('notify.title')+p;notifyEl.style.display='flex';}
function closeNotify(){notifyEl.style.display='none';}
notifyEl.addEventListener('click',e=>{if(e.target===notifyEl)closeNotify();});

/* ========= Pages (navigation par onglets) ========= */
const PAGES=['home','methode','preuves','stats','offres','communaute','equipe','faq'];
let current='home';
const linksEl=document.getElementById('links'), burger=document.getElementById('burger');
function closeMenu(){linksEl.classList.remove('open');burger.setAttribute('aria-expanded','false');}
burger.onclick=()=>{const o=linksEl.classList.toggle('open');burger.setAttribute('aria-expanded',o?'true':'false');};
function route(){
  const h=decodeURIComponent(location.hash.replace('#',''));
  current=PAGES.includes(h)?h:'home';
  document.querySelectorAll('.page').forEach(p=>p.classList.toggle('on',p.dataset.page===current));
  document.querySelectorAll('[data-page]').forEach(a=>{if(a.tagName==='A')a.classList.toggle('on',a.dataset.page===current);});
  closeMenu();
  window.scrollTo(0,0);
  if(current==='stats')renderCharts();
}
window.addEventListener('hashchange',route);
document.querySelectorAll('a[href="#"]:not(.discord-link):not(.lnk-yt2):not(.lnk-tt2):not(.lnk-ig2):not([id^="lnk-"])').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();if(location.hash){history.pushState('',document.title,location.pathname+location.search);}route();}));
window.addEventListener('popstate',route);

/* ========= Explorer en bas de chaque page ========= */
const tilesTpl=document.querySelector('#p-home .tiles');
document.querySelectorAll('section.page').forEach(p=>{
  p.querySelectorAll('.next').forEach(n=>n.remove());
  const box=document.createElement('div');box.className='more';
  box.innerHTML='<div class="eyebrow" data-i18n="home.more"></div>';
  const t=tilesTpl.cloneNode(true);t.classList.add('tiles-more');
  t.querySelectorAll('a').forEach(a=>{if(a.getAttribute('href')==='#'+p.dataset.page)a.remove();});
  box.appendChild(t);p.querySelector('.wrap').appendChild(box);
});

apply();
route();
