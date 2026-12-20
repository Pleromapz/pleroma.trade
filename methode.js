/* ========= Page Méthode : la vision de marché de Pleroma (4 axes) et notre façon de travailler =========
   Contenu accessible à tous. Texte en français et en anglais, redessiné au changement de langue. */
{
const L = () => (document.documentElement.lang === 'en' ? 'en' : 'fr');
const E = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };

const C = {
fr: {
  eyebrow: 'Méthode',
  title: 'Une vision de marché unique',
  lead: 'Comme l’univers se décrit avec quatre dimensions, trois dimensions spatiales et une dimension temporelle, Pleroma lit les marchés selon quatre axes : <b>la valeur</b>, <b>la contrainte</b>, <b>le flux</b> et <b>la liquidité</b>. Chaque axe révèle une dimension du marché ; ensemble, ils dessinent l’espace où le prix se déplace.',
  navT: 'Sommaire',
  axes: [
    {k: 'X', id: 'm-valeur', name: 'Valeur', short: 'Où l’actif est cher ou bon marché, selon l’offre et la demande.'},
    {k: 'Y', id: 'm-contrainte', name: 'Contrainte', short: 'Les niveaux où les institutionnels sont susceptibles de se repositionner.'},
    {k: 'Z', id: 'm-flux', name: 'Flux', short: 'L’information et le courant des ordres qui orientent le prix.'},
    {k: 't', id: 'm-liquidite', name: 'Liquidité', short: 'L’argent disponible, qui rend un marché plus sûr à trader.'}
  ],
  how: 'Notre façon de faire',
  sum: 'En résumé',
  axis: 'Axe',
  valeur: {
    k: 'X', t: 'Valeur', s: 'La base de tout échange',
    p: [
      'La valeur est la base du commerce. C’est elle qui permet de savoir si un actif est <b>surévalué ou sous-évalué</b>, s’il est cher ou bon marché à un instant donné. Elle n’est pas un chiffre unique, mais un ensemble d’informations qui se rassemblent.',
      'Tout actif, tout objet, tout ce qui nous entoure a une valeur. Pourtant, la valeur est un concept purement humain : dans l’univers, rien n’est rare et rien n’est cher. C’est nous qui décidons de ce qui vaut quelque chose.',
      'La valeur se construit selon le principe de <b>l’offre et de la demande</b>. Beaucoup d’offre et peu de demande : la valeur a tendance à baisser. Peu d’offre et beaucoup de demande : elle a tendance à monter. Le prix, lui, n’est que la façon d’exprimer cette valeur avec des chiffres.',
      'Sur les marchés, la valeur se déplace en permanence. Le prix s’éloigne d’une zone de valeur, y revient, puis en construit une nouvelle. Comprendre où se trouve la valeur, et vers où elle se déplace, aide à estimer où le marché est susceptible d’échanger, et où il a le plus de chances de réagir.'
    ],
    box: {t: 'Ce que fait Pleroma', d: 'Nos zones sont construites par des <b>algorithmes propriétaires</b>. Ils analysent de nombreux outils d’orderflow à l’aide de modèles statistiques, pour suivre le déplacement de la valeur des actifs et repérer les <b>zones de réaction à forte probabilité</b>.'}
  },
  contrainte: {
    k: 'Y', t: 'Contrainte', s: 'Les contraintes des grands acteurs',
    p: [
      'Les grands acteurs du marché, institutionnels et market makers, cherchent à garder l’exposition la plus réduite possible, tout en restant exposés au risque pour gagner de l’argent, comme tout le monde sur les marchés.',
      'Ce sont eux qui reçoivent l’argent créé par les banques centrales. Ils sont amenés à le placer sur les marchés pour que cette liquidité existe vraiment, pour que le billet imprimé entre dans l’économie mondiale et prenne enfin une valeur concrète.',
      'Ils sont donc amenés à placer de l’argent en permanence, souvent avec des contraintes de temps. Quand des milliards sont à injecter, cela se fait généralement dans une fenêtre précise, sans attendre la prochaine crise dans deux ans. Pour y parvenir, ils utilisent des modèles très techniques de positionnement et de gestion du risque, afin de garder une exposition contrôlée, voire nulle.'
    ],
    dh: {t: 'Le delta hedging', p: [
      'Pour s’exposer aux marchés, ils utilisent des <b>options</b> : des instruments financiers qui donnent le droit, sans obligation, d’acheter ou de vendre un actif à un certain prix jusqu’à une certaine date. La valeur d’une option dépend d’un actif sous-jacent : devise, indice, matière première…',
      'Pour réduire ou annuler leur exposition, ils se couvrent avec les <b>contrats futures</b> du même sous-jacent. Par exemple, en vendant des calls, ils prennent aussi la position inverse sur les futures. D’un côté une exposition, de l’autre son contraire : le résultat tend vers zéro.',
      'Mais cette exposition change à chaque mouvement du prix. Ils sont donc amenés à ajuster leurs positions en permanence, et ces ajustements font apparaître des <b>niveaux stratégiques</b> : des niveaux de contrainte, calculables grâce au <b>GEX</b>, l’exposition gamma.'
    ]},
    gex: 'Le GEX est disponible dans nos outils : <a href="#vip" data-open="gex">voir le Gamma exposure →</a>',
    multi: 'Nous utilisons un GEX <b>multi-échéances</b>, et pas seulement les options du jour (0DTE), pour une vision plus complète du positionnement.',
    regimes: [
      {c: 'long', t: 'Long gamma', d: 'Les dealers ont tendance à acheter les baisses et vendre les hausses. Cela a tendance à <b>freiner</b> les mouvements : le marché est plus susceptible de rester dans une fourchette.'},
      {c: 'short', t: 'Short gamma', d: 'Les dealers ont tendance à vendre les baisses et acheter les hausses. Cela a tendance à <b>amplifier</b> les mouvements : les tendances sont susceptibles de s’étirer davantage.'}
    ],
    lv: [
      {t: 'Gamma flip', d: 'Le niveau estimé où les dealers sont susceptibles de changer de comportement, parce qu’ils anticipent un possible changement de régime de marché à cet endroit. Autour de ce niveau, le marché est susceptible de passer de long à short gamma, ou l’inverse : leur positionnement donne alors des indications sur les mouvements probables.'},
      {t: 'Call wall et put wall', d: 'Les prix d’exercice (strikes) les plus importants pour les dealers. Ils sont susceptibles d’agir comme des plafonds ou des planchers.'}
    ],
    end: 'Ces niveaux forment la contrainte des institutionnels : des niveaux où ils sont susceptibles de se repositionner sur le marché, quelle que soit la valeur. Le cas idéal, c’est quand la contrainte suit la valeur : cela veut dire que les dealers avaient vu juste dans leur plan.'
  },
  flux: {
    k: 'Z', t: 'Flux', s: 'L’information et le courant des ordres',
    p: [
      'Le <b>flux informé</b> est une part importante des marchés. Quand une statistique économique est publiée, on connaît enfin l’état réel d’un secteur, ce qui permet de mieux anticiper les prochaines décisions de taux des banques centrales. Il en va de même pour toute information macroéconomique : une guerre, une nouvelle politique… L’information peut avoir un impact direct sur l’avenir des actifs.',
      'Il faut voir l’information comme <b>l’histoire</b> qu’on raconte, et la valeur et la contrainte comme <b>les chemins</b> qu’on emprunte pour la suivre. Très souvent, les nouvelles servent de catalyseurs aux tendances de long terme : décisions de taux et grands événements macro arrivent souvent au sommet ou au creux d’une tendance.',
      'En dehors d’une lecture de long terme, il est très difficile d’exploiter l’information comme les institutionnels. Ils disposent d’algorithmes et de sources de données en avance sur tout le monde, et reçoivent des informations qu’un particulier n’aura jamais.'
    ],
    river: {t: 'Le flux d’ordres, une rivière d’argent', d: 'Suivre le flux d’ordres, c’est comme suivre une rivière d’argent : le flux, c’est le courant. Nager à contre-courant est épuisant et risqué ; se laisser porter par lui rend tout plus simple. Le but n’est pas de lutter contre le marché, mais de repérer dans quel sens l’argent coule.'},
    box: {t: 'Chez Pleroma', d: 'Le flux est déjà intégré dans notre analyse technique, et nous suivons de près la macroéconomie et les fondamentaux. D’autres outils propriétaires consacrés au flux arriveront prochainement.'}
  },
  liquidite: {
    k: 't', t: 'Liquidité', s: 'L’essence du marché',
    p: [
      'La liquidité est l’essence du marché : c’est l’argent. Plus un marché est liquide, plus il est simple d’acheter et de vendre. Moins il l’est, plus les échanges sont difficiles et moins il offre de « sécurité ».',
      'C’est l’axe le plus simple à respecter : il faut trader quand les actifs sont les plus liquides. Sur le forex, les indices et les grands marchés, la liquidité ne pose aucun problème.'
    ],
    warn: {t: 'Attention aux marchés peu liquides', d: 'Cryptomonnaies secondaires, petites capitalisations, « shitcoins »… Si les gros acteurs ont besoin de sortir leur argent pour le placer ailleurs, l’actif peut chuter brutalement, sans personne en face pour acheter.'}
  },
  synth: {
    t: 'L’univers et les marchés',
    rows: [
      ['X – Y', 'Valeur – Contrainte', 'Le plan sur lequel le prix se déplace : où il a envie d’aller, et où il est susceptible d’être poussé.'],
      ['Z', 'Flux', 'Il découle normalement du plan X‑Y, mais peut parfois être imprévisible, quand une information vient changer la direction prévue.'],
      ['t', 'Liquidité', 'Comme le temps qui passe, elle est là et sera toujours là ; elle ne peut pas disparaître.']
    ],
    end: 'Parfois, on a l’impression que le temps passe vite. Mais c’est simplement l’histoire qu’on vit qui modifie notre perception de la réalité. Sur les marchés, c’est exactement pareil.'
  },
  hw: {
    t: 'Notre façon de faire chez Pleroma',
    lead: 'Nous suivons chacun de ces éléments en continu, et nous mettons à votre disposition ce qui compte pour lire le marché.',
    steps: [
      {t: 'Zones statistiques, GEX et macro', d: 'Nous mettons à disposition nos zones statistiques, construites par nos algorithmes propriétaires, le GEX et notre lecture macroéconomique. Les zones sont publiées sur le Discord avant l’ouverture, avec l’actif, le niveau, la direction et l’invalidation.'},
      {t: 'Un suivi pour chaque zone', d: 'Chaque zone est suivie jusqu’à sa validation ou son invalidation, sans aucune modification après coup. Elle est ajoutée à nos statistiques, avec une capture du résultat.'},
      {t: 'Une seule exception : le flux informé', d: 'Une zone n’est pas intégrée aux statistiques dans un seul cas : quand un flux informé (une nouvelle ou un événement macro surprise) déplace la valeur de façon exceptionnelle et casse les zones. Ce cas sort du cadre de l’analyse, il ne serait pas juste de le compter.'},
      {t: 'Un bilan chaque semaine', d: 'Chaque semaine, un récap vidéo sur YouTube présente les zones validées, les zones invalidées et le taux de réussite de la période.'}
    ],
    links: [['#preuves', 'Voir les preuves'], ['#stats', 'Voir les statistiques']]
  },
  legal: {t: 'Avertissement et mentions légales', p: [
    '<b>Une vision propre à Pleroma.</b> Cette page présente la lecture des marchés développée par Pleroma : une grille d’analyse, des modèles et des analogies (dont la comparaison avec les dimensions de l’univers) que nous avons construits. Elle ne constitue ni une vérité absolue, ni une description scientifique, complète ou officielle du fonctionnement des marchés financiers. D’autres approches existent et peuvent aboutir à des conclusions différentes.',
    '<b>Des explications simplifiées.</b> Les descriptions du rôle des banques centrales, des institutionnels, des market makers, des options, du delta hedging, du GEX, du flux et de la liquidité sont volontairement simplifiées à des fins pédagogiques. Elles reflètent notre compréhension et notre interprétation, et ne prétendent pas décrire précisément les pratiques réelles de chaque acteur.',
    '<b>Aucun conseil en investissement.</b> Les contenus de Pleroma (zones, niveaux, GEX, analyses macroéconomiques, statistiques et tout autre outil) sont fournis à titre informatif et éducatif uniquement. Ils ne constituent ni un conseil en investissement, ni une recommandation personnalisée, ni une sollicitation à acheter ou vendre un instrument financier, ni un service de gestion de portefeuille. Pleroma n’est ni un prestataire de services d’investissement agréé, ni un conseiller en investissements financiers.',
    '<b>Pas de garantie de résultat.</b> Les performances et statistiques passées ne préjugent pas des performances futures. Aucune zone, aucun niveau et aucune analyse ne garantit un résultat. Nos algorithmes et modèles peuvent se tromper, et des événements imprévus peuvent invalider toute analyse.',
    '<b>Risque de perte.</b> Le trading d’instruments financiers, en particulier avec effet de levier (futures, options, CFD, forex, cryptoactifs), comporte un risque élevé de perte en capital, qui peut, selon les produits, dépasser la somme investie. Ne tradez qu’avec des sommes que vous pouvez vous permettre de perdre et, si nécessaire, demandez l’avis d’un professionnel agréé.',
    '<b>Votre responsabilité.</b> Chaque utilisateur reste seul responsable de ses décisions de trading et d’investissement et de leurs conséquences. Pleroma ne saurait être tenu responsable des pertes ou dommages, directs ou indirects, résultant de l’utilisation des informations publiées sur ce site, sur le Discord ou sur nos autres supports.'
  ], links: [['mentions-legales.html', 'Mentions légales'], ['cgv.html', 'Conditions générales de vente']]},
  next: 'Voir les preuves'
},
en: {
  eyebrow: 'Method',
  title: 'A unique view of the market',
  lead: 'Just as the universe is described with four dimensions, three spatial dimensions and one temporal dimension, Pleroma reads markets along four axes: <b>value</b>, <b>constraint</b>, <b>flow</b> and <b>liquidity</b>. Each axis reveals one dimension of the market; together, they shape the space in which price moves.',
  navT: 'Contents',
  axes: [
    {k: 'X', id: 'm-valeur', name: 'Value', short: 'Where an asset is expensive or cheap, driven by supply and demand.'},
    {k: 'Y', id: 'm-contrainte', name: 'Constraint', short: 'The levels where institutions are likely to reposition.'},
    {k: 'Z', id: 'm-flux', name: 'Flow', short: 'Information and the current of orders that steer price.'},
    {k: 't', id: 'm-liquidite', name: 'Liquidity', short: 'The money available, which makes a market safer to trade.'}
  ],
  how: 'How we work',
  sum: 'In short',
  axis: 'Axis',
  valeur: {
    k: 'X', t: 'Value', s: 'The basis of all trade',
    p: [
      'Value is the basis of trade. It tells us whether an asset is <b>overvalued or undervalued</b>, expensive or cheap at a given moment. It is not a single number but a set of information that comes together.',
      'Every asset, every object, everything around us has a value. Yet value is a purely human concept: in the universe, nothing is rare and nothing is expensive. We are the ones who decide what is worth something.',
      'Value is built on <b>supply and demand</b>. Plenty of supply and little demand: value tends to fall. Little supply and plenty of demand: it tends to rise. Price is simply the way we express that value in numbers.',
      'In markets, value moves constantly. Price drifts away from an area of value, comes back to it, then builds a new one. Knowing where value sits, and where it is moving, helps estimate where the market is likely to trade, and where it is most likely to react.'
    ],
    box: {t: 'What Pleroma does', d: 'Our zones are built by <b>proprietary algorithms</b>. They analyse many order-flow tools using statistical models to track how the value of assets moves and to identify <b>high-probability reaction zones</b>.'}
  },
  contrainte: {
    k: 'Y', t: 'Constraint', s: 'The constraints of the big players',
    p: [
      'The big market players, institutions and market makers, seek to keep their exposure as low as possible while staying exposed to risk to make money, like everyone else in the markets.',
      'They are the ones who receive the money created by central banks. They tend to put it to work in the markets so that this liquidity really exists, so that printed money enters the world economy and finally takes on a concrete value.',
      'So they are led to place money constantly, often under time constraints. When billions are to be injected, it generally happens within a set window, rather than waiting for the next crisis two years away. To do it, they use highly technical positioning and risk-management models to keep their exposure controlled, or even neutral.'
    ],
    dh: {t: 'Delta hedging', p: [
      'To gain market exposure, they use <b>options</b>: financial instruments that give the right, without the obligation, to buy or sell an asset at a set price until a set date. An option’s value depends on an underlying asset: a currency, an index, a commodity…',
      'To reduce or cancel their exposure, they hedge with <b>futures contracts</b> on the same underlying. For example, when selling calls, they also take the opposite position in futures. Exposure on one side, its opposite on the other: the result tends towards zero.',
      'But that exposure changes with every price move. They are led to adjust their positions constantly, and these adjustments create <b>strategic levels</b>: constraint levels that can be calculated with <b>GEX</b>, gamma exposure.'
    ]},
    gex: 'GEX is available in our tools: <a href="#vip" data-open="gex">see Gamma exposure →</a>',
    multi: 'We use a <b>multi-expiry</b> GEX, not just same-day options (0DTE), for a more complete view of positioning.',
    regimes: [
      {c: 'long', t: 'Long gamma', d: 'Dealers tend to buy dips and sell rallies. This tends to <b>slow</b> moves down: the market is more likely to stay in a range.'},
      {c: 'short', t: 'Short gamma', d: 'Dealers tend to sell dips and buy rallies. This tends to <b>amplify</b> moves: trends are likely to stretch further.'}
    ],
    lv: [
      {t: 'Gamma flip', d: 'The estimated level where dealers are likely to change behaviour, because they anticipate a possible regime shift there. Around it, the market is likely to move from long to short gamma or the reverse, and their positioning then gives clues about probable moves.'},
      {t: 'Call wall and put wall', d: 'The strikes that matter most to dealers. They are likely to act as ceilings or floors.'}
    ],
    end: 'These levels form the institutions’ constraint: levels where they are likely to reposition in the market, whatever the value. The ideal case is when constraint follows value: it means dealers got their plan right.'
  },
  flux: {
    k: 'Z', t: 'Flow', s: 'Information and the current of orders',
    p: [
      '<b>Informed flow</b> is a major part of markets. When an economic release comes out, we finally learn the real state of a sector, which helps anticipate central banks’ next rate decisions. The same goes for any macro news: a war, a new policy… Information can have a direct impact on the future of assets.',
      'Think of information as <b>the story</b> being told, and of value and constraint as <b>the paths</b> taken to follow it. News very often acts as a catalyst for long-term trends: rate decisions and major macro events often arrive at the top or bottom of a trend.',
      'Outside a long-term reading, it is very hard to use information the way institutions do. They have algorithms and data sources ahead of everyone, and receive information an individual never will.'
    ],
    river: {t: 'Order flow, a river of money', d: 'Following order flow is like following a river of money: flow is the current. Swimming against it is exhausting and risky; letting it carry you makes everything simpler. The goal is not to fight the market, but to spot which way the money is flowing.'},
    box: {t: 'At Pleroma', d: 'Flow is already built into our technical analysis, and we closely follow macroeconomics and fundamentals. More proprietary flow tools are coming soon.'}
  },
  liquidite: {
    k: 't', t: 'Liquidity', s: 'The essence of the market',
    p: [
      'Liquidity is the essence of the market: it is money. The more liquid a market, the easier it is to buy and sell. The less liquid, the harder it is to trade and the less “safety” it offers.',
      'It is the simplest axis to respect: trade when assets are at their most liquid. On forex, indices and major markets, liquidity is not an issue.'
    ],
    warn: {t: 'Beware of illiquid markets', d: 'Minor cryptocurrencies, low caps, “shitcoins”… If big players need to pull their money out to invest elsewhere, the asset can drop sharply, with nobody on the other side to buy.'}
  },
  synth: {
    t: 'The universe and the markets',
    rows: [
      ['X – Y', 'Value – Constraint', 'The plane on which price moves: where it wants to go, and where it is likely to be pushed.'],
      ['Z', 'Flow', 'It normally follows from the X‑Y plane, but can sometimes be unpredictable, when new information changes the expected direction.'],
      ['t', 'Liquidity', 'Like passing time, it is there and always will be; it cannot disappear.']
    ],
    end: 'Sometimes it feels like time flies. But it is simply the story we are living that changes how we perceive reality. Markets work exactly the same way.'
  },
  hw: {
    t: 'How we work at Pleroma',
    lead: 'We track each of these elements continuously and give you what matters to read the market.',
    steps: [
      {t: 'Statistical zones, GEX and macro', d: 'We provide our statistical zones, built by our proprietary algorithms, along with GEX and our macroeconomic reading. Zones are posted on Discord before the open, with asset, level, direction and invalidation.'},
      {t: 'Every zone is tracked', d: 'Each zone is tracked until it is validated or invalidated, with no after-the-fact edits. It is added to our statistics, with a screenshot of the result.'},
      {t: 'One exception: informed flow', d: 'A zone is left out of the statistics in one case only: when informed flow (news or a surprise macro event) moves value in an exceptional way and breaks the zones. That case falls outside the analysis, and counting it would not be fair.'},
      {t: 'A weekly review', d: 'Every week, a video recap on YouTube covers validated zones, invalidated zones and the period’s win rate.'}
    ],
    links: [['#preuves', 'See the proofs'], ['#stats', 'See the statistics']]
  },
  legal: {t: 'Disclaimer and legal notice', p: [
    '<b>A view specific to Pleroma.</b> This page presents the market reading developed by Pleroma: an analytical framework, models and analogies (including the comparison with the dimensions of the universe) that we have built. It is neither an absolute truth nor a scientific, complete or official description of how financial markets work. Other approaches exist and may lead to different conclusions.',
    '<b>Simplified explanations.</b> The descriptions of the role of central banks, institutions, market makers, options, delta hedging, GEX, flow and liquidity are deliberately simplified for educational purposes. They reflect our understanding and interpretation and do not claim to describe precisely the actual practices of each participant.',
    '<b>No investment advice.</b> Pleroma content (zones, levels, GEX, macroeconomic analysis, statistics and any other tool) is provided for information and educational purposes only. It is not investment advice, a personal recommendation, a solicitation to buy or sell any financial instrument, or a portfolio management service. Pleroma is neither an authorised investment service provider nor a financial investment adviser.',
    '<b>No guaranteed results.</b> Past performance and statistics are not indicative of future results. No zone, level or analysis guarantees an outcome. Our algorithms and models can be wrong, and unforeseen events can invalidate any analysis.',
    '<b>Risk of loss.</b> Trading financial instruments, especially with leverage (futures, options, CFDs, forex, crypto-assets), carries a high risk of capital loss which, depending on the product, can exceed the amount invested. Only trade with money you can afford to lose and, if needed, seek advice from an authorised professional.',
    '<b>Your responsibility.</b> Each user remains solely responsible for their trading and investment decisions and their consequences. Pleroma cannot be held liable for any loss or damage, direct or indirect, arising from the use of information published on this site, on Discord or on our other channels.'
  ], links: [['mentions-legales.html', 'Legal notice'], ['cgv.html', 'Terms and conditions of sale']]},
  next: 'See the proofs'
}};

const css = `
#p-methode .mx{display:grid;gap:clamp(40px,6vw,72px)}
#p-methode .mx b{color:#fff;font-weight:600}
#p-methode .mx-hero{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,.9fr);gap:clamp(24px,4vw,56px);align-items:center}
#p-methode .mx-hero h2{font:300 clamp(34px,5vw,58px)/1.05 var(--display);margin:0 0 18px}
#p-methode .mx-hero .lead{max-width:62ch;font-size:clamp(16px,1.2vw,18px);line-height:1.7;color:#c9c9d3}
#p-methode .mx-viz{position:relative;aspect-ratio:1/1;max-width:440px;width:100%;justify-self:center}
#p-methode .mx-viz svg{width:100%;height:100%;overflow:visible}
#p-methode .mx-viz .wf{stroke:rgba(176,124,240,.30);stroke-width:1;fill:none}
#p-methode .mx-viz .wb{stroke:rgba(176,124,240,.10);stroke-width:1;fill:none}
#p-methode .mx-viz .ax{stroke:#c9a6f5;stroke-width:1.8;fill:none;stroke-linecap:round}
#p-methode .mx-viz .pb{stroke:rgba(176,124,240,.25);stroke-dasharray:3 5;fill:rgba(148,70,224,.07)}
#p-methode .mx-viz .pa{stroke:rgba(124,255,160,.22);stroke-width:1.4;fill:none;stroke-dasharray:4 6}
#p-methode .mx-viz .pt{stroke:#7cffa0;stroke-width:2.2;fill:none;stroke-linejoin:round;filter:drop-shadow(0 0 4px rgba(124,255,160,.6))}
#p-methode .mx-viz text{font:600 14px Inter,sans-serif;fill:#ecebf2;paint-order:stroke;stroke:#0a0b10;stroke-width:3px}
#p-methode .mx-viz text.k{font:600 13px var(--mono);fill:#b07cf0}
#p-methode .mx-viz .lt{fill:#d9c4f7}
#p-methode .mx-viz .dot{fill:#7cffa0;filter:drop-shadow(0 0 6px #7cffa0)}
#p-methode .mx-axes{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px}
#p-methode .mx-axes a{position:relative;display:flex;flex-direction:column;gap:8px;padding:20px 20px 22px;border:1px solid var(--line2);border-radius:14px;background:linear-gradient(180deg,rgba(148,70,224,.08),rgba(148,70,224,0) 60%),var(--bg2);text-decoration:none;color:var(--text);transition:border-color .2s,transform .2s,box-shadow .2s}
#p-methode .mx-axes a:hover{border-color:var(--violet);transform:translateY(-2px);box-shadow:0 14px 34px -18px rgba(148,70,224,.7)}
#p-methode .mx-k{display:inline-grid;place-items:center;width:40px;height:40px;border-radius:10px;border:1px solid rgba(148,70,224,.6);background:rgba(148,70,224,.16);color:#d9c4f7;font:600 18px var(--mono)}
#p-methode .mx-axes b{font:600 19px Inter,sans-serif;color:#b98cf5}
#p-methode .mx-axes span{color:#a9acb8;font-size:14.5px;line-height:1.55}
#p-methode .mx-nav{position:sticky;top:72px;z-index:5;display:flex;gap:8px;flex-wrap:wrap;padding:10px 0;background:linear-gradient(180deg,var(--bg) 70%,rgba(10,11,16,0))}
#p-methode .mx-nav a{font:600 13.5px Inter,sans-serif;color:#a9acb8;border:1px solid var(--line2);border-radius:999px;padding:7px 14px;text-decoration:none;transition:.2s}
#p-methode .mx-nav a:hover,#p-methode .mx-nav a.on{color:#d9c4f7;border-color:rgba(148,70,224,.6);background:rgba(148,70,224,.14)}
#p-methode .mx-sec{display:grid;grid-template-columns:minmax(0,260px) minmax(0,1fr);gap:clamp(20px,4vw,56px);scroll-margin-top:130px}
#p-methode .mx-side{position:sticky;top:130px;align-self:start;display:grid;gap:10px}
#p-methode .mx-side .mx-k{width:56px;height:56px;font-size:26px;border-radius:14px}
#p-methode .mx-side small{font:500 12px var(--mono);letter-spacing:.14em;text-transform:uppercase;color:var(--muted)}
#p-methode .mx-side h3{font:300 clamp(30px,3.4vw,42px)/1.05 var(--display);color:#b98cf5;margin:0}
#p-methode .mx-side p{color:#a9acb8;font-size:15px;margin:0}
#p-methode .mx-body{display:grid;gap:16px;max-width:78ch}
#p-methode .mx-body>p{font-size:16.5px;line-height:1.78;color:#d2d2db;margin:0}
#p-methode .mx-body h4{font:600 19px Inter,sans-serif;color:#b98cf5;margin:14px 0 0}
#p-methode .mx-box{border:1px solid rgba(148,70,224,.55);border-radius:14px;padding:18px 20px;background:radial-gradient(120% 140% at 0 0,rgba(148,70,224,.18),transparent 60%),var(--bg2);display:grid;gap:6px}
#p-methode .mx-box strong{font:600 15.5px Inter,sans-serif;color:#d9c4f7;display:flex;align-items:center;gap:10px}
#p-methode .mx-box strong svg{width:18px;height:18px;color:#b07cf0;flex:none}
#p-methode .mx-box p{margin:0;font-size:15.5px;line-height:1.7;color:#d2d2db}
#p-methode .mx-box.green{border-color:rgba(124,255,160,.45);background:radial-gradient(120% 140% at 0 0,rgba(124,255,160,.1),transparent 60%),var(--bg2)}
#p-methode .mx-box.green strong,#p-methode .mx-box.green strong svg{color:#7cffa0}
#p-methode .mx-box.warn{border-color:rgba(245,194,122,.5);background:radial-gradient(120% 140% at 0 0,rgba(245,194,122,.1),transparent 60%),var(--bg2)}
#p-methode .mx-box.warn strong,#p-methode .mx-box.warn strong svg{color:#f5c27a}
#p-methode .mx-box a{color:#d9c4f7;font-weight:600}
#p-methode .mx-two{display:grid;grid-template-columns:1fr 1fr;gap:12px}
#p-methode .mx-reg{border:1px solid var(--line2);border-radius:14px;padding:16px 18px;background:var(--bg2);display:grid;gap:6px}
#p-methode .mx-reg strong{font:600 16px Inter,sans-serif;display:flex;align-items:center;gap:8px}
#p-methode .mx-reg.long strong{color:#7cffa0}#p-methode .mx-reg.short strong{color:#ff8fa8}
#p-methode .mx-reg strong i{width:9px;height:9px;border-radius:50%;background:currentColor;box-shadow:0 0 10px currentColor}
#p-methode .mx-reg p{margin:0;color:#c9c9d3;font-size:15px;line-height:1.65}
#p-methode .mx-lv{display:grid;gap:10px}
#p-methode .mx-lv div{display:grid;grid-template-columns:auto 1fr;gap:4px 14px;align-items:start;border-left:3px solid var(--violet);padding:4px 0 4px 14px}
#p-methode .mx-lv strong{font:600 15.5px Inter,sans-serif;color:#d9c4f7;grid-column:1/-1}
#p-methode .mx-lv p{grid-column:1/-1;margin:0;color:#c9c9d3;font-size:15px;line-height:1.65}
#p-methode .mx-quote{font:300 clamp(19px,1.6vw,23px)/1.55 var(--display);color:#ecebf2;border-left:3px solid var(--violet);padding:4px 0 4px 18px;margin:6px 0}
#p-methode .mx-syn{border:1px solid var(--line2);border-radius:18px;padding:clamp(20px,3vw,34px);background:radial-gradient(80% 120% at 100% 0,rgba(148,70,224,.14),transparent 60%),var(--bg2);display:grid;gap:18px}
#p-methode .mx-syn h3{font:300 clamp(28px,3.2vw,40px)/1.1 var(--display);color:#b98cf5;margin:0}
#p-methode .mx-row{display:grid;grid-template-columns:90px 200px 1fr;gap:16px;align-items:center;padding:14px 0;border-top:1px solid var(--line)}
#p-methode .mx-row .mx-k{width:auto;min-width:58px;padding:0 10px}
#p-methode .mx-row strong{font:600 17px Inter,sans-serif;color:#fff}
#p-methode .mx-row p{margin:0;color:#c9c9d3;font-size:15.5px;line-height:1.65}
#p-methode .mx-how{display:grid;gap:22px}
#p-methode .mx-how h3{font:300 clamp(30px,3.6vw,46px)/1.05 var(--display);margin:0}
#p-methode .mx-how>p{color:#c9c9d3;font-size:16.5px;max-width:70ch;margin:0}
#p-methode .mx-steps{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px;counter-reset:s}
#p-methode .mx-step{border:1px solid var(--line2);border-radius:14px;padding:22px;background:var(--bg2);display:grid;align-content:start;gap:10px;counter-increment:s}
#p-methode .mx-step::before{content:counter(s,decimal-leading-zero);font:500 12px var(--mono);letter-spacing:.12em;color:#b07cf0}
#p-methode .mx-step strong{font:600 17px Inter,sans-serif;color:#b98cf5}
#p-methode .mx-step p{margin:0;color:#c9c9d3;font-size:15px;line-height:1.65}
#p-methode .mx-step.ex{border-color:rgba(245,194,122,.45)}
#p-methode .mx-step.ex strong{color:#f5c27a}
#p-methode .mx-btns{display:flex;gap:12px;flex-wrap:wrap}
#p-methode .mx-legal{border-top:1px solid var(--line);padding-top:26px;display:grid;gap:12px;max-width:110ch}
#p-methode .mx-legal h4{font:600 16px Inter,sans-serif;color:#b98cf5;margin:0;display:flex;align-items:center;gap:10px}
#p-methode .mx-legal h4 svg{width:18px;height:18px}
#p-methode .mx-legal p{margin:0;color:#9a9dab;font-size:14px;line-height:1.7}
#p-methode .mx-legal p b{color:#d2d2db;font-weight:600}
#p-methode .mx-legal .ll{display:flex;gap:8px 18px;flex-wrap:wrap;font-size:14px}
#p-methode .mx-legal .ll a{color:#b98cf5}
@media (max-width:1000px){#p-methode .mx-axes,#p-methode .mx-steps{grid-template-columns:1fr 1fr}#p-methode .mx-sec{grid-template-columns:1fr}#p-methode .mx-side{position:static;grid-template-columns:auto 1fr;align-items:center;column-gap:16px}#p-methode .mx-side .mx-k{grid-row:span 3}}
@media (max-width:760px){#p-methode .mx-hero{grid-template-columns:1fr}#p-methode .mx-viz{max-width:320px}#p-methode .mx-two{grid-template-columns:1fr}#p-methode .mx-row{grid-template-columns:70px 1fr}#p-methode .mx-row p{grid-column:1/-1}}
@media (max-width:520px){#p-methode .mx-axes,#p-methode .mx-steps{grid-template-columns:1fr}#p-methode .mx-nav{top:60px}}
@media (prefers-reduced-motion:reduce){#p-methode .mx-viz *{animation:none!important}}`;

const IC = {
  star: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3Z"/></svg>',
  wave: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 8c3-3 6 3 9 0s6 3 9 0M3 14c3-3 6 3 9 0s6 3 9 0"/></svg>',
  warn: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3 2 20h20L12 3Z"/><path d="M12 10v4M12 17v.5"/></svg>',
  gex: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 20h18"/><path d="M4 16c3 0 3.5-9 8-9s5 9 8 9"/></svg>'
};

/* schéma : la sphère de liquidité (t) contient le repère X valeur, Y contrainte, Z flux, qui se déplace ; le prix (ligne verte) circule dans ce repère */
let vizRaf = 0, vizIO = null;
function viz3d(host, c) {
  cancelAnimationFrame(vizRaf); if (vizIO) vizIO.disconnect();
  const n = c.axes.map(a => a.name), NS = 'http://www.w3.org/2000/svg', CX = 220, CY = 220, R = 188;
  host.innerHTML = `<svg viewBox="0 0 440 440" role="img" aria-label="${n.join(', ')}">
  <defs><radialGradient id="mxg" cx="38%" cy="32%" r="75%"><stop offset="0" stop-color="#9446e0" stop-opacity=".22"/><stop offset=".7" stop-color="#9446e0" stop-opacity=".06"/><stop offset="1" stop-color="#b07cf0" stop-opacity=".22"/></radialGradient></defs>
  <circle cx="${CX}" cy="${CY}" r="${R}" fill="url(#mxg)" stroke="rgba(176,124,240,.55)" stroke-width="1.2"/>
  <path class="wb"/><path class="wf"/><path class="pb"/><path class="pa"/><path class="ax"/><path class="pt"/><circle class="dot" r="5"/>
  <text class="k lx">X</text><text class="lx2"></text><text class="k ly">Y</text><text class="ly2"></text><text class="k lz">Z</text><text class="lz2"></text>
  <text class="k" x="${CX + 128}" y="${CY + 156}">t</text><text class="lt" x="${CX + 140}" y="${CY + 156}">${n[3]}</text></svg>`;
  const q = s => host.querySelector(s), el = {wb: q('.wb'), wf: q('.wf'), pb: q('.pb'), pa: q('.pa'), ax: q('.ax'), pt: q('.pt'), dot: q('.dot'),
    lx: q('.lx'), ly: q('.ly'), lz: q('.lz'), lx2: q('.lx2'), ly2: q('.ly2'), lz2: q('.lz2')};
  el.lx2.textContent = n[0]; el.ly2.textContent = n[1]; el.lz2.textContent = n[2];
  const rY = (v, a) => [v[0] * Math.cos(a) + v[2] * Math.sin(a), v[1], -v[0] * Math.sin(a) + v[2] * Math.cos(a)];
  const rX = (v, a) => [v[0], v[1] * Math.cos(a) - v[2] * Math.sin(a), v[1] * Math.sin(a) + v[2] * Math.cos(a)];
  const P = v => { const f = 1400 / (1400 - v[2]); return [CX + v[0] * f, CY - v[1] * f, v[2]]; };
  const f1 = v => v[0].toFixed(1) + ' ' + v[1].toFixed(1);
  /* trajectoire du prix dans le repère (valeur, contrainte, flux) */
  const L = 92, path = [];
  for (let i = 0; i <= 120; i++) { const u = i / 120; path.push([L * (1.5 * u - .62), L * (.42 * Math.sin(u * 7.5) + .9 * u - .38), L * (.55 * Math.cos(u * 4.2) - .1)]); }
  const tip = (p, l, l2, dx) => { l.setAttribute('x', p[0] + 6); l.setAttribute('y', p[1] - 6); l2.setAttribute('x', p[0] + dx); l2.setAttribute('y', p[1] + 14); };
  function draw(t) {
    /* sphère : méridiens et parallèles qui tournent lentement */
    const s = t * .12, tilt = .38; let fr = '', bk = '';
    const seg = (pts) => { for (let i = 1; i < pts.length; i++) { const a = pts[i - 1], b = pts[i]; const d = `M${f1(a)}L${f1(b)}`; if (a[2] + b[2] > 0) fr += d; else bk += d; } };
    for (let m = 0; m < 8; m++) { const lo = m * Math.PI / 8 + s, pts = []; for (let k = 0; k <= 36; k++) { const la = -Math.PI / 2 + k * Math.PI / 36; const v = rX([R * Math.cos(la) * Math.cos(lo), R * Math.sin(la), R * Math.cos(la) * Math.sin(lo)], tilt); pts.push([CX + v[0], CY - v[1], v[2]]); } seg(pts); }
    for (let p = -2; p <= 2; p++) { const la = p * Math.PI / 6, pts = []; for (let k = 0; k <= 48; k++) { const lo = k * Math.PI / 24 + s; const v = rX([R * Math.cos(la) * Math.cos(lo), R * Math.sin(la), R * Math.cos(la) * Math.sin(lo)], tilt); pts.push([CX + v[0], CY - v[1], v[2]]); } seg(pts); }
    el.wf.setAttribute('d', fr); el.wb.setAttribute('d', bk);
    /* le repère se déplace et pivote à l'intérieur de la sphère */
    const rr = 40 + 24 * Math.sin(t * .41), d0 = rX(rY([1, 0, 0], t * .55), 1.1 * Math.sin(t * .19) + .4 * Math.sin(t * .47)); const o = d0.map(x => x * rr);
    const yaw = t * .32, pitch = .3 + Math.sin(t * .27) * .25;
    const W = v => { const r = rX(rY(v, yaw), pitch); return P([o[0] + r[0], o[1] + r[1], o[2] + r[2]]); };
    const O = W([0, 0, 0]), X = W([L * 1.08, 0, 0]), Y = W([0, L * 1.08, 0]), Z = W([0, 0, L * 1.08]);
    el.ax.setAttribute('d', `M${f1(O)}L${f1(X)}M${f1(O)}L${f1(Y)}M${f1(O)}L${f1(Z)}`);
    tip(X, el.lx, el.lx2, -20); tip(Y, el.ly, el.ly2, -24); tip(Z, el.lz, el.lz2, -10);
    /* plan valeur / contrainte en pointillé léger */
    const g = [[L, 0, 0], [L, L, 0], [0, L, 0]].map(W); el.pb.setAttribute('d', `M${f1(O)}L${f1(g[0])}L${f1(g[1])}L${f1(g[2])}Z`);
    /* le prix avance le long de sa trajectoire */
    const pp = path.map(W), u = Math.floor(((t * .09) % 1) * 120);
    el.pa.setAttribute('d', 'M' + pp.map(f1).join('L'));
    el.pt.setAttribute('d', 'M' + pp.slice(0, u + 1).map(f1).join('L'));
    el.dot.setAttribute('cx', pp[u][0]); el.dot.setAttribute('cy', pp[u][1]);
  }
  const still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  let on = true; const t0 = performance.now();
  const loop = now => { draw((now - t0) / 1000 + 4); if (on && !still) vizRaf = requestAnimationFrame(loop); };
  if (window.IntersectionObserver) { vizIO = new IntersectionObserver(es => { const v = es[0].isIntersecting; if (v && !on) { on = true; vizRaf = requestAnimationFrame(loop); } else if (!v) { on = false; cancelAnimationFrame(vizRaf); } }); vizIO.observe(host); }
  requestAnimationFrame(loop);
}

function render() {
  const page = document.getElementById('p-methode'); if (!page) return;
  const wrap = page.querySelector('.wrap'); if (!wrap) return;
  const c = C[L()];
  if (!document.getElementById('mx-css')) { const s = E('style'); s.id = 'mx-css'; s.textContent = css; document.head.appendChild(s); }
  const back = wrap.querySelector('.back');
  wrap.textContent = ''; if (back) wrap.appendChild(back);
  const mx = E('div', 'mx'); wrap.appendChild(mx);

  /* en-tête + schéma */
  const hero = E('div', 'mx-hero');
  const ht = E('div'); ht.appendChild(E('div', 'eyebrow', c.eyebrow)); ht.appendChild(E('h2', '', c.title)); ht.appendChild(E('p', 'lead', c.lead)); hero.appendChild(ht);
  const vz = E('div', 'mx-viz'); hero.appendChild(vz); viz3d(vz, c); mx.appendChild(hero);

  /* les 4 axes en un coup d'œil */
  const ax = E('div', 'mx-axes');
  c.axes.forEach(a => { const l = E('a'); l.href = '#methode'; l.dataset.to = a.id; l.innerHTML = `<span class="mx-k">${a.k}</span><b>${a.name}</b><span>${a.short}</span>`; ax.appendChild(l); });
  mx.appendChild(ax);

  /* sommaire collant */
  const nav = E('div', 'mx-nav'); nav.setAttribute('role', 'navigation'); nav.setAttribute('aria-label', c.navT);
  c.axes.forEach(a => { const l = E('a', '', `${a.k} · ${a.name}`); l.href = '#methode'; l.dataset.to = a.id; nav.appendChild(l); });
  [['m-syn', c.sum], ['m-how', c.how]].forEach(([id, t]) => { const l = E('a', '', t); l.href = '#methode'; l.dataset.to = id; nav.appendChild(l); });
  mx.appendChild(nav);

  const sec = (id, d) => { const s = E('div', 'mx-sec'); s.id = id;
    s.appendChild(E('div', 'mx-side', `<span class="mx-k">${d.k}</span><small>${c.axis} ${d.k}</small><h3>${d.t}</h3><p>${d.s}</p>`));
    const b = E('div', 'mx-body'); s.appendChild(b); mx.appendChild(s); return b; };
  const box = (cls, icon, t, d) => E('div', 'mx-box ' + cls, `<strong>${IC[icon]}${t}</strong><p>${d}</p>`);

  /* X · valeur */
  let b = sec('m-valeur', c.valeur);
  c.valeur.p.forEach(t => b.appendChild(E('p', '', t)));
  b.appendChild(box('', 'star', c.valeur.box.t, c.valeur.box.d));

  /* Y · contrainte */
  const k = c.contrainte; b = sec('m-contrainte', k);
  k.p.forEach(t => b.appendChild(E('p', '', t)));
  b.appendChild(E('h4', '', k.dh.t)); k.dh.p.forEach(t => b.appendChild(E('p', '', t)));
  b.appendChild(box('', 'gex', 'GEX', k.gex + '<br>' + k.multi));
  const two = E('div', 'mx-two'); k.regimes.forEach(r => two.appendChild(E('div', 'mx-reg ' + r.c, `<strong><i></i>${r.t}</strong><p>${r.d}</p>`))); b.appendChild(two);
  const lv = E('div', 'mx-lv'); k.lv.forEach(x => lv.appendChild(E('div', '', `<strong>${x.t}</strong><p>${x.d}</p>`))); b.appendChild(lv);
  b.appendChild(E('p', 'mx-quote', k.end));

  /* Z · flux */
  const f = c.flux; b = sec('m-flux', f);
  f.p.forEach(t => b.appendChild(E('p', '', t)));
  b.appendChild(box('green', 'wave', f.river.t, f.river.d));
  b.appendChild(box('', 'star', f.box.t, f.box.d));

  /* t · liquidité */
  const q = c.liquidite; b = sec('m-liquidite', q);
  q.p.forEach(t => b.appendChild(E('p', '', t)));
  b.appendChild(box('warn', 'warn', q.warn.t, q.warn.d));

  /* synthèse univers / marchés */
  const sy = E('div', 'mx-syn'); sy.id = 'm-syn'; sy.style.scrollMarginTop = '130px';
  sy.appendChild(E('h3', '', c.synth.t));
  c.synth.rows.forEach(([kk, n, d]) => sy.appendChild(E('div', 'mx-row', `<span class="mx-k">${kk}</span><strong>${n}</strong><p>${d}</p>`)));
  sy.appendChild(E('p', 'mx-quote', c.synth.end)); mx.appendChild(sy);

  /* notre façon de faire */
  const hw = E('div', 'mx-how'); hw.id = 'm-how'; hw.style.scrollMarginTop = '130px';
  hw.appendChild(E('h3', '', c.hw.t)); hw.appendChild(E('p', '', c.hw.lead));
  const st = E('div', 'mx-steps'); c.hw.steps.forEach((s, i) => st.appendChild(E('div', 'mx-step' + (i === 2 ? ' ex' : ''), `<strong>${s.t}</strong><p>${s.d}</p>`))); hw.appendChild(st);
  const bt = E('div', 'mx-btns'); c.hw.links.forEach(([h, t], i) => { const a = E('a', 'btn' + (i ? '' : ' primary'), t + ' →'); a.href = h; bt.appendChild(a); }); hw.appendChild(bt);
  mx.appendChild(hw);
  const lg = E('div', 'mx-legal'); lg.appendChild(E('h4', '', IC.warn + c.legal.t)); c.legal.p.forEach(t => lg.appendChild(E('p', '', t)));
  const ll = E('div', 'll'); c.legal.links.forEach(([h, t]) => { const a = E('a', '', t); a.href = h; ll.appendChild(a); }); lg.appendChild(ll); mx.appendChild(lg);

  /* liens internes : défilement vers la section, sans changer de page */
  mx.querySelectorAll('[data-to]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); const t = document.getElementById(a.dataset.to); if (t) t.scrollIntoView({behavior: 'smooth', block: 'start'}); }));
  /* lien vers le GEX : ouvre directement l'outil dans l'espace membre */
  mx.querySelectorAll('a[data-open="gex"]').forEach(a => a.addEventListener('click', e => { e.preventDefault();
    try { sessionStorage.setItem('pleroma-m-gex', '1'); } catch (x) {}
    location.hash = '#vip';
    setTimeout(() => { const card = [...document.querySelectorAll('#mHub .mcard')].find(x => /gamma/i.test(x.textContent)); if (card) card.click(); }, 80); }));
  /* sommaire : met en évidence la section en cours de lecture */
  if (window.IntersectionObserver) { const links = [...nav.querySelectorAll('a')];
    const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) links.forEach(l => l.classList.toggle('on', l.dataset.to === en.target.id)); }), {rootMargin: '-40% 0px -55% 0px'});
    ['m-valeur', 'm-contrainte', 'm-flux', 'm-liquidite', 'm-syn', 'm-how'].forEach(id => { const el = document.getElementById(id); if (el) io.observe(el); }); }
}
render();
document.querySelectorAll('.lang button').forEach(btn => btn.addEventListener('click', () => setTimeout(render, 0)));
}
