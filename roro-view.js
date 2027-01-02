/* Pleroma : affichage du RORO Index (score actuel + courbe).
   PleromaRoro.render(conteneur, points, 'fr' | 'en', {range, onRange})
   points = [{ts, score, score_w}] triés par date. */
window.PleromaRoro = (() => {
  const T = {
    fr: {now: 'RORO Index du jour', upd: 'Dernière mise à jour : {d}', curve: 'Historique', wk: 'RORO Index', live: 'Mis à jour du lundi au vendredi, vers 17 h 30',
      eu: 'Euphorie', on: 'Risk-on', lon: 'Léger risk-on', neu: 'Neutre', loff: 'Léger risk-off', off: 'Risk-off', pa: 'Panique',
      empty: 'Les premières données arriveront dès la prochaine mise à jour.',
      r: {m: '1 mois', q: '3 mois', h: '6 mois', y: '1 an', a: 'Tout'},
      why: ['Pourquoi l’euphorie est à +1,5 et la panique à −2,25 ?', 'Sur l’historique, le score descend plus loin dans le négatif qu’il ne monte dans le positif, car les marchés chutent en général plus vite qu’ils ne montent. Les deux seuils sont donc décalés, pour que la panique et l’euphorie restent rares toutes les deux.'],
      lkT: 'Courbe réservée à l’offre Elite', lkB: 'Débloquer avec Elite',
      ex: {t: 'Le RORO Index pendant de grands événements', s: 'Quand la tension est devenue visible sur les marchés, et quand le score est passé en risk-off.',
        h: ['Événement', 'Tension visible sur les marchés', 'RORO Pleroma : passage en risk-off', 'RORO Pleroma : score le plus bas'],
        n: 'Exemples choisis par Pleroma. Ces scores ont été recalculés après coup avec la méthode actuelle : ils n’étaient pas publiés à ces dates. « Tension visible » : premier jour où l’indicateur de tension de l’OFR (Trésor américain) a bondi d’au moins 0,85 point. Le score réagit parfois avant, parfois après. Il passe aussi en risk-off environ 15 fois par an, le plus souvent sans événement majeur : ce n’est pas une prévision.',
        tab: ['Montée des tensions', 'Retour au calme'], s2: 'Quand l’apaisement est devenu visible sur les marchés, et quand le score est passé en risk-on.',
        h2: ['Événement', 'Apaisement visible sur les marchés', 'RORO Pleroma : passage en risk-on', 'RORO Pleroma : score le plus haut'],
        n2: 'Exemples choisis par Pleroma. Ces scores ont été recalculés après coup avec la méthode actuelle : ils n’étaient pas publiés à ces dates. « Apaisement visible » : premier jour où l’indicateur de tension de l’OFR (Trésor américain) a reculé d’au moins 0,5 point. Sur ces exemples, le score est passé en risk-on après l’apaisement, avec 2 à 8 jours d’écart. Il passe aussi en risk-on environ 9 fois par an, le plus souvent sans événement majeur : ce n’est pas une prévision.'},
      jr: {t: 'Derniers passages en panique ou en euphorie', s: 'Liste mise à jour automatiquement.', in: 'depuis le {a}', rg: 'du {a} au {b}', one: 'le {a}', pk: 'score extrême {v}'},
      mt: 'À lire avant d’utiliser cet indice.', m: 'Le RORO Index est calculé une fois par jour par un modèle développé par Pleroma, à partir de données publiques. Il décrit le sentiment de marché des derniers jours, selon les données publiées au moment du calcul. Il ne prédit pas l’évolution des prix, peut être erroné et peut devenir obsolète à tout moment. Il est fourni à titre informatif : il ne constitue ni un conseil en investissement, ni une recommandation personnalisée, ni une incitation à acheter ou à vendre un instrument financier. Le trading de contrats à terme et de produits à effet de levier comporte un risque élevé de perte, pouvant dépasser le capital investi. Chacun reste seul responsable de ses décisions.',
      srT: 'Sources :', sr: 'Source: ECB statistics (taux de change de référence de l’euro) ; Office of Financial Research, OFR Financial Stress Index. Calculs et interprétation : Pleroma. Ces institutions n’ont ni vérifié ni approuvé cet indice.',
      st: {t: 'Statistiques', s: 'Fréquence de chaque niveau depuis {y}, et temps de retour en zone neutre (entre −0,5 et +0,5). Historique recalculé avec la méthode actuelle jusqu’au 31 décembre 2026, puis enregistré chaque jour.', d: 'des jours', ep: '{n} fois', ep1: '1 fois', back: 'retour en zone neutre en {d} jours de marché en moyenne', back1: 'retour en zone neutre en 1 jour en moyenne', none: 'jamais atteint', mk: 'Extrême atteint'}},
    en: {now: 'Today’s RORO Index', upd: 'Last update: {d}', curve: 'History', wk: 'RORO Index', live: 'Updated Monday to Friday, around 5:30 pm Paris time',
      eu: 'Euphoria', on: 'Risk-on', lon: 'Mild risk-on', neu: 'Neutral', loff: 'Mild risk-off', off: 'Risk-off', pa: 'Panic',
      empty: 'The first data will arrive with the next update.',
      r: {m: '1 mo', q: '3 mo', h: '6 mo', y: '1 yr', a: 'All'},
      why: ['Why is euphoria at +1.5 and panic at −2.25?', 'Over its history, the score falls further into negative territory than it climbs into positive territory, because markets usually drop faster than they rise. The two thresholds are therefore offset, so that both panic and euphoria remain rare.'],
      lkT: 'Chart reserved for the Elite plan', lkB: 'Unlock with Elite',
      ex: {t: 'The RORO Index during major events', s: 'When stress became visible in markets, and when the score moved to risk-off.',
        h: ['Event', 'Stress visible in markets', 'Pleroma RORO: move to risk-off', 'Pleroma RORO: lowest score'],
        n: 'Examples chosen by Pleroma. These scores were recalculated afterwards with the current method: they were not published on those dates. “Stress visible”: first day on which the OFR (US Treasury) stress indicator jumped by at least 0.85 points. The score sometimes reacts before, sometimes after. It also moves to risk-off about 15 times a year, mostly without a major event: this is not a forecast.',
        tab: ['Rising stress', 'Return to calm'], s2: 'When relief became visible in markets, and when the score moved to risk-on.',
        h2: ['Event', 'Relief visible in markets', 'Pleroma RORO: move to risk-on', 'Pleroma RORO: highest score'],
        n2: 'Examples chosen by Pleroma. These scores were recalculated afterwards with the current method: they were not published on those dates. “Relief visible”: first day on which the OFR (US Treasury) stress indicator fell by at least 0.5 points. In these examples, the score moved to risk-on after the relief, 2 to 8 days later. It also moves to risk-on about 9 times a year, mostly without a major event: this is not a forecast.'},
      jr: {t: 'Latest panic or euphoria readings', s: 'This list updates automatically.', in: 'since {a}', rg: 'from {a} to {b}', one: 'on {a}', pk: 'extreme score {v}'},
      mt: 'Read before using this index.', m: 'The RORO Index is calculated once a day by a model developed by Pleroma, using public data. It describes market sentiment over the past few days, based on the data published at the time of calculation. It does not predict prices, may be wrong and may become outdated at any time. It is provided for information only: it is neither investment advice, nor a personalised recommendation, nor an invitation to buy or sell any financial instrument. Trading futures and leveraged products carries a high risk of loss, which may exceed the capital invested. Everyone remains solely responsible for their decisions.',
      srT: 'Sources:', sr: 'Source: ECB statistics (euro reference exchange rates); Office of Financial Research, OFR Financial Stress Index. Calculations and interpretation: Pleroma. These institutions have neither reviewed nor endorsed this index.',
      st: {t: 'Statistics', s: 'How often each level has been reached since {y}, and how long the score took to return to neutral (between −0.5 and +0.5). History recalculated with the current method up to 31 December 2026, then recorded every day.', d: 'of days', ep: '{n} times', ep1: 'once', back: 'back to neutral in {d} market days on average', back1: 'back to neutral in 1 day on average', none: 'never reached', mk: 'Extreme reached'}}
  };
  /* exemples : dates vérifiées sur l'historique recalculé. [fr, en, tension visible, passage en risk-off, score ce jour-là, score le plus bas, date] */
  const EX = [
    ['Droits de douane américains, 2 avril 2025', 'US tariffs, 2 April 2025', '2025-04-03', '2025-04-01', -1.04, -2.75, '2025-04-10'],
    ['Chute des marchés mondiaux, 5 août 2024', 'Global market sell-off, 5 August 2024', '2024-08-02', '2024-07-19', -1.15, -2.70, '2024-08-08'],
    ['Faillite de Silicon Valley Bank, 10 mars 2023', 'Silicon Valley Bank failure, 10 March 2023', '2023-03-13', '2023-03-14', -2.26, -2.59, '2023-03-15'],
    ['Covid-19 en Europe, 21 février 2020', 'Covid-19 in Europe, 21 February 2020', '2020-02-24', '2020-02-24', -1.54, -2.90, '2020-03-12'],
    ['Vote du Brexit, 23 juin 2016', 'Brexit vote, 23 June 2016', '2016-06-24', '2016-06-28', -1.86, -2.74, '2016-06-29']];
  /* retours vers le risk-on : premier jour où l'indicateur de l'OFR a reculé d'au moins 0,5 point */
  const EXN = [
    ['Pause sur les droits de douane américains, 9 avril 2025', 'Pause on US tariffs, 9 April 2025', '2025-04-10', '2025-04-16', 1.53, 1.53, '2025-04-16'],
    ['Rachat de Credit Suisse par UBS, 19 mars 2023', 'UBS takeover of Credit Suisse, 19 March 2023', '2023-03-21', '2023-03-29', 1.28, 2.01, '2023-04-04'],
    ['Élection américaine puis annonce d’un vaccin, 3 et 9 novembre 2020', 'US election, then vaccine news, 3 and 9 November 2020', '2020-11-04', '2020-11-06', 1.88, 2.85, '2020-11-11'],
    ['Soutien massif de la Fed, 23 mars 2020', 'Massive Fed support, 23 March 2020', '2020-03-24', '2020-03-26', 1.29, 2.08, '2020-03-30'],
    ['Présidentielle française, 1er tour, 23 avril 2017', 'French presidential election, first round, 23 April 2017', '2017-04-24', '2017-04-26', 1.19, 2.22, '2017-04-27']];
  const C = {panel: '#12141c', line2: '#2a2e3e', text: '#e8e8ec', mute: '#8a8d99', vio: '#9446e0', vio2: '#b07cf0', on: '#5b8cff', off: '#f0566c', neu: '#8a8d99'};
  const css = `
.pro{color:${C.text};font-family:Inter,system-ui,sans-serif;display:grid;gap:18px}
.pro .prc{border:1px solid rgba(148,70,224,.55);border-radius:16px;background:${C.panel};box-shadow:0 0 0 1px rgba(148,70,224,.14),0 14px 40px -20px rgba(148,70,224,.6);padding:clamp(18px,2.6vw,28px)}
.pro .prh{display:grid;grid-template-columns:auto 1fr;gap:18px 34px;align-items:center}
@media(max-width:700px){.pro .prh{grid-template-columns:1fr}}
.pro .prl{font:600 12px Inter,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:${C.vio2};margin:0 0 8px}
.pro .prv{font:300 clamp(54px,7vw,76px)/1 Jost,Inter,sans-serif;font-variant-numeric:tabular-nums}
.pro .prt{display:inline-block;margin-top:10px;font:600 15px Inter,sans-serif;border-radius:999px;padding:6px 14px}
.pro .prt small{display:block;font:400 12.5px Inter,sans-serif;opacity:.8;margin-top:2px}
.pro .prg{position:relative;height:12px;border-radius:999px;background:linear-gradient(90deg,${C.off},#3a2d3e 33%,#2a2e3e 50%,#2d3550 67%,${C.on})}
.pro .prg i{position:absolute;top:50%;width:20px;height:20px;border-radius:50%;background:#fff;border:3px solid ${C.vio};transform:translate(-50%,-50%);box-shadow:0 0 0 5px rgba(148,70,224,.25);transition:left .6s}
.pro .prs{display:flex;justify-content:space-between;font-size:12px;color:${C.mute};margin-top:8px}
.pro .pru{color:${C.mute};font-size:12.5px;margin-top:14px}
.pro .prk{display:flex;align-items:center;justify-content:space-between;gap:10px 16px;flex-wrap:wrap;margin-bottom:12px}
.pro .prk h3{font:600 18px Inter,sans-serif;margin:0}
.pro .prb{display:flex;gap:6px;flex-wrap:wrap}
.pro .prb button{border:1px solid ${C.line2};background:none;color:${C.mute};border-radius:999px;padding:5px 12px;font:500 13px Inter,sans-serif;cursor:pointer}
.pro .prb button.on{border-color:${C.vio};color:${C.text};background:rgba(148,70,224,.16)}
.pro .prlg{display:flex;gap:16px;font-size:12.5px;color:${C.mute};margin-bottom:8px}
.pro .prlg span{display:inline-flex;align-items:center;gap:6px}
.pro .prlg i{width:14px;height:3px;border-radius:2px;display:inline-block}
.pro .prw{position:relative}
.pro svg{display:block;width:100%;height:auto;overflow:visible}
.pro .prtip{position:absolute;pointer-events:none;background:#0d0f15;border:1px solid ${C.line2};border-radius:8px;padding:6px 9px;font-size:12px;white-space:nowrap;transform:translate(-50%,-110%);display:none}
.pro .prlv{display:flex;flex-wrap:wrap;gap:6px 14px;font-size:12px;margin-top:8px}
.pro .prlv:empty{display:none}
.pro .prwhy{margin-top:16px;padding-top:14px;border-top:1px solid ${C.line2}}
.pro .prwhy b{display:block;font:600 14px Inter,sans-serif;margin-bottom:6px;color:${C.vio2}}
.pro .prwhy p{margin:0;color:#c4c7d2;font-size:14px;line-height:1.6;max-width:90ch}
.pro .prsh{font:600 18px Inter,sans-serif;margin:0 0 6px}
.pro .prss{color:${C.mute};font-size:13.5px;margin:0 0 16px;line-height:1.5}
.pro .prst{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}
@media(max-width:700px){.pro .prst{grid-template-columns:repeat(2,minmax(0,1fr));grid-template-rows:repeat(3,auto);grid-auto-flow:column}}
.pro .prsb{border:1px solid ${C.line2};border-radius:12px;padding:14px 16px;background:#0d0f15}
.pro .prsl{font:600 13px Inter,sans-serif;margin-bottom:8px}
.pro .prsv{font:300 32px/1 Jost,Inter,sans-serif;font-variant-numeric:tabular-nums}
.pro .prsd{color:${C.mute};font-size:12px;margin:4px 0 8px}
.pro .prse{color:#c4c7d2;font-size:12.5px;line-height:1.45}
.pro .prlive{display:inline-flex;align-items:center;gap:8px;font:600 12.5px Inter,sans-serif;color:#7CFFA0;border:1px solid rgba(124,255,160,.35);background:rgba(124,255,160,.07);border-radius:999px;padding:5px 12px;margin-bottom:16px}
.pro .prlive i{width:8px;height:8px;border-radius:50%;background:#7CFFA0;animation:prp 1.8s infinite}
@keyframes prp{0%{box-shadow:0 0 0 0 rgba(124,255,160,.55)}70%{box-shadow:0 0 0 8px rgba(124,255,160,0)}100%{box-shadow:0 0 0 0 rgba(124,255,160,0)}}
.pro .bl{display:inline-block}
.pro.lock .prv,.pro.lock .prt,.pro.lock .prg i,.pro.lock .prwhy p,.pro.lock .prsv,.pro.lock .bl{filter:blur(9px);user-select:none;pointer-events:none}
.pro .prlk{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;pointer-events:none}
.pro .prlk>div{display:flex;flex-direction:column;align-items:center;gap:10px;text-align:center;padding:18px 22px;border-radius:14px;background:rgba(13,15,21,.78);border:1px solid rgba(148,70,224,.5);pointer-events:auto}
.pro .prlk b{display:flex;align-items:center;gap:8px;font-size:15px;font-weight:600}
.pro .prlk b svg{width:16px;height:16px;color:${C.vio2}}
.pro .prlk a{display:inline-flex;align-items:center;gap:8px;background:${C.vio};color:#fff;font-weight:600;font-size:14px;padding:11px 18px;border-radius:10px;text-decoration:none;box-shadow:0 6px 22px rgba(148,70,224,.45)}
.pro .prlk a:hover{background:#a35bf0}
.pro .prlive i{animation:none}
.pro .prex{display:grid;border:1px solid ${C.line2};border-radius:12px;overflow:hidden}
.pro .prex .hd,.pro .prex .rw{display:grid;grid-template-columns:1.5fr 1.1fr 1.1fr 1.1fr;gap:14px;padding:14px 18px;align-items:center}
.pro .prex .hd{background:#0d0f15;color:${C.vio2};font:600 13px Inter,sans-serif}
.pro .prex .rw{border-top:1px solid ${C.line2};font-size:14.5px}
.pro .prex .rw>div{display:flex;flex-direction:column;gap:2px;min-width:0}
.pro .prex .rw b{font-weight:600;font-variant-numeric:tabular-nums}.pro .prex .rw>div:not(.ev) b{font:400 22px/1.1 Jost,Inter,sans-serif}
.pro .prex .ev span,.pro .prex b+span{color:${C.mute};font-size:12.5px}
.pro .prnt{color:${C.mute};font-size:12.5px;line-height:1.55;margin:12px 0 0;max-width:110ch}
.pro .prjr{display:grid;gap:8px}
.pro .prjr>div{display:grid;grid-template-columns:110px 1fr auto;gap:12px;align-items:center;border:1px solid ${C.line2};border-radius:10px;background:#0d0f15;padding:11px 16px;font-size:14px}
.pro .prjr .pk{color:${C.mute};font-variant-numeric:tabular-nums}
.pro .prmt{border:1px solid ${C.line2};border-radius:12px;background:#0f1118;padding:14px 16px;color:#b9bbc6;font-size:12.5px;line-height:1.6}
.pro .prmt b{color:${C.text}}
@media(max-width:700px){.pro .prex .hd{display:none}.pro .prex .rw{grid-template-columns:1fr;gap:10px}.pro .prex .rw>div:not(.ev){display:grid;grid-template-columns:1fr auto;gap:2px 10px;align-items:center}.pro .prex .rw>div:not(.ev):before{content:attr(data-l);color:${C.mute};font-size:12.5px;grid-row:1/3}.pro .prex .rw>div:not(.ev) *{justify-self:end}.pro .prjr>div{grid-template-columns:auto 1fr}.pro .prjr .pk{grid-column:1/-1}}
.pro .pre{color:${C.mute};padding:18px;border:1px solid ${C.line2};border-radius:12px;background:${C.panel}}`;
  const E = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };
  const NS = 'http://www.w3.org/2000/svg';
  const S = (tag, at) => { const e = document.createElementNS(NS, tag); for (const k in at) e.setAttribute(k, at[k]); return e; };
  /* mêmes paliers que l'indicateur */
  const zone = s => s >= 1.5 ? 'eu' : s >= 1 ? 'on' : s >= 0.5 ? 'lon' : s > -0.5 ? 'neu' : s > -1 ? 'loff' : s > -2.25 ? 'off' : 'pa';
  const LV = [[1.5, 'eu'], [1, 'on'], [0.5, 'lon'], [-0.5, 'loff'], [-1, 'off'], [-2.25, 'pa']];
  const col = s => s > 0 ? C.on : s < 0 ? C.off : C.neu;
  const fmtN = (v, L) => (v > 0 ? '+' : '') + v.toLocaleString(L === 'en' ? 'en-US' : 'fr-FR', {minimumFractionDigits: 2, maximumFractionDigits: 2});
  const LOCK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>';
  /* données fictives pour l'aperçu flouté (aucune vraie valeur n'est envoyée aux non-abonnés) */
  function demo() {
    const daily = [], pts = [], start = Date.UTC(2022, 2, 7), end = Date.now();
    let i = 0;
    for (let t = start; t <= end; t += 864e5) {
      const dw = new Date(t).getUTCDay(); if (dw === 0 || dw === 6) continue;
      const v = Math.round((1.15 * Math.sin(i / 23) + 0.75 * Math.sin(i / 7.3) + 0.45 * Math.sin(i / 2.1) - 0.25) * 100) / 100;
      const k = new Date(t).toISOString().slice(0, 10);
      daily.push([k, v, v]);
      if (end - t < 400 * 864e5) pts.push({ts: k + 'T22:00:00Z', score: v, score_w: v});
      i++;
    }
    return {pts, daily};
  }
  function render(root, pts, lang, opts) {
    opts = opts || {};
    const locked = !!opts.locked;
    if (locked) { const dm = demo(); pts = dm.pts; opts = Object.assign({}, opts, {daily: dm.daily}); }
    const L = lang === 'en' ? 'en' : 'fr', t = T[L], loc = L === 'en' ? 'en-US' : 'fr-FR';
    if (!document.getElementById('pro-css')) { const x = E('style'); x.id = 'pro-css'; x.textContent = css; document.head.appendChild(x); }
    root.textContent = '';
    const w = E('div', 'pro' + (locked ? ' lock' : '')); root.appendChild(w);
    if (!pts || !pts.length) { w.appendChild(E('div', 'pre', t.empty)); return; }
    const last = pts[pts.length - 1], s = +last.score, z = zone(s);
    /* 1) valeur actuelle */
    const c1 = E('div', 'prc'); w.appendChild(c1);
    const h = E('div', 'prh'); c1.appendChild(h);
    const a = E('div'); h.appendChild(a);
    const lb = E('div', 'prlive'); lb.appendChild(E('i')); lb.appendChild(document.createTextNode(t.live)); c1.insertBefore(lb, h);
    a.appendChild(E('div', 'prl', t.now));
    const v = E('div', 'prv', fmtN(s, L)); v.style.color = col(s); a.appendChild(v);
    const tag = E('div', 'prt', t[z]); tag.style.background = col(s) + '22'; tag.style.color = col(s); tag.style.border = '1px solid ' + col(s) + '66';
    a.appendChild(tag);
    const b = E('div'); h.appendChild(b);
    const g = E('div', 'prg'); const dot = E('i'); dot.style.left = (Math.max(-3, Math.min(3, s)) + 3) / 6 * 100 + '%'; g.appendChild(dot); b.appendChild(g);
    const sc = E('div', 'prs'); ['-3', t.off, '0', t.on, '+3'].forEach(x => sc.appendChild(E('span', '', x))); b.appendChild(sc);
    if (!locked) c1.appendChild(E('div', 'pru', t.upd.replace('{d}', new Date(last.ts).toLocaleDateString(loc, {weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'}))));
    /* exemples pendant de grands événements */
    { const cx = E('div', 'prc'), dt = d => new Date(d + 'T12:00:00Z').toLocaleDateString(loc, {day: 'numeric', month: 'long', year: 'numeric'}); w.appendChild(cx);
      const kx = E('div', 'prk'), bx = E('div', 'prb'), box = E('div'); kx.style.marginBottom = '6px'; kx.appendChild(E('h3', '', t.ex.t)); kx.appendChild(bx); cx.appendChild(kx); cx.appendChild(box);
      const draw = on => { root._exOn = on; box.textContent = ''; [...bx.children].forEach((q, i) => { q.classList.toggle('on', !!i === on); q.setAttribute('aria-pressed', String(!!i === on)); });
        const hh = on ? t.ex.h2 : t.ex.h; box.appendChild(E('p', 'prss', on ? t.ex.s2 : t.ex.s));
        const tb = E('div', 'prex'); box.appendChild(tb); const hd = E('div', 'hd'); hh.forEach(x => hd.appendChild(E('span', '', x))); tb.appendChild(hd);
        (on ? EXN : EX).forEach(x => { const rw = E('div', 'rw'), cell = (l, v, sc) => { const c = E('div'); c.dataset.l = l; if (sc != null) { const b = E('b', '', fmtN(sc, L)); b.style.color = on ? C.on : C.off; c.appendChild(b); } c.appendChild(E('span', '', v)); rw.appendChild(c); };
          const nm = (L === 'en' ? x[1] : x[0]), k = nm.lastIndexOf(', '), c0 = E('div', 'ev'); c0.appendChild(E('b', '', nm.slice(0, k))); c0.appendChild(E('span', '', nm.slice(k + 2))); rw.appendChild(c0);
          cell(hh[1], dt(x[2])); cell(hh[2], dt(x[3]), x[4]); cell(hh[3], dt(x[6]), x[5]); tb.appendChild(rw); });
        box.appendChild(E('p', 'prnt', on ? t.ex.n2 : t.ex.n)); };
      t.ex.tab.forEach((n, i) => { const q = E('button', '', n); q.type = 'button'; q.addEventListener('click', () => draw(!!i)); bx.appendChild(q); });
      draw(!!root._exOn); }
    /* 2) courbe */
    const c2 = E('div', 'prc'); w.appendChild(c2);
    const k = E('div', 'prk'); k.appendChild(E('h3', '', t.curve)); c2.appendChild(k);
    const rb = E('div', 'prb'); k.appendChild(rb);
    const range = t.r[opts.range] ? opts.range : 'y';
    ['m', 'q', 'h', 'y', 'a'].forEach(r => { const x = E('button', r === range ? 'on' : '', t.r[r]); x.type = 'button'; x.addEventListener('click', () => opts.onRange && opts.onRange(r)); rb.appendChild(x); });
    const lg = E('div', 'prlg'); [[t.wk, C.vio2]].forEach(([n, cc]) => { const sp = E('span'); const i = E('i'); i.style.background = cc; sp.append(i, document.createTextNode(n)); lg.appendChild(sp); }); c2.appendChild(lg);
    const from = range === 'a' ? 0 : Date.parse(last.ts) - ({m: 31, q: 92, h: 183, y: 366})[range] * 864e5;
    const P = pts.filter(p => Date.parse(p.ts) >= from);
    const wr = E('div', 'prw'); c2.appendChild(wr);
    const lvTxt = E('div', 'prlv'); c2.appendChild(lvTxt);
    const W = Math.max(300, Math.round(wr.clientWidth || 900)), H = W < 600 ? 340 : 460, pl = 34, pr = W < 600 ? 8 : 132, pt = 12, pb = 26;
    const svg = S('svg', {viewBox: `0 0 ${W} ${H}`, role: 'img', 'aria-label': t.curve}); wr.appendChild(svg);
    const t0 = Date.parse(P[0].ts), tL = Math.max(Date.parse(P[P.length - 1].ts), t0 + 1);
    /* petit espace libre après le dernier point, pour bien voir la valeur en cours */
    const gap = W < 600 ? 36 : 90, t1 = tL + (tL - t0) * gap / Math.max(1, W - pl - pr - gap);
    const X = ts => pl + (Date.parse(ts) - t0) / (t1 - t0) * (W - pl - pr);
    /* échelle resserrée (±2,5) pour bien lire les niveaux, élargie seulement si une valeur dépasse */
    const YM = Math.max(3, Math.ceil(Math.max(...P.map(p => Math.max(Math.abs(+p.score || 0), Math.abs(+p.score_w || 0)))) * 2) / 2);
    const Y = val => pt + (YM - Math.max(-YM, Math.min(YM, val))) / (2 * YM) * (H - pt - pb);
    /* bandes de plus en plus marquées vers les extrêmes */
    [[0.5, 1, .03], [1, 1.5, .07], [1.5, YM, .15]].forEach(([lo, hi, op]) => svg.appendChild(S('rect', {x: pl, y: Y(hi), width: W - pl - pr, height: Y(lo) - Y(hi), fill: C.on, opacity: op})));
    [[0.5, 1, .03], [1, 2.25, .07], [2.25, YM, .15]].forEach(([lo, hi, op]) => svg.appendChild(S('rect', {x: pl, y: Y(-lo), width: W - pl - pr, height: Y(-hi) - Y(-lo), fill: C.off, opacity: op})));
    [-YM, -2.25, -1, -0.5, 0, 0.5, 1, 1.5, YM].filter((y, i, a) => a.indexOf(y) === i).forEach(y => {
      const lvl = LV.find(l => l[0] === y);
      svg.appendChild(S('line', {x1: pl, x2: W - pr, y1: Y(y), y2: Y(y), stroke: y === 0 ? '#555a6c' : lvl ? (y > 0 ? C.on : C.off) : '#1f2230', 'stroke-opacity': lvl ? .55 : 1, 'stroke-dasharray': y === 0 || lvl ? '5 5' : ''}));
      const tx = S('text', {x: pl - 8, y: Y(y) + 4, 'text-anchor': 'end', fill: lvl ? (y > 0 ? C.on : C.off) : C.mute, 'font-size': 11}); tx.textContent = (y > 0 ? '+' : '') + String(y).replace('.', L === 'en' ? '.' : ','); svg.appendChild(tx);
      if (lvl && pr > 40) { const nm = S('text', {x: W - pr + 10, y: Y(y) + 4, fill: y > 0 ? C.on : C.off, 'font-size': 12, 'font-weight': 600}); nm.textContent = t[lvl[1]]; svg.appendChild(nm); } });
    const nT = W < 600 ? 3 : 5; for (let i = 0; i < nT; i++) { const tt = t0 + (t1 - t0) * i / (nT - 1); const tx = S('text', {x: pl + (W - pl - pr) * i / (nT - 1), y: H - 6, 'text-anchor': i === 0 ? 'start' : i === nT - 1 ? 'end' : 'middle', fill: C.mute, 'font-size': 11});
      tx.textContent = new Date(tt).toLocaleDateString(loc, t1 - t0 > 200 * 864e5 ? {month: 'short', year: 'numeric'} : {day: 'numeric', month: 'short'}); svg.appendChild(tx); }
    const path = (key, step) => { let d = ''; P.forEach((p, i) => { if (p[key] == null) return; const x = X(p.ts).toFixed(1), y = Y(+p[key]).toFixed(1); d += d ? (step ? `H${x}V${y}` : `L${x},${y}`) : `M${x},${y}`; }); return d; };
    /* aperçu verrouillé : la courbe est floutée, les niveaux restent lisibles */
    let gC = svg;
    if (locked) {
      const fid = 'prbl' + Math.random().toString(36).slice(2, 8);
      const df = S('defs', {}), fl = S('filter', {id: fid, x: '-10%', y: '-40%', width: '120%', height: '180%'}); fl.appendChild(S('feGaussianBlur', {stdDeviation: 22})); df.appendChild(fl); svg.appendChild(df);
      gC = S('g', {filter: 'url(#' + fid + ')', opacity: .7}); svg.appendChild(gC);
      const ov = E('div', 'prlk'), bx = E('div'), bb = E('b'); bb.innerHTML = LOCK; bb.appendChild(document.createTextNode(t.lkT)); bx.appendChild(bb);
      const ca = E('a', '', t.lkB); ca.href = opts.href || '#offres'; bx.appendChild(ca); ov.appendChild(bx); wr.appendChild(ov);
    }
    gC.appendChild(S('path', {d: path('score', true), fill: 'none', stroke: C.vio2, 'stroke-width': 2.2}));
    /* repère à chaque entrée dans un extrême (Euphorie excessive / Panique) */
    let inX = 0; P.forEach(p => { const val = +p.score, xz = val >= 1.5 ? 1 : val <= -2.25 ? -1 : 0;
      if (xz && xz !== inX) { const m = S('circle', {cx: X(p.ts), cy: Y(val), r: 5.5, fill: xz > 0 ? C.on : C.off, stroke: '#fff', 'stroke-width': 1.5}); const ti = S('title', {}); ti.textContent = t.st.mk + ' : ' + t[xz > 0 ? 'eu' : 'pa']; m.appendChild(ti); gC.appendChild(m); }
      inX = xz; });
    if (pr <= 40) LV.forEach(([v, k]) => { const sp = E('span', '', (v > 0 ? '+' : '') + String(v).replace('.', L === 'en' ? '.' : ',') + ' ' + t[k]); sp.style.color = v > 0 ? C.on : C.off; lvTxt.appendChild(sp); });
    const wy = E('div', 'prwhy'); wy.appendChild(E('b', '', t.why[0])); wy.appendChild(E('p', '', t.why[1])); c2.appendChild(wy);
    /* statistiques sur l'historique journalier : fréquence de chaque niveau et retour en zone neutre */
    const D = (opts.daily || []).map(r => [r[0], r[2] != null ? +r[2] : +r[1]]).filter(r => isFinite(r[1]));
    if (D.length > 20) {
      const c3 = E('div', 'prc'); w.appendChild(c3);
      c3.appendChild(E('h3', 'prsh', t.st.t)); c3.appendChild(E('p', 'prss', t.st.s.replace('{y}', D[0][0].slice(0, 4))));
      const grid = E('div', 'prst'); c3.appendChild(grid);
      const pct = x => x.toLocaleString(loc, {maximumFractionDigits: 1}) + ' %';
      /* phrase avec le chiffre isolé (flouté dans l'aperçu verrouillé) */
      const sent = (tpl, key, val) => { const d = E('div', 'prse'), [a, b] = tpl.split(key); d.appendChild(document.createTextNode(a)); d.appendChild(E('span', 'bl', val)); d.appendChild(document.createTextNode(b || '')); return d; };
      /* même ordre en haut et en bas */
      [[0.5, 'lon'], [1, 'on'], [1.5, 'eu'], [-0.5, 'loff'], [-1, 'off'], [-2.25, 'pa']].forEach(([lv, key]) => {
        const beyond = x => lv > 0 ? x >= lv : x <= lv, out = x => lv > 0 ? x >= 0.5 : x <= -0.5;
        const n = D.filter(r => beyond(r[1])).length;
        let eps = 0, waits = [];
        for (let i = 0; i < D.length; i++) if (beyond(D[i][1]) && !(i && beyond(D[i - 1][1]))) { eps++; let j = i; while (j < D.length && out(D[j][1])) j++; if (j < D.length) waits.push(j - i); }
        const box = E('div', 'prsb'); box.style.borderColor = (lv > 0 ? C.on : C.off) + '66';
        const hd = E('div', 'prsl'); hd.textContent = (lv > 0 ? '+' : '') + String(lv).replace('.', L === 'en' ? '.' : ',') + ' · ' + t[key]; hd.style.color = lv > 0 ? C.on : C.off; box.appendChild(hd);
        const big = E('div', 'prsv', pct(100 * n / D.length)); box.appendChild(big); box.appendChild(E('div', 'prsd', t.st.d));
        if (!eps) box.appendChild(E('div', 'prse', t.st.none));
        else { box.appendChild(eps === 1 && !locked ? E('div', 'prse', t.st.ep1) : sent(t.st.ep, '{n}', String(eps)));
          if (waits.length) { const avg = Math.round(waits.reduce((a, b) => a + b, 0) / waits.length * 10) / 10; box.appendChild(avg <= 1 && !locked ? E('div', 'prse', t.st.back1) : sent(t.st.back, '{d}', avg.toLocaleString(loc))); } }
        grid.appendChild(box); });
      /* derniers extrêmes, détectés automatiquement */
      if (!locked) { const ev = []; let cu = null;
        D.forEach(([d, v]) => { const x = v >= 1.5 ? 1 : v <= -2.25 ? -1 : 0; if (cu && x === cu.x) { cu.b = d; if (Math.abs(v) > Math.abs(cu.v)) cu.v = v; cu.open = true; } else { if (cu) cu.open = false; cu = x ? {x, a: d, b: d, v, open: true} : null; if (cu) ev.push(cu); } });
        if (ev.length) { const cj = E('div', 'prc'), df = d => new Date(d + 'T12:00:00Z').toLocaleDateString(loc, {day: 'numeric', month: 'short', year: 'numeric'}); w.appendChild(cj);
          cj.appendChild(E('h3', 'prsh', t.jr.t)); cj.appendChild(E('p', 'prss', t.jr.s)); const ul = E('div', 'prjr'); cj.appendChild(ul);
          ev.slice(-6).reverse().forEach(x => { const rw = E('div'), b = E('b', '', t[x.x > 0 ? 'eu' : 'pa']); b.style.color = x.x > 0 ? C.on : C.off; rw.appendChild(b);
            const now = x === cu; rw.appendChild(E('span', '', now ? t.jr.in.replace('{a}', df(x.a)) : x.a === x.b ? t.jr.one.replace('{a}', df(x.a)) : t.jr.rg.replace('{a}', df(x.a)).replace('{b}', df(x.b)))); rw.appendChild(E('span', 'pk', t.jr.pk.replace('{v}', fmtN(x.v, L)))); ul.appendChild(rw); }); } }
    }
    { const nt = E('div', 'prmt'); nt.appendChild(E('b', '', t.mt)); nt.appendChild(document.createTextNode(' ' + t.m + ' ')); nt.appendChild(E('b', '', t.srT)); nt.appendChild(document.createTextNode(' ' + t.sr)); w.appendChild(nt); }
    const cur = S('circle', {r: 4, fill: '#fff', stroke: C.vio, 'stroke-width': 2, cx: X(last.ts), cy: Y(s)}); gC.appendChild(cur);
    if (locked) return;
    /* info au survol */
    const tip = E('div', 'prtip'); wr.appendChild(tip);
    const vl = S('line', {y1: pt, y2: H - pb, stroke: '#555a6c', display: 'none'}); svg.appendChild(vl);
    const move = ev => { const rc = svg.getBoundingClientRect(); const x = ((ev.touches ? ev.touches[0].clientX : ev.clientX) - rc.left) / rc.width * W;
      let best = P[0], bd = 1e9; P.forEach(p => { const dd = Math.abs(X(p.ts) - x); if (dd < bd) { bd = dd; best = p; } });
      const bx = X(best.ts); vl.setAttribute('x1', bx); vl.setAttribute('x2', bx); vl.setAttribute('display', '');
      tip.style.display = 'block'; tip.style.left = bx / W * 100 + '%'; const bv = +best.score; tip.style.top = Y(bv) / H * 100 + '%';
      tip.textContent = new Date(best.ts).toLocaleString(loc, t1 - t0 > 200 * 864e5 ? {day: 'numeric', month: 'short', year: 'numeric'} : {weekday: 'short', day: 'numeric', month: 'short'}) + ' · ' + fmtN(bv, L); };
    const out = () => { tip.style.display = 'none'; vl.setAttribute('display', 'none'); };
    svg.addEventListener('mousemove', move); svg.addEventListener('touchmove', move, {passive: true}); svg.addEventListener('mouseleave', out); svg.addEventListener('touchend', out);
  }
  return {render};
})();
