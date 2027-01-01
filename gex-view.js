/* Pleroma : rendu Gamma Exposure (identique dans l'outil de publication et dans l'espace membre).
   PleromaGex.render(conteneur, donnees, 'fr' | 'en', {locked, href}) : locked floute les chiffres et graphiques avec un lien vers l'offre Elite. */
window.PleromaGex = (() => {
  const T = {
    fr: {
      upd: 'Mis à jour le {d}', und: 'Future {u}', exps: 'Échéances : {e}',
      take: 'Les dealers sont en gamma {r} tant que le prix reste au-dessus de {f}. Le call wall est à {c} et le put wall à {p}.',
      takeNeg: 'Les dealers sont en gamma {r} : sous {f}, leurs couvertures amplifient les mouvements. Le call wall est à {c} et le put wall à {p}.',
      pos: 'positif', neg: 'négatif', Pos: 'Positif', Neg: 'Négatif',
      ref: 'Prix de référence', refD: 'au moment de l’export', refU: 'relevé à {h}', refUD: 'relevé le {d} à {h}', liv: '0DTE recalculé à {h} selon le temps restant', lvB: 'En direct', lvT: 'Les éléments avec un point vert se recalculent toutes les 5 minutes · dernier calcul à {h}', lvL: 'Les éléments marqués d’un point vert se recalculent seuls toutes les 5 minutes, selon le temps restant avant l’expiration du 0DTE.', lvA: 'Direct', lvAT: 'Recalculé automatiquement toutes les 5 minutes', livX: '0DTE expiré : courbe recalculée sur les échéances suivantes',
      reg: 'Régime gamma', regD: 'gamma net des dealers au prix actuel',
      flip: 'Gamma flip', flipD: 'sous ce prix, le régime devient négatif', flipNone: 'pas de passage par zéro proche', flipNo: 'Aucun', flipNoN: 'gamma négatif sur toute la zone analysée · le plus proche de zéro vers {z}', flipNoP: 'gamma positif sur toute la zone analysée · le plus proche de zéro vers {z}', takeNoN: 'Les dealers sont en gamma {r} sur toute la zone analysée : pour l’instant, aucun niveau ne fait basculer le régime et leurs couvertures amplifient les mouvements, un peu moins vers {z}. Le call wall est à {c} et le put wall à {p}.', takeNoP: 'Les dealers sont en gamma {r} sur toute la zone analysée : pour l’instant, aucun niveau ne fait basculer le régime et leurs couvertures freinent les mouvements, un peu moins vers {z}. Le call wall est à {c} et le put wall à {p}.',
      cw: 'Call wall', cwD: 'plus forte concentration de calls',
      pw: 'Put wall', pwD: 'plus forte concentration de puts',
      pw2: 'Put wall sous le prix', pw2D: 'plus forte concentration de puts sous le prix',
      net: 'GEX net total', netD: 'calls − puts, contrats futures pour 1 %',
      gc: 'GEX calls total', gcD: 'gamma de tous les calls',
      gp: 'GEX puts total', gpD: 'gamma de tous les puts',
      emD: 'Expected move du jour (±1σ)', emW: 'Expected move {n} jours (±1σ)', emDD: 'environ 68 % de chances d’y rester', emWD: 'échéance {c}',
      lad: 'Les niveaux de prix : où sont les murs',
      ladC: 'Chaque ligne est un strike. À droite le gamma des calls, à gauche celui des puts. Plus une barre est longue, plus le prix a tendance à réagir à ce niveau.',
      calls: 'Calls', puts: 'Puts', price: 'Prix', em: 'Expected move ±1σ (jour, puis {n} jours)',
      cur: 'Le régime selon le prix',
      curC: 'Gamma net des dealers si le prix bougeait. Au-dessus de zéro ils freinent les mouvements, en dessous ils les amplifient.',
      damp: 'Amorti', ampl: 'Amplifié',
      strike: 'Strike', gCall: 'Gamma calls', gPut: 'Gamma puts', gNet: 'Gamma net', oi: 'Open interest calls / puts',
      read: 'Comment lire les niveaux', intro: 'Le <b>Gamma Exposure</b> est calculé par nos algorithmes à partir des positions sur les options de chaque actif. Il repère les niveaux où les couvertures des teneurs de marché peuvent freiner ou accélérer le prix.', hpL: 'Que signifie cette case ?', hp: {lad: 'Chaque ligne est un strike (prix d’exercice des options). À droite, le gamma des calls ; à gauche, celui des puts. Plus une barre est longue, plus les couvertures des dealers sont importantes à ce prix, et plus le prix a tendance à y réagir. Les lignes repèrent le prix de référence, le Gamma flip et les walls ; la zone violette montre les fourchettes de mouvement attendu.', cur: 'Ce graphique montre ce que serait le gamma net des dealers si le prix se déplaçait vers chaque niveau. Au-dessus de zéro, leurs couvertures tendent à freiner les mouvements ; en dessous, à les amplifier. Le point où la courbe croise zéro est le Gamma flip. La courbe se recalcule au fil de la journée selon le temps restant avant l’expiration du 0DTE.', ref: 'Prix du contrat future utilisé pour tous les calculs de cette analyse, relevé à l’heure indiquée. Ce n’est pas un prix en direct.', reg: 'Indique comment les teneurs de marché (dealers) se couvrent au prix actuel. Positif : ils achètent quand le prix baisse et vendent quand il monte, ce qui tend à freiner les mouvements. Négatif : ils font l’inverse, ce qui tend à les amplifier.', flip: 'Le prix où le gamma des dealers change de signe. D’un côté de ce niveau, leurs couvertures tendent à freiner les mouvements, de l’autre à les amplifier.', cw: 'Le strike où se concentre le plus de gamma sur les options d’achat (calls). Ce niveau agit souvent comme une résistance : le prix a tendance à y ralentir tant qu’il n’est pas franchi.', pw: 'Le strike où se concentre le plus de gamma sur les options de vente (puts). Ce niveau agit souvent comme un support, surtout à l’approche de l’échéance.', pw2: 'La plus forte concentration de gamma sur les puts en dessous du prix actuel : le prochain support potentiel si le prix baisse.', net: 'Gamma des calls moins gamma des puts, pour un mouvement de 1 % du prix. Positif : les couvertures des dealers tendent à freiner les mouvements. Négatif : à les amplifier. Plus le chiffre est loin de zéro, plus l’effet est marqué.', gc: 'Somme du gamma de toutes les options d’achat (calls) prises en compte, pour un mouvement de 1 % du prix. C’est la partie positive du GEX net.', gp: 'Somme du gamma de toutes les options de vente (puts) prises en compte, pour un mouvement de 1 % du prix. C’est la partie négative du GEX net.', emD: 'Fourchette dans laquelle le prix a environ 68 % de chances de rester jusqu’à la fin de la séance, d’après la volatilité implicite des options du jour. Ce n’est pas une prévision : environ une fois sur trois, le prix en sort.', emW: 'Même principe à l’échéance de la semaine : la fourchette où le prix a environ 68 % de chances de se trouver à cette date, d’après la volatilité implicite des options.'},
      r1: ['Gamma positif', 'Les teneurs de marché se couvrent à contre-courant : le prix a tendance à osciller entre les murs.'],
      r2: ['Gamma négatif', 'Leur couverture va dans le sens du mouvement : les mouvements s’accélèrent et la volatilité augmente.'],
      r3: ['Call wall', 'Strike où le gamma des calls est élevé ou maximal : il freine souvent la hausse tant qu’il n’est pas franchi.'],
      r4: ['Put wall', 'Strike où le gamma des puts est élevé ou maximal : il attire le prix près de l’échéance et amortit les baisses en régime positif.'],
      lkT: 'Niveaux réservés à l’offre Elite', lkB: 'Débloquer avec Elite', lkS: 'Les chiffres et graphiques de cette analyse sont réservés aux abonnés Elite.',
      disc: 'Cette analyse est fournie à titre indicatif. Elle ne constitue pas un conseil de PLEROMA sur l’évolution future de l’actif étudié. Il s’agit d’un outil d’aide à la décision. En tout état de cause, il vous appartient de procéder à une évaluation indépendante. En délivrant cette analyse, PLEROMA n’agit pas en tant que conseil.'
    },
    en: {
      upd: 'Updated {d}', und: 'Future {u}', exps: 'Expiries: {e}',
      take: 'Dealers are in {r} gamma as long as price holds above {f}. The call wall is at {c} and the put wall at {p}.',
      takeNeg: 'Dealers are in {r} gamma: below {f}, their hedging amplifies moves. The call wall is at {c} and the put wall at {p}.',
      pos: 'positive', neg: 'negative', Pos: 'Positive', Neg: 'Negative',
      ref: 'Reference price', refD: 'at export time', refU: 'taken at {h}', refUD: 'taken on {d} at {h}', liv: '0DTE recalculated at {h} from the time left', lvB: 'Live', lvT: 'Items with a green dot recalculate every 5 minutes · last update at {h}', lvL: 'Items with a green dot recalculate on their own every 5 minutes, based on the time left before the 0DTE expiry.', lvA: 'Live', lvAT: 'Recalculated automatically every 5 minutes', livX: '0DTE expired: curve recalculated on the next expiries',
      reg: 'Gamma regime', regD: 'dealers’ net gamma at current price',
      flip: 'Gamma flip', flipD: 'below this price, the regime turns negative', flipNone: 'no zero crossing nearby', flipNo: 'None', flipNoN: 'negative gamma across the whole range analysed · closest to zero near {z}', flipNoP: 'positive gamma across the whole range analysed · closest to zero near {z}', takeNoN: 'Dealers are in {r} gamma across the whole range analysed: for now, no level flips the regime and their hedging amplifies moves, a little less near {z}. The call wall is at {c} and the put wall at {p}.', takeNoP: 'Dealers are in {r} gamma across the whole range analysed: for now, no level flips the regime and their hedging dampens moves, a little less near {z}. The call wall is at {c} and the put wall at {p}.',
      cw: 'Call wall', cwD: 'largest call concentration',
      pw: 'Put wall', pwD: 'largest put concentration',
      pw2: 'Put wall below price', pw2D: 'largest put concentration below price',
      net: 'Total net GEX', netD: 'calls − puts, futures contracts per 1%',
      gc: 'Total call GEX', gcD: 'gamma of all calls',
      gp: 'Total put GEX', gpD: 'gamma of all puts',
      emD: 'Daily expected move (±1σ)', emW: '{n}-day expected move (±1σ)', emDD: 'about a 68% chance of staying inside', emWD: '{c} expiry',
      lad: 'Price levels: where the walls are',
      ladC: 'Each row is a strike. Call gamma on the right, put gamma on the left. The longer the bar, the more price tends to react at that level.',
      calls: 'Calls', puts: 'Puts', price: 'Price', em: 'Expected move ±1σ (day, then {n} days)',
      cur: 'Regime by price',
      curC: 'Dealers’ net gamma if price moved. Above zero they dampen moves, below zero they amplify them.',
      damp: 'Dampened', ampl: 'Amplified',
      strike: 'Strike', gCall: 'Call gamma', gPut: 'Put gamma', gNet: 'Net gamma', oi: 'Open interest calls / puts',
      read: 'How to read the levels', intro: '<b>Gamma Exposure</b> is calculated by our algorithms from the options positioning of each asset. It highlights the levels where market makers’ hedging may slow down or accelerate price.', hpL: 'What does this box mean?', hp: {lad: 'Each row is a strike (option exercise price). Call gamma is on the right, put gamma on the left. The longer a bar, the larger dealer hedging is at that price, and the more price tends to react there. Lines mark the reference price, the gamma flip and the walls; the purple zone shows the expected move ranges.', cur: 'This chart shows what net dealer gamma would be if price moved to each level. Above zero, their hedging tends to dampen moves; below zero, to amplify them. Where the curve crosses zero is the gamma flip. The curve is recalculated during the day based on the time left before the 0DTE expiry.', ref: 'Price of the futures contract used for every calculation in this analysis, taken at the time shown. It is not a live price.', reg: 'Shows how market makers (dealers) hedge at the current price. Positive: they buy as price falls and sell as it rises, which tends to dampen moves. Negative: they do the opposite, which tends to amplify them.', flip: 'The price where dealer gamma changes sign. On one side of this level their hedging tends to dampen moves, on the other to amplify them.', cw: 'The strike with the largest call gamma. This level often acts as resistance: price tends to slow down there until it is broken.', pw: 'The strike with the largest put gamma. This level often acts as support, especially as expiry approaches.', pw2: 'The largest put gamma concentration below the current price: the next potential support if price falls.', net: 'Call gamma minus put gamma, for a 1% price move. Positive: dealer hedging tends to dampen moves. Negative: to amplify them. The further from zero, the stronger the effect.', gc: 'Sum of the gamma of all call options included, for a 1% price move. It is the positive part of net GEX.', gp: 'Sum of the gamma of all put options included, for a 1% price move. It is the negative part of net GEX.', emD: 'Range in which price has about a 68% chance of staying until the end of the session, based on the implied volatility of same-day options. It is not a forecast: about one time in three, price moves outside it.', emW: 'Same idea at this week’s expiry: the range where price has about a 68% chance of being on that date, based on option implied volatility.'},
      r1: ['Positive gamma', 'Market makers hedge against the move: price tends to oscillate between the walls.'],
      r2: ['Negative gamma', 'Their hedging follows the move: moves accelerate and volatility rises.'],
      r3: ['Call wall', 'Strike where call gamma is high or at its maximum: it often caps upside until it breaks.'],
      r4: ['Put wall', 'Strike where put gamma is high or at its maximum: it pulls price near expiry and cushions drops in a positive regime.'],
      lkT: 'Levels reserved for the Elite plan', lkB: 'Unlock with Elite', lkS: 'The figures and charts in this analysis are reserved for Elite subscribers.',
      disc: 'This analysis is provided for information only. It does not constitute advice from PLEROMA on the future performance of the asset studied. It is a decision-support tool. In any event, it is your responsibility to carry out an independent assessment. By providing this analysis, PLEROMA does not act as an adviser.'
    }
  };
  const C = {bg: '#0d0f15', panel: '#12141c', line: '#1f2230', line2: '#2a2e3e', text: '#e8e8ec', mute: '#8a8d99', dim: '#5d6070',
    vio: '#9446e0', vio2: '#b07cf0', up: '#4cc38a', down: '#e0645c', flip: '#5aa9e6'};
  const css = `
.gxp{--v:${C.vio};color:${C.text};font-family:Inter,system-ui,sans-serif;display:grid;gap:18px}
.gxp *{box-sizing:border-box}
.gxp .hd{display:flex;align-items:flex-end;justify-content:space-between;gap:12px;flex-wrap:wrap}
.gxp .hd h2{font:300 clamp(28px,3.6vw,40px)/1.05 Jost,Inter,sans-serif;margin:0}
.gxp .hd .m{color:${C.mute};font-size:13px;display:flex;gap:6px 14px;flex-wrap:wrap}
.gxp .tk{margin:0;font-size:17px;line-height:1.55;color:${C.text}}
.gxp .tk b{font-weight:600}
.gxp .tl{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:12px}
.gxp .t{border:1px solid rgba(148,70,224,.45);border-radius:14px;background:${C.panel};padding:14px 16px;box-shadow:0 0 0 1px rgba(148,70,224,.12),0 10px 34px -18px rgba(148,70,224,.6)}
.gxp .t{position:relative}
.gxp .t .l{display:flex;align-items:center;gap:7px;font:600 13.5px Inter,sans-serif;letter-spacing:.01em;color:${C.vio2}}
.gxp .t .l .hi{margin-left:auto;flex:none;width:19px;height:19px;border-radius:50%;border:1px solid rgba(176,124,240,.55);background:rgba(148,70,224,.14);color:${C.vio2};font:700 11px Georgia,serif;font-style:italic;display:inline-flex;align-items:center;justify-content:center;cursor:help;padding:0;transition:background .15s,color .15s,border-color .15s}
.gxp .t .l .hi:hover,.gxp .t .l .hi:focus-visible,.gxp .t .l .hi.on{background:${C.vio};border-color:${C.vio};color:#fff;outline:none}
.gxh{position:fixed;z-index:60;max-width:280px;padding:11px 13px;border-radius:12px;background:#1a1530;border:1px solid rgba(176,124,240,.5);box-shadow:0 14px 40px -10px rgba(0,0,0,.8),0 0 0 1px rgba(148,70,224,.15);color:#e8e8ec;font:400 13px/1.5 Inter,sans-serif;pointer-events:none;opacity:0;transform:translateY(4px);transition:opacity .12s,transform .12s}
.gxh.on{opacity:1;transform:none}
.gxh b{display:block;color:${C.vio2};font-weight:600;margin-bottom:3px}
.gxp .t .v{font:400 26px/1.2 Jost,Inter,sans-serif;margin-top:4px;white-space:nowrap;font-variant-numeric:tabular-nums}
.gxp .t .d{font-size:12px;color:${C.dim};margin-top:2px}
.gxp .t.up .v{color:${C.up}}.gxp .t.dn .v{color:${C.down}}.gxp .t.fl .v{color:${C.flip}}
.gxp .cd{border:1px solid rgba(148,70,224,.45);border-radius:16px;background:${C.panel};padding:18px;box-shadow:0 0 0 1px rgba(148,70,224,.12),0 14px 40px -20px rgba(148,70,224,.6)}
.gxp .in{margin:0 0 4px;max-width:820px;color:${C.text};font-size:15px;line-height:1.6;border-left:3px solid ${C.vio};padding:4px 0 4px 14px}
.gxp .in b{color:${C.vio2};font-weight:600}
.gxp .cd h3{font-size:17px;font-weight:600;margin:0;color:${C.vio2};display:flex;align-items:center;gap:8px;position:relative;z-index:4}
.gxp .cd h3 .hi{flex:none;width:21px;height:21px;border-radius:50%;border:1px solid rgba(176,124,240,.55);background:rgba(148,70,224,.14);color:${C.vio2};font:700 12px Georgia,serif;font-style:italic;display:inline-flex;align-items:center;justify-content:center;cursor:help;padding:0;transition:background .15s,color .15s,border-color .15s}
.gxp .cd h3 .hi:hover,.gxp .cd h3 .hi:focus-visible,.gxp .cd h3 .hi.on{background:${C.vio};border-color:${C.vio};color:#fff;outline:none}
.gxp .cd .c{color:${C.mute};font-size:14px;margin:4px 0 12px;max-width:85ch;line-height:1.5}
.gxp .lg{display:flex;flex-wrap:wrap;gap:6px 18px;font-size:12.5px;color:${C.mute};margin-bottom:8px}
.gxp .lg i{display:inline-block;width:10px;height:10px;border-radius:2px;margin-right:6px;vertical-align:-1px}
.gxp .lg i.ln{height:2px;width:14px;vertical-align:3px}
.gxp .ch{position:relative;width:100%}
.gxp .ch svg{display:block;width:100%;overflow:visible}
.gxp .tip{position:absolute;pointer-events:none;background:#171a24;border:1px solid ${C.line2};border-radius:8px;padding:8px 10px;font-size:12px;line-height:1.5;white-space:nowrap;z-index:5;box-shadow:0 10px 30px rgba(0,0,0,.5)}
.gxp .rd{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr));gap:14px;margin-top:10px}
.gxp .rd div{border-left:3px solid var(--v);padding:2px 0 2px 12px}
.gxp .rd b{display:block;font-weight:600;margin-bottom:2px;font-size:14px}
.gxp .rd p{margin:0;color:${C.mute};font-size:13.5px;line-height:1.5}
.gxp .ds{color:${C.mute};font-size:12.5px;line-height:1.6;margin:4px 0 0;font-style:italic;max-width:110ch}
.gxp .tw{position:relative;display:grid;gap:12px}
.gxp.lock .t .v,.gxp.lock .tk b,.gxp.lock .ch{filter:blur(8px);user-select:none;pointer-events:none}
.gxp .lk{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;z-index:3;padding:16px;background:radial-gradient(ellipse at center,rgba(13,15,21,.82),rgba(13,15,21,.25) 70%);border-radius:16px}
.gxp .lk>div{display:flex;flex-direction:column;align-items:center;gap:10px;text-align:center}
.gxp .lk b{font-size:15px;font-weight:600;display:flex;align-items:center;gap:8px}
.gxp .lk b svg{width:16px;height:16px;color:${C.vio2}}
.gxp .lk a,.gxp .bn a{display:inline-flex;align-items:center;gap:8px;background:${C.vio};color:#fff;font-weight:600;font-size:14px;padding:11px 18px;border-radius:10px;text-decoration:none;box-shadow:0 6px 22px rgba(148,70,224,.45);white-space:nowrap}
.gxp .lk a:hover,.gxp .bn a:hover{background:#a35bf0}
.gxp .bn{display:flex;align-items:center;justify-content:space-between;gap:12px 18px;flex-wrap:wrap;border:1px solid ${C.vio};border-radius:14px;padding:14px 18px;background:rgba(148,70,224,.12)}
.gxp .bn span{font-size:14.5px;display:flex;align-items:center;gap:10px}
.gxp .bn svg{width:18px;height:18px;color:${C.vio2};flex:none}
.gxp .lv{display:flex;align-items:center;gap:8px 14px;flex-wrap:wrap;font-size:13.5px}
.gxp .lv b{display:inline-flex;align-items:center;gap:7px;font:600 12px Inter,sans-serif;color:#7CFFA0;border:1px solid rgba(124,255,160,.35);background:rgba(124,255,160,.07);border-radius:999px;padding:4px 10px;white-space:nowrap}
.gxp .lv b i,.gxp .au{width:7px;height:7px;border-radius:50%;background:#7CFFA0;animation:gxpu 1.8s infinite;display:inline-block;flex:none}
.gxp .lv span{color:${C.mute}}
.gxp .au{margin-left:9px;vertical-align:1px}
@keyframes gxpu{0%{box-shadow:0 0 0 0 rgba(124,255,160,.55)}70%{box-shadow:0 0 0 7px rgba(124,255,160,0)}100%{box-shadow:0 0 0 0 rgba(124,255,160,0)}}
@media(prefers-reduced-motion:reduce){.gxp .lv b i,.gxp .au{animation:none}}
@media(max-width:560px){.gxp .tl{grid-template-columns:1fr 1fr;gap:10px}.gxp .t{padding:12px}.gxp .t .v{font-size:20px;white-space:normal}.gxp .t .d{display:none}.gxp .tk{font-size:15.5px}}`;
  const NS = 'http://www.w3.org/2000/svg';
  const E = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const S = (tag, at, text) => { const e = document.createElementNS(NS, tag); for (const k in at) e.setAttribute(k, at[k]); if (text != null) e.textContent = text; return e; };

  /* ---------- recalcul du 0DTE dans la journée ----------
     d.live = {S0, S, kc, kp, k:[strikes], ex:[{c:code, d:dte, F, T0 (années), x:expiration ms | null, oi:[[calls, puts] par strike]}], ivD, ivW (décimales), sm:[[strike, iv %]]}
     Le gamma de chaque strike est recalculé (Black-76) avec le vrai temps restant avant chaque expiration ; OI fixe (publiée une fois par jour). */
  const pdf = x => Math.exp(-x * x / 2) / Math.sqrt(2 * Math.PI);
  const g76 = (F, K, T, s) => { const v = s * Math.sqrt(T), d1 = (Math.log(F / K) + v * v / 2) / v; return pdf(d1) / (F * v); };
  const YR = 31557600000, TMIN = 10 / 525960;
  const ivFn = (sm, flat) => { const p = (sm || []).filter(q => q && q[0] > 0 && q[1] > 0).sort((a, b) => a[0] - b[0]); if (p.length < 3) return () => flat;
    return k => { if (k <= p[0][0]) return p[0][1] / 100; if (k >= p[p.length - 1][0]) return p[p.length - 1][1] / 100; let i = 1; while (p[i][0] < k) i++; const a = p[i - 1], b = p[i]; return (a[1] + (b[1] - a[1]) * (k - a[0]) / (b[0] - a[0])) / 100; }; };
  const tLeft = (e, now) => (e.x == null ? e.T0 : (e.x - now) / YR);
  function side(L, P, now, ivD, sm) {
    const iv = ivFn(sm, ivD); let c = 0, p = 0;
    L.ex.forEach(e => { const tl = tLeft(e, now); if (e.x != null && tl <= 0) return; const T = Math.max(tl, TMIN), Fp = e.F + (P - L.S0);
      e.oi.forEach((o, i) => { if (!o[0] && !o[1]) return; const k = L.k[i], s = e.d <= 1 ? iv(k) : L.ivW, gk = g76(Fp, k, T, s) * Fp * .01; c += o[0] * gk; p += o[1] * gk; }); });
    return [c, p];
  }
  /* upd (mise à jour 0DTE) = {S: prix lu sur la capture, ivD: vol. à la monnaie en %, sm: smile} : recale aussi le prix de référence et la fourchette du jour */
  function recalc(d, now, upd) {
    const L = d.live; if (!L || !L.ex || !L.kc && !L.kp) return d;
    const S = upd && upd.S > 0 ? upd.S : (L.S || L.S0), ivD = upd && upd.ivD > 0 ? upd.ivD / 100 : L.ivD, sm = upd && upd.sm && upd.sm.length >= 3 ? upd.sm : L.sm;
    const span = Math.max(.025, Math.min(.12, L.ivW * Math.sqrt(7 / 365) * 1.7)), lo = S * (1 - span), hi = S * (1 + span), N = 120, dec = d.dec || 0;
    const r = v => (v == null ? null : +v.toFixed(dec)), curve = [];
    for (let i = 0; i <= N; i++) { const P = lo + (hi - lo) * i / N, [c, p] = side(L, P, now, ivD, sm); curve.push([+P.toFixed(4), +(L.kc * c - L.kp * p).toFixed(1)]); }
    let flip = null, best = Infinity;
    for (let i = 0; i < N; i++) { const [x1, y1] = curve[i], [x2, y2] = curve[i + 1]; if ((y1 <= 0 && y2 > 0) || (y1 >= 0 && y2 < 0)) { const x = x1 + (0 - y1) * (x2 - x1) / (y2 - y1); if (Math.abs(x - S) < best) { best = Math.abs(x - S); flip = x; } } }
    const [c0, p0] = side(L, S, now, ivD, sm), gc = L.kc * c0, gp = L.kp * p0;
    const live = L.ex.filter(e => e.x == null || e.x > now), gone = L.ex.some(e => e.d <= 1 && e.x != null && e.x <= now);
    const out = {...d, curve, flip: r(flip), gexCall: Math.round(gc), gexPut: Math.round(gp), gexNet: Math.round(gc - gp), regime: gc - gp >= 0 ? 'pos' : 'neg',
      live: {...L, S, ivD, sm}, liveAt: now, liveGone: gone && !live.some(e => e.d <= 1)};
    if (upd) {
      const e0 = live.find(e => e.d <= 1) || live[0];
      if (e0) { const m = S * ivD * Math.sqrt(Math.max(tLeft(e0, now), TMIN)); out.dayLow = r(S - m); out.dayHigh = r(S + m); }
      out.ref = +S.toFixed(Math.max(dec, 1)); out.updAt = new Date(now).toISOString();
    }
    return out;
  }

  const LOCK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>';
  function render(root, d, lang, opt) {
    if (d && d.zk) return renderZk(root, d, lang, opt);
    const t = T[lang === 'en' ? 'en' : 'fr'];
    const locked = !!(opt && opt.locked), href = (opt && opt.href) || '#offres';
    const cta = (txt) => { const a = E('a', '', txt || t.lkB); a.href = href; return a; };
    const lockOver = (host) => { const o = E('div', 'lk'), i = E('div'), b = E('b'); b.innerHTML = LOCK; b.appendChild(document.createTextNode(t.lkT)); i.appendChild(b); i.appendChild(cta()); o.appendChild(i); host.appendChild(o); };
    if (!document.getElementById('gxp-css')) { const st = E('style'); st.id = 'gxp-css'; st.textContent = css; document.head.appendChild(st); }
    const loc = lang === 'en' ? 'en-US' : 'fr-FR', dec = d.dec || 0;
    const f = (v, dd) => (v == null || isNaN(v) ? '—' : Number(v).toLocaleString(loc, {minimumFractionDigits: dd == null ? dec : dd, maximumFractionDigits: dd == null ? dec : dd}));
    const fi = v => f(v == null ? v : Math.round(v) || 0, 0);
    root.textContent = '';
    if (root._ro) root._ro.disconnect();
    if (root._gxT) { clearTimeout(root._gxT); root._gxT = null; }
    if (d.live && !(opt && opt.static)) { const d0 = d; d = recalc(d0, Date.now());
      root._gxT = setTimeout(() => { if (root.isConnected) render(root, d0, lang, opt); }, 5 * 60000); }
    const w = E('div', 'gxp' + (locked ? ' lock' : '')); root.appendChild(w);
    const embed = !!(opt && opt.embed);   /* dans l'espace membre : titre, « En direct » et intro sont déjà affichés au-dessus */
    if (!embed) { const pi = E('p', 'in'); pi.innerHTML = t.intro; w.appendChild(pi); }

    if (locked) { const bn = E('div', 'bn'), sp = E('span'); sp.innerHTML = LOCK; sp.appendChild(document.createTextNode(t.lkS)); bn.appendChild(sp); bn.appendChild(cta()); w.appendChild(bn); }

    const hd = E('div', 'hd'); w.appendChild(hd);
    hd.appendChild(E('h2', '', d.label || d.asset || 'Gamma exposure'));
    const m = E('div', 'm'); hd.appendChild(m);
    if (d.postedAt) m.appendChild(E('span', '', t.upd.replace('{d}', new Date(d.postedAt).toLocaleDateString(loc, {day: 'numeric', month: 'long', year: 'numeric'}))));
    if (d.und && !locked) m.appendChild(E('span', '', t.und.replace('{u}', d.und)));
    if (d.near && d.near.length && !locked) m.appendChild(E('span', '', t.exps.replace('{e}', d.near.join(', ').replace(/ j\)/g, lang === 'en' ? ' d)' : ' j)'))));
    const hm = v => new Date(v).toLocaleTimeString(loc, {hour: '2-digit', minute: '2-digit'});
    const isLive = !!(d.liveAt && !locked);
    const au = () => { const x = E('span', 'au'); x.title = t.lvAT; x.setAttribute('aria-label', t.lvAT); return x; };
    if (isLive && embed) m.appendChild(E('span', '', d.liveGone ? t.livX : t.liv.replace('{h}', hm(d.liveAt))));
    if (isLive && !embed) { const lv = E('div', 'lv'), b = E('b'); b.appendChild(E('i')); b.appendChild(document.createTextNode(t.lvB)); lv.appendChild(b);
      lv.appendChild(E('span', '', d.liveGone ? t.livX : t.lvT.replace('{h}', hm(d.liveAt)))); lv.title = t.lvL; w.appendChild(lv); }

    const pos = d.regime !== 'neg';
    /* pas de Gamma flip : la courbe garde le même signe sur toute la zone -> on le dit, avec le prix où elle se rapproche le plus de zéro */
    const cv = Array.isArray(d.curve) && d.curve.length ? d.curve : null, noFlip = d.flip == null && !!cv && !locked;
    const zP = noFlip ? cv.reduce((a, q) => (Math.abs(q[1]) < Math.abs(a[1]) ? q : a))[0] : null;
    const tk = E('p', 'tk'); w.appendChild(tk);
    const parts = (noFlip ? (pos ? t.takeNoP : t.takeNoN) : pos ? t.take : t.takeNeg).split(/(\{[rfcpz]\})/);
    parts.forEach(p => {
      const map = {'{r}': [pos ? t.pos : t.neg, pos ? C.up : C.down], '{f}': [f(d.flip), C.flip], '{z}': [f(zP), C.flip], '{c}': [f(d.callWall), C.up], '{p}': [f(d.putWall), C.down]};
      if (map[p]) { const b = E('b', '', map[p][0]); b.style.color = map[p][1]; tk.appendChild(b); } else tk.appendChild(document.createTextNode(p));
    });

    /* bulle d'aide : survol de la souris (ordinateur) ou toucher (téléphone) sur le petit « i » de chaque case */
    const hb = E('div', 'gxh'); hb.setAttribute('role', 'tooltip'); w.appendChild(hb); let hOn = null;
    const hHide = () => { hb.classList.remove('on'); if (hOn) hOn.classList.remove('on'); hOn = null; };
    const hShow = (btn, title, txt) => { hb.textContent = ''; hb.appendChild(E('b', '', title)); hb.appendChild(document.createTextNode(txt)); hb.classList.add('on');
      if (hOn && hOn !== btn) hOn.classList.remove('on'); hOn = btn; btn.classList.add('on');
      const r = btn.getBoundingClientRect(), bw = Math.min(280, innerWidth - 20); hb.style.maxWidth = bw + 'px';
      const hw = hb.offsetWidth, hh = hb.offsetHeight; let x = r.right - hw, y = r.bottom + 8;
      if (x < 10) x = Math.max(10, r.left - 12); if (x + hw > innerWidth - 10) x = innerWidth - 10 - hw; if (y + hh > innerHeight - 10) y = r.top - hh - 8;
      hb.style.left = x + 'px'; hb.style.top = y + 'px'; };
    if (!root._gxHelp) { root._gxHelp = 1; document.addEventListener('click', e => { if (!e.target.closest || !e.target.closest('.hi')) { const b = document.querySelector('.gxh.on'); if (b) b.classList.remove('on'); document.querySelectorAll('.gxp .hi.on').forEach(x => x.classList.remove('on')); } }, true);
      window.addEventListener('scroll', () => { const b = document.querySelector('.gxh.on'); if (b) b.classList.remove('on'); document.querySelectorAll('.gxp .hi.on').forEach(x => x.classList.remove('on')); }, {passive: true}); }
    const hIco = (title, hk) => { const hi = E('button', 'hi', 'i'); hi.type = 'button'; hi.setAttribute('aria-label', t.hpL);
      hi.addEventListener('mouseenter', () => hShow(hi, title, t.hp[hk])); hi.addEventListener('mouseleave', hHide); hi.addEventListener('focus', () => hShow(hi, title, t.hp[hk])); hi.addEventListener('blur', hHide);
      hi.addEventListener('click', e => { e.preventDefault(); if (hOn === hi && hb.classList.contains('on')) hHide(); else hShow(hi, title, t.hp[hk]); }); return hi; };
    const tile = (grid, l, v, dsc, cls, auto, hk) => { const x = E('div', 't' + (cls ? ' ' + cls : '')); const lb = E('div', 'l', l); if (auto && isLive) lb.appendChild(au());
      if (hk && t.hp && t.hp[hk]) { const hi = E('button', 'hi', 'i'); hi.type = 'button'; hi.setAttribute('aria-label', t.hpL);
        hi.addEventListener('mouseenter', () => hShow(hi, l, t.hp[hk])); hi.addEventListener('mouseleave', hHide); hi.addEventListener('focus', () => hShow(hi, l, t.hp[hk])); hi.addEventListener('blur', hHide);
        hi.addEventListener('click', e => { e.preventDefault(); if (hOn === hi && hb.classList.contains('on')) hHide(); else hShow(hi, l, t.hp[hk]); }); lb.appendChild(hi); }
      x.appendChild(lb); x.appendChild(E('div', 'v', v)); x.appendChild(E('div', 'd', dsc)); grid.appendChild(x); return x; };
    const tw = E('div', 'tw'); w.appendChild(tw);
    const g1 = E('div', 'tl'); tw.appendChild(g1);
    const rAt = d.updAt || d.postedAt, rD = rAt ? new Date(rAt) : null, today = rD && rD.toDateString() === new Date().toDateString();
    const rTxt = !rD || isNaN(rD) ? t.refD : (today ? t.refU : t.refUD).replace('{h}', rD.toLocaleTimeString(loc, {hour: '2-digit', minute: '2-digit'})).replace('{d}', rD.toLocaleDateString(loc, {day: 'numeric', month: 'short'}));
    tile(g1, t.ref, f(d.ref, Math.max(dec, 1)), rTxt, '', 0, 'ref');
    tile(g1, t.reg, pos ? t.Pos : t.Neg, t.regD, pos ? 'up' : 'dn', 1, 'reg');
    tile(g1, t.flip, noFlip ? t.flipNo : f(d.flip), noFlip ? (pos ? t.flipNoP : t.flipNoN).replace('{z}', f(zP)) : d.flip == null ? t.flipNone : t.flipD, 'fl', 1, 'flip');
    tile(g1, t.cw, f(d.callWall), t.cwD, 'up', 0, 'cw');
    tile(g1, t.pw, f(d.putWall), t.pwD, 'dn', 0, 'pw');
    if (d.putWall2 != null) tile(g1, t.pw2, f(d.putWall2), t.pw2D, 'dn', 0, 'pw2');
    const g2 = E('div', 'tl'); tw.appendChild(g2);
    tile(g2, t.net, fi(d.gexNet), t.netD, d.gexNet >= 0 ? 'up' : 'dn', 1, 'net');
    tile(g2, t.gc, fi(d.gexCall), t.gcD, 'up', 1, 'gc');
    tile(g2, t.gp, fi(d.gexPut), t.gpD, 'dn', 1, 'gp');
    tile(g2, t.emD, f(d.dayLow) + ' – ' + f(d.dayHigh), t.emDD, '', 0, 'emD');
    if (d.weekLow != null) tile(g2, t.emW.replace('{n}', d.weekDte), f(d.weekLow) + ' – ' + f(d.weekHigh), t.emWD.replace('{c}', d.weekCode || ''), '', 0, 'emW');

    // échelle des niveaux
    const c1 = E('section', 'cd'); w.appendChild(c1);
    { const h = E('h3', '', t.lad); h.appendChild(hIco(t.lad, 'lad')); c1.appendChild(h); } c1.appendChild(E('p', 'c', t.ladC));
    const lg = E('div', 'lg'); c1.appendChild(lg);
    [[C.up, t.calls], [C.down, t.puts], [C.text, t.price, 1], [C.flip, t.flip, 1], ['rgba(148,70,224,.35)', t.em.replace('{n}', d.weekDte || 7)]].forEach(([col, lab, ln]) => {
      const s = E('span'); const i = E('i', ln ? 'ln' : ''); i.style.background = col; s.appendChild(i); s.appendChild(document.createTextNode(lab)); lg.appendChild(s);
    });
    const ch1 = E('div', 'ch'); c1.appendChild(ch1);
    if (locked) { c1.style.position = 'relative'; lockOver(c1); }
    // courbe
    const c2 = E('section', 'cd'); w.appendChild(c2);
    { const h = E('h3', '', t.cur); if (isLive) h.appendChild(au()); h.appendChild(hIco(t.cur, 'cur')); c2.appendChild(h); } c2.appendChild(E('p', 'c', t.curC));
    const ch2 = E('div', 'ch'); c2.appendChild(ch2);
    if (locked) { c2.style.position = 'relative'; lockOver(c2); }
    /* la mention légale est affichée en bas de la page par le site */
    if (opt && opt.disc) w.appendChild(E('p', 'ds', t.disc));

    const tipOf = el => { let x = el.querySelector('.tip'); if (!x) { x = E('div', 'tip'); x.hidden = true; el.appendChild(x); } return x; };
    const showTip = (el, x, px, py, lines) => {
      x.textContent = ''; lines.forEach((l, i) => { const r = E('div'); if (i === 0) { const b = E('b', '', l); r.appendChild(b); } else r.textContent = l; x.appendChild(r); });
      x.hidden = false; const W = el.clientWidth, tw = x.offsetWidth; x.style.left = Math.max(0, Math.min(W - tw, px + 14)) + 'px'; x.style.top = Math.max(0, py - 10) + 'px';
    };

    function drawLadder() {
      const el = ch1; const W = el.clientWidth; if (!W) return;
      el.textContent = '';
      const levels = [d.ref, d.flip, d.callWall, d.putWall, d.putWall2, d.dayLow, d.dayHigh].filter(v => v != null);
      const wl = d.weekLow != null ? d.weekLow : d.ref * .97, wh = d.weekHigh != null ? d.weekHigh : d.ref * 1.03;
      let lo = Math.min(...levels, wl), hi = Math.max(...levels, wh);
      const pad = (hi - lo) * .06; lo -= pad; hi += pad;
      const rows = d.profile.filter(r => r[0] >= lo && r[0] <= hi);
      const step = rows.length > 1 ? Math.min(...rows.slice(1).map((r, i) => r[0] - rows[i][0])) : 1;
      const narrow = W < 560;
      const nRows = Math.max(1, Math.round((hi - lo) / step));
      const rowH = Math.max(3, Math.min(14, 640 / nRows));
      const mg = {t: 18, r: narrow ? 84 : 120, b: 10, l: narrow ? 46 : 58};
      const H = Math.max(360, nRows * rowH + mg.t + mg.b);
      const svg = S('svg', {viewBox: `0 0 ${W} ${H}`, height: H, role: 'img', 'aria-label': t.lad}); el.appendChild(svg);
      const y = v => mg.t + (hi - v) / (hi - lo) * (H - mg.t - mg.b);
      const cx = mg.l + (W - mg.l - mg.r) * .45;
      const mx = Math.max(1, ...rows.map(r => Math.max(r[1], r[2])));
      const xs = v => v / mx * Math.min(cx - mg.l, W - mg.r - cx);
      const band = (a, b, op) => svg.appendChild(S('rect', {x: mg.l, width: W - mg.l - mg.r, y: y(Math.min(hi, b)), height: Math.max(0, y(Math.max(lo, a)) - y(Math.min(hi, b))), fill: C.vio, 'fill-opacity': op}));
      if (d.weekLow != null) band(d.weekLow, d.weekHigh, .08);
      band(d.dayLow, d.dayHigh, .16);
      // graduations
      const nice = (() => { const raw = (hi - lo) / 8, p = Math.pow(10, Math.floor(Math.log10(raw))); return [1, 2, 2.5, 5, 10].map(k => k * p).find(k => k >= raw); })();
      for (let v = Math.ceil(lo / nice) * nice; v <= hi; v += nice) {
        svg.appendChild(S('line', {x1: mg.l, x2: W - mg.r, y1: y(v), y2: y(v), stroke: C.line}));
        svg.appendChild(S('text', {x: mg.l - 8, y: y(v) + 4, 'text-anchor': 'end', fill: C.mute, 'font-size': 11, 'font-family': 'Inter'}, f(v)));
      }
      svg.appendChild(S('line', {x1: cx, x2: cx, y1: mg.t, y2: H - mg.b, stroke: C.line2}));
      const bh = Math.max(1.5, rowH * .72);
      rows.forEach(r => {
        if (r[1]) svg.appendChild(S('rect', {x: cx, y: y(r[0]) - bh / 2, width: xs(r[1]), height: bh, rx: 1.5, fill: C.up}));
        if (r[2]) svg.appendChild(S('rect', {x: cx - xs(r[2]), y: y(r[0]) - bh / 2, width: xs(r[2]), height: bh, rx: 1.5, fill: C.down}));
      });
      const lines = [[d.callWall, t.cw + ' ' + f(d.callWall), C.up, '6 3'], [d.putWall, t.pw + ' ' + f(d.putWall), C.down, '6 3'],
        [d.ref, t.price + ' ' + f(d.ref, Math.max(dec, 1)), C.text, null], [d.flip, 'Flip ' + f(d.flip), C.flip, null]];
      if (d.putWall2 != null) lines.push([d.putWall2, t.pw + ' 2 ' + f(d.putWall2), C.down, '3 3']);
      let last = -99;
      lines.filter(l => l[0] != null).sort((a, b) => b[0] - a[0]).forEach(([v, lab, col, da]) => {
        const yy = y(v);
        const ln = S('line', {x1: mg.l, x2: W - mg.r + 4, y1: yy, y2: yy, stroke: col, 'stroke-width': da ? 1.3 : 2}); if (da) ln.setAttribute('stroke-dasharray', da); svg.appendChild(ln);
        const ty = Math.max(yy + 4, last + 14); last = ty;
        svg.appendChild(S('text', {x: W - mg.r + 8, y: ty, fill: col, 'font-size': narrow ? 10.5 : 11.5, 'font-weight': 600, 'font-family': 'Inter'}, lab));
      });
      svg.appendChild(S('text', {x: cx + 6, y: mg.t - 5, fill: C.mute, 'font-size': 11, 'font-family': 'Inter'}, t.calls + ' →'));
      svg.appendChild(S('text', {x: cx - 6, y: mg.t - 5, 'text-anchor': 'end', fill: C.mute, 'font-size': 11, 'font-family': 'Inter'}, '← ' + t.puts));
      const tip = tipOf(el);
      const hit = S('rect', {x: mg.l, y: mg.t, width: W - mg.l - mg.r, height: H - mg.t - mg.b, fill: 'transparent'}); svg.appendChild(hit);
      hit.addEventListener('mousemove', ev => {
        const b = el.getBoundingClientRect(), py = ev.clientY - b.top, v = hi - (py - mg.t) / (H - mg.t - mg.b) * (hi - lo);
        const r = rows.reduce((a, x) => (Math.abs(x[0] - v) < Math.abs(a[0] - v) ? x : a), rows[0]); if (!r) return;
        showTip(el, tip, ev.clientX - b.left, py, [t.strike + ' ' + f(r[0]), t.gCall + ' : ' + fi(r[1]), t.gPut + ' : ' + fi(r[2]), t.gNet + ' : ' + fi(r[1] - r[2]), t.oi + ' : ' + fi(r[3]) + ' / ' + fi(r[4])]);
      });
      hit.addEventListener('mouseleave', () => { tip.hidden = true; });
    }

    function drawCurve() {
      const el = ch2; const W = el.clientWidth; if (!W) return;
      el.textContent = '';
      const pts = d.curve, H = 300, mg = {t: 22, r: 14, b: 28, l: 54};
      const x0 = pts[0][0], x1 = pts[pts.length - 1][0];
      let y0 = Math.min(0, ...pts.map(p => p[1])), y1 = Math.max(0, ...pts.map(p => p[1])); const py = (y1 - y0) * .08; y0 -= py; y1 += py;
      const X = v => mg.l + (v - x0) / (x1 - x0) * (W - mg.l - mg.r), Y = v => mg.t + (y1 - v) / (y1 - y0) * (H - mg.t - mg.b);
      const svg = S('svg', {viewBox: `0 0 ${W} ${H}`, height: H, role: 'img', 'aria-label': t.cur}); el.appendChild(svg);
      const nice = r => { const p = Math.pow(10, Math.floor(Math.log10(r))); return [1, 2, 2.5, 5, 10].map(k => k * p).find(k => k >= r); };
      const sy = nice((y1 - y0) / 5); for (let v = Math.ceil(y0 / sy) * sy; v <= y1; v += sy) { svg.appendChild(S('line', {x1: mg.l, x2: W - mg.r, y1: Y(v), y2: Y(v), stroke: C.line})); svg.appendChild(S('text', {x: mg.l - 8, y: Y(v) + 4, 'text-anchor': 'end', fill: C.mute, 'font-size': 11, 'font-family': 'Inter'}, fi(v))); }
      const sx = nice((x1 - x0) / Math.max(3, Math.floor(W / 110))); for (let v = Math.ceil(x0 / sx) * sx; v <= x1; v += sx) svg.appendChild(S('text', {x: X(v), y: H - 8, 'text-anchor': 'middle', fill: C.mute, 'font-size': 11, 'font-family': 'Inter'}, f(v)));
      const area = sgn => 'M' + X(x0) + ',' + Y(0) + pts.map(p => 'L' + X(p[0]).toFixed(1) + ',' + Y(sgn > 0 ? Math.max(0, p[1]) : Math.min(0, p[1])).toFixed(1)).join('') + 'L' + X(x1) + ',' + Y(0) + 'Z';
      svg.appendChild(S('path', {d: area(1), fill: C.up, 'fill-opacity': .16}));
      svg.appendChild(S('path', {d: area(-1), fill: C.down, 'fill-opacity': .16}));
      svg.appendChild(S('line', {x1: mg.l, x2: W - mg.r, y1: Y(0), y2: Y(0), stroke: C.mute, 'stroke-opacity': .6}));
      svg.appendChild(S('path', {d: 'M' + pts.map(p => X(p[0]).toFixed(1) + ',' + Y(p[1]).toFixed(1)).join('L'), fill: 'none', stroke: C.vio2, 'stroke-width': 2.2}));
      const mark = (v, lab, col, right) => { if (v == null || v < x0 || v > x1) return; svg.appendChild(S('line', {x1: X(v), x2: X(v), y1: mg.t, y2: H - mg.b, stroke: col, 'stroke-dasharray': '4 3'})); svg.appendChild(S('text', {x: X(v) + (right ? 5 : -5), y: mg.t - 6, 'text-anchor': right ? 'start' : 'end', fill: col, 'font-size': 11.5, 'font-weight': 600, 'font-family': 'Inter'}, lab)); };
      /* étiquettes « Prix » et « Flip » : chacune du côté extérieur de sa ligne, pour ne jamais se chevaucher */
      { const ms = [[d.flip, 'Flip ' + f(d.flip), C.flip], [d.ref, t.price + ' ' + f(d.ref, Math.max(dec, 1)), C.text]].filter(m => m[0] != null && m[0] >= x0 && m[0] <= x1).sort((a, b) => a[0] - b[0]);
        const tw = s => s.length * 6.6 + 6;
        ms.forEach((m, i) => { let right = ms.length < 2 ? m[1].startsWith('Flip') ? false : true : i === 1;
          if (right && X(m[0]) + tw(m[1]) > W) right = false; if (!right && X(m[0]) - tw(m[1]) < 0) right = true; m.push(right); });
        if (ms.length === 2 && ms[0][3] === ms[1][3]) { const a = ms[0], b = ms[1]; const ea = a[3] ? X(a[0]) + tw(a[1]) : X(a[0]), sb = b[3] ? X(b[0]) : X(b[0]) - tw(b[1]); if (ea > sb) a.push(true); }
        ms.forEach(m => { if (m[4]) { svg.appendChild(S('line', {x1: X(m[0]), x2: X(m[0]), y1: mg.t, y2: H - mg.b, stroke: m[2], 'stroke-dasharray': '4 3'})); svg.appendChild(S('text', {x: X(m[0]) + (m[3] ? 5 : -5), y: mg.t + 12, 'text-anchor': m[3] ? 'start' : 'end', fill: m[2], 'font-size': 11, 'font-weight': 600, 'font-family': 'Inter'}, m[1])); }
          else mark(m[0], m[1], m[2], m[3]); }); }
      svg.appendChild(S('text', {x: W - mg.r - 4, y: Y(0) - 7, 'text-anchor': 'end', fill: C.up, 'font-size': 11, 'font-family': 'Inter'}, t.damp));
      svg.appendChild(S('text', {x: mg.l + 6, y: Y(0) + 16, fill: C.down, 'font-size': 11, 'font-family': 'Inter'}, t.ampl));
      const dot = S('circle', {r: 4, fill: C.vio2, style: 'display:none'}); svg.appendChild(dot);
      const tip = tipOf(el);
      const hit = S('rect', {x: mg.l, y: mg.t, width: W - mg.l - mg.r, height: H - mg.t - mg.b, fill: 'transparent'}); svg.appendChild(hit);
      hit.addEventListener('mousemove', ev => {
        const b = el.getBoundingClientRect(), px = ev.clientX - b.left, v = x0 + (px - mg.l) / (W - mg.l - mg.r) * (x1 - x0);
        const p = pts.reduce((a, q) => (Math.abs(q[0] - v) < Math.abs(a[0] - v) ? q : a), pts[0]);
        dot.setAttribute('cx', X(p[0])); dot.setAttribute('cy', Y(p[1])); dot.style.display = '';
        showTip(el, tip, px, ev.clientY - b.top, [t.price + ' ' + f(p[0]), t.gNet + ' : ' + fi(p[1]), p[1] >= 0 ? t.damp : t.ampl]);
      });
      hit.addEventListener('mouseleave', () => { tip.hidden = true; dot.style.display = 'none'; });
    }
    let lastW = 0;
    const redraw = () => { const W = w.clientWidth; if (W && W !== lastW) { lastW = W; drawLadder(); drawCurve(); } };
    if (typeof ResizeObserver !== 'undefined') { root._ro = new ResizeObserver(redraw); root._ro.observe(w); }
    requestAnimationFrame(redraw);
  }
  /* ---------- Zones clés : analyse personnelle rédigée dans la tour (d.zk) ----------
     d.zk = {reg:'acc'|'amo'|'neu', flip:[a,b], res:[a,b], sup:[a,b], sup2:[a,b], amp:[a,b], unit, com, who, conf:'none'|'may', at:ISO} */
  const ZT = {
    fr: {at: 'Analyse rédigée le {d} à {h} (heure de Paris)', reg: 'Lecture du régime', regD: 'comportement probable du marché selon notre lecture',
      flipNo: 'Aucune pour l’instant', acc: 'Plutôt accélérateur', amo: 'Plutôt amortisseur', neu: 'Plutôt neutre',
      flip: 'Zone de bascule', flipD: 'zone où le comportement pourrait changer', res: 'Résistance possible', resD: 'zone où le prix pourrait ralentir',
      sup: 'Soutien possible', supD: 'zone où le prix pourrait ralentir à la baisse', sup2: 'Soutien secondaire', sup2D: 'si le premier soutien cède',
      amp: 'Amplitude envisagée', ampD: 'variation jugée plausible sur la séance', ampV: '≈ {a} à {b} {u}', pts: 'points', pips: 'pips',
      by: 'Revu et validé par {w}, analyste Pleroma · analyse non personnalisée', byNo: 'Analyse non personnalisée',
      hp: {reg: 'Notre lecture de la façon dont le marché pourrait réagir pendant la séance : plutôt en accélérant les mouvements, ou plutôt en les freinant.', flip: 'La zone autour de laquelle, selon notre lecture, le comportement du marché pourrait changer.', res: 'Une zone où le prix pourrait ralentir ou marquer une pause à la hausse. Ce n’est qu’un repère.', sup: 'Une zone où le prix pourrait ralentir ou marquer une pause à la baisse. Ce n’est qu’un repère.', sup2: 'La zone suivante à surveiller si le premier soutien ne tient pas.', amp: 'L’ordre de grandeur de variation jugé plausible sur la séance. Le prix peut en sortir.'},
      hpL: 'Que signifie cette case ?',
      warnT: 'À lire avant d’utiliser cette analyse.', warn: 'Analyse à caractère purement informatif, établie par un modèle propriétaire à partir de données de positionnement institutionnel, puis revue et ajustée par son auteur. Elle exprime une lecture à la date et à l’heure indiquées, peut être erronée et peut devenir obsolète à tout moment. Les zones sont approximatives. Elle ne constitue ni un conseil en investissement, ni une recommandation personnalisée, ni une incitation à acheter ou à vendre un instrument financier ; elle ne tient pas compte de votre situation. Le trading de contrats à terme et de produits à effet de levier comporte un risque élevé de perte, pouvant dépasser le capital investi.',
      confT: 'Conflits d’intérêts :', confN: 'l’auteur ne détient pas de position sur l’instrument mentionné au moment de la rédaction.', confM: 'l’auteur peut détenir une position sur l’instrument mentionné au moment de la rédaction.', confE: 'Chacun reste seul responsable de ses décisions.',
      lkT: 'Analyse réservée à l’offre Elite', lkB: 'Débloquer avec Elite', lkS: 'Les zones et le commentaire de cette analyse sont réservés aux abonnés Elite.'},
    en: {at: 'Analysis written on {d} at {h} (Paris time)', reg: 'Regime reading', regD: 'likely market behaviour according to our reading',
      flipNo: 'None for now', acc: 'Rather accelerating', amo: 'Rather dampening', neu: 'Rather neutral',
      flip: 'Pivot zone', flipD: 'zone where behaviour could change', res: 'Possible resistance', resD: 'zone where price could slow down',
      sup: 'Possible support', supD: 'zone where price could slow its fall', sup2: 'Secondary support', sup2D: 'if the first support gives way',
      amp: 'Expected range', ampD: 'move considered plausible for the session', ampV: '≈ {a} to {b} {u}', pts: 'points', pips: 'pips',
      by: 'Reviewed and approved by {w}, Pleroma analyst · non-personalised analysis', byNo: 'Non-personalised analysis',
      hp: {reg: 'Our reading of how the market could behave during the session: rather accelerating moves, or rather slowing them down.', flip: 'The zone around which, in our reading, market behaviour could change.', res: 'A zone where price could slow down or pause on the way up. It is only a reference.', sup: 'A zone where price could slow down or pause on the way down. It is only a reference.', sup2: 'The next zone to watch if the first support does not hold.', amp: 'The order of magnitude of move considered plausible for the session. Price can go beyond it.'},
      hpL: 'What does this box mean?',
      warnT: 'Read before using this analysis.', warn: 'Analysis for information purposes only, produced by a proprietary model from institutional positioning data, then reviewed and adjusted by its author. It expresses a reading at the date and time shown, may be wrong and may become outdated at any time. Zones are approximate. It is neither investment advice, nor a personalised recommendation, nor an invitation to buy or sell any financial instrument; it does not take your situation into account. Trading futures and leveraged products carries a high risk of loss, which may exceed the capital invested.',
      confT: 'Conflicts of interest:', confN: 'the author holds no position in the instrument mentioned at the time of writing.', confM: 'the author may hold a position in the instrument mentioned at the time of writing.', confE: 'Everyone remains solely responsible for their decisions.',
      lkT: 'Analysis reserved for the Elite plan', lkB: 'Unlock with Elite', lkS: 'The zones and comment of this analysis are reserved for Elite subscribers.'}
  };
  const zcss = `
.gxp .zk{border:1px solid rgba(148,70,224,.45);border-radius:18px;background:${C.panel};padding:22px;display:grid;gap:18px;box-shadow:0 0 0 1px rgba(148,70,224,.12),0 18px 50px -24px rgba(148,70,224,.7)}
.gxp .zk .zh{display:flex;align-items:baseline;justify-content:space-between;gap:6px 16px;flex-wrap:wrap}
.gxp .zk .zh h2{font:300 clamp(26px,3.2vw,34px)/1.1 Jost,Inter,sans-serif;margin:0}
.gxp .zk .zh span{color:${C.mute};font-size:12.5px}
.gxp .zk .zc{margin:0;font-size:16px;line-height:1.65;white-space:pre-line;border:0;background:none;padding:0;box-shadow:none}
.gxp .zk .zc b{font-weight:600}
.gxp .zk .tl{grid-template-columns:repeat(3,minmax(0,1fr))}
.gxp .zk .t .v{font-size:24px}
.gxp .zk .t.wh .v{color:${C.text}}
.gxp .zk .zs{border-top:1px solid ${C.line2};padding-top:14px;color:${C.mute};font-size:13px}
.gxp .zk .zs b{color:${C.text};font-weight:600}
.gxp .zk .zw{border:1px solid ${C.line2};border-radius:12px;background:#0f1118;padding:14px 16px;color:#b9bbc6;font-size:12.5px;line-height:1.6}
.gxp .zk .zw b{color:${C.text}}
.gxp.lock .zk .t .v,.gxp.lock .zk .zc{filter:blur(8px);user-select:none;pointer-events:none}
@media(max-width:760px){.gxp .zk{padding:16px}.gxp .zk .tl{grid-template-columns:1fr 1fr}.gxp .zk .t .v{font-size:19px;white-space:normal}.gxp .zk .t .d{display:block;font-size:11.5px}.gxp .zk .zc{font-size:15px}}
@media(max-width:380px){.gxp .zk .tl{grid-template-columns:1fr}}`;
  function renderZk(root, d, lang, opt) {
    const en = lang === 'en', t = ZT[en ? 'en' : 'fr'], z = d.zk || {}, locked = !!(opt && opt.locked), href = (opt && opt.href) || '#offres';
    if (!document.getElementById('gxp-css')) { const st = E('style'); st.id = 'gxp-css'; st.textContent = css; document.head.appendChild(st); }
    if (!document.getElementById('gxz-css')) { const st = E('style'); st.id = 'gxz-css'; st.textContent = zcss; document.head.appendChild(st); }
    if (root._ro) root._ro.disconnect(); if (root._gxT) { clearTimeout(root._gxT); root._gxT = null; }
    root.textContent = '';
    const loc = en ? 'en-US' : 'fr-FR', dec = d.dec || 0;
    const nf = v => (v == null || v === '' || isNaN(v) ? '—' : Number(v).toLocaleString(loc, {minimumFractionDigits: dec, maximumFractionDigits: dec}));
    const rg = a => (Array.isArray(a) && a[0] != null && a[0] !== '' ? nf(a[0]) + (a[1] != null && a[1] !== '' && +a[1] !== +a[0] ? ' – ' + nf(a[1]) : '') : '—');
    const w = E('div', 'gxp' + (locked ? ' lock' : '')); root.appendChild(w);
    if (locked) { const bn = E('div', 'bn'), sp = E('span'); sp.innerHTML = LOCK; sp.appendChild(document.createTextNode(t.lkS)); bn.appendChild(sp); const a = E('a', '', t.lkB); a.href = href; bn.appendChild(a); w.appendChild(bn); }
    const c = E('div', 'zk'); w.appendChild(c);
    const zh = E('div', 'zh'); c.appendChild(zh); zh.appendChild(E('h2', '', d.label || d.asset || ''));
    const at = z.at || d.postedAt;
    if (at) { const dt = new Date(at), o = {timeZone: 'Europe/Paris'};
      zh.appendChild(E('span', '', t.at.replace('{d}', dt.toLocaleDateString(loc, {...o, weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'})).replace('{h}', dt.toLocaleTimeString(loc, {...o, hour: '2-digit', minute: '2-digit'}).replace(':', en ? ':' : ' h ')))); }
    /* commentaire : **gras**, et les zones citées prennent la couleur de leur case */
    const col = {flip: C.flip, res: C.up, sup: C.down, sup2: C.down}, zones = [];
    ['flip', 'res', 'sup', 'sup2'].forEach(k => { const a = z[k]; if (Array.isArray(a) && a[0] !== '' && a[0] != null) zones.push([+a[0], +(a[1] === '' || a[1] == null ? a[0] : a[1]), col[k]]); });
    const num = s => +String(s).replace(/[\s\u00a0\u202f]/g, '').replace(',', '.');
    const zc = E('p', 'zc'); c.appendChild(zc);
    String(z.com || '').split(/(\*\*[^*]+\*\*)/).forEach(part => {
      if (/^\*\*[^*]+\*\*$/.test(part)) { zc.appendChild(E('b', '', part.slice(2, -2))); return; }
      const re = /\d[\d\s\u00a0\u202f]*(?:[.,]\d+)?(?:\s*[–-]\s*\d[\d\s\u00a0\u202f]*(?:[.,]\d+)?)?/g; let last = 0, m;
      while ((m = re.exec(part))) { const txt = m[0].replace(/\s+$/, ''), ends = txt.split(/\s*[–-]\s*/).map(num); const a = ends[0], b = ends.length > 1 ? ends[1] : a;
        const hit = zones.find(q => Math.abs(q[0] - a) < 1e-9 && Math.abs(q[1] - b) < 1e-9 || ends.length === 1 && (Math.abs(q[0] - a) < 1e-9 || Math.abs(q[1] - a) < 1e-9));
        if (!hit) continue; zc.appendChild(document.createTextNode(part.slice(last, m.index))); const s = E('b', '', txt); s.style.color = hit[2]; zc.appendChild(s); last = m.index + txt.length; }
      zc.appendChild(document.createTextNode(part.slice(last)));
    });
    /* bulles d'aide */
    const hb = E('div', 'gxh'); hb.setAttribute('role', 'tooltip'); w.appendChild(hb); let hOn = null;
    const hHide = () => { hb.classList.remove('on'); if (hOn) hOn.classList.remove('on'); hOn = null; };
    const hShow = (btn, title, txt) => { hb.textContent = ''; hb.appendChild(E('b', '', title)); hb.appendChild(document.createTextNode(txt)); hb.classList.add('on');
      if (hOn && hOn !== btn) hOn.classList.remove('on'); hOn = btn; btn.classList.add('on');
      const r = btn.getBoundingClientRect(), bw = Math.min(280, innerWidth - 20); hb.style.maxWidth = bw + 'px';
      const hw = hb.offsetWidth, hh = hb.offsetHeight; let x = r.right - hw, y = r.bottom + 8;
      if (x < 10) x = Math.max(10, r.left - 12); if (x + hw > innerWidth - 10) x = innerWidth - 10 - hw; if (y + hh > innerHeight - 10) y = r.top - hh - 8;
      hb.style.left = x + 'px'; hb.style.top = y + 'px'; };
    if (!root._gxHelp) { root._gxHelp = 1; document.addEventListener('click', e => { if (!e.target.closest || !e.target.closest('.hi')) { const b = document.querySelector('.gxh.on'); if (b) b.classList.remove('on'); document.querySelectorAll('.gxp .hi.on').forEach(x => x.classList.remove('on')); } }, true);
      window.addEventListener('scroll', () => { const b = document.querySelector('.gxh.on'); if (b) b.classList.remove('on'); document.querySelectorAll('.gxp .hi.on').forEach(x => x.classList.remove('on')); }, {passive: true}); }
    const g = E('div', 'tl'); c.appendChild(g);
    const tile = (k, l, v, dsc, cls) => { const x = E('div', 't' + (cls ? ' ' + cls : '')), lb = E('div', 'l', l), hi = E('button', 'hi', 'i'); hi.type = 'button'; hi.setAttribute('aria-label', t.hpL);
      hi.addEventListener('mouseenter', () => hShow(hi, l, t.hp[k])); hi.addEventListener('mouseleave', hHide); hi.addEventListener('focus', () => hShow(hi, l, t.hp[k])); hi.addEventListener('blur', hHide);
      hi.addEventListener('click', e => { e.preventDefault(); if (hOn === hi && hb.classList.contains('on')) hHide(); else hShow(hi, l, t.hp[k]); }); lb.appendChild(hi);
      x.appendChild(lb); x.appendChild(E('div', 'v', v)); x.appendChild(E('div', 'd', dsc)); g.appendChild(x); };
    const reg = z.reg === 'amo' ? 'amo' : z.reg === 'neu' ? 'neu' : 'acc';
    tile('reg', t.reg, t[reg], t.regD, reg === 'acc' ? 'dn' : reg === 'amo' ? 'up' : 'wh');
    tile('flip', t.flip, rg(z.flip) === '—' ? t.flipNo : rg(z.flip), t.flipD, 'fl');
    tile('res', t.res, rg(z.res), t.resD, 'up');
    tile('sup', t.sup, rg(z.sup), t.supD, 'dn');
    tile('sup2', t.sup2, rg(z.sup2), t.sup2D, 'dn');
    const am = Array.isArray(z.amp) ? z.amp : [], u = t[z.unit === 'pips' ? 'pips' : 'pts'];
    tile('amp', t.amp, am[0] != null && am[0] !== '' ? (am[1] != null && am[1] !== '' && +am[1] !== +am[0] ? t.ampV.replace('{a}', am[0]).replace('{b}', am[1]).replace('{u}', u) : '≈ ' + am[0] + ' ' + u) : '—', t.ampD, 'wh');
    const zs = E('div', 'zs'); c.appendChild(zs);
    zs.appendChild(document.createTextNode('✍ '));
    if (z.who) { const parts = t.by.split('{w}'); zs.appendChild(document.createTextNode(parts[0])); zs.appendChild(E('b', '', z.who)); zs.appendChild(document.createTextNode(parts[1])); }
    else zs.appendChild(document.createTextNode(t.byNo));
    const zw = E('div', 'zw'); c.appendChild(zw);
    zw.appendChild(E('b', '', t.warnT)); zw.appendChild(document.createTextNode(' ' + t.warn + ' '));
    zw.appendChild(E('b', '', t.confT)); zw.appendChild(document.createTextNode(' ' + (z.conf === 'may' ? t.confM : t.confN) + ' ' + t.confE));
    return w;
  }

  return {render, recalc, side, renderZk};
})();
