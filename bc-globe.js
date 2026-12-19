/* Pleroma : globe des banques centrales (page Analyses macroéconomiques > Banques centrales).
   PleromaGlobe.mount(rows, 'fr' | 'en', {locked, href, checkedAt}) -> élément à insérer dans la page.
   rows = lignes de la table cb_live [{id, data, checked_at, updated_at}] ; vide si le visiteur n'est pas Elite.
   d3, topojson et le fond de carte sont chargés à la demande. */
window.PleromaGlobe = (() => {
  const T = {
    fr: {live: 'En direct', chk: 'vérifié {t}', list: 'Banques suivies', tour: 'Balayage automatique', dos: 'Fiche de la banque', rl: 'Taux directeur',
      last: 'Dernière décision', next: 'Prochaine réunion', inf: 'Inflation', tone: 'Ton de la banque centrale', decl: 'Déclarations récentes', now: 'Où en est-on',
      ind: 'Indicateurs surveillés', tools: 'Outils utilisés', src: 'Sources officielles', com: 'Dernier communiqué', cal: 'Prochaine réunion', used: 'Utilisé',
      off: 'Officiel', press: 'Rapporté par la presse', none: 'Rien n’a été relevé pour le moment.', srcL: 'Source', hawk: 'Hawkish', dove: 'Dovish', strong: 'nettement', mild: 'plutôt',
      ndecl: n => n + ' déclaration' + (n > 1 ? 's' : ''), lockT: 'Cible verrouillée', proj: 'Projection orthographique', rot: 'Rotation', nodes: 'Banques suivies', flows: 'Flux affichés',
      scan: 'Balayage…', tri: 'Triangulation…', locked: 'Verrouillé', manual: 'Manuel', lsrc: '> source : communiqué officiel', lchk: '> vérifié : {d}', lupd: '> dernier changement : {d}',
      lmove: '> dernier mouvement : {m}', tnext: 'prochaine réunion {d}', lock: 'Fiches réservées aux membres Elite', cta: 'Débloquer avec Elite', drag: 'Globe interactif : fais-le tourner en le glissant',
      nw: 'Nouveau', ago: {now: 'à l’instant', m: 'il y a {n} min', h: 'il y a {n} h', d: 'le {d}'}},
    en: {live: 'Live', chk: 'checked {t}', list: 'Tracked banks', tour: 'Auto scan', dos: 'Bank profile', rl: 'Policy rate',
      last: 'Last decision', next: 'Next meeting', inf: 'Inflation', tone: 'Central bank stance', decl: 'Recent statements', now: 'Where things stand',
      ind: 'Indicators watched', tools: 'Tools in use', src: 'Official sources', com: 'Latest statement', cal: 'Next meeting', used: 'In use',
      off: 'Official', press: 'Reported by the press', none: 'Nothing noted for now.', srcL: 'Source', hawk: 'Hawkish', dove: 'Dovish', strong: 'clearly', mild: 'mildly',
      ndecl: n => n + ' statement' + (n > 1 ? 's' : ''), lockT: 'Target locked', proj: 'Orthographic projection', rot: 'Rotation', nodes: 'Tracked banks', flows: 'Flows shown',
      scan: 'Scanning…', tri: 'Triangulating…', locked: 'Locked', manual: 'Manual', lsrc: '> source: official statement', lchk: '> checked: {d}', lupd: '> last change: {d}',
      lmove: '> last move: {m}', tnext: 'next meeting {d}', lock: 'Profiles reserved for Elite members', cta: 'Unlock with Elite', drag: 'Interactive globe: drag to rotate',
      nw: 'New', ago: {now: 'just now', m: '{n} min ago', h: '{n} h ago', d: 'on {d}'}}
  };
  /* position des sièges (fixe) ; o = décalage de l'étiquette pour éviter les chevauchements en Europe */
  const META = {
    fed: {p: [-77.04, 38.89], s: 'Fed', n: {fr: 'Réserve fédérale', en: 'Federal Reserve'}, c: {fr: 'Washington', en: 'Washington'}},
    bce: {p: [8.68, 50.11], o: [10, -4], s: {fr: 'BCE', en: 'ECB'}, n: {fr: 'Banque centrale européenne', en: 'European Central Bank'}, c: {fr: 'Francfort', en: 'Frankfurt'}},
    boe: {p: [-0.09, 51.51], o: [-38, -6], s: 'BoE', n: {fr: 'Banque d’Angleterre', en: 'Bank of England'}, c: {fr: 'Londres', en: 'London'}},
    boj: {p: [139.77, 35.69], s: 'BoJ', n: {fr: 'Banque du Japon', en: 'Bank of Japan'}, c: {fr: 'Tokyo', en: 'Tokyo'}},
    bns: {p: [7.44, 46.95], o: [8, 16], s: {fr: 'BNS', en: 'SNB'}, n: {fr: 'Banque nationale suisse', en: 'Swiss National Bank'}, c: {fr: 'Berne', en: 'Bern'}},
    boc: {p: [-75.70, 45.42], s: 'BoC', n: {fr: 'Banque du Canada', en: 'Bank of Canada'}, c: {fr: 'Ottawa', en: 'Ottawa'}},
    rba: {p: [151.21, -33.87], s: 'RBA', n: {fr: 'Banque de réserve d’Australie', en: 'Reserve Bank of Australia'}, c: {fr: 'Sydney', en: 'Sydney'}},
    pboc: {p: [116.39, 39.91], s: 'PBoC', n: {fr: 'Banque populaire de Chine', en: 'People’s Bank of China'}, c: {fr: 'Pékin', en: 'Beijing'}}
  };
  const ORDER = ['fed', 'bce', 'boe', 'boj', 'bns', 'boc', 'rba', 'pboc'];
  const FLOWS = [['fed','bce'],['fed','boj'],['bce','boe'],['boj','pboc'],['fed','boc'],['rba','boj'],['bns','bce'],['boe','fed'],['pboc','rba'],['bce','pboc'],['boc','boe'],['bns','boj']];
  const css = `
.pbg{--line:#1e1b2e;--line2:#2d2546;--ink:#ecebf2;--mute:#9a96ad;--dim:#6e6a82;--v:#9446e0;--v2:#b07cf0;--v3:#d4bcf4;--hit:#7cffa0;color:var(--ink);font:15px/1.5 Inter,system-ui,sans-serif;border:1px solid var(--line2);border-radius:16px;overflow:hidden;background:#05060a;box-shadow:0 18px 60px -30px rgba(148,70,224,.7)}
.pbg *{box-sizing:border-box;min-width:0}
.pbg .mono{font-family:'IBM Plex Mono',ui-monospace,monospace}
.pbg .tp{display:flex;align-items:center;gap:10px 16px;flex-wrap:wrap;padding:10px 16px;border-bottom:1px solid var(--line);background:linear-gradient(180deg,#0b0a14,#05060a);font-size:12.5px;color:var(--mute)}
.pbg .tp .lv{display:inline-flex;align-items:center;gap:7px;color:var(--hit);font-weight:500}
.pbg .tp .lv i{width:7px;height:7px;border-radius:50%;background:var(--hit);box-shadow:0 0 10px var(--hit);animation:pbgbl 1.6s infinite}
.pbg .tp .ck{margin-left:auto}
@keyframes pbgbl{50%{opacity:.25}}
.pbg .ops{display:grid;grid-template-columns:minmax(0,230px) minmax(0,1fr) minmax(0,340px);height:680px}
.pbg .side{border-right:1px solid var(--line);padding:12px 10px;background:#0b0c14;display:flex;flex-direction:column;gap:4px;overflow:auto}
.pbg h4.h{font:500 12.5px Inter,sans-serif;color:var(--mute);margin:2px 4px 6px}
.pbg .bk{display:grid;grid-template-columns:10px minmax(0,1fr) auto;gap:4px 10px;align-items:center;width:100%;min-height:48px;padding:8px 10px;border:1px solid transparent;border-radius:10px;background:none;color:var(--ink);font:inherit;text-align:left;cursor:pointer}
.pbg .bk:hover{border-color:var(--line2);background:#11101c}
.pbg .bk:focus-visible{outline:2px solid var(--v2);outline-offset:1px}
.pbg .bk.on{border-color:var(--v);background:linear-gradient(90deg,rgba(148,70,224,.22),rgba(148,70,224,.04));box-shadow:0 0 0 1px rgba(148,70,224,.35)}
.pbg .bk i{width:8px;height:8px;border-radius:50%;background:var(--v2);box-shadow:0 0 8px var(--v2)}
.pbg .bk.on i{background:var(--hit);box-shadow:0 0 10px var(--hit)}
.pbg .bk b{display:block;font-weight:500;font-size:14.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.pbg .bk small{display:block;color:var(--dim);font-size:12.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.pbg .bk em{font:normal 13px 'IBM Plex Mono',monospace;color:var(--v3)}
.pbg .bk .nw{grid-column:2/4;justify-self:start;font:600 11px Inter,sans-serif;color:#f5c27a;border:1px solid rgba(245,194,122,.5);border-radius:5px;padding:0 5px}
.pbg .auto{margin-top:auto;display:flex;align-items:center;gap:10px;padding:10px 6px 2px;font-size:13px;color:var(--mute);cursor:pointer}
.pbg .auto input{width:18px;height:18px;accent-color:var(--v)}
.pbg .stg{position:relative;overflow:hidden;background:radial-gradient(60% 60% at 50% 50%,#160d2a 0%,#07060d 62%,#05060a 100%);touch-action:pan-y;cursor:grab}
.pbg .stg:active{cursor:grabbing}
.pbg canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
.pbg .grd{position:absolute;inset:0;pointer-events:none;background-image:linear-gradient(rgba(148,70,224,.06) 1px,transparent 1px),linear-gradient(90deg,rgba(148,70,224,.06) 1px,transparent 1px);background-size:44px 44px;-webkit-mask-image:radial-gradient(circle at 50% 50%,transparent 32%,#000 80%);mask-image:radial-gradient(circle at 50% 50%,transparent 32%,#000 80%)}
.pbg .scn{position:absolute;inset:0;pointer-events:none;background:repeating-linear-gradient(180deg,rgba(255,255,255,.025) 0 1px,transparent 1px 3px)}
.pbg .crs{position:absolute;inset:0;pointer-events:none}
.pbg .crs::before,.pbg .crs::after{content:"";position:absolute;background:rgba(176,124,240,.16)}
.pbg .crs::before{left:0;right:0;top:50%;height:1px}.pbg .crs::after{top:0;bottom:0;left:50%;width:1px}
.pbg .hud{position:absolute;font:12px/1.5 'IBM Plex Mono',monospace;color:var(--mute);pointer-events:none}
.pbg .hud b{color:var(--v3);font-weight:500}
.pbg .h1{top:12px;left:14px}.pbg .h2{top:12px;right:14px;text-align:right}.pbg .h3{bottom:12px;left:14px}.pbg .h4{bottom:12px;right:14px;text-align:right}
.pbg .ret{position:absolute;left:50%;top:50%;width:150px;height:150px;transform:translate(-50%,-50%);pointer-events:none;transition:width .6s cubic-bezier(.2,.8,.2,1),height .6s cubic-bezier(.2,.8,.2,1)}
.pbg .ret.lock{width:74px;height:74px}
.pbg .ret svg{width:100%;height:100%;overflow:visible}
.pbg .ret .c{stroke:var(--v2);fill:none;stroke-width:2}
.pbg .ret.lock .c{stroke:var(--hit)}
.pbg .ret .s{transform-origin:50% 50%;animation:pbgsp 6s linear infinite}
@keyframes pbgsp{to{transform:rotate(360deg)}}
.pbg .tag{white-space:nowrap;position:absolute;left:calc(50% + 52px);top:calc(50% - 64px);font:500 12.5px 'IBM Plex Mono',monospace;color:var(--hit);padding:4px 8px;border:1px solid rgba(124,255,160,.5);background:rgba(5,6,10,.75);border-radius:4px;pointer-events:none;opacity:0;transition:opacity .3s}
.pbg .tag.on{opacity:1}
.pbg .dos{border-left:1px solid var(--line);padding:14px 16px;background:#0b0c14;display:flex;flex-direction:column;gap:14px;overflow:auto;position:relative}
.pbg .dos h3{font:400 clamp(22px,2.2vw,30px)/1.08 Jost,sans-serif;margin:0}
.pbg .sub{color:var(--mute);font-size:14px;margin-top:4px}
.pbg .co{font:12.5px 'IBM Plex Mono',monospace;color:var(--dim)}
.pbg .rate{border:1px solid rgba(148,70,224,.7);border-radius:12px;padding:12px 16px;background:radial-gradient(120% 140% at 0 0,rgba(148,70,224,.2),transparent 60%),#0d0b18;box-shadow:0 10px 36px -16px var(--v)}
.pbg .rate small{display:block;color:var(--mute);font-size:13px}
.pbg .rate b{font:300 clamp(28px,2.6vw,38px)/1.05 Jost,sans-serif;color:#fff;white-space:nowrap}
.pbg .kv div{display:flex;justify-content:space-between;gap:12px;padding:9px 0;border-bottom:1px solid var(--line);font-size:14px}
.pbg .kv span{color:var(--mute)}
.pbg .kv strong{font-weight:500;text-align:right}
.pbg .sec{border-top:1px solid var(--line);padding-top:12px}
.pbg .sec h4{font:500 13px Inter,sans-serif;color:var(--v3);margin:0 0 8px}
.pbg .sec ul{margin:0;padding-left:18px;display:grid;gap:6px}
.pbg .sec li{font-size:14px;line-height:1.5}
.pbg .sec li::marker{color:var(--v2)}
.pbg .tone{display:flex;align-items:baseline;gap:8px;margin-bottom:8px}
.pbg .tone strong{font:500 18px Jost,sans-serif}.pbg .tone strong.h{color:#ff8fa8}.pbg .tone strong.d{color:#7cffa0}
.pbg .tone small{color:var(--mute);font-size:13px}
.pbg .zone{position:relative;height:8px;border-radius:4px;background:linear-gradient(90deg,#7cffa0,#2d2546 50%,#ff8fa8)}
.pbg .zone i{position:absolute;top:50%;width:14px;height:14px;border-radius:50%;background:#fff;border:3px solid var(--v);transform:translate(-50%,-50%);box-shadow:0 0 12px var(--v2);transition:left .6s}
.pbg .zl{display:flex;justify-content:space-between;font-size:12.5px;color:var(--dim);margin:6px 0 8px}
.pbg ul.tl{list-style:none;padding:0}
.pbg ul.tl li{display:flex;gap:8px;align-items:flex-start}
.pbg ul.tl b{flex:none;font:600 11.5px Inter,sans-serif;color:#7cffa0;border:1px solid rgba(124,255,160,.4);border-radius:5px;padding:1px 6px;margin-top:2px}
.pbg .srcs{display:grid;gap:6px;font-size:13px;line-height:1.55;color:var(--mute)}
.pbg .srcs a,.pbg .dc a{color:var(--v3)}
.pbg .dcl{display:grid;gap:10px}
.pbg .dc{border:1px solid var(--line2);border-radius:10px;padding:10px 12px;background:#0d0b18}
.pbg .dc.p{border-color:rgba(245,194,122,.45)}
.pbg .dc .hd{display:flex;gap:8px;align-items:center;flex-wrap:wrap;font-size:12.5px;color:var(--mute);margin-bottom:4px}
.pbg .dc .tg{font:600 11.5px Inter,sans-serif;border-radius:5px;padding:1px 6px;color:#7cffa0;border:1px solid rgba(124,255,160,.4)}
.pbg .dc.p .tg{color:#f5c27a;border-color:rgba(245,194,122,.5)}
.pbg .dc p{margin:0;font-size:14px;line-height:1.5}
.pbg .dc a{font-size:12.5px}
.pbg .dn{font-size:13.5px;color:var(--dim);margin:0}
.pbg .nu{display:inline-block;flex:none;width:8px;height:8px;border-radius:50%;background:#ff4d6a;box-shadow:0 0 0 3px rgba(255,77,106,.18),0 0 10px #ff4d6a;vertical-align:middle;margin-right:7px;animation:pbgnu 1.8s ease-in-out infinite}
@keyframes pbgnu{50%{box-shadow:0 0 0 5px rgba(255,77,106,.06),0 0 14px #ff4d6a}}
.pbg .bk{position:relative}
.pbg .bk>.nu{position:absolute;top:7px;right:7px;margin:0}
.pbg .sec li.n{list-style:none;margin-left:-15px}
.pbg .sec li.n::marker{content:''}
.pbg .kv span .nu{margin-right:6px}
.pbg .nl{display:inline-flex;align-items:center;gap:6px;font:600 11.5px Inter,sans-serif;color:#ff8fa8;margin-left:8px}
.pbg .log{font:12.5px/1.6 'IBM Plex Mono',monospace;color:var(--mute);border-top:1px solid var(--line);padding-top:10px;min-height:76px;white-space:pre-wrap}
.pbg .tick{border-top:1px solid var(--line);background:#07070d;overflow:hidden;white-space:nowrap;font:12.5px 'IBM Plex Mono',monospace;color:var(--mute);padding:9px 0}
.pbg .tick div{display:inline-block;padding-left:100%;animation:pbgtk 170s linear infinite}
.pbg .tick span{margin-right:42px}.pbg .tick b{color:var(--v3);font-weight:500}
@keyframes pbgtk{to{transform:translateX(-100%)}}
.pbg .lk{filter:blur(6px);opacity:.75;user-select:none;pointer-events:none}
.pbg .kb{display:flex;align-items:center;justify-content:space-between;gap:10px 14px;flex-wrap:wrap;border:1px solid rgba(148,70,224,.55);background:rgba(148,70,224,.12);border-radius:12px;padding:12px 14px}
.pbg .kb span{color:var(--ink);font:500 14px Inter,sans-serif}
.pbg .kb a{display:inline-flex;align-items:center;background:var(--v);color:#fff;font:600 14px Inter,sans-serif;padding:10px 16px;border-radius:10px;text-decoration:none;box-shadow:0 6px 22px rgba(148,70,224,.45)}
.pbg .kb a:hover{background:#a35bf0}
.pbg.nar .ops{grid-template-columns:minmax(0,1fr);height:auto}
.pbg.nar .stg{order:-1;height:min(92vw,460px)}
.pbg.nar .side{border-right:0;border-bottom:1px solid var(--line);display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:4px}
.pbg.nar .side h4.h,.pbg.nar .auto{grid-column:1/-1}
.pbg.nar .auto{margin-top:4px}
.pbg.nar .bk small,.pbg.nar .bk .cy,.pbg.nar .tag{display:none}
.pbg.nar .dos{border-left:0;border-top:1px solid var(--line);overflow:visible}
.pbg.nar .hud.h1,.pbg.nar .hud.h3{display:none}
@media (prefers-reduced-motion:reduce){.pbg *,.pbg *::before,.pbg *::after{animation:none!important;transition:none!important}}`;
  const E = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };
  /* contenu fictif pour les non-Elite (flouté, jamais les vraies données) */
  const DEMO = {r: '0,00 %', last: {fr: 'Décision de la dernière réunion', en: 'Decision at the last meeting'}, inf: {fr: '0,0 %', en: '0.0%'}, rl: {fr: 'Taux directeur', en: 'Policy rate'},
    tone: {s: 1, fr: ['Lecture du ton réservée aux membres Elite.', 'Mise à jour après chaque communiqué officiel.'], en: ['Stance reading reserved for Elite members.', 'Updated after each official statement.']},
    now: {fr: ['Résumé du dernier communiqué officiel.', 'Points clés à retenir pour les marchés.', 'Perspectives annoncées par la banque.'], en: ['Summary of the latest official statement.', 'Key points for markets.', 'Outlook given by the bank.']},
    ind: {fr: ['Inflation', 'Emploi', 'Croissance'], en: ['Inflation', 'Jobs', 'Growth']}, tools: [], decl: []};
  /* fond de carte : contours Natural Earth (world-atlas, domaine public) chargés depuis jsDelivr, points des continents calculés dans le navigateur */
  const script = (src, ok) => new Promise((res, rej) => { if (ok()) return res(); const s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = rej; document.head.appendChild(s); });
  function geo() {
    if (window.PleromaGeo) return Promise.resolve();
    return geo.p = geo.p || Promise.all([
      script('https://cdn.jsdelivr.net/npm/topojson-client@3.1.0/dist/topojson-client.min.js', () => window.topojson),
      fetch('https://cdn.jsdelivr.net/npm/world-atlas@2.0.2/land-110m.json').then(r => { if (!r.ok) throw 0; return r.json(); })
    ]).then(([, topo]) => {
      const land = window.topojson.feature(topo, topo.objects.land);
      /* carte plate des terres (1 px = 0,5°) pour savoir où poser les points, espacés de 1,5° en tenant compte de la latitude */
      const W = 720, H = 360, c = document.createElement('canvas'); c.width = W; c.height = H;
      const x = c.getContext('2d'), pr = d3.geoEquirectangular().scale(W / (2 * Math.PI)).translate([W / 2, H / 2]);
      x.fillStyle = '#fff'; x.beginPath(); d3.geoPath(pr, x)(land); x.fill();
      const px = x.getImageData(0, 0, W, H).data, dots = [];
      for (let lat = -84; lat <= 84; lat += 1.5) { const st = 1.5 / Math.max(.2, Math.cos(lat * Math.PI / 180)), off = ((lat / 1.5) % 2) * st / 2;
        for (let lon = -180 + off; lon < 180; lon += st) { const i = Math.round((90 - lat) * 2), j = Math.round((lon + 180) * 2);
          if (i >= 0 && i < H && j >= 0 && j < W && px[(i * W + j) * 4 + 3] > 128) dots.push(Math.round(lon * 10), Math.round(lat * 10)); } }
      window.PleromaGeo = {dots, land};
    }).catch(e => { geo.p = null; throw e; });
  }
  let d3p = null;
  function need() {
    const d3ok = window.d3 ? Promise.resolve() : (d3p = d3p || script('https://cdnjs.cloudflare.com/ajax/libs/d3/7.8.5/d3.min.js', () => window.d3).catch(e => { d3p = null; throw e; }));
    return d3ok.then(geo);
  }
  function mount(rows, lang, opts) {
    opts = opts || {};
    const L = lang === 'en' ? 'en' : 'fr', t = T[L], loc = L === 'en' ? 'en-GB' : 'fr-FR', locked = !!opts.locked;
    if (!document.getElementById('pbg-css')) { const x = E('style'); x.id = 'pbg-css'; x.textContent = css; document.head.appendChild(x); }
    const tx = o => o == null ? '' : typeof o === 'string' ? o : (o[L] != null && o[L] !== '' ? o[L] : (o.fr != null ? o.fr : ''));
    const txa = o => !o ? [] : Array.isArray(o) ? o : (o[L] && o[L].length ? o[L] : (o.fr || []));
    const byRow = {}; (rows || []).forEach(r => { if (r && r.id && META[r.id]) byRow[r.id] = r; });
    const B = ORDER.map(id => { const m = META[id], r = byRow[id], d = locked || !r ? DEMO : r.data;
      return Object.assign({id, p: m.p, o: m.o, s: tx(m.s), n: tx(d.name) || tx(m.n), c: tx(d.city) || tx(m.c), real: !!r && !locked, upd: r && r.updated_at}, {d}); });
    const byId = Object.fromEntries(B.map(b => [b.id, b]));
    /* nouveautés : on garde dans le navigateur (par compte) la dernière version vue de chaque fiche, et on compare.
       Première visite : tout est considéré comme déjà vu. Une fiche redevient « vue » quand le visiteur l'a ouverte puis la quitte. */
    const SK = 'pleroma-cb-seen-v1';
    const who = (() => { try { const x = JSON.parse(localStorage.getItem('sb-sqmwcbydxiacabnasmws-auth-token') || 'null'); return x && x.user ? x.user.id : ''; } catch (e) { return ''; } })();
    let seen = {}; try { const c = JSON.parse(localStorage.getItem(SK) || 'null'); if (c && c.u === who && c.b) seen = c.b; } catch (e) {}
    const saveSeen = () => { try { localStorage.setItem(SK, JSON.stringify({u: who, b: seen})); } catch (e) {} };
    if (!locked) { let ch = false; B.forEach(b => { if (b.real && !seen[b.id]) { seen[b.id] = b.d; ch = true; } }); if (ch) saveSeen(); }
    const J = x => JSON.stringify(x == null ? null : x);
    /* on compare seulement ce que le visiteur lit (sa langue) : ajouter une traduction ne crée pas de fausse nouveauté */
    const vis = x => (x && typeof x === 'object' && !Array.isArray(x) && ('fr' in x || 'en' in x)) ? tx(x) : x;
    const items = (d, k) => { const a = d[k]; if (k === 'now' || k === 'ind') return txa(a);
      return (a || []).map(x => k === 'tools' ? J([tx(x.k), tx(x.v)]) : J([x.date, tx(x.txt)])); };
    const diff = b => { const o = seen[b.id], d = b.d, z = {any: false, f: {}, items: {}};
      if (locked || !b.real || !o) return z;
      const f = k => { z.f[k] = true; z.any = true; };
      ['r', 'rl', 'last', 'inf', 'next_at', 'next_note', 'com', 'cal'].forEach(k => { if (J(vis(d[k])) !== J(vis(o[k]))) f(k); });
      if (J([d.tone && d.tone.s, txa(d.tone)]) !== J([o.tone && o.tone.s, txa(o.tone)])) f('tone');
      ['now', 'ind', 'tools', 'decl'].forEach(k => { const cur = items(d, k), ok = new Set(items(o, k).map(J));
        z.items[k] = cur.map(x => !ok.has(J(x))); if (z.items[k].some(Boolean)) f(k); });
      return z; };
    B.forEach(b => { b.nw = diff(b); });
    const dot = () => E('span', 'nu');
    let opened = null;   /* fiche ouverte par un clic du visiteur */
    const markSeen = b => { if (!b || !b.real || !b.nw.any) return; seen[b.id] = b.d; saveSeen(); b.nw = diff(b);
      const x = side.querySelector('.bk[data-id="' + b.id + '"] > .nu'); if (x) x.remove(); };
    const leave = () => { if (opened) { markSeen(opened); opened = null; } };
    window.addEventListener('pagehide', leave);
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const checkedAt = opts.checkedAt || (rows || []).reduce((m, r) => (r.checked_at && (!m || r.checked_at > m)) ? r.checked_at : m, null);
    const fDate = (iso, time) => { if (!iso) return ''; const dt = new Date(iso.length <= 10 ? iso + 'T12:00:00Z' : iso);
      const o = {day: 'numeric', month: 'short', year: 'numeric'}; if (time && iso.length > 10) { o.hour = '2-digit'; o.minute = '2-digit'; } if (iso.length <= 10) o.timeZone = 'UTC'; return dt.toLocaleString(loc, o); };
    const ago = iso => { if (!iso) return ''; const s = (Date.now() - new Date(iso)) / 1000; if (s < 90) return t.ago.now; if (s < 3600) return t.ago.m.replace('{n}', Math.round(s / 60)); if (s < 86400) return t.ago.h.replace('{n}', Math.round(s / 3600)); return t.ago.d.replace('{d}', fDate(iso)); };
    const nextTxt = d => d.next_at ? fDate(d.next_at, true) + (d.next_note ? ' (' + tx(d.next_note) + ')' : '') : tx(d.next);

    const root = E('div', 'pbg');
    /* barre du haut : en direct + heure locale du visiteur + dernière vérification */
    const tp = E('div', 'tp'); root.appendChild(tp);
    const lv = E('span', 'lv'); lv.appendChild(E('i')); lv.appendChild(document.createTextNode(t.live)); tp.appendChild(lv);
    const clk = E('span', 'mono'); tp.appendChild(clk);
    const ck = E('span', 'ck'); tp.appendChild(ck);
    const ops = E('div', 'ops'); root.appendChild(ops);
    /* liste */
    const side = E('div', 'side'); ops.appendChild(side); side.appendChild(E('h4', 'h', t.list));
    B.forEach(b => { const x = E('button', 'bk'); x.type = 'button'; x.dataset.id = b.id; x.appendChild(E('i'));
      const sp = E('span'); const bb = E('b', '', b.s); bb.appendChild(E('span', 'cy', ' · ' + tx(META[b.id].c))); sp.appendChild(bb); sp.appendChild(E('small', '', b.n)); x.appendChild(sp);
      const em = E('em', locked ? 'lk' : '', locked ? '0,00 %' : (b.d.rs || b.d.r || '')); x.appendChild(em);
      const nd = !locked && b.d.decl ? b.d.decl.length : 0; if (nd) x.appendChild(E('span', 'nw', t.ndecl(nd)));
      if (b.nw && b.nw.any) { const n = dot(); n.title = t.nw; x.appendChild(n); x.setAttribute('aria-label', b.s + ' · ' + t.nw); }
      x.addEventListener('click', () => lock(b, true)); side.appendChild(x); });
    const au = E('label', 'auto'); const cb = E('input'); cb.type = 'checkbox'; cb.checked = true; au.appendChild(cb); au.appendChild(document.createTextNode(' ' + t.tour)); side.appendChild(au);
    /* globe */
    const stg = E('div', 'stg'); stg.setAttribute('aria-label', t.drag); ops.appendChild(stg);
    const cv = E('canvas'); stg.appendChild(cv); ['grd', 'crs', 'scn'].forEach(c => stg.appendChild(E('div', c)));
    const ret = E('div', 'ret'); ret.innerHTML = '<svg viewBox="0 0 100 100"><path class="c" d="M0 22V0h22M78 0h22v22M100 78v22H78M22 100H0V78"/><g class="s"><circle cx="50" cy="50" r="38" fill="none" stroke="rgba(176,124,240,.45)" stroke-width="1" stroke-dasharray="4 7"/></g><circle cx="50" cy="50" r="2.5" fill="#7cffa0"/></svg>'; stg.appendChild(ret);
    const tag = E('div', 'tag', t.lockT); stg.appendChild(tag);
    const hud = (c, html) => { const h = E('div', 'hud ' + c); h.innerHTML = html; stg.appendChild(h); return h; };
    hud('h1', t.proj + '<br>' + t.rot + ' <b data-k="rot">0.0°</b>'); hud('h2', 'Lat <b data-k="lat">--</b><br>Lon <b data-k="lon">--</b>');
    hud('h3', t.nodes + ' <b>' + B.length + '</b><br>' + t.flows + ' <b>' + FLOWS.length + '</b>'); const ph = hud('h4', t.scan);
    const hk = k => stg.querySelector('[data-k="' + k + '"]');
    /* fiche */
    const dos = E('div', 'dos'); dos.setAttribute('aria-live', 'polite'); ops.appendChild(dos);
    const tick = E('div', 'tick'); const tin = E('div'); tick.appendChild(tin); root.appendChild(tick);
    if (locked) tin.textContent = ' ';
    else B.concat(B).forEach(b => { const s = E('span'); s.appendChild(E('b', '', b.s)); s.appendChild(document.createTextNode(' ' + (b.d.r || '') + ' · ' + tx(b.d.last).toLowerCase() + ' · ' + t.tnext.replace('{d}', nextTxt(b.d)))); tin.appendChild(s); });

    const TZF = new Intl.DateTimeFormat(loc, {hour: '2-digit', minute: '2-digit', second: '2-digit'});
    const TZN = (() => { try { const z = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; const c = z.split('/').pop().replace(/_/g, ' '); return c && z !== 'UTC' ? c : (L === 'en' ? 'local time' : 'heure locale'); } catch (e) { return ''; } })();
    const clock = () => { clk.textContent = TZF.format(new Date()) + (TZN ? ' · ' + TZN : ''); ck.textContent = checkedAt ? t.chk.replace('{t}', ago(checkedAt)) : ''; };
    clock(); const ci = setInterval(clock, 1000);

    let dead = false, raf = 0, typing = null, ro = null;
    function destroy() { if (dead) return; leave(); window.removeEventListener('pagehide', leave); dead = true; root._dead = true; cancelAnimationFrame(raf); clearInterval(ci); clearInterval(typing); if (ro) ro.disconnect(); }
    root._destroy = destroy;

    function fiche(b) {
      const d = b.d; dos.textContent = '';
      dos.appendChild(E('h4', 'h', t.dos));
      const hd = E('div'); hd.appendChild(E('h3', '', b.n)); hd.appendChild(E('div', 'sub', b.c));
      hd.appendChild(E('div', 'co', `${Math.abs(b.p[1]).toFixed(2)}° ${b.p[1] >= 0 ? 'N' : 'S'} · ${Math.abs(b.p[0]).toFixed(2)}° ${b.p[0] >= 0 ? 'E' : (L === 'en' ? 'W' : 'O')}`)); dos.appendChild(hd);
      if (locked) { const k = E('div', 'kb'); k.appendChild(E('span', '', t.lock)); const a = E('a', '', t.cta); a.href = opts.href || '#offres'; k.appendChild(a); dos.appendChild(k); }
      const lk = locked ? 'lk' : '';
      const nw = b.nw || {f: {}, items: {}}, lab = (el, on) => { if (on) el.prepend(dot()); return el; };
      const rc = E('div', 'rate ' + lk); rc.appendChild(lab(E('small', '', tx(d.rl) || t.rl), nw.f.r || nw.f.rl)); const rb = E('b', '', d.r || '—'); rc.appendChild(rb); dos.appendChild(rc);
      const kv = E('div', 'kv ' + lk); [[t.last, tx(d.last), nw.f.last], [t.next, locked ? '—' : nextTxt(d), nw.f.next_at || nw.f.next_note], [t.inf, tx(d.inf), nw.f.inf]].forEach(([k, v, n]) => { const r = E('div'); r.appendChild(lab(E('span', '', k), n)); r.appendChild(E('strong', '', v || '—')); kv.appendChild(r); }); dos.appendChild(kv);
      const sec = (title, cls) => { const s = E('div', 'sec ' + (cls || '')); s.appendChild(E('h4', '', title)); dos.appendChild(s); return s; };
      const ul = (arr, cls, nf) => { const u = E('ul', cls || ''); arr.forEach((x, i) => { const li = E('li', nf && nf[i] ? 'n' : '', x); if (nf && nf[i]) li.prepend(dot()); u.appendChild(li); }); return u; };
      const tn = d.tone || {s: 1}, ts = tn.s || 1, s1 = sec(t.tone, lk);
      const to = E('div', 'tone'); to.appendChild(E('strong', ts > 0 ? 'h' : 'd', ts > 0 ? t.hawk : t.dove)); to.appendChild(E('small', '', Math.abs(ts) === 2 ? t.strong : t.mild)); s1.appendChild(to);
      const z = E('div', 'zone'); const zi = E('i'); zi.style.left = ({'-2': 8, '-1': 32, '1': 68, '2': 92})[ts] + '%'; z.appendChild(zi); s1.appendChild(z);
      const zl = E('div', 'zl'); zl.appendChild(E('span', '', t.dove)); zl.appendChild(E('span', '', t.hawk)); s1.appendChild(zl);
      if (nw.f.tone) s1.firstChild.prepend(dot());
      s1.appendChild(ul(txa(tn)));
      if (!locked) {
        const s2 = sec(t.decl); const dl = (d.decl || []);
        if (!dl.length) s2.appendChild(E('p', 'dn', t.none));
        else { const w = E('div', 'dcl'); dl.forEach(x => { const c = E('div', 'dc ' + (x.k === 'o' ? 'o' : 'p')); const h = E('div', 'hd'); if ((nw.items.decl || [])[dl.indexOf(x)]) h.appendChild(dot());
          h.appendChild(E('span', 'tg', x.k === 'o' ? t.off : t.press)); h.appendChild(E('span', '', fDate(x.date) + ' · ' + tx(x.who))); c.appendChild(h);
          c.appendChild(E('p', '', tx(x.txt)));
          if (x.src && /^https?:\/\//.test(x.src[1] || '')) { const a = E('a', '', t.srcL + ' : ' + x.src[0]); a.href = x.src[1]; a.target = '_blank'; a.rel = 'noopener'; c.appendChild(a); }
          w.appendChild(c); }); s2.appendChild(w); }
      }
      sec(t.now, lk).appendChild(ul(txa(d.now), '', nw.items.now));
      sec(t.ind, lk).appendChild(ul(txa(d.ind), '', nw.items.ind));
      if (!locked && d.tools && d.tools.length) { const u = E('ul', 'tl'); d.tools.forEach((x, i) => { const li = E('li'); if ((nw.items.tools || [])[i]) li.appendChild(dot()); li.appendChild(E('b', '', t.used)); const sp = E('span'); sp.appendChild(E('strong', '', tx(x.k))); sp.appendChild(document.createTextNode(' : ' + tx(x.v))); li.appendChild(sp); u.appendChild(li); }); sec(t.tools).appendChild(u); }
      if (!locked) { const s = sec(t.src); const g = E('div', 'srcs'); [[t.com, d.com, nw.f.com], [t.cal, d.cal, nw.f.cal]].forEach(([k, v, n]) => { if (!v || !/^https?:\/\//.test(v[1] || '')) return; const sp = E('span', '', k + ' : '); if (n) sp.prepend(dot()); const a = E('a', '', v[0]); a.href = v[1]; a.target = '_blank'; a.rel = 'noopener'; sp.appendChild(a); g.appendChild(sp); }); s.appendChild(g); }
      const log = E('div', 'log'); dos.appendChild(log);
      if (!locked && !still && d.r && !d.r.includes('–')) { const rate = parseFloat(d.r.replace(',', '.')), s0 = performance.now(), dec = (d.r.split(/[.,]/)[1] || '00').replace(/\D/g, '').length || 2;
        const cnt = now => { if (dead) return; const u = Math.min(1, (now - s0) / 700); rb.textContent = u < 1 ? (rate * u).toFixed(dec).replace('.', L === 'en' ? '.' : ',') + ' %' : d.r; if (u < 1) requestAnimationFrame(cnt); }; requestAnimationFrame(cnt); }
      const lines = locked ? [t.lsrc] : [t.lsrc, t.lchk.replace('{d}', checkedAt ? fDate(checkedAt, true) : '—'), t.lupd.replace('{d}', b.upd ? fDate(b.upd, true) : '—'), t.lmove.replace('{m}', tx(d.last).toLowerCase())];
      const full = lines.join('\n'); clearInterval(typing); let i = 0;
      if (still) log.textContent = full; else typing = setInterval(() => { i += 2; log.textContent = full.slice(0, i); if (i >= full.length) clearInterval(typing); }, 16);
    }

    function start() {
      if (dead) return;
      const d3 = window.d3, G = window.PleromaGeo, DOTS = G.dots, LAND = G.land;
      const ctx = cv.getContext('2d'), proj = d3.geoOrthographic().clipAngle(90).precision(.4), path = d3.geoPath(proj, ctx), grat = d3.geoGraticule10();
      let W = 0, H = 0, R = 0, rot = [10, -25, 0], target = null, anim = null, pauseUntil = 0, drag = null;
      const t0 = performance.now();
      const size = () => { const dpr = Math.min(2, devicePixelRatio || 1); root.classList.toggle('nar', root.clientWidth < 900);
        W = stg.clientWidth; H = stg.clientHeight; if (!W || !H) return; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); R = Math.min(W, H) * .41; proj.scale(R).translate([W / 2, H / 2]); };
      const vis = p => d3.geoDistance(p, [-rot[0], -rot[1]]) < Math.PI / 2 - .02;
      function draw(now) {
        if (!W || !H) return;
        const tt = (now - t0) / 1000, cx = W / 2, cy = H / 2; proj.rotate(rot); ctx.clearRect(0, 0, W, H);
        let g = ctx.createRadialGradient(cx, cy, R * .9, cx, cy, R * 1.35); g.addColorStop(0, 'rgba(148,70,224,.35)'); g.addColorStop(1, 'rgba(148,70,224,0)');
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, R * 1.35, 0, 7); ctx.fill();
        g = ctx.createRadialGradient(cx - R * .35, cy - R * .4, R * .1, cx, cy, R); g.addColorStop(0, '#1a1030'); g.addColorStop(1, '#07050d');
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.fill();
        ctx.beginPath(); path(grat); ctx.strokeStyle = 'rgba(148,70,224,.16)'; ctx.lineWidth = .6; ctx.stroke();
        ctx.beginPath(); path(LAND); ctx.strokeStyle = 'rgba(176,124,240,.35)'; ctx.lineWidth = .7; ctx.stroke();
        const c0 = [-rot[0], -rot[1]];
        for (let i = 0; i < DOTS.length; i += 2) { const p = [DOTS[i] / 10, DOTS[i + 1] / 10], dd = d3.geoDistance(p, c0); if (dd > 1.54) continue;
          const xy = proj(p), a = Math.cos(dd); ctx.fillStyle = `rgba(${180 + 40 * a | 0},${130 + 60 * a | 0},255,${.25 + .7 * a})`; ctx.fillRect(xy[0] - .9, xy[1] - .9, 1.8, 1.8); }
        const sy = cy - R + ((tt * .22) % 1) * 2 * R;
        ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.clip();
        g = ctx.createLinearGradient(0, sy - 40, 0, sy + 2); g.addColorStop(0, 'rgba(124,255,160,0)'); g.addColorStop(1, 'rgba(124,255,160,.16)');
        ctx.fillStyle = g; ctx.fillRect(cx - R, sy - 40, 2 * R, 42); ctx.fillStyle = 'rgba(124,255,160,.5)'; ctx.fillRect(cx - R, sy, 2 * R, 1); ctx.restore();
        FLOWS.forEach(([a, b], k) => { const ip = d3.geoInterpolate(byId[a].p, byId[b].p), pp = (tt * .25 + k * .37) % 1.6, hot = target && (a === target.id || b === target.id);
          ctx.lineWidth = hot ? 1.6 : 1; let prev = null;
          for (let s = 0; s <= 48; s++) { const u = s / 48, p = ip(u); if (!vis(p)) { prev = null; continue; }
            const xy = proj(p), lift = Math.sin(Math.PI * u) * R * .08, n = Math.hypot(xy[0] - cx, xy[1] - cy) || 1, q = [xy[0] + (xy[0] - cx) / n * lift, xy[1] + (xy[1] - cy) / n * lift];
            if (prev && u <= Math.min(pp, 1)) { const fade = Math.max(0, 1 - Math.max(0, pp - 1) / .6); ctx.strokeStyle = hot ? `rgba(124,255,160,${.75 * fade})` : `rgba(176,124,240,${.5 * fade})`;
              ctx.beginPath(); ctx.moveTo(prev[0], prev[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); }
            prev = q; } });
        B.forEach((b, k) => { if (!vis(b.p)) return; const [x, y] = proj(b.p), on = target && target.id === b.id, pu = (tt * .8 + k * .13) % 1;
          ctx.strokeStyle = on ? `rgba(124,255,160,${1 - pu})` : `rgba(212,188,244,${.8 - .8 * pu})`; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(x, y, 4 + pu * (on ? 22 : 14), 0, 7); ctx.stroke();
          ctx.fillStyle = on ? '#7cffa0' : '#d4bcf4'; ctx.beginPath(); ctx.arc(x, y, on ? 4 : 3, 0, 7); ctx.fill();
          ctx.font = '500 12px "IBM Plex Mono", monospace'; ctx.fillStyle = on ? '#7cffa0' : 'rgba(236,235,242,.85)'; const o = on ? [12, -10] : (b.o || [9, -7]); ctx.fillText(b.s, x + o[0], y + o[1]);
          if (b.nw && b.nw.any) { const w = ctx.measureText(b.s).width; ctx.fillStyle = '#ff4d6a'; ctx.beginPath(); ctx.arc(x + o[0] + w + 5, y + o[1] - 8, 3, 0, 7); ctx.fill(); } });
        ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.strokeStyle = 'rgba(176,124,240,.55)'; ctx.lineWidth = 1.2; ctx.stroke();
        hk('rot').textContent = (((rot[0] % 360) + 360) % 360).toFixed(1) + '°'; hk('lat').textContent = (-rot[1]).toFixed(2) + '°'; hk('lon').textContent = ((((-rot[0] + 180) % 360) + 360) % 360 - 180).toFixed(2) + '°';
      }
      lock = (b, user) => {
        if (opened && opened !== b) leave();
        if (user) { pauseUntil = performance.now() + 20000; opened = b; }
        target = b; side.querySelectorAll('.bk').forEach(e => e.classList.toggle('on', e.dataset.id === b.id));
        ret.classList.remove('lock'); tag.classList.remove('on'); ph.textContent = t.tri;
        const from = rot.slice(), to = [-b.p[0], -b.p[1], 0]; if (to[0] - from[0] > 180) to[0] -= 360; if (from[0] - to[0] > 180) to[0] += 360;
        const ip = d3.interpolate(from, to), s = performance.now(), dur = still ? 0 : 1500;
        anim = now => { const u = dur ? Math.min(1, (now - s) / dur) : 1; rot = ip(d3.easeCubicInOut(u)); if (u >= 1) { anim = null; locked2(b); } };
        if (still) { anim(performance.now()); draw(performance.now()); }
      };
      const locked2 = b => { ret.classList.add('lock'); tag.classList.add('on'); tag.textContent = t.lockT + ' · ' + b.s; ph.textContent = t.locked; fiche(b); };
      dos.addEventListener('pointerenter', () => { pauseUntil = performance.now() + 30000; });
      dos.addEventListener('scroll', () => { pauseUntil = performance.now() + 30000; }, {passive: true});
      stg.addEventListener('pointerdown', e => { if (e.pointerType === 'touch') return; drag = {x: e.clientX, y: e.clientY, r: rot.slice()}; anim = null; stg.setPointerCapture(e.pointerId); pauseUntil = performance.now() + 15000; });
      stg.addEventListener('pointermove', e => { if (!drag) return; const k = 90 / R; rot = [drag.r[0] + (e.clientX - drag.x) * k, Math.max(-80, Math.min(80, drag.r[1] - (e.clientY - drag.y) * k)), 0];
        ret.classList.remove('lock'); tag.classList.remove('on'); ph.textContent = t.manual; if (still) draw(performance.now()); });
      const up = () => { drag = null; }; stg.addEventListener('pointerup', up); stg.addEventListener('pointercancel', up);
      /* sur mobile : on fait tourner d'un glissement horizontal, la page continue de défiler verticalement */
      let tch = null;
      stg.addEventListener('touchstart', e => { const p = e.touches[0]; tch = {x: p.clientX, y: p.clientY, r: rot.slice(), h: null}; pauseUntil = performance.now() + 15000; }, {passive: true});
      stg.addEventListener('touchmove', e => { if (!tch) return; const p = e.touches[0], dx = p.clientX - tch.x, dy = p.clientY - tch.y;
        if (tch.h == null && Math.hypot(dx, dy) > 8) tch.h = Math.abs(dx) > Math.abs(dy); if (!tch.h) return;
        e.preventDefault(); anim = null; rot = [tch.r[0] + dx * 90 / R, tch.r[1], 0]; ret.classList.remove('lock'); tag.classList.remove('on'); ph.textContent = t.manual; }, {passive: false});
      stg.addEventListener('touchend', () => { tch = null; });
      let idx = 0, nextAt = performance.now() + 5200;
      function loop(now) {
        if (dead) return;
        if (!root.isConnected) { if (!loop.off) loop.off = now; else if (now - loop.off > 1000) return destroy(); raf = requestAnimationFrame(loop); return; }
        loop.off = 0;
        if (anim) anim(now); else if (!drag && !target) rot[0] += .08;
        if (cb.checked && now > nextAt && now > pauseUntil && !drag) { idx = (idx + 1) % B.length; lock(B[idx]); nextAt = now + 6500; }
        draw(now); raf = requestAnimationFrame(loop);
      }
      ro = new ResizeObserver(() => { size(); draw(performance.now()); }); ro.observe(root); ro.observe(stg);
      size(); if (root.classList.contains('nar')) cb.checked = false;   /* sur mobile, la fiche ne change pas toute seule pendant la lecture */
      lock(B[0]);
      if (still) draw(performance.now()); else raf = requestAnimationFrame(loop);
    }
    let lock = (b, user) => { if (opened && opened !== b) leave(); if (user) opened = b; fiche(b); };
    fiche(B[0]);
    need().then(start, () => { ph.textContent = ''; });
    return root;
  }
  return {mount, preload: () => need().catch(() => {})};
})();
