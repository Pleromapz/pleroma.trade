/* ========= Sécurité : le site ne s'affiche pas dans le cadre d'un autre site (anti-clickjacking) ========= */
if(window.top!==window.self){try{window.top.location.replace(window.self.location.href);}catch(e){document.documentElement.style.display='none';}}
/* ========= Ouverture du site : on arrive sur l'accueil =========
   Safari (et l'icône ajoutée à l'écran d'accueil) rouvre la dernière page vue, par exemple l'espace membre.
   Si le site n'a pas été utilisé depuis 30 minutes, l'espace membre n'est pas rouvert : on repart de l'accueil.
   Un rechargement juste après, un retour de paiement ou un lien « ouvrir » gardent la page demandée. */
(()=>{try{
  const K='pleroma-last-seen', now=Date.now(), last=+localStorage.getItem(K)||0;
  const keep=/[?&](paid|ouvrir|code|error)=/.test(location.search);
  if(location.hash==='#vip' && !keep && last && now-last>30*60000) history.replaceState(null,'',location.pathname+location.search);
  const mark=()=>{try{localStorage.setItem(K,String(Date.now()));}catch(e){}};
  mark(); setInterval(mark,60000); addEventListener('pagehide',mark); document.addEventListener('visibilitychange',mark);
}catch(e){}})();
/* polices chargées sans bloquer l'affichage */
(()=>{const f=document.getElementById('gfonts');if(f)f.media='all';})();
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
 'nh.h1':'Votre plateforme<br><em>d’outils statistiques</em>','nh.p1':'Zones statistiques calculées par nos algorithmes propriétaires','nh.p2':'Zones clés : les niveaux à surveiller sur 6 actifs','nh.p3':'Analyse complète des 8 principales banques centrales (Fed, BCE, BoE, BoJ, BNS, BoC, RBA, PBoC)','nh.p4':'Risk-On Risk-Off Index propriétaire','nh.lead':'Pleroma transforme le marché en données lisibles, mesurables et vérifiables. Pour que chaque décision repose sur des faits, pas sur des promesses.','nh.tools':'Nos outils','nh.t1':'Zones statistiques','nh.d1':'Des zones de réaction à forte probabilité, construites par nos algorithmes propriétaires et exprimées en distribution normale.','nh.t2':'Zones clés','nh.d2':'Les niveaux et les zones à surveiller sur chaque actif, issus de notre analyse technique personnelle.','nh.t3':'Analyse macroéconomique','nh.d3':'Le calendrier économique, les données clés et les décisions des huit plus grandes banques centrales : taux, ton, prochaines réunions et déclarations, en direct.','nh.t4':'RORO Index','nh.d4':'Le sentiment de marché, risk-on ou risk-off, mesuré par un modèle propriétaire et mis à jour chaque jour de semaine.',
 'nav.home':'Accueil','nav.how':'Vision','home.vision':'Accéder à l’espace membre','common.back':'Accueil','home.explore':'Explorer','home.more':'Continuer la visite','tab.stats':'Stats','tab.community':'Réseaux','next.proofs':'Accéder aux preuves',
 'tile.how':'Notre vision des marchés : valeur, contrainte, flux et liquidité.','tile.proofs':'Exemples réels et historique complet des zones.','tile.stats':'Activité, marchés suivis et amplitudes.','tile.offers':'Nos formules et leur comparatif.','tile.community':'Discord, YouTube, TikTok et Instagram.','tile.team':'Notre mission et les personnes derrière Pleroma.','tile.faq':'Les réponses aux questions fréquentes.',
 'nav.proofs':'Preuves','nav.stats':'Statistiques','nav.offers':'Offres','nav.community':'Communauté','nav.team':'Équipe','nav.cta':'Rejoindre le Discord',
 'hero.pillTag':'VIP','hero.pill':'Zones publiées avant le mouvement',
 'hero.title':'Des zones précises.<br><em>Adaptables à toutes les stratégies.</em>',
 'hero.lead':'Les zones Pleroma ne remplacent pas votre méthode, elles la complètent. Quelle que soit votre stratégie, elles apportent une confirmation supplémentaire avant de prendre position. Chaque zone est publiée à l’avance, puis suivie et intégrée à nos statistiques.','hero.compat':'Compatible avec','hero.ta':'Analyse fondamentale',
 'hero.cta1':'Accéder aux analyses','hero.cta2':'Voir l’historique',
 'kpi.wr':'Amplitude médiane des zones','kpi.zones':'Zones partagées et suivies','kpi.rr':'Ratio risque / rendement moyen','kpi.recaps':'Récaps hebdomadaires publiés',
 'common.sample':'* Données illustratives — seront remplacées par les données réelles.',
 'how.eyebrow':'Vision','how.title':'Un processus simple et auditable','how.lead':'Chaque zone est annoncée avant le mouvement, horodatée, puis évaluée selon des critères fixés à l’avance.',
 'how.s1t':'Annonce','how.s1d':'Les zones sont publiées sur le Discord avant l’ouverture, avec actif, niveau, direction et limite.',
 'how.s2t':'Suivi','how.s2d':'Chaque zone est suivie jusqu’à son terme, sans aucune modification après coup.',
 'how.s3t':'Bilan','how.s3d':'Chaque zone est suivie jusqu’à son terme et son amplitude maximale est mesurée, puis intégrée aux statistiques publiques.',
 'proofs.eyebrow':'Preuves','proofs.title':'Historique des zones','proofs.lead':'Toutes les zones partagées, avec leur résultat.',
 'proofs.fAll':'Toutes','proofs.fOk':'Terminées','proofs.fKo':'Archivées','proofs.fWait':'En cours',
 'proofs.date':'Date','proofs.asset':'Actif','proofs.dir':'Direction','proofs.zone':'Zone','proofs.res':'Résultat','proofs.status':'Statut',
 'proofs.ok':'Terminée','proofs.ko':'Archivée','proofs.wait':'En cours','proofs.yt':'Voir les récaps vidéo',
 'stats.eyebrow':'Statistiques','stats.title':'Les chiffres, sans filtre','stats.lead':'Métriques de performance, distributions et probabilités calculées sur l’ensemble des zones publiées.',
 'stats.t1':'Amplitude médiane','stats.vsPrev':'vs période précédente','stats.t2':'Profit factor','stats.t2d':'Gains bruts / pertes brutes','stats.t3':'Drawdown max','stats.t3d':'Plus forte baisse consécutive','stats.t4':'Performance cumulée','stats.t4d':'En multiples du risque (R)',
 'stats.c1':'Amplitude mensuelle','stats.c1s':'Amplitude médiane des zones, par mois','stats.c2':'Performance cumulée','stats.c2s':'En R, depuis le lancement',
 'stats.c3':'Amplitudes par configuration','stats.c3s':'Amplitude maximale observée selon le type de zone','stats.c4':'Amplitude par classe d’actifs','stats.c4s':'Sur 12 mois glissants',
 'stats.cfg':'Configuration','stats.n':'Occurr.','stats.p':'Proba.',
 'stats.k1':'Zone de demande H4','stats.k2':'Zone d’offre H4','stats.k3':'Retest de cassure','stats.k4':'Confluence multi-UT','stats.k5':'Zone + sentiment aligné',
 'stats.assets':['Forex','Indices','Matières 1res','Crypto'],
 'offers.eyebrow':'Offres','offers.title':'Choisissez votre formule','offers.lead':'Trois formules selon ce que vous voulez suivre. Comparez-les ci-dessous.',
 'offers.freeTag':'Disponible','offers.freeName':'Accès Discord','offers.until':' jusqu’au 31/12/2026','offers.freeDesc':'Toutes les analyses partagées, sans engagement ni carte bancaire.',
 'offers.f1':'Zones partagées chaque semaine','offers.f2':'Récap hebdo et historique complet','offers.f3':'Communauté et échanges avec l’équipe','offers.freeCta':'Rejoindre gratuitement',
 'offers.soon':'Bientôt','offers.month':' / mois','offers.essDesc':'Les zones à haute probabilité, pour un suivi régulier des marchés.',
 'offers.e1':'Zones de probabilité sur les principaux marchés','offers.e2':'Alertes en temps réel','offers.e3':'Accès aux statistiques détaillées',
 'offers.preDesc':'L’offre complète, avec nos zones les plus sélectives et le sentiment de marché.',
 'offers.p0':'Tous nos outils réunis','offers.p1':'Zones de probabilité supplémentaires','offers.p2':'<b>Indicateur RORO Index</b> — sentiment risk-on / risk-off mis à jour chaque jour de semaine',
 'offers.notify':'Être prévenu','offers.wrNote':'Les statistiques indiquées sont historiques et ne garantissent pas les résultats futurs.',
 'com.eyebrow':'Communauté','com.title':'Suivez-nous partout','com.lead':'Les analyses sur Discord, les bilans sur YouTube, l’essentiel en format court sur TikTok et Instagram.',
 'com.yt':'Chaque semaine, le récap des zones annoncées et de l’amplitude maximale atteinte par chacune.',
 'com.ytWeek':'Semaine','com.ytZones':'Zones annoncées','com.ytValid':'Zones mesurées','com.ytGo':'Voir la chaîne',
 'com.tt':'Les zones et résultats marquants, en format court.','com.ig':'Visuels des zones, résultats et coulisses de l’analyse.','com.follow':'Suivre',
 'com.dc':'Échangez avec l’équipe et la communauté autour des zones.',
 'team.eyebrow':'À propos','team.title':'Qui sommes-nous ?','team.t2':'Notre équipe','team.tg1':'Commodités','team.tg2':'Statistiques','team.tg3':'Banques centrales','team.p2':'Nous voulons amener les traders à un niveau supérieur : sortir du bruit des réseaux, des formations et des groupes de signaux, pour se recentrer sur le vrai trading professionnel.','team.p1':'Notre but : faire valoir notre vision de marché à travers nos outils. Nous donnons accès à ces outils pour orienter les traders vers un trading statistique et mathématique, fondé sur des valeurs quantifiées du marché, et non sur de simples dessins sur un graphique.','team.lead':'Pleroma réunit des traders, des quants et des analystes macro autour d’une même vision des marchés.',
 'team.quote':'Rendre l’analyse des marchés lisible, mesurable et vérifiable — pour que chaque décision repose sur des faits, pas sur des promesses.',
 'team.m1n':'Les traders','team.m1r':'Lecture du marché','team.m1d':'Ils lisent le marché au quotidien, construisent les zones et les suivent de leur publication jusqu’à leur résultat.',
 'team.m2n':'Les quants','team.m2r':'Algorithmes · Statistiques','team.m2d':'Ils conçoivent nos algorithmes propriétaires et nos modèles statistiques, et mesurent chaque résultat.',
 'team.m3n':'Les analystes macro','team.m3r':'Macro · Fondamentaux','team.m3d':'Ils suivent les banques centrales, la macroéconomie et les fondamentaux, qui nourrissent nos analyses macro.',
 'faq.title':'Questions fréquentes',
 'faq.q1':'Comment accéder aux analyses en cours ?','faq.a1':'Connectez-vous avec Google, puis choisissez une formule : Custom (outils au choix) ou Elite. L’historique complet est consultable dès la connexion.',
 'faq.q2':'Que mesurez-vous sur chaque zone ?','faq.a2':'Chaque zone est suivie jusqu’à son terme, puis on relève l’amplitude maximale atteinte, en ticks. Une zone ne se gagne pas et ne se perd pas : elle se mesure.',
 'faq.q3':'Quels marchés analysez-vous ?','faq.a3':'Principalement le Forex, les indices, les matières premières et les principales cryptomonnaies.',
 'faq.q4':'Qu’est-ce que le RORO Index ?','faq.a4':'Un indicateur propriétaire qui mesure le sentiment de marché (risk-on / risk-off), mis à jour chaque jour de semaine. Il est inclus dans la formule Elite, ou à la carte avec Custom.',
 'faq.q5':'S’agit-il de conseils en investissement ?','faq.a5':'Non. Nos contenus sont des analyses à caractère éducatif et informatif. Chacun reste responsable de ses décisions.',
 'final.title':'Accédez aux analyses dès aujourd’hui','final.lead':'Connectez-vous en un clic pour consulter l’historique, puis choisissez une formule pour suivre les zones en temps réel.',
 'cd':['jours','heures','min','sec'],
 'footer.risk':'Avertissement : le trading sur les marchés financiers comporte un risque élevé de perte en capital. Les performances passées ne préjugent pas des performances futures. Les contenus Pleroma sont fournis à titre informatif et éducatif et ne constituent pas un conseil en investissement personnalisé.',
 'footer.rights':'Tous droits réservés', 'footer.privacy':'Confidentialité',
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
 'nh.h1':'Your platform<br><em>of statistical tools</em>','nh.p1':'Statistical zones computed by our proprietary algorithms','nh.p2':'Key zones: the levels to watch on 6 assets','nh.p3':'Full analysis of the 8 main central banks (Fed, ECB, BoE, BoJ, SNB, BoC, RBA, PBoC)','nh.p4':'Proprietary Risk-On Risk-Off Index','nh.lead':'Pleroma turns the market into readable, measurable and verifiable data. So that every decision rests on facts, not on promises.','nh.tools':'Our tools','nh.t1':'Statistical zones','nh.d1':'High-probability reaction zones, built by our proprietary algorithms and expressed as a normal distribution.','nh.t2':'Key zones','nh.d2':'The levels and zones to watch on each asset, from our own technical analysis.','nh.t3':'Macroeconomic analysis','nh.d3':'The economic calendar, key data and the decisions of the eight largest central banks: rates, tone, upcoming meetings and statements, live.','nh.t4':'RORO Index','nh.d4':'Market sentiment, risk-on or risk-off, measured by a proprietary model and updated every weekday.',
 'nav.home':'Home','nav.how':'Vision','home.vision':'Go to the member area','common.back':'Home','home.explore':'Explore','home.more':'Keep exploring','tab.stats':'Stats','tab.community':'Social','next.proofs':'Access the track record',
 'tile.how':'Our view of the markets: value, constraint, flow and liquidity.','tile.proofs':'Real examples and the full zone history.','tile.stats':'Activity, markets covered and ranges.','tile.offers':'Our plans side by side.','tile.community':'Discord, YouTube, TikTok and Instagram.','tile.team':'Our mission and the people behind Pleroma.','tile.faq':'Answers to common questions.',
 'nav.proofs':'Track record','nav.stats':'Statistics','nav.offers':'Plans','nav.community':'Community','nav.team':'Team','nav.cta':'Join the Discord',
 'hero.pillTag':'VIP','hero.pill':'Zones posted before the move',
 'hero.title':'Precise zones.<br><em>Built to fit any strategy.</em>',
 'hero.lead':'Pleroma zones don’t replace your method, they complement it. Whatever your strategy, they add an extra confirmation before you take a position. Every zone is published in advance, then tracked and added to our statistics.','hero.compat':'Works with','hero.ta':'Fundamental analysis',
 'hero.cta1':'Access the analyses','hero.cta2':'View the track record',
 'kpi.wr':'Median zone range','kpi.zones':'Zones shared and tracked','kpi.rr':'Average risk / reward','kpi.recaps':'Weekly recaps published',
 'common.sample':'* Illustrative data — to be replaced with real data.',
 'how.eyebrow':'Vision','how.title':'A simple, auditable process','how.lead':'Each zone is announced before the move, timestamped, then assessed against criteria set in advance.',
 'how.s1t':'Announce','how.s1d':'Zones are posted on Discord before the open, with asset, level, direction and limit.',
 'how.s2t':'Track','how.s2d':'Each zone is tracked to the end, with no after-the-fact edits.',
 'how.s3t':'Review','how.s3d':'Each zone is tracked to the end and its maximum range is measured, then added to the public statistics.',
 'proofs.eyebrow':'Track record','proofs.title':'Zone history','proofs.lead':'Every zone we share, with its outcome.',
 'proofs.fAll':'All','proofs.fOk':'Closed','proofs.fKo':'Archived','proofs.fWait':'Open',
 'proofs.date':'Date','proofs.asset':'Asset','proofs.dir':'Direction','proofs.zone':'Zone','proofs.res':'Result','proofs.status':'Status',
 'proofs.ok':'Closed','proofs.ko':'Archived','proofs.wait':'Open','proofs.yt':'Watch the video recaps',
 'stats.eyebrow':'Statistics','stats.title':'The numbers, unfiltered','stats.lead':'Performance metrics, distributions and probabilities computed across every published zone.',
 'stats.t1':'Median range','stats.vsPrev':'vs previous period','stats.t2':'Profit factor','stats.t2d':'Gross gains / gross losses','stats.t3':'Max drawdown','stats.t3d':'Largest consecutive decline','stats.t4':'Cumulative performance','stats.t4d':'In multiples of risk (R)',
 'stats.c1':'Monthly range','stats.c1s':'Median zone range, by month','stats.c2':'Cumulative performance','stats.c2s':'In R, since launch',
 'stats.c3':'Ranges by setup','stats.c3s':'Maximum range observed by zone type','stats.c4':'Range by asset class','stats.c4s':'Rolling 12 months',
 'stats.cfg':'Setup','stats.n':'Count','stats.p':'Prob.',
 'stats.k1':'H4 demand zone','stats.k2':'H4 supply zone','stats.k3':'Breakout retest','stats.k4':'Multi-timeframe confluence','stats.k5':'Zone + aligned sentiment',
 'stats.assets':['Forex','Indices','Commodities','Crypto'],
 'offers.eyebrow':'Plans','offers.title':'Choose your plan','offers.lead':'Three plans depending on what you want to follow. Compare them below.',
 'offers.freeTag':'Available','offers.freeName':'Discord access','offers.until':' until 12/31/2026','offers.freeDesc':'Every shared analysis, no commitment, no credit card.',
 'offers.f1':'Zones shared every week','offers.f2':'Weekly recap and full history','offers.f3':'Community and direct exchange with the team','offers.freeCta':'Join for free',
 'offers.soon':'Coming soon','offers.month':' / month','offers.essDesc':'High-probability zones for consistent market coverage.',
 'offers.e1':'Probability zones on the main markets','offers.e2':'Real-time alerts','offers.e3':'Access to detailed statistics',
 'offers.preDesc':'The complete offer, with our most selective zones and market sentiment.',
 'offers.p0':'All our tools together','offers.p1':'Additional probability zones','offers.p2':'<b>RORO Index indicator</b> — risk-on / risk-off sentiment updated every weekday',
 'offers.notify':'Get notified','offers.wrNote':'Statistics shown are historical and do not guarantee future results.',
 'com.eyebrow':'Community','com.title':'Follow us everywhere','com.lead':'Analyses on Discord, reviews on YouTube, the highlights in short format on TikTok and Instagram.',
 'com.yt':'Every week, a recap of the zones we announced and the maximum range each one reached.',
 'com.ytWeek':'Week','com.ytZones':'Zones announced','com.ytValid':'Zones measured','com.ytGo':'Visit the channel',
 'com.tt':'Key zones and results, in short format.','com.ig':'Zone visuals, results and behind-the-scenes analysis.','com.follow':'Follow',
 'com.dc':'Talk with the team and the community about the zones.',
 'team.eyebrow':'About','team.title':'Who we are','team.t2':'Our team','team.tg1':'Commodities','team.tg2':'Statistics','team.tg3':'Central banks','team.p2':'We want to take traders to the next level: step away from the noise of social media, courses and signal groups, and refocus on real professional trading.','team.p1':'Our goal: to put our view of the market forward through our tools. We give access to these tools to steer traders towards statistical, mathematical trading, grounded in quantified market values rather than simple drawings on a chart.','team.lead':'Pleroma brings together traders, quants and macro analysts around a shared view of the markets.',
 'team.quote':'Make market analysis readable, measurable and verifiable — so every decision rests on facts, not promises.',
 'team.m1n':'The traders','team.m1r':'Market reading','team.m1d':'They read the market every day, build the zones and follow them from publication to outcome.',
 'team.m2n':'The quants','team.m2r':'Algorithms · Statistics','team.m2d':'They design our proprietary algorithms and statistical models, and measure every result.',
 'team.m3n':'The macro analysts','team.m3r':'Macro · Fundamentals','team.m3d':'They follow central banks, macroeconomics and fundamentals, which feed our macro analyses.',
 'faq.title':'Frequently asked questions',
 'faq.q1':'How do I access open analyses?','faq.a1':'Sign in with Google, then pick a plan: Custom (tools of your choice) or Elite. The full history is available as soon as you sign in.',
 'faq.q2':'What do you measure on each zone?','faq.a2':'Each zone is tracked to the end, then we record the maximum range reached, in ticks. A zone is not won or lost: it is measured.',
 'faq.q3':'Which markets do you cover?','faq.a3':'Mainly Forex, indices, commodities and the major cryptocurrencies.',
 'faq.q4':'What is the RORO Index?','faq.a4':'A proprietary indicator measuring market sentiment (risk-on / risk-off), updated every weekday. It is included in Elite, or à la carte with Custom.',
 'faq.q5':'Is this investment advice?','faq.a5':'No. Our content is educational and informational analysis. Everyone remains responsible for their own decisions.',
 'final.title':'Access the analyses today','final.lead':'Sign in with one click to browse the history, then pick a plan to follow zones in real time.',
 'cd':['days','hours','min','sec'],
 'footer.risk':'Risk warning: trading financial markets carries a high risk of capital loss. Past performance is not indicative of future results. Pleroma content is provided for informational and educational purposes and does not constitute personalized investment advice.',
 'footer.rights':'All rights reserved', 'footer.privacy':'Privacy',
 'notify.title':'Plan ','notify.desc':'Leave your email and we’ll let you know at launch.','notify.send':'Notify me','notify.cancel':'Cancel','notify.ok':'Thanks, you’re on the list.',
 'months':['Dec','Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov']
}};
let lang='fr';
/* robots des moteurs de recherche (Google, Bing…) : toujours la version française, pour que les résultats de recherche soient en français */
const isBot=/bot|crawl|spider|slurp|mediapartners|lighthouse|google-inspectiontool|facebookexternalhit/i.test(navigator.userAgent||'');
try{ const s=localStorage.getItem('pleroma-lang'); if(s) lang=s; else if(!isBot && !(navigator.language||'fr').startsWith('fr')) lang='en'; }catch(e){}
const T=k=>I18N[lang][k];

/* ========= Lightbox ========= */
document.addEventListener('keydown',e=>{if(e.key==='Escape')document.getElementById('lightbox').style.display='none';});

/* ========= Probabilities ========= */
const PROBS=[['stats.k1',86,81],['stats.k2',74,77],['stats.k3',58,72],['stats.k4',41,88],['stats.k5',22,95]];
function renderProbs(){
  document.getElementById('probTable').innerHTML=`<tr><th>${T('stats.cfg')}</th><th>${T('stats.n')}</th><th>${T('stats.p')}</th></tr>`+
   PROBS.map(([k,n,p])=>`<tr><td>${T(k)}<div class="bar"><span style="width:${p}%"></span></div></td><td>${n}</td><td style="color:var(--text)">${p}%</td></tr>`).join('');
}

/* ========= Charts ========= */
let charts=[];
/* Chart.js n'est chargé que lorsqu'il sert (page Statistiques), puis en tâche de fond */
window.loadChart=()=>window._chP||(window._chP=new Promise((ok,ko)=>{const s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/chart.js@4.4.1/dist/chart.umd.js';s.integrity='sha384-dug+JxfBvklEQdJ4AYuBBAIScUz0bVN73xpy273gcAwHjb3qI0fXmuYNaNfdyYJG';s.crossOrigin='anonymous';s.async=true;s.onload=ok;s.onerror=()=>{window._chP=null;ko();};document.head.appendChild(s);}));
function renderCharts(){
  if(!window.Chart){loadChart().then(()=>{if(current==='stats'){renderCharts();if(typeof window.renderAmp==='function')window.renderAmp();}}).catch(()=>{});return;}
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


/* ========= Apply language ========= */
function apply(){
  document.documentElement.lang=lang;
  document.querySelectorAll('[data-i18n]').forEach(el=>{const v=T(el.dataset.i18n);if(v!=null)el.textContent=v;});
  document.querySelectorAll('[data-i18n-html]').forEach(el=>{el.innerHTML=T(el.dataset.i18nHtml);});
  document.querySelectorAll('.lang button').forEach(b=>b.classList.toggle('on',b.dataset.lang===lang));
  document.querySelectorAll('[data-i18n-back]').forEach(el=>{el.textContent='← '+T('common.back');});
  renderProbs();if(current==='stats')renderCharts();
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
notifyEl.addEventListener('submit',e=>{e.preventDefault();const p=document.createElement('p');p.style.color='var(--muted)';p.textContent=T('notify.ok');e.target.replaceChildren(p);setTimeout(closeNotify,1800);});
notifyEl.addEventListener('click',e=>{if(e.target.closest('[data-close="notify"]'))closeNotify();});
document.getElementById('lightbox').addEventListener('click',function(){this.style.display='none';});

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
document.querySelectorAll('a[href="#"]:not(.discord-link):not(.lnk-yt2):not(.lnk-tt2):not(.lnk-ig2):not([id^="lnk-"])').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();if(location.hash){history.pushState('',document.title,location.pathname+location.search);}lastHash='';route();}));
/* un clic sur le lien de la page déjà ouverte (ex. « Membre » deux fois) ne déclenche que popstate, pas hashchange :
   on relance alors la navigation complète pour que chaque page (VIP, tuto…) se réaffiche, sans repasser par l'accueil */
let lastHash=location.hash;
window.addEventListener('hashchange',()=>{lastHash=location.hash;});
window.addEventListener('popstate',()=>{if(location.hash===lastHash)window.dispatchEvent(new HashChangeEvent('hashchange'));});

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
window.addEventListener('load',()=>{const f=()=>loadChart().catch(()=>{});'requestIdleCallback' in window?requestIdleCallback(f,{timeout:4000}):setTimeout(f,2500);});
/* ========= Accueil : apparition au défilement ========= */
(()=>{const r=document.querySelectorAll('.rv');if(!('IntersectionObserver' in window)){r.forEach(x=>x.classList.add('on'));return;}const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('on');io.unobserve(x.target);}}),{threshold:.15});r.forEach(x=>io.observe(x));document.querySelectorAll('.nh-down').forEach(b=>b.addEventListener('click',e=>{e.preventDefault();document.getElementById('accroche').scrollIntoView({behavior:'smooth'});}));})();
/* petits freins dans l'espace membre : pas de menu « Enregistrer l'image » ni de glisser-déposer des visuels */
{ const pv = document.getElementById('p-vip');
  if (pv) ['contextmenu', 'dragstart'].forEach(ev => pv.addEventListener(ev, e => { if (e.target && e.target.closest && e.target.closest('img,canvas,svg')) e.preventDefault(); })); }
