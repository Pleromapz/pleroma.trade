/* ========= FAQ (en bas de la page Communauté, accessible aussi par #faq) =========
   Questions par thème, recherche, ouverture une par une. Texte en français et en anglais. */
{
const L = () => (document.documentElement.lang === 'en' ? 'en' : 'fr');
const E = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };

const F = {
fr: {
  eyebrow: 'FAQ', title: 'Questions fréquentes', lead: 'Tout ce qu’il faut savoir sur Pleroma, nos analyses, les abonnements et votre compte.',
  search: 'Rechercher une question…', all: 'Tout', none: 'Aucune question ne correspond à votre recherche.',
  more: 'Vous ne trouvez pas votre réponse ? Écrivez-nous à <a href="mailto:pleroma.pz@gmail.com">pleroma.pz@gmail.com</a>.',
  cats: [
    {k: 'pl', t: 'Pleroma et nos analyses', q: [
      ['Qu’est-ce que Pleroma ?', 'Pleroma propose des outils d’analyse des marchés financiers : des zones statistiques construites par nos algorithmes propriétaires, les Zones clés, une lecture macroéconomique et le RORO Index. Notre approche est présentée en détail sur la page <a href="#methode">Vision</a>.'],
      ['Qu’est-ce qu’une zone statistique ?', 'C’est une zone de prix où une réaction est jugée probable, exprimée sous la forme d’une distribution normale : la zone couvre environ 68 % des réactions attendues (±1σ), l’extension environ 95 % (±2σ) et la limite environ 99,7 % (±3σ). Ce sont des probabilités, jamais des certitudes. La page <a href="#stats">Statistiques</a> explique ce choix.'],
      ['Comment lire un visuel Pleroma ?', 'Un tuto de 2 minutes est disponible dans l’espace membre, rubrique « Comment lire nos visuels ? ». Il détaille chaque élément : actif, sens, objectif, zone, extension, limite et prix exacts. <a href="#tuto">Ouvrir le tuto</a>.'],
      ['Quels marchés analysez-vous ?', 'Principalement des contrats futures : les indices Nasdaq et S&P 500, l’or, le pétrole, l’EUR/USD et le GBP/USD. La liste est susceptible d’évoluer.'],
      ['Quand les analyses sont-elles publiées ?', 'Les zones sont publiées dans l’espace membre avant que le prix n’arrive dessus. Le rythme dépend des conditions de marché.'],
      ['Les zones remplacent-elles ma méthode de trading ?', 'Non. Elles sont pensées pour compléter votre méthode, quelle que soit votre stratégie (scalping, swing, price action…), en apportant un repère statistique supplémentaire avant de prendre position.'],
      ['Que sont les Zones clés ?', 'Ce sont les niveaux et les zones que nous jugeons intéressants à surveiller sur chaque actif. Elles viennent de notre analyse technique personnelle, faite à la main. Ce sont des repères : le prix peut les traverser sans réagir. Elles sont incluses dans la formule Elite.'],
      ['Qu’est-ce que le RORO Index ?', 'Un indicateur propriétaire qui mesure le sentiment de marché, risk-on ou risk-off, à partir de données publiques. Il est mis à jour chaque jour de semaine et décrit l’ambiance des derniers jours : ce n’est pas une prévision. Il est inclus dans la formule Elite.'],
      ['Que contient l’analyse macroéconomique ?', 'Le suivi des principales banques centrales (taux, ton, prochaines réunions, déclarations récentes, vérifiés sur leurs sites officiels), l’actualité macro et le calendrier économique. Elle est incluse dans la formule Elite.']
    ]},
    {k: 'st', t: 'Statistiques et résultats', q: [
      ['Que mesurez-vous sur chaque zone ?', 'Chaque zone est suivie jusqu’à son terme, puis on relève l’amplitude maximale atteinte par le prix après la réaction, en ticks. Une zone ne se gagne pas et ne se perd pas : elle se mesure. Toutes les amplitudes alimentent nos statistiques publiques (moyenne, médiane et dispersion par actif), visibles sur la page Statistiques.'],
      ['Où voir les résultats passés ?', 'La page <a href="#preuves">Preuves</a> montre les dernières analyses publiées. L’historique complet est consultable gratuitement dans l’espace membre, dès la création de votre compte. Les chiffres détaillés sont sur la page <a href="#stats">Statistiques</a>.'],
      ['Une zone peut-elle être modifiée après sa publication ?', 'Non. Une zone reste telle qu’elle a été publiée, puis elle est suivie jusqu’à son terme.'],
      ['Les résultats passés garantissent-ils les résultats futurs ?', 'Non. Les performances et statistiques passées ne préjugent pas des performances futures. Nos outils reposent uniquement sur des probabilités.']
    ]},
    {k: 'ab', t: 'Abonnements et prix', q: [
      ['Quelles sont les formules ?', 'Deux formules mensuelles. <b>Custom</b> : vous choisissez uniquement les outils qui vous intéressent, parmi les analyses techniques, l’analyse macroéconomique, les Zones clés et le RORO Index. <b>Elite</b> : tous les outils réunis. Le détail est sur la page <a href="#offres">Offres</a>.'],
      ['Combien coûtent les abonnements ?', 'Custom : 50 € par mois pour les analyses techniques, 20 € pour l’analyse macroéconomique, 30 € pour les Zones clés et 20 € pour le RORO Index, à additionner selon vos choix. Elite, avec tous les outils : 99 € par mois. Les prix sont indiqués toutes taxes comprises.'],
      ['Comment fonctionnent les codes promo ?', 'Un code promo s’applique à la souscription de l’offre Custom, sur 1 à 3 outils de votre choix. Il s’utilise une seule fois par compte, et la réduction est conservée tant que votre abonnement reste actif. Si vous retirez un outil, il perd définitivement sa réduction.'],
      ['Mon prix peut-il changer ?', 'Vous conservez votre prix de souscription, même si les tarifs changent, tant que votre abonnement reste actif sans interruption. Si l’abonnement prend fin, une nouvelle souscription se fait au tarif alors affiché.'],
      ['Faut-il un abonnement pour voir l’historique ?', 'Non. L’historique complet des analyses est consultable gratuitement avec un compte. L’abonnement donne accès aux analyses en cours et aux outils de votre formule.'],
      ['Y a-t-il un engagement ?', 'Non. L’abonnement est mensuel, sans durée minimale, et renouvelé automatiquement chaque mois jusqu’à sa résiliation.'],
      ['Comment changer de formule ?', 'Depuis « Abonnement », puis « Gérer » et « Modifier ma formule » : ajouter un outil ou passer à Elite est immédiat : vous payez seulement la différence pour les jours restants jusqu’à votre échéance. Retirer un outil s’applique à votre prochaine échéance mensuelle, sans montant à payer le jour même, et vous pouvez l’annuler avant cette date.'],
      ['Comment résilier ?', 'À tout moment, sans frais : menu du compte, « Abonnement », « Gérer », puis « Résilier votre contrat ». L’accès est maintenu jusqu’à la fin de la période déjà payée et aucun nouveau paiement n’est prélevé. Vous pouvez annuler la résiliation tant qu’elle n’a pas pris effet.'],
      ['Ai-je un droit de rétractation ?', 'Oui, pendant 14 jours après la souscription, sans avoir à donner de motif, depuis « Abonnement », lien « Renoncer au contrat ici ». Comme l’accès au service est immédiat, la part déjà utilisée (au prorata des jours écoulés) reste due et le reste vous est remboursé sous 14 jours maximum.'],
      ['Où trouver mes factures ou changer de carte ?', 'Dans « Abonnement », bouton « Carte et factures ». Vous y retrouvez toutes vos factures et pouvez mettre à jour votre carte bancaire.'],
      ['Que se passe-t-il si un paiement échoue ?', 'De nouvelles tentatives sont effectuées et vous êtes prévenu par e-mail pour mettre à jour votre carte. Sans paiement, l’accès prend fin à l’issue de la période déjà payée.']
    ]},
    {k: 'cp', t: 'Compte et sécurité', q: [
      ['Comment créer un compte ?', 'Cliquez sur « Se connecter », puis « Continuer avec Google ». Votre compte est créé automatiquement à la première connexion.'],
      ['Quelles données conservez-vous ?', 'Uniquement votre nom et votre adresse e-mail, transmis par Google à la connexion. Le détail est dans la <a href="confidentialite.html">politique de confidentialité</a>.'],
      ['Le paiement est-il sécurisé ?', 'Le paiement passe par Stripe, prestataire certifié PCI DSS niveau 1, le plus haut niveau de sécurité du secteur bancaire. Votre carte est saisie directement sur la page de Stripe : vos coordonnées bancaires ne passent jamais par Pleroma et ne sont jamais conservées par Pleroma.'],
      ['Comment supprimer mon compte ?', 'Depuis « Abonnement », en bas de la fenêtre, lorsqu’aucun abonnement payé n’est en cours. Les preuves liées à vos commandes (acceptations, résiliations, remboursements) sont conservées 10 ans, comme la loi l’exige.']
    ]},
    {k: 'cm', t: 'Communauté et contact', q: [
      ['À quoi sert le Discord ?', 'À échanger avec l’équipe et la communauté autour des zones et des marchés.'],
      ['Où nous suivre ?', 'Sur YouTube, TikTok et Instagram. Les liens sont plus haut sur cette page.'],
      ['Comment nous contacter ?', 'Par e-mail à <a href="mailto:pleroma.pz@gmail.com">pleroma.pz@gmail.com</a>.'],
      ['S’agit-il de conseils en investissement ?', 'Non. Nos contenus sont fournis à titre informatif et éducatif. Ils ne constituent ni un conseil en investissement, ni une recommandation personnalisée. Le trading comporte un risque élevé de perte, pouvant dépasser le capital investi, et chacun reste seul responsable de ses décisions.']
    ]}
  ]
},
en: {
  eyebrow: 'FAQ', title: 'Frequently asked questions', lead: 'Everything you need to know about Pleroma, our analyses, plans and your account.',
  search: 'Search a question…', all: 'All', none: 'No question matches your search.',
  more: 'Can’t find your answer? Email us at <a href="mailto:pleroma.pz@gmail.com">pleroma.pz@gmail.com</a>.',
  cats: [
    {k: 'pl', t: 'Pleroma and our analyses', q: [
      ['What is Pleroma?', 'Pleroma provides tools to analyse financial markets: statistical zones built by our proprietary algorithms, Key zones, a macroeconomic reading and the RORO Index. Our approach is explained in detail on the <a href="#methode">Vision</a> page.'],
      ['What is a statistical zone?', 'A price area where a reaction is considered likely, expressed as a normal distribution: the zone covers about 68% of expected reactions (±1σ), the extension about 95% (±2σ) and the limit about 99.7% (±3σ). These are probabilities, never certainties. The <a href="#stats">Statistics</a> page explains this choice.'],
      ['How do I read a Pleroma chart?', 'A 2-minute guide is available in the member area, under “How to read our charts”. It covers each element: asset, direction, target, zone, extension, limit and exact prices. <a href="#tuto">Open the guide</a>.'],
      ['Which markets do you cover?', 'Mainly futures contracts: the Nasdaq and S&P 500 indices, gold, crude oil, EUR/USD and GBP/USD. The list is likely to change over time.'],
      ['When are analyses published?', 'Zones are posted in the member area before price reaches them. The pace depends on market conditions.'],
      ['Do the zones replace my trading method?', 'No. They are designed to complement your method, whatever your strategy (scalping, swing, price action…), by adding an extra statistical reference before you take a position.'],
      ['What are Key zones?', 'They are the levels and zones we consider worth watching on each asset. They come from our own technical analysis, done by hand. They are only references: price can go through them without reacting. They are included in the Elite plan.'],
      ['What is the RORO Index?', 'A proprietary indicator measuring market sentiment, risk-on or risk-off, based on public data. It is updated every weekday and describes the mood of the past few days: it is not a forecast. It is included in the Elite plan.'],
      ['What does the macroeconomic analysis include?', 'Tracking of the main central banks (rates, tone, next meetings, recent statements, checked on their official websites), macro news and the economic calendar. It is included in the Elite plan.']
    ]},
    {k: 'st', t: 'Statistics and results', q: [
      ['What do you measure on each zone?', 'Each zone is tracked to the end, then we record the maximum range reached by price after the reaction, in ticks. A zone is not won or lost: it is measured. Every range feeds our public statistics (average, median and spread per asset), shown on the Statistics page.'],
      ['Where can I see past results?', 'The <a href="#preuves">Track record</a> page shows the latest published analyses. The full history is free to browse in the member area as soon as you create an account. Detailed figures are on the <a href="#stats">Statistics</a> page.'],
      ['Can a zone be changed after it is published?', 'No. A zone stays as it was published, then it is tracked to the end.'],
      ['Do past results guarantee future results?', 'No. Past performance and statistics are not indicative of future results. Our tools are based solely on probabilities.']
    ]},
    {k: 'ab', t: 'Plans and pricing', q: [
      ['What plans are there?', 'Two monthly plans. <b>Custom</b>: you pick only the tools you are interested in, among the technical analyses, the macroeconomic analysis, Key zones and the RORO Index. <b>Elite</b>: every tool together. Details are on the <a href="#offres">Plans</a> page.'],
      ['How much do the plans cost?', 'Custom: €50 per month for the technical analyses, €20 for the macroeconomic analysis, €30 for Key zones and €20 for the RORO Index, added up according to your choice. Elite, with every tool: €99 per month. Prices include tax.'],
      ['How do promo codes work?', 'A promo code applies when subscribing to the Custom plan, on 1 to 3 tools of your choice. It can be used once per account, and the discount is kept as long as your subscription stays active. If you remove a tool, it permanently loses its discount.'],
      ['Can my price change?', 'You keep your subscription price, even if prices change, as long as your subscription stays active without interruption. If it ends, a new subscription is at the price shown at that time.'],
      ['Do I need a subscription to see the history?', 'No. The full history of analyses is free to browse with an account. A subscription gives access to open analyses and to the tools in your plan.'],
      ['Is there a commitment?', 'No. The subscription is monthly, with no minimum term, and renews automatically every month until cancelled.'],
      ['How do I change plan?', 'From “Subscription”, then “Manage” and “Change my plan”: adding a tool or moving to Elite is immediate: you only pay the difference for the days left until your renewal. Removing a tool applies at your next monthly renewal, with nothing to pay on the day, and you can undo it before that date.'],
      ['How do I cancel?', 'Anytime, free of charge: account menu, “Subscription”, “Manage”, then “Cancel your contract”. Access continues until the end of the period already paid and no further payment is taken. You can undo the cancellation until it takes effect.'],
      ['Do I have a right of withdrawal?', 'Yes, for 14 days after subscribing, without giving a reason, from “Subscription”, link “Withdraw from contract here”. As access to the service is immediate, the share already used (pro rata of the days elapsed) remains due and the rest is refunded within 14 days at most.'],
      ['Where can I find my invoices or change my card?', 'In “Subscription”, button “Card and invoices”. You will find all your invoices there and can update your bank card.'],
      ['What happens if a payment fails?', 'New attempts are made and you are notified by email to update your card. Without payment, access ends at the end of the period already paid.']
    ]},
    {k: 'cp', t: 'Account and security', q: [
      ['How do I create an account?', 'Click “Sign in”, then “Continue with Google”. Your account is created automatically the first time you sign in.'],
      ['What data do you keep?', 'Only your name and email address, shared by Google at sign-in. Details are in the <a href="confidentialite.html">privacy policy</a> (in French).'],
      ['Is payment secure?', 'Payment goes through Stripe, a PCI DSS Level 1 certified provider, the highest security level in the banking industry. You enter your card directly on Stripe’s page: your bank details never pass through Pleroma and are never stored by Pleroma.'],
      ['How do I delete my account?', 'From “Subscription”, at the bottom of the window, when no paid subscription is running. Records of your orders (acceptances, cancellations, refunds) are kept for 10 years, as required by law.']
    ]},
    {k: 'cm', t: 'Community and contact', q: [
      ['What is the Discord for?', 'To talk with the team and the community about zones and markets.'],
      ['Where can I follow you?', 'On YouTube, TikTok and Instagram. The links are higher up on this page.'],
      ['How can I contact you?', 'By email at <a href="mailto:pleroma.pz@gmail.com">pleroma.pz@gmail.com</a>.'],
      ['Is this investment advice?', 'No. Our content is provided for information and educational purposes. It is neither investment advice nor a personal recommendation. Trading carries a high risk of loss, which may exceed the capital invested, and everyone remains solely responsible for their decisions.']
    ]}
  ]
}};

const css = `
#faq-block{margin-top:90px;padding-top:60px;border-top:1px solid var(--line)}
#faq-block .fq-top{display:flex;flex-wrap:wrap;gap:12px;align-items:center;margin:26px 0 22px}
#faq-block .fq-s{flex:1 1 280px;max-width:420px;position:relative}
#faq-block .fq-s input{width:100%;min-height:46px;border-radius:12px;border:1px solid rgba(148,70,224,.55);background:var(--bg2);color:var(--text);font:15px Inter,sans-serif;padding:10px 14px 10px 42px;outline:none}
#faq-block .fq-s input:focus{border-color:var(--violet);box-shadow:0 0 0 3px rgba(148,70,224,.2)}
#faq-block .fq-s svg{position:absolute;left:14px;top:50%;transform:translateY(-50%);width:18px;height:18px;color:var(--violet-2)}
#faq-block .fq-cats{display:flex;flex-wrap:wrap;gap:8px}
#faq-block .fq-cats button{border:1px solid var(--line2);background:var(--bg2);color:var(--muted);border-radius:999px;padding:9px 15px;font:600 13.5px Inter,sans-serif;cursor:pointer;transition:.2s}
#faq-block .fq-cats button:hover{color:var(--text);border-color:rgba(148,70,224,.6)}
#faq-block .fq-cats button.on{color:#fff;border-color:var(--violet);background:rgba(148,70,224,.2);box-shadow:0 0 0 1px rgba(148,70,224,.4)}
#faq-block .fq-sec{margin-top:30px}
#faq-block .fq-sec h3{font:600 18px Inter,sans-serif;color:#b98cf5;margin:0 0 12px}
#faq-block .fq-list{display:grid;gap:10px}
#faq-block details{padding:0;border:1px solid var(--line2);border-radius:14px;background:var(--bg2);transition:border-color .2s,box-shadow .2s}
#faq-block details[open]{border-color:rgba(148,70,224,.85);box-shadow:0 0 0 1px rgba(148,70,224,.4),0 10px 40px -16px rgba(148,70,224,.6)}
#faq-block summary{list-style:none;cursor:pointer;display:flex;align-items:center;justify-content:space-between;gap:16px;padding:17px 20px;font:600 16px Inter,sans-serif;color:var(--text)}
#faq-block summary::-webkit-details-marker{display:none}
#faq-block summary::after{content:none}
#faq-block summary span{flex:1}
#faq-block summary i{flex:none;width:26px;height:26px;border-radius:50%;border:1px solid rgba(148,70,224,.6);display:grid;place-items:center;color:var(--violet-2);font-style:normal;font-size:16px;transition:transform .2s}
#faq-block details[open] summary i{transform:rotate(45deg);background:rgba(148,70,224,.2)}
#faq-block .fq-a{padding:0 20px 18px;color:#c9c9d3;font-size:15px;line-height:1.7;max-width:90ch}
#faq-block .fq-a a,#faq-block .fq-more a{color:#d9c4f7;font-weight:600}
#faq-block .fq-a b{color:#fff;font-weight:600}
#faq-block .fq-none{color:var(--muted);padding:20px 0}
#faq-block .fq-more{margin-top:30px;padding:18px 20px;border:1px solid rgba(148,70,224,.55);border-radius:14px;background:radial-gradient(120% 140% at 0 0,rgba(148,70,224,.16),transparent 60%),var(--bg2);color:#c9c9d3;font-size:15px}
@media (max-width:560px){#faq-block summary{font-size:15px;padding:15px 16px}#faq-block .fq-a{padding:0 16px 16px}}`;

/* essai gratuit : question affichée tant que l'offre est ouverte (jusqu'au 20 janvier 2027 inclus) */
const TRIAL_END = Date.parse('2027-01-21T00:00:00+01:00');
const TQ = {
  fr: ['Y a-t-il un essai gratuit ?', 'Oui, jusqu’au 20 janvier 2027 inclus : un essai gratuit de la formule <b>Elite</b> pendant <b>7 jours ouvrés</b> (les week-ends ne sont pas décomptés). <b>Aucune carte bancaire</b> n’est demandée et <b>aucun prélèvement</b> n’a lieu à la fin : l’accès s’arrête automatiquement, puis vous souscrivez vous-même à la formule de votre choix si vous le souhaitez. L’essai est utilisable une seule fois par personne et s’active depuis la page <a href="#offres">Offres</a>.'],
  en: ['Is there a free trial?', 'Yes, until 20 January 2027 included: a free trial of the <b>Elite</b> plan for <b>7 business days</b> (weekends are not counted). <b>No bank card</b> is requested and <b>no payment</b> is taken at the end: access stops automatically, then you subscribe yourself to the plan of your choice if you wish. The trial can be used once per person and is activated from the <a href="#offres">Plans</a> page.']
};
let cat = 'all', q = '';
const norm = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/<[^>]+>/g, '');
function render() {
  const page = document.getElementById('p-communaute'), wrap = page && page.querySelector('.wrap'); if (!wrap) return;
  if (!document.getElementById('fq-css')) { const s = E('style'); s.id = 'fq-css'; s.textContent = css; document.head.appendChild(s); }
  let box = document.getElementById('faq-block');
  if (!box) { box = E('div'); box.id = 'faq-block'; const soc = wrap.querySelector('.com-soc'); (soc || wrap.lastElementChild).after(box); }
  const c = F[L()];
  const ab = c.cats.find(x => x.k === 'ab'); if (ab && Date.now() < TRIAL_END && ab.q[0][0] !== TQ[L()][0]) ab.q.unshift(TQ[L()]);
  box.textContent = '';
  box.appendChild(E('div', 'head', `<div><div class="eyebrow">${c.eyebrow}</div><h2>${c.title}</h2><p class="lead">${c.lead}</p></div>`));
  const top = E('div', 'fq-top'); box.appendChild(top);
  const s = E('label', 'fq-s', '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>');
  const inp = E('input'); inp.type = 'search'; inp.placeholder = c.search; inp.value = q; inp.setAttribute('aria-label', c.search); s.appendChild(inp); top.appendChild(s);
  const cats = E('div', 'fq-cats'); top.appendChild(cats);
  [['all', c.all], ...c.cats.map(x => [x.k, x.t])].forEach(([k, t]) => { const b = E('button', k === cat ? 'on' : '', t); b.type = 'button'; b.addEventListener('click', () => { cat = k; render(); }); cats.appendChild(b); });
  const list = E('div'); box.appendChild(list);
  const draw = () => {
    list.textContent = ''; const nq = norm(q.trim()); let n = 0;
    c.cats.forEach(x => {
      if (cat !== 'all' && cat !== x.k) return;
      const items = x.q.filter(([qq, a]) => !nq || norm(qq + ' ' + a).includes(nq)); if (!items.length) return;
      const sec = E('div', 'fq-sec'); sec.appendChild(E('h3', '', x.t)); const l = E('div', 'fq-list');
      items.forEach(([qq, a]) => { const d = E('details'); const sm = E('summary'); sm.appendChild(E('span', '', qq)); sm.appendChild(E('i', '', '+')); d.append(sm, E('div', 'fq-a', a)); l.appendChild(d); n++; });
      sec.appendChild(l); list.appendChild(sec);
    });
    if (!n) list.appendChild(E('div', 'fq-none', c.none));
  };
  inp.addEventListener('input', () => { q = inp.value; draw(); });
  draw();
  box.appendChild(E('div', 'fq-more', c.more));
}
/* lien « FAQ » dans le pied de page */
document.querySelectorAll('footer .flinks').forEach(fl => { if (!fl.querySelector('a[href="#faq"]')) { const a = E('a', '', 'FAQ'); a.href = '#faq'; fl.appendChild(a); } });
render();
document.querySelectorAll('.lang button').forEach(b => b.addEventListener('click', () => setTimeout(render, 0)));
}
