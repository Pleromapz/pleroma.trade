/* Pleroma : globe des banques centrales (page Analyses macroéconomiques > Banques centrales).
   PleromaGlobe.mount(rows, 'fr' | 'en', {locked, href, checkedAt}) -> élément à insérer dans la page.
   rows = lignes de la table cb_live [{id, data, checked_at, updated_at}] ; vide si le visiteur n'est pas Elite.
   Aucune bibliothèque : projection du globe calculée ici. Le fond de carte (Natural Earth, domaine public) est téléchargé
   une seule fois depuis jsDelivr puis gardé dans le navigateur, pour un affichage immédiat aux visites suivantes. */
window.PleromaGlobe = (() => {
  const T = {
    fr: {live: 'En direct', chk: 'vérifié {t}', list: 'Banques suivies', tour: 'Balayage automatique', rl: 'Taux directeur',
      last: 'Dernière décision', next: 'Prochaine réunion', inf: 'Inflation', tone: 'Ton de la banque centrale', why: 'Pourquoi ce ton', decl: 'Déclarations récentes', now: 'Où en est-on',
      ind: 'Indicateurs surveillés', tools: 'Outils utilisés', com: 'Dernier communiqué', cal: 'Calendrier officiel', used: 'Utilisé',
      off: 'Officiel', press: 'Rapporté par la presse', none: 'Rien n’a été relevé pour le moment.', srcL: 'Source', hawk: 'Hawkish', dove: 'Dovish', strong: 'nettement', mild: 'plutôt',
      ndecl: n => n + ' déclaration' + (n > 1 ? 's' : ''), lockT: 'Cible verrouillée', proj: 'Projection orthographique', rot: 'Rotation',
      scan: 'Balayage…', tri: 'Triangulation…', locked: 'Verrouillé', manual: 'Manuel', lsrc: '> source : communiqué officiel', lchk: '> vérifié : {d}', lupd: '> dernier changement : {d}',
      lmove: '> dernier mouvement : {m}', tnext: 'prochaine réunion {d}', lock: 'Fiches réservées aux membres Elite', cta: 'Débloquer avec Elite', drag: 'Globe interactif : fais-le tourner en le glissant',
      nw: 'Nouveau', zoom: 'Vue rapprochée', holo: 'Projection holographique', prev: 'Déclaration précédente', next2: 'Déclaration suivante', ago: {now: 'à l’instant', m: 'il y a {n} min', h: 'il y a {n} h', d: 'le {d}'}},
    en: {live: 'Live', chk: 'checked {t}', list: 'Tracked banks', tour: 'Auto scan', rl: 'Policy rate',
      last: 'Last decision', next: 'Next meeting', inf: 'Inflation', tone: 'Central bank stance', why: 'Why this stance', decl: 'Recent statements', now: 'Where things stand',
      ind: 'Indicators watched', tools: 'Tools in use', com: 'Latest statement', cal: 'Official calendar', used: 'In use',
      off: 'Official', press: 'Reported by the press', none: 'Nothing noted for now.', srcL: 'Source', hawk: 'Hawkish', dove: 'Dovish', strong: 'clearly', mild: 'mildly',
      ndecl: n => n + ' statement' + (n > 1 ? 's' : ''), lockT: 'Target locked', proj: 'Orthographic projection', rot: 'Rotation',
      scan: 'Scanning…', tri: 'Triangulating…', locked: 'Locked', manual: 'Manual', lsrc: '> source: official statement', lchk: '> checked: {d}', lupd: '> last change: {d}',
      lmove: '> last move: {m}', tnext: 'next meeting {d}', lock: 'Profiles reserved for Elite members', cta: 'Unlock with Elite', drag: 'Interactive globe: drag to rotate',
      nw: 'New', zoom: 'Close-up', holo: 'Holographic projection', prev: 'Previous statement', next2: 'Next statement', ago: {now: 'just now', m: '{n} min ago', h: '{n} h ago', d: 'on {d}'}}
  };
  /* position des sièges (fixe) ; o = décalage de l'étiquette pour éviter les chevauchements en Europe */
  const META = {
    fed: {p: [-77.04, 38.89], o: [-34, 14], s: 'Fed', n: {fr: 'Réserve fédérale', en: 'Federal Reserve'}, c: {fr: 'Washington', en: 'Washington'}},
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
.pbg{--line:#1e1b2e;--line2:#2d2546;--ink:#ecebf2;--mute:#9a96ad;--dim:#6e6a82;--v:#9446e0;--v2:#b07cf0;--v3:#d4bcf4;--hit:#7cffa0;--fs:clamp(13.5px,.2vw + 10.5px,16px);
  position:relative;color:var(--ink);font:var(--fs)/1.5 Inter,system-ui,sans-serif;border-top:1px solid var(--line2);border-bottom:1px solid var(--line2);overflow:hidden;background:#05060a;display:flex;flex-direction:column}
.pbg *{box-sizing:border-box;min-width:0}
.pbg .mono{font-family:'IBM Plex Mono',ui-monospace,monospace}
.pbg .tp{flex:none;display:flex;align-items:center;gap:10px 16px;flex-wrap:wrap;padding:9px 18px;border-bottom:1px solid var(--line);background:linear-gradient(180deg,#0b0a14,#05060a);font-size:.9em;color:var(--mute)}
.pbg .tp .lv{display:inline-flex;align-items:center;gap:7px;color:var(--hit);font-weight:500}
.pbg .tp .lv i{width:7px;height:7px;border-radius:50%;background:var(--hit);box-shadow:0 0 10px var(--hit);animation:pbgbl 1.6s infinite}
.pbg .tp .ck{margin-left:auto}
@keyframes pbgbl{50%{opacity:.25}}
.pbg .top{flex:1 1 auto;min-height:300px;display:grid;grid-template-columns:clamp(200px,13vw,290px) minmax(0,1fr)}
.pbg .side{border-right:1px solid var(--line);padding:8px;background:#0b0c14;display:flex;flex-direction:column;gap:2px;overflow:hidden}
.pbg h4.h{font:600 .92em Inter,sans-serif;color:var(--v3);margin:2px 6px 6px}
.pbg .bk{position:relative;display:grid;grid-template-columns:10px minmax(0,1fr) auto;gap:2px 10px;align-items:center;width:100%;min-height:44px;padding:6px 10px;border:1px solid transparent;border-radius:10px;background:none;color:var(--ink);font:inherit;text-align:left;cursor:pointer}
.pbg .bk{flex:1 1 0;min-height:30px;max-height:76px;align-content:center}
.pbg.pbg-cmp .bk small{display:none}
.pbg.pbg-t1{--fs:13.5px}.pbg.pbg-t1 .top{min-height:250px}.pbg.pbg-t1 .cel{padding:7px 14px;gap:4px}
.pbg.pbg-t2{--fs:12.5px}.pbg.pbg-t2 .top{min-height:210px}.pbg.pbg-t2 .cel li{line-height:1.32}
.pbg.pbg-cmp .bk{padding:2px 10px}
.pbg.pbg-cmp .fb .cel,.pbg.pbg-cmp .fa .cel{padding:9px 16px}
.pbg .bk:hover{border-color:var(--line2);background:#11101c}
.pbg .bk:focus-visible{outline:2px solid var(--v2);outline-offset:1px}
.pbg .bk.on{border-color:var(--v);background:linear-gradient(90deg,rgba(148,70,224,.22),rgba(148,70,224,.04));box-shadow:0 0 0 1px rgba(148,70,224,.35)}
.pbg .bk>i{width:8px;height:8px;border-radius:50%;background:var(--v2);box-shadow:0 0 8px var(--v2)}
.pbg .bk.on>i{background:var(--hit);box-shadow:0 0 10px var(--hit)}
.pbg .bk b{display:block;font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.pbg .bk small{display:block;color:var(--mute);font-size:.88em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.pbg .bk em{font:600 .98em Inter,sans-serif;font-style:normal;color:var(--v3);font-variant-numeric:tabular-nums}
.pbg .bk .nw{grid-column:2/4;justify-self:start;font:600 .8em Inter,sans-serif;color:#f5c27a;border:1px solid rgba(245,194,122,.5);border-radius:5px;padding:0 5px}
.pbg .at{display:inline-flex;align-items:center;gap:9px;padding:4px 13px 4px 6px;border:1px solid rgba(148,70,224,.55);border-radius:999px;background:rgba(148,70,224,.1);color:var(--ink);font:500 1em Inter,sans-serif;cursor:pointer;user-select:none;transition:border-color .2s,background .2s}
.pbg .at:hover{border-color:var(--v2)}
.pbg .at input{position:absolute;opacity:0;width:1px;height:1px}
.pbg .at .sw{position:relative;width:30px;height:17px;border-radius:999px;background:#2d2546;transition:background .2s;flex:none}
.pbg .at .sw::after{content:"";position:absolute;top:2px;left:2px;width:13px;height:13px;border-radius:50%;background:#cfc7e6;transition:transform .2s,background .2s}
.pbg .at input:checked+.sw{background:var(--v)}
.pbg .at input:checked+.sw::after{transform:translateX(13px);background:#fff}
.pbg .at input:focus-visible+.sw{outline:2px solid var(--v2);outline-offset:2px}
.pbg .stg{position:relative;overflow:hidden;background:radial-gradient(60% 60% at 50% 50%,#160d2a 0%,#07060d 62%,#05060a 100%);touch-action:pan-y;cursor:grab}
.pbg .stg:active{cursor:grabbing}
.pbg canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
.pbg .grd{position:absolute;inset:0;pointer-events:none;background-image:linear-gradient(rgba(148,70,224,.06) 1px,transparent 1px),linear-gradient(90deg,rgba(148,70,224,.06) 1px,transparent 1px);background-size:44px 44px;-webkit-mask-image:radial-gradient(circle at 50% 50%,transparent 32%,#000 80%);mask-image:radial-gradient(circle at 50% 50%,transparent 32%,#000 80%)}
.pbg .scn{position:absolute;inset:0;pointer-events:none;background:repeating-linear-gradient(180deg,rgba(255,255,255,.025) 0 1px,transparent 1px 3px)}
.pbg .crs{position:absolute;inset:0;pointer-events:none}
.pbg .crs::before,.pbg .crs::after{content:"";position:absolute;background:rgba(176,124,240,.16)}
.pbg .crs::before{left:0;right:0;top:50%;height:1px}.pbg .crs::after{top:0;bottom:0;left:50%;width:1px}
.pbg .hud{position:absolute;font:.84em/1.55 'IBM Plex Mono',monospace;color:var(--mute);pointer-events:none}
.pbg .hud b{color:var(--v3);font-weight:500}
.pbg .h1{top:12px;left:16px}.pbg .h2{top:12px;right:16px;text-align:right}.pbg .h4{bottom:12px;right:16px;text-align:right}
.pbg .log{bottom:12px;left:16px;white-space:pre;max-width:46%;overflow:hidden;text-overflow:ellipsis}
.pbg .ret{position:absolute;left:50%;top:50%;width:150px;height:150px;transform:translate(-50%,-50%);pointer-events:none;transition:width .6s cubic-bezier(.2,.8,.2,1),height .6s cubic-bezier(.2,.8,.2,1)}
.pbg .ret.lock{width:74px;height:74px}
.pbg .ret svg{width:100%;height:100%;overflow:visible}
.pbg .ret .c{stroke:var(--v2);fill:none;stroke-width:2}
.pbg .ret.lock .c{stroke:var(--hit)}
.pbg .ret .s{transform-origin:50% 50%;animation:pbgsp 6s linear infinite}
@keyframes pbgsp{to{transform:rotate(360deg)}}
.pbg .tag{white-space:nowrap;position:absolute;left:calc(50% + 52px);top:calc(50% - 64px);font:500 .84em 'IBM Plex Mono',monospace;color:var(--hit);padding:4px 8px;border:1px solid rgba(124,255,160,.5);background:rgba(5,6,10,.75);border-radius:4px;pointer-events:none;opacity:0;transition:opacity .3s}
.pbg .tag.on{opacity:1}
/* fiche de la banque, sous le globe, sur 2 lignes */
.pbg .fic{flex:none;position:relative;border-top:1px solid var(--line2);background:#0b0c14}
.pbg .fa,.pbg .fb{display:grid}
.pbg .fa{grid-template-columns:1.5fr 1fr .85fr 1.35fr 1fr 1fr;border-bottom:1px solid var(--line)}
.pbg .fb{grid-template-columns:1.5fr 1fr 1.05fr 1.45fr}
.pbg .cel{padding:9px 16px;border-left:1px solid var(--line);display:flex;flex-direction:column;gap:6px}
.pbg .cel:first-child{border-left:0}
.pbg .cel h4{font:600 .95em Inter,sans-serif;color:#d9c4f7;margin:0 0 2px;letter-spacing:.01em;display:flex;align-items:center}
.pbg .cel>span.k{font:600 .95em Inter,sans-serif;color:#d9c4f7;display:flex;align-items:center}
.pbg .cel strong.v{font-weight:500;font-size:1.06em;line-height:1.35;font-variant-numeric:tabular-nums}
.pbg .idn h3{font:400 clamp(18px,1.15vw,26px)/1.08 Jost,sans-serif;margin:0}
.pbg .idn .sub{color:var(--mute);font-size:.95em}
.pbg .idn .lk2{display:flex;gap:6px 14px;flex-wrap:wrap;font-size:.92em}
.pbg .idn .lk2 a{color:var(--v3);text-decoration:none;border-bottom:1px solid rgba(212,188,244,.3)}
.pbg .idn .lk2 a:hover{border-color:var(--v3)}
.pbg .rate{background:radial-gradient(120% 140% at 0 0,rgba(148,70,224,.22),transparent 60%),#0d0b18;box-shadow:inset 0 0 0 1px rgba(148,70,224,.55)}
.pbg .rate b{font:600 clamp(24px,1.6vw,36px)/1.05 Inter,sans-serif;color:#fff;white-space:nowrap;letter-spacing:-.01em;font-variant-numeric:tabular-nums}
.pbg .rate .rx{display:flex;flex-wrap:wrap;gap:4px 16px;font-size:.95em;color:var(--ink);margin-top:2px}
.pbg .rate .rx span{display:inline-flex;align-items:center;white-space:nowrap}
.pbg .rate .rx strong{color:#fff;font-weight:600;margin-left:6px;font-variant-numeric:tabular-nums}
.pbg .tone{display:flex;align-items:baseline;gap:8px}
.pbg .tone strong{font:500 1.15em Jost,sans-serif}.pbg .tone strong.h{color:#ff8fa8}.pbg .tone strong.d{color:#7cffa0}
.pbg .tone small{color:var(--ink);font-size:.95em}
.pbg .zone{position:relative;height:8px;border-radius:4px;background:linear-gradient(90deg,#7cffa0,#2d2546 50%,#ff8fa8);margin-top:4px}
.pbg .zone i{position:absolute;top:50%;width:14px;height:14px;border-radius:50%;background:#fff;border:3px solid var(--v);transform:translate(-50%,-50%);box-shadow:0 0 12px var(--v2);transition:left .6s}
.pbg .zl{display:flex;justify-content:space-between;font-size:.88em;color:var(--mute)}
.pbg .cel ul{margin:0;padding-left:17px;display:grid;gap:3px}
.pbg .cel li{line-height:1.42}
.pbg .cel li::marker{color:var(--v2)}
.pbg .cel li.n{list-style:none;margin-left:-15px}
.pbg ul.tl{list-style:none;padding:0;margin-top:4px}
.pbg ul.tl li{display:flex;gap:8px;align-items:flex-start}
.pbg ul.tl b{flex:none;font:600 .84em Inter,sans-serif;color:#7cffa0;border:1px solid rgba(124,255,160,.5);background:rgba(124,255,160,.08);border-radius:6px;padding:1px 7px;margin-top:2px}
.pbg .sub2{margin-top:10px}
.pbg .dcl{display:grid;gap:8px}
.pbg .dc{border:1px solid var(--line2);border-radius:10px;padding:8px 11px;background:#0d0b18}
.pbg .dc.p{border-color:rgba(245,194,122,.45)}
.pbg .dc .hd{display:flex;gap:6px 8px;align-items:center;flex-wrap:wrap;font-size:.9em;color:var(--mute);margin-bottom:4px}
.pbg .dc .tg{font:600 .92em Inter,sans-serif;border-radius:5px;padding:0 6px;color:#7cffa0;border:1px solid rgba(124,255,160,.4)}
.pbg .dc.p .tg{color:#f5c27a;border-color:rgba(245,194,122,.5)}
.pbg .dc p{margin:0;line-height:1.45}
.pbg .dc a{font-size:.9em;color:var(--v3)}
.pbg .dn{color:var(--dim);margin:0}
.pbg .cel h4 .pg{margin-left:auto;display:inline-flex;align-items:center;gap:6px;font:500 .9em Inter,sans-serif;color:var(--mute)}
.pbg .cel h4 .pg button{width:24px;height:24px;display:grid;place-items:center;border:1px solid var(--line2);background:#0d0b18;color:var(--v3);border-radius:6px;cursor:pointer;font:inherit;line-height:1;padding:0}
.pbg .cel h4 .pg button:hover{border-color:var(--v)}
.pbg .nu{display:inline-block;flex:none;width:8px;height:8px;border-radius:50%;background:#ff4d6a;box-shadow:0 0 0 3px rgba(255,77,106,.18),0 0 10px #ff4d6a;vertical-align:middle;margin-right:7px;animation:pbgnu 1.8s ease-in-out infinite}
@keyframes pbgnu{50%{box-shadow:0 0 0 5px rgba(255,77,106,.06),0 0 14px #ff4d6a}}
.pbg .bk>.nu{position:absolute;top:6px;right:6px;margin:0}
.pbg .tick{flex:none;border-top:1px solid var(--line);background:#07070d;overflow:hidden;white-space:nowrap;font:.9em 'IBM Plex Mono',monospace;color:var(--mute);padding:7px 0}
.pbg .tick div{display:inline-block;padding-left:100%;animation:pbgtk 170s linear infinite}
.pbg .tick span{margin-right:42px}.pbg .tick b{color:var(--v3);font-weight:500}
@keyframes pbgtk{to{transform:translateX(-100%)}}
.pbg .lk{filter:blur(6px);opacity:.75;user-select:none;pointer-events:none}
.pbg .kb{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);z-index:2;display:flex;align-items:center;gap:12px 18px;flex-wrap:wrap;justify-content:center;border:1px solid rgba(148,70,224,.6);background:rgba(18,12,32,.92);border-radius:14px;padding:14px 18px;box-shadow:0 18px 50px -16px rgba(148,70,224,.7)}
.pbg .kb span{font:500 1em Inter,sans-serif}
.pbg .kb a{display:inline-flex;align-items:center;background:var(--v);color:#fff;font:600 .95em Inter,sans-serif;padding:10px 16px;border-radius:10px;text-decoration:none;box-shadow:0 6px 22px rgba(148,70,224,.45)}
.pbg .kb a:hover{background:#a35bf0}
/* téléphone et petites fenêtres : tout l'un sous l'autre */
.pbg.pbg-nar .top{display:flex;flex-direction:column}
.pbg.pbg-nar .stg{order:-1;height:min(92vw,460px);flex:none}
.pbg.pbg-nar .side{border-right:0;border-bottom:1px solid var(--line);display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:4px}
.pbg.pbg-nar .side h4.h{grid-column:1/-1}
.pbg.pbg-nar .bk small,.pbg.pbg-nar .bk .cy,.pbg.pbg-nar .tag,.pbg.pbg-nar .hud.h1,.pbg.pbg-nar .hud.log{display:none}
.pbg.pbg-nar .fa{grid-template-columns:1fr 1fr}
.pbg.pbg-nar .fa .idn,.pbg.pbg-nar .fa .tn{grid-column:1/-1}
.pbg.pbg-nar .fb{grid-template-columns:1fr}
.pbg.pbg-nar .cel{border-left:0;border-top:1px solid var(--line)}
.pbg.pbg-nar .kb{top:24px;transform:translateX(-50%);width:calc(100% - 24px)}
/* introduction : anneau de chargement, logo, puis zoom qui révèle le globe */
.pbg .intro{position:absolute;inset:0;z-index:6;display:grid;place-items:center;background:radial-gradient(50% 50% at 50% 50%,#130a24 0%,#05060a 70%);transition:opacity .6s ease,background-color .6s}
.pbg .intro.out{opacity:0;pointer-events:none}
.pbg .intro .ib,.pbg .intro .wm{translate:0 var(--dy,0px)}
.pbg .intro .ib{position:relative;width:150px;height:150px;display:grid;place-items:center}
.pbg .intro svg.ir{position:absolute;inset:0;width:100%;height:100%;transform:rotate(-90deg);transition:opacity .35s,transform .6s cubic-bezier(.2,.8,.2,1)}
.pbg .intro svg.ir circle{fill:none;stroke-width:2}
.pbg .intro .pc{font:500 22px 'IBM Plex Mono',monospace;color:var(--v3);letter-spacing:.04em;transition:opacity .3s}
.pbg .intro .lg{position:absolute;inset:18px;display:grid;place-items:center;opacity:0;transform:scale(.7);transition:opacity .45s ease,transform .5s cubic-bezier(.2,.8,.2,1)}
.pbg .intro .lg svg{width:100%;height:100%;filter:drop-shadow(0 0 22px rgba(148,70,224,.7))}
.pbg .intro .wm{position:absolute;top:calc(50% + 92px);left:50%;transform:translateX(-50%);font:300 22px Jost,sans-serif;letter-spacing:.55em;padding-left:.55em;color:var(--ink);white-space:nowrap;opacity:0;transition:opacity .45s ease .1s,letter-spacing .7s ease}
.pbg .intro.s2 .pc,.pbg .intro.s2 svg.ir{opacity:0}
.pbg .intro.s2 svg.ir{transform:rotate(-90deg) scale(1.25)}
.pbg .intro.s2 .lg{opacity:1;transform:scale(1)}
.pbg .intro.s2 .wm{opacity:1;letter-spacing:.42em}
.pbg .intro.s3 .lg{transform:scale(9);opacity:0;transition:transform .8s cubic-bezier(.6,0,.4,1),opacity .6s ease .2s}
.pbg .intro.s3 .wm{opacity:0;transition:opacity .25s}
.pbg .tp,.pbg .top,.pbg .fic,.pbg .tick{transition:opacity .7s ease,transform .7s cubic-bezier(.2,.8,.2,1),filter .7s}
.pbg.pbg-pre .tp,.pbg.pbg-pre .fic,.pbg.pbg-pre .tick{opacity:0;transform:translateY(14px);filter:blur(4px)}
.pbg.pbg-pre .side{opacity:0;transform:translateX(-14px)}
.pbg .side{transition:opacity .7s ease .15s,transform .7s cubic-bezier(.2,.8,.2,1) .15s}
.pbg .fic{transition-delay:.2s}.pbg .tick{transition-delay:.3s}
@media (prefers-reduced-motion:reduce){.pbg *,.pbg *::before,.pbg *::after{animation:none!important;transition:none!important}}`;
  const E = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };
  /* contenu fictif pour les non-Elite (flouté, jamais les vraies données) */
  const DEMO = {r: '0,00 %', last: {fr: 'Décision de la dernière réunion', en: 'Decision at the last meeting'}, inf: {fr: '0,0 %', en: '0.0%'}, rl: {fr: 'Taux directeur', en: 'Policy rate'},
    next: {fr: 'Date de la réunion', en: 'Meeting date'},
    tone: {s: 1, fr: ['Lecture du ton réservée aux membres Elite.', 'Mise à jour après chaque communiqué officiel.'], en: ['Stance reading reserved for Elite members.', 'Updated after each official statement.']},
    now: {fr: ['Résumé du dernier communiqué officiel.', 'Points clés à retenir pour les marchés.', 'Perspectives annoncées par la banque.'], en: ['Summary of the latest official statement.', 'Key points for markets.', 'Outlook given by the bank.']},
    ind: {fr: ['Inflation', 'Emploi', 'Croissance'], en: ['Inflation', 'Jobs', 'Growth']}, tools: [], decl: []};

  /* ---- fond de carte : téléchargé une fois, calculé, puis gardé dans le navigateur ---- */
  const GK = 'pleroma-geo-v2';
  let GEO = null;
  try { const g = JSON.parse(localStorage.getItem(GK) || 'null'); if (g && g.d && g.r) GEO = g; } catch (e) {}
  function decodeTopo(topo) {   /* lecture du format TopoJSON (contours des terres), sans bibliothèque */
    const tr = topo.transform, arcs = topo.arcs.map(a => { let x = 0, y = 0; return a.map(p => { x += p[0]; y += p[1]; return tr ? [x * tr.scale[0] + tr.translate[0], y * tr.scale[1] + tr.translate[1]] : [p[0], p[1]]; }); });
    const ring = ids => { const out = []; ids.forEach(i => { const a = i < 0 ? arcs[~i].slice().reverse() : arcs[i]; a.forEach((p, k) => { if (k || !out.length) out.push(p); }); }); return out; };
    const rings = [], polys = [];
    const geom = g => { if (g.type === 'GeometryCollection') g.geometries.forEach(geom); else if (g.type === 'Polygon') { const p = g.arcs.map(ring); polys.push(p); p.forEach(r => rings.push(r)); } else if (g.type === 'MultiPolygon') g.arcs.forEach(pa => { const p = pa.map(ring); polys.push(p); p.forEach(r => rings.push(r)); }); };
    geom(topo.objects.land); return {rings, polys};
  }
  let geoP = null;
  function geo() {
    if (GEO) return Promise.resolve(GEO);
    return geoP = geoP || fetch('https://cdn.jsdelivr.net/npm/world-atlas@2.0.2/land-110m.json').then(r => { if (!r.ok) throw 0; return r.json(); }).then(topo => {
      const {rings, polys} = decodeTopo(topo);
      /* carte plate des terres (1 px = 0,5°) pour poser les points tous les 1,5° en tenant compte de la latitude */
      const W = 720, H = 360, c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d');
      x.fillStyle = '#fff';
      polys.forEach(p => { x.beginPath(); p.forEach(r => r.forEach(([lo, la], k) => { const X = (lo + 180) * 2, Y = (90 - la) * 2; k ? x.lineTo(X, Y) : x.moveTo(X, Y); })); x.fill('evenodd'); });
      const px = x.getImageData(0, 0, W, H).data, d = [];
      for (let la = -84; la <= 84; la += 1.5) { const st = 1.5 / Math.max(.2, Math.cos(la * Math.PI / 180)), off = (Math.round(la / 1.5) % 2) * st / 2;
        for (let lo = -180 + off; lo < 180; lo += st) { const i = Math.round((90 - la) * 2), j = Math.round((lo + 180) * 2);
          if (i >= 0 && i < H && j >= 0 && j < W && px[(i * W + j) * 4 + 3] > 128) d.push(Math.round(lo * 10), Math.round(la * 10)); } }
      const r = rings.map(rg => { const o = []; rg.forEach(([lo, la]) => o.push(Math.round(lo * 10), Math.round(la * 10))); return o; });
      GEO = {d, r}; try { localStorage.setItem(GK, JSON.stringify(GEO)); } catch (e) {}
      return GEO;
    }).catch(e => { geoP = null; throw e; });
  }
  /* préchargement discret dès l'ouverture du site */
  (window.requestIdleCallback || (f => setTimeout(f, 1500)))(() => { geo().catch(() => {}); });

  /* carte détaillée (1:50 000 000) pour la vue rapprochée, sur ordinateur seulement : chargée au premier besoin */
  let HI = null, hiP = null;
  function hiGeo() {
    if (HI) return Promise.resolve(HI);
    return hiP = hiP || fetch('https://cdn.jsdelivr.net/npm/world-atlas@2.0.2/land-50m.json').then(r => { if (!r.ok) throw 0; return r.json(); })
      .then(topo => { HI = decodeTopo(topo).rings.map(r => { let a = 1e9, b = -1e9, c = 1e9, d = -1e9; r.forEach(([x, y]) => { if (x < a) a = x; if (x > b) b = x; if (y < c) c = y; if (y > d) d = y; }); return {r, bb: [a, b, c, d]}; }); return HI; })
      .catch(e => { hiP = null; throw e; });
  }
  let holoP = null;
  const holoLib = () => window.PleromaHolo ? Promise.resolve() : (holoP = holoP || new Promise((ok, ko) => { const x = document.createElement('script'); x.src = 'bc-holo.js?v=2'; x.onload = ok; x.onerror = () => { holoP = null; ko(); }; document.head.appendChild(x); }));
  const EMPTY = {s: [], f: [], h: 1, w: 1};
  const model = id => window.PleromaHolo ? window.PleromaHolo.model(id) : EMPTY;

  /* ---- maths du globe (projection orthographique) ---- */
  const RAD = Math.PI / 180;
  const vec = (lo, la) => { const c = Math.cos(la * RAD); return [c * Math.cos(lo * RAD), c * Math.sin(lo * RAD), Math.sin(la * RAD)]; };
  const slerp = (a, b) => { const A = vec(a[0], a[1]), B = vec(b[0], b[1]), w = Math.acos(Math.max(-1, Math.min(1, A[0] * B[0] + A[1] * B[1] + A[2] * B[2]))), s = Math.sin(w) || 1;
    return u => { const k1 = Math.sin((1 - u) * w) / s, k2 = Math.sin(u * w) / s, x = k1 * A[0] + k2 * B[0], y = k1 * A[1] + k2 * B[1], z = k1 * A[2] + k2 * B[2];
      return [Math.atan2(y, x) / RAD, Math.atan2(z, Math.hypot(x, y)) / RAD]; }; };
  let lastSeen = 0;   /* dernière image affichée du globe : évite de rejouer l'introduction lors d'une simple mise à jour */
  const ease = u => u < .5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;

  function mount(rows, lang, opts) {
    opts = opts || {};
    const L = lang === 'en' ? 'en' : 'fr', t = T[L], loc = L === 'en' ? 'en-GB' : 'fr-FR', locked = !!opts.locked;
    if (!document.getElementById('pbg-css')) { const x = E('style'); x.id = 'pbg-css'; x.textContent = css; document.head.appendChild(x); }
    const tx = o => o == null ? '' : typeof o === 'string' ? o : (o[L] != null && o[L] !== '' ? o[L] : (o.fr != null ? o.fr : ''));
    const txa = o => !o ? [] : Array.isArray(o) ? o : (o[L] && o[L].length ? o[L] : (o.fr || []));
    const byRow = {}; (rows || []).forEach(r => { if (r && r.id && META[r.id]) byRow[r.id] = r; });
    const B = ORDER.map(id => { const m = META[id], r = byRow[id], d = locked || !r ? DEMO : r.data;
      return {id, p: m.p, o: m.o, s: tx(m.s), n: tx(d.name) || tx(m.n), c: tx(d.city) || tx(m.c), real: !!r && !locked, upd: r && r.updated_at, d}; });
    const byId = Object.fromEntries(B.map(b => [b.id, b]));

    /* nouveautés : dernière version vue de chaque fiche gardée dans le navigateur (par compte), comparée dans la langue du visiteur.
       Première visite : tout est considéré comme vu. Une fiche redevient « vue » quand le visiteur l'a ouverte puis la quitte. */
    const SK = 'pleroma-cb-seen-v1';
    const who = (() => { try { const x = JSON.parse(localStorage.getItem('sb-sqmwcbydxiacabnasmws-auth-token') || 'null'); return x && x.user ? x.user.id : ''; } catch (e) { return ''; } })();
    let seen = {}; try { const c = JSON.parse(localStorage.getItem(SK) || 'null'); if (c && c.u === who && c.b) seen = c.b; } catch (e) {}
    const saveSeen = () => { try { localStorage.setItem(SK, JSON.stringify({u: who, b: seen})); } catch (e) {} };
    if (!locked) { let ch = false; B.forEach(b => { if (b.real && !seen[b.id]) { seen[b.id] = b.d; ch = true; } }); if (ch) saveSeen(); }
    const J = x => JSON.stringify(x == null ? null : x);
    const vis = x => Array.isArray(x) && x.length && x[0] && x[0].k ? x.map(o => [tx(o.k), o.v]) : (x && typeof x === 'object' && !Array.isArray(x) && ('fr' in x || 'en' in x)) ? tx(x) : x;
    const items = (d, k) => { const a = d[k]; if (k === 'now' || k === 'ind') return txa(a);
      return (a || []).map(x => k === 'tools' ? J([tx(x.k), tx(x.v)]) : J([x.date, tx(x.txt)])); };
    const diff = b => { const o = seen[b.id], d = b.d, z = {any: false, f: {}, items: {}};
      if (locked || !b.real || !o) return z;
      const f = k => { z.f[k] = true; z.any = true; };
      ['r', 'rl', 'rx', 'last', 'inf', 'next_at', 'next_note', 'com', 'cal'].forEach(k => { if (J(vis(d[k])) !== J(vis(o[k]))) f(k); });
      if (J([d.tone && d.tone.s, txa(d.tone)]) !== J([o.tone && o.tone.s, txa(o.tone)])) f('tone');
      ['now', 'ind', 'tools', 'decl'].forEach(k => { const cur = items(d, k), ok = new Set(items(o, k).map(J));
        z.items[k] = cur.map(x => !ok.has(J(x))); if (z.items[k].some(Boolean)) f(k); });
      return z; };
    B.forEach(b => { b.nw = diff(b); });
    const dot = () => E('span', 'nu');

    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const checkedAt = opts.checkedAt || (rows || []).reduce((m, r) => (r.checked_at && (!m || r.checked_at > m)) ? r.checked_at : m, null);
    const fDate = (iso, time) => { if (!iso) return ''; const dt = new Date(iso.length <= 10 ? iso + 'T12:00:00Z' : iso);
      const o = {day: 'numeric', month: 'short', year: 'numeric'}; if (time && iso.length > 10) { o.hour = '2-digit'; o.minute = '2-digit'; } if (iso.length <= 10) o.timeZone = 'UTC'; return dt.toLocaleString(loc, o); };
    const ago = iso => { if (!iso) return ''; const s = (Date.now() - new Date(iso)) / 1000; if (s < 90) return t.ago.now; if (s < 3600) return t.ago.m.replace('{n}', Math.round(s / 60)); if (s < 86400) return t.ago.h.replace('{n}', Math.round(s / 3600)); return t.ago.d.replace('{d}', fDate(iso)); };
    const nextTxt = d => d.next_at ? fDate(d.next_at, true) + (d.next_note ? ' (' + tx(d.next_note) + ')' : '') : tx(d.next);

    const root = E('div', 'pbg');
    /* introduction (sauf si le bloc vient juste d'être affiché : simple mise à jour des données) */
    /* une seule fois par visite : rejouée seulement quand le site a été fermé puis rouvert */
    const seenIntro = (() => { try { return sessionStorage.getItem('pleroma-cb-intro') === '1'; } catch (e) { return false; } })();
    const doIntro = !seenIntro && !matchMedia('(prefers-reduced-motion: reduce)').matches && Date.now() - lastSeen > 2500;
    if (doIntro) { try { sessionStorage.setItem('pleroma-cb-intro', '1'); } catch (e) {} }
    let introT = doIntro ? Infinity : 0, introEl = null;   /* moment où le globe commence à grandir */
    if (doIntro) {
      root.classList.add('pbg-pre');
      const ov = E('div', 'intro'), ib = E('div', 'ib'); ov.appendChild(ib); introEl = ov;
      ib.innerHTML = '<svg class="ir" viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" stroke="rgba(148,70,224,.22)"/><circle class="pr" cx="50" cy="50" r="46" stroke="#b07cf0" stroke-linecap="round" stroke-dasharray="289" stroke-dashoffset="289" style="filter:drop-shadow(0 0 6px #9446e0)"/></svg>';
      const pc = E('div', 'pc', '0 %'); ib.appendChild(pc);
      const lg = E('div', 'lg'); const src = document.querySelector('.hero-mark svg.mark') || document.querySelector('svg.mark');
      if (src) { const c = src.cloneNode(true); c.setAttribute('class', 'mark'); c.removeAttribute('width'); c.removeAttribute('height'); lg.appendChild(c); } ib.appendChild(lg);
      ov.appendChild(E('div', 'wm', 'PLEROMA')); root.appendChild(ov);
      const pr = ib.querySelector('.pr'), t0i = performance.now(), D = 950;
      const step = now => { if (dead) return; const u = Math.min(1, (now - t0i) / D), e = 1 - Math.pow(1 - u, 3);
        pr.style.strokeDashoffset = String(289 * (1 - e)); pc.textContent = Math.round(e * 100) + ' %'; if (u < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
      setTimeout(() => ov.classList.add('s2'), D + 80);
      setTimeout(() => { ov.classList.add('s3'); introT = performance.now() + 150; setTimeout(() => { root.classList.remove('pbg-pre'); ov.classList.add('out'); }, 260); }, D + 900);
      setTimeout(() => ov.remove(), D + 1900);
    }
    const tp = E('div', 'tp'); root.appendChild(tp);
    const lv = E('span', 'lv'); lv.appendChild(E('i')); lv.appendChild(document.createTextNode(t.live)); tp.appendChild(lv);
    const clk = E('span', 'mono'); tp.appendChild(clk);
    const ck = E('span', 'ck'); tp.appendChild(ck);
    const top = E('div', 'top'); root.appendChild(top);
    /* liste */
    const side = E('div', 'side'); top.appendChild(side); side.appendChild(E('h4', 'h', t.list));
    B.forEach(b => { const x = E('button', 'bk'); x.type = 'button'; x.dataset.id = b.id; x.appendChild(E('i'));
      const sp = E('span'); const bb = E('b', '', b.s); bb.appendChild(E('span', 'cy', ' · ' + tx(META[b.id].c))); sp.appendChild(bb); sp.appendChild(E('small', '', b.n)); x.appendChild(sp);
      x.appendChild(E('em', locked ? 'lk' : '', locked ? '0,00 %' : (b.d.rs || b.d.r || '')));
      const nd = !locked && b.d.decl ? b.d.decl.length : 0; if (nd) x.appendChild(E('span', 'nw', t.ndecl(nd)));
      if (b.nw.any) { const n = dot(); n.title = t.nw; x.appendChild(n); x.setAttribute('aria-label', b.s + ' · ' + t.nw); }
      x.addEventListener('click', () => lock(b, true)); side.appendChild(x); });
    const au = E('label', 'at'); const cb = E('input'); cb.type = 'checkbox'; cb.checked = true; au.appendChild(cb); au.appendChild(E('span', 'sw')); au.appendChild(E('span', '', t.tour)); clk.after(au);
    /* globe */
    const stg = E('div', 'stg'); stg.setAttribute('aria-label', t.drag); top.appendChild(stg);
    const cv = E('canvas'); stg.appendChild(cv); stg.appendChild(E('div', 'grd')); const crs = E('div', 'crs'); stg.appendChild(crs); stg.appendChild(E('div', 'scn'));
    const ret = E('div', 'ret'); ret.innerHTML = '<svg viewBox="0 0 100 100"><path class="c" d="M0 22V0h22M78 0h22v22M100 78v22H78M22 100H0V78"/><g class="s"><circle cx="50" cy="50" r="38" fill="none" stroke="rgba(176,124,240,.45)" stroke-width="1" stroke-dasharray="4 7"/></g><circle cx="50" cy="50" r="2.5" fill="#7cffa0"/></svg>'; stg.appendChild(ret);
    const tag = E('div', 'tag', t.lockT); stg.appendChild(tag);
    const hud = (c, html) => { const h = E('div', 'hud ' + c); h.innerHTML = html; stg.appendChild(h); return h; };
    hud('h1', t.proj + '<br>' + t.rot + ' <b data-k="rot">0.0°</b>'); hud('h2', 'Lat <b data-k="lat">--</b><br>Lon <b data-k="lon">--</b>');
    const ph = hud('h4', t.scan); const log = hud('log', '');
    const hk = k => stg.querySelector('[data-k="' + k + '"]');
    /* fiche */
    const fic = E('div', 'fic'); fic.setAttribute('aria-live', 'polite'); root.appendChild(fic);
    const tick = E('div', 'tick'); const tin = E('div'); tick.appendChild(tin); root.appendChild(tick);
    if (locked) tin.textContent = ' ';
    else B.concat(B).forEach(b => { const s = E('span'); s.appendChild(E('b', '', b.s)); s.appendChild(document.createTextNode(' ' + (b.d.r || '') + ' · ' + tx(b.d.last).toLowerCase() + ' · ' + t.tnext.replace('{d}', nextTxt(b.d)))); tin.appendChild(s); });

    const TZF = new Intl.DateTimeFormat(loc, {hour: '2-digit', minute: '2-digit', second: '2-digit'});
    const TZN = (() => { try { const z = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; const c = z.split('/').pop().replace(/_/g, ' '); return c && z !== 'UTC' ? c : (L === 'en' ? 'local time' : 'heure locale'); } catch (e) { return ''; } })();
    const clock = () => { clk.textContent = TZF.format(new Date()) + (TZN ? ' · ' + TZN : ''); ck.textContent = checkedAt ? t.chk.replace('{t}', ago(checkedAt)) : ''; };
    clock(); const ci = setInterval(clock, 1000);

    let dead = false, raf = 0, typing = null, ro = null, opened = null, scrolled = false;
    const markSeen = b => { if (!b || !b.real || !b.nw.any) return; seen[b.id] = b.d; saveSeen(); b.nw = diff(b);
      const x = side.querySelector('.bk[data-id="' + b.id + '"] > .nu'); if (x) x.remove(); };
    const leave = () => { if (opened) { markSeen(opened); opened = null; } };
    window.addEventListener('pagehide', leave);
    function destroy() { if (dead) return; leave(); window.removeEventListener('pagehide', leave); window.removeEventListener('resize', fit); dead = true; root._dead = true; cancelAnimationFrame(raf); clearInterval(ci); clearInterval(typing); if (ro) ro.disconnect(); }
    root._destroy = destroy;

    /* taille : toute la largeur de la fenêtre et, sur ordinateur, toute la hauteur visible sous les onglets */
    function fit() {
      if (dead || !root.isConnected || !root.parentNode) return;
      const cw = document.documentElement.clientWidth, pl = root.parentNode.getBoundingClientRect().left;
      root.style.width = cw + 'px'; root.style.marginLeft = Math.round(-pl) + 'px';   /* bord à bord */
      const nav = document.querySelector('nav'), hdr = nav ? nav.getBoundingClientRect().height : 68;
      const prev = root.previousElementSibling, tabsH = prev ? prev.getBoundingClientRect().height + 18 : 0;
      const H = innerHeight - hdr - tabsH - 22, nar = cw < 900 || H < 520;
      root.classList.toggle('pbg-nar', nar);
      if (nar) root.style.minHeight = ''; else { root.style.minHeight = H + 'px'; root.classList.toggle('pbg-cmp', H < 820); tighten(H); }
      /* on place la page tout de suite (avant le premier affichage) pour que les onglets et le bloc soient à l'écran, sans à-coup */
      const goTo = () => { const pv = root.previousElementSibling, ref = pv && pv.isConnected ? pv : root; if (!root.isConnected) return scrollY;
        const y = Math.max(0, Math.round(ref.getBoundingClientRect().top + scrollY - hdr - 10)); if (Math.abs(scrollY - y) > 3) window.scrollTo({top: y, behavior: 'instant'}); return y; };
      if (!scrolled) { scrolled = true;
        /* le site défile en douceur par défaut : on le neutralise le temps de se placer, et on tient la position quelques images
           (sinon un retour en haut lancé juste avant continuerait et ferait bouger l'écran) */
        const html = document.documentElement, sb = html.style.scrollBehavior; html.style.scrollBehavior = 'auto'; goTo();
        let n = 0; const hold = () => { if (dead || userScrolled || !root.isConnected) { html.style.scrollBehavior = sb; return; } goTo(); centerIntro(hdr); if (++n < 30) requestAnimationFrame(hold); else html.style.scrollBehavior = sb; };
        requestAnimationFrame(hold); }
      centerIntro(hdr);
    }
    /* l'animation d'introduction est centrée sur la partie visible de l'écran (sous le menu) */
    function centerIntro(hdr) { if (!introEl || !introEl.isConnected) return; const r = root.getBoundingClientRect();
      const c = Math.min(Math.max((hdr + innerHeight) / 2, r.top + 110), r.bottom - 140);   /* centre de l'écran sous le menu, sans sortir du bloc */
      introEl.style.setProperty('--dy', Math.round(c - (r.top + r.height / 2)) + 'px'); }
    /* si la fiche dépasse l'écran, on resserre un peu le texte plutôt que de faire défiler */
    function tighten(H) { if (!H) return; root.classList.remove('pbg-t1', 'pbg-t2'); if (root.offsetHeight > H + 2) root.classList.add('pbg-t1'); if (root.offsetHeight > H + 2) { root.classList.remove('pbg-t1'); root.classList.add('pbg-t2'); } }
    let userScrolled = false; const us = () => { userScrolled = true; };
    ['wheel', 'touchmove', 'keydown'].forEach(ev => window.addEventListener(ev, us, {passive: true, once: true}));
    window.addEventListener('resize', fit);

    function fiche(b) {
      const d = b.d, nw = b.nw || {f: {}, items: {}}, lk = locked ? 'lk' : '';
      fic.textContent = '';
      const cel = (cls, title, n) => { const c = E('div', 'cel ' + (cls || '')); if (title) { const h = E('h4', '', title); if (n) h.prepend(dot()); c.appendChild(h); } return c; };
      const ul = (arr, cls, nf) => { const u = E('ul', cls || ''); arr.forEach((x, i) => { const li = E('li', nf && nf[i] ? 'n' : '', x); if (nf && nf[i]) li.prepend(dot()); u.appendChild(li); }); return u; };
      const kv = (cls, k, v, n) => { const c = cel(cls + ' ' + lk); const s = E('span', 'k', k); if (n) s.prepend(dot()); c.appendChild(s); c.appendChild(E('strong', 'v', v || '—')); return c; };
      /* ligne 1 : identité, taux, décision, réunion, inflation, ton */
      const fa = E('div', 'fa'); fic.appendChild(fa);
      const id = cel('idn'); id.appendChild(E('h3', '', b.n)); id.appendChild(E('div', 'sub', b.c));
      if (!locked) { const l2 = E('div', 'lk2'); [[t.com, d.com, nw.f.com], [t.cal, d.cal, nw.f.cal]].forEach(([k, v, n]) => { if (!v || !/^https?:\/\//.test(v[1] || '')) return;
        const a = E('a', '', k + ' ↗'); a.href = v[1]; a.target = '_blank'; a.rel = 'noopener'; a.title = v[0]; const w = E('span'); if (n) w.appendChild(dot()); w.appendChild(a); l2.appendChild(w); }); id.appendChild(l2); }
      fa.appendChild(id);
      const rc = cel('rate ' + lk); const rk = E('span', 'k', tx(d.rl) || t.rl); if (nw.f.r || nw.f.rl) rk.prepend(dot()); rc.appendChild(rk); const rb = E('b', '', d.r || '—'); rc.appendChild(rb); if (!locked && Array.isArray(d.rx) && d.rx.length) { const rx = E('div', 'rx'); d.rx.forEach(o => { const sp = E('span', '', tx(o.k)); if (nw.f.rx) sp.prepend(dot()); sp.appendChild(E('strong', '', o.v)); rx.appendChild(sp); }); rc.appendChild(rx); } fa.appendChild(rc);
      fa.appendChild(kv('', t.inf, tx(d.inf), nw.f.inf));
      const tn = d.tone || {s: 1}, ts = tn.s || 1, tc = cel('tn ' + lk, t.tone, nw.f.tone);
      const to = E('div', 'tone'); to.appendChild(E('strong', ts > 0 ? 'h' : 'd', ts > 0 ? t.hawk : t.dove)); to.appendChild(E('small', '', Math.abs(ts) === 2 ? t.strong : t.mild)); tc.appendChild(to);
      const z = E('div', 'zone'); const zi = E('i'); zi.style.left = ({'-2': 8, '-1': 32, '1': 68, '2': 92})[ts] + '%'; z.appendChild(zi); tc.appendChild(z);
      const zl = E('div', 'zl'); zl.appendChild(E('span', '', t.dove)); zl.appendChild(E('span', '', t.hawk)); tc.appendChild(zl); fa.appendChild(tc);
      fa.appendChild(kv('', t.last, tx(d.last), nw.f.last));
      fa.appendChild(kv('', t.next, locked ? tx(DEMO.next) : nextTxt(d), nw.f.next_at || nw.f.next_note));
      /* ligne 2 : où en est-on, pourquoi ce ton, déclarations, indicateurs et outils */
      const fb = E('div', 'fb'); fic.appendChild(fb);
      const c1 = cel(lk, t.now); c1.appendChild(ul(txa(d.now), '', nw.items.now)); fb.appendChild(c1);
      const c2 = cel(lk, t.why, nw.f.tone); c2.appendChild(ul(txa(tn))); fb.appendChild(c2);
      const c3 = cel(lk, t.decl); const dl = locked ? [] : (d.decl || []);
      if ((nw.items.decl || []).some(Boolean)) c3.firstChild.prepend(dot());
      if (!dl.length) c3.appendChild(E('p', 'dn', t.none));
      else {
        const card = x => { const i = dl.indexOf(x), c = E('div', 'dc ' + (x.k === 'o' ? 'o' : 'p')); const h = E('div', 'hd'); if ((nw.items.decl || [])[i]) h.appendChild(dot());
          h.appendChild(E('span', 'tg', x.k === 'o' ? t.off : t.press)); h.appendChild(E('span', '', fDate(x.date) + ' · ' + tx(x.who))); c.appendChild(h);
          c.appendChild(E('p', '', tx(x.txt)));
          if (x.src && /^https?:\/\//.test(x.src[1] || '')) { const a = E('a', '', t.srcL + ' : ' + x.src[0]); a.href = x.src[1]; a.target = '_blank'; a.rel = 'noopener'; c.appendChild(a); }
          return c; };
        const w = E('div', 'dcl'); c3.appendChild(w);
        let di = 0; const show = () => { w.textContent = ''; w.appendChild(card(dl[di])); if (pn) pn.textContent = (di + 1) + '/' + dl.length; };
        let pn = null;
        if (dl.length > 1) { const pg = E('span', 'pg'); const bp = E('button', '', '‹'), bn = E('button', '', '›'); bp.type = bn.type = 'button'; bp.setAttribute('aria-label', t.prev); bn.setAttribute('aria-label', t.next2);
          pn = E('span'); bp.addEventListener('click', () => { di = (di + dl.length - 1) % dl.length; show(); }); bn.addEventListener('click', () => { di = (di + 1) % dl.length; show(); });
          pg.appendChild(bp); pg.appendChild(pn); pg.appendChild(bn); c3.firstChild.appendChild(pg); }
        show();
      }
      const c4 = cel(lk, t.ind); c4.appendChild(ul(txa(d.ind), '', nw.items.ind));
      if (!locked && d.tools && d.tools.length) { const h = E('h4', 'sub2', t.tools); c4.appendChild(h); const u = E('ul', 'tl');
        d.tools.forEach((x, i) => { const li = E('li'); if ((nw.items.tools || [])[i]) li.appendChild(dot()); li.appendChild(E('b', '', t.used)); const sp = E('span'); sp.appendChild(E('strong', '', tx(x.k))); sp.appendChild(document.createTextNode(' : ' + tx(x.v))); li.appendChild(sp); u.appendChild(li); });
        c4.appendChild(u); }
      fb.appendChild(c4); fb.appendChild(c3);   /* indicateurs et outils, puis déclarations récentes à droite */
      if (locked) { const k = E('div', 'kb'); k.appendChild(E('span', '', t.lock)); const a = E('a', '', t.cta); a.href = opts.href || '#offres'; k.appendChild(a); fic.appendChild(k); }
      if (!locked && !still && d.r && !d.r.includes('–')) { const rate = parseFloat(d.r.replace(',', '.')), s0 = performance.now(), dec = (d.r.split(/[.,]/)[1] || '00').replace(/\D/g, '').length || 2;
        const cnt = now => { if (dead) return; const u = Math.min(1, (now - s0) / 700); rb.textContent = u < 1 ? (rate * u).toFixed(dec).replace('.', L === 'en' ? '.' : ',') + ' %' : d.r; if (u < 1) requestAnimationFrame(cnt); }; requestAnimationFrame(cnt); }
      const lines = locked ? [t.lsrc] : [t.lsrc, t.lchk.replace('{d}', checkedAt ? fDate(checkedAt, true) : '—'), t.lupd.replace('{d}', b.upd ? fDate(b.upd, true) : '—'), t.lmove.replace('{m}', tx(d.last).toLowerCase())];
      if (root.isConnected && root.style.minHeight) tighten(parseFloat(root.style.minHeight));
      const full = lines.join('\n'); clearInterval(typing); let i = 0;
      if (still) log.textContent = full; else typing = setInterval(() => { i += 2; log.textContent = full.slice(0, i); if (i >= full.length) clearInterval(typing); }, 16);
    }

    /* ---- globe ---- */
    const ctx = cv.getContext('2d');
    let W = 0, H = 0, R = 0, GX = 0, GY = 0, rot = [10, -25], target = null, anim = null, pauseUntil = 0, drag = null, G = GEO;
    /* vue rapprochée (ordinateur) : gz = globe décalé à gauche, lz = loupe ouverte ; zb = banque affichée dans la loupe */
    let dprCap = 2.5, perf = {n: 0, t: 0};   /* qualité adaptée : si l'ordinateur peine, on baisse un peu la définition */
    let wide = false, gz = 0, lz = 0, zb = null, arrived = false, manual = false, holoT = 0, lastNow = 0, near = null, nearFor = null;
    const t0 = performance.now();
    const size = () => { W = stg.clientWidth; H = stg.clientHeight; if (!W || !H) return;
      const big = !root.classList.contains('pbg-nar'), dpr = Math.min(dprCap, big ? Math.min(2.5, Math.max(2, devicePixelRatio || 1)) : Math.min(2, Math.max(1.5, devicePixelRatio || 1)));
      ctx.imageSmoothingEnabled = true;
      cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); wide = !root.classList.contains('pbg-nar') && W >= 760;
      if (wide) { hiGeo().catch(() => {}); holoLib().then(() => { B.forEach(b => model(b.id)); }).catch(() => {}); } };
    let sl0, cl0, sp0, cp0;
    const setRot = () => { sl0 = Math.sin(-rot[0] * RAD); cl0 = Math.cos(-rot[0] * RAD); sp0 = Math.sin(-rot[1] * RAD); cp0 = Math.cos(-rot[1] * RAD); };
    /* renvoie [x, y, profondeur] ; profondeur > 0 = face visible */
    const P = (lo, la) => { const l = lo * RAD, p = la * RAD, cp = Math.cos(p), sp = Math.sin(p), cl = Math.cos(l), sl = Math.sin(l);
      const cd = cl * cl0 + sl * sl0, sd = sl * cl0 - cl * sl0;   /* cos et sin de (lon - lon0) */
      return [GX + R * cp * sd, GY - R * (cp0 * sp - sp0 * cp * cd), sp0 * sp + cp0 * cp * cd]; };
    const line = pts => { let on = false; ctx.beginPath(); for (const q of pts) { if (q[2] > 0) { on ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]); on = true; } else on = false; } ctx.stroke(); };
    const GRAT = []; for (let lo = -180; lo < 180; lo += 10) { const m = []; for (let la = -80; la <= 80; la += 4) m.push([lo, la]); GRAT.push(m); }
    for (let la = -80; la <= 80; la += 10) { const m = []; for (let lo = -180; lo <= 180; lo += 4) m.push([lo, la]); GRAT.push(m); }
    const FL = FLOWS.map(([a, b]) => { const f = slerp(byId[a].p, byId[b].p), pts = []; for (let s = 0; s <= 48; s++) pts.push(f(s / 48)); return {a, b, pts}; });
    const ZD = 9;   /* rayon de la vue rapprochée, en degrés */
    function nearRings(b) {   /* contours détaillés autour de la banque (sinon ceux du globe) */
      if (nearFor === b.id + (HI ? 'h' : 'l')) return near;
      const [lo, la] = b.p, dl = (ZD + 6) / Math.max(.25, Math.cos(la * RAD)), out = [];
      if (HI) HI.forEach(o => { if (o.bb[1] >= lo - dl && o.bb[0] <= lo + dl && o.bb[3] >= la - ZD - 6 && o.bb[2] <= la + ZD + 6) out.push(o.r); });
      else if (G) G.r.forEach(rg => { const r = []; for (let i = 0; i < rg.length; i += 2) r.push([rg[i] / 10, rg[i + 1] / 10]); if (r.some(([x, y]) => Math.abs(x - lo) < dl && Math.abs(y - la) < ZD + 6)) out.push(r); });
      nearFor = b.id + (HI ? 'h' : 'l'); return near = out;
    }
    function holo(b, bx, by, k, tt) {
      const M = model(b.id), sc = k / Math.max(M.w, M.h * .58), a = tt * .42, ca = Math.cos(a), sa = Math.sin(a), ce = Math.cos(.36), se = Math.sin(.36);
      const pr = p => { const x = p[0] * ca - p[2] * sa, z = p[0] * sa + p[2] * ca; return [bx + x * sc, by - (p[1] * ce + z * se) * sc]; };
      const prog = Math.min(1, (tt - holoT) / 1.3), lvl = prog * M.h * 1.001, fl = .78 + .22 * Math.sin(tt * 21) * Math.sin(tt * 6.7);
      ctx.save(); ctx.globalCompositeOperation = 'lighter';
      /* socle et faisceau */
      const rx = M.w * sc * 1.25, ry = rx * se;
      let g = ctx.createLinearGradient(0, by, 0, by - M.h * sc * 1.15); g.addColorStop(0, 'rgba(124,255,160,.16)'); g.addColorStop(1, 'rgba(124,255,160,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(bx - rx, by); ctx.lineTo(bx - rx * .75, by - M.h * sc * 1.15); ctx.lineTo(bx + rx * .75, by - M.h * sc * 1.15); ctx.lineTo(bx + rx, by); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = 'rgba(124,255,160,.55)'; ctx.lineWidth = 1; ctx.setLineDash([4, 5]); ctx.lineDashOffset = -tt * 20;
      ctx.beginPath(); ctx.ellipse(bx, by, rx, ry, 0, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.ellipse(bx, by, rx * .7, ry * .7, 0, 0, 7); ctx.stroke(); ctx.setLineDash([]);
      /* bâtiment en fil de fer, qui se construit de bas en haut */
      /* faces translucides (volume) */
      ctx.fillStyle = `rgba(124,255,160,${.045 * fl})`;
      M.f.forEach(q => { if (q.every(p => p[1] <= lvl)) { ctx.beginPath(); q.forEach((p, i) => { const A = pr(p); i ? ctx.lineTo(A[0], A[1]) : ctx.moveTo(A[0], A[1]); }); ctx.closePath(); ctx.fill(); } });
      /* tout le fil de fer en un seul tracé, dessiné deux fois (halo + trait net) : fluide même avec beaucoup de détails */
      const P2 = new Path2D();
      for (const [p0, q0] of M.s) { let p = p0, q = q0; if (p[1] > lvl && q[1] > lvl) continue;
        if (p[1] > lvl || q[1] > lvl) { if (p[1] > q[1]) { const x = p; p = q; q = x; } const u = (lvl - p[1]) / ((q[1] - p[1]) || 1); q = [p[0] + (q[0] - p[0]) * u, lvl, p[2] + (q[2] - p[2]) * u]; }
        const ax = p[0] * ca - p[2] * sa, az = p[0] * sa + p[2] * ca, bx2 = q[0] * ca - q[2] * sa, bz = q[0] * sa + q[2] * ca;
        P2.moveTo(bx + ax * sc, by - (p[1] * ce + az * se) * sc); P2.lineTo(bx + bx2 * sc, by - (q[1] * ce + bz * se) * sc); }
      ctx.strokeStyle = `rgba(124,255,160,${.2 * fl})`; ctx.lineWidth = 2.8; ctx.stroke(P2);
      ctx.strokeStyle = `rgba(214,255,226,${.88 * fl})`; ctx.lineWidth = .85; ctx.stroke(P2);
      /* bande lumineuse qui parcourt le bâtiment */
      const yb = by - ((tt * .5) % 1) * M.h * sc * ce * (prog < 1 ? prog : 1) - 2;
      g = ctx.createLinearGradient(0, yb - 10, 0, yb + 2); g.addColorStop(0, 'rgba(124,255,160,0)'); g.addColorStop(1, 'rgba(124,255,160,.22)');
      ctx.fillStyle = g; ctx.fillRect(bx - M.w * sc * 1.1, yb - 10, M.w * sc * 2.2, 12);
      ctx.restore();
    }
    function lens(b, tt) {
      const e = ease(Math.min(1, lz)), LR = Math.min(W * .21, H * .345), gR = W * .29 + Math.min(W * .26, H * .42), LX = Math.min(W - LR - 46, Math.max(gR + LR + 60, (gR + W) / 2)), LY = H * .5, r = LR * e;
      if (r < 2) return;
      /* lien entre le globe et la loupe */
      const q = P(b.p[0], b.p[1]);
      if (q[2] > 0) { const zr = R * Math.sin(ZD * RAD), ang = Math.atan2(LY - q[1], LX - q[0]);
        ctx.strokeStyle = `rgba(124,255,160,${.7 * e})`; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(q[0], q[1], zr, 0, 7); ctx.stroke();
        ctx.setLineDash([3, 6]); ctx.lineDashOffset = -tt * 30; ctx.beginPath(); ctx.moveTo(q[0] + Math.cos(ang) * zr, q[1] + Math.sin(ang) * zr); ctx.lineTo(LX - Math.cos(ang) * r, LY - Math.sin(ang) * r); ctx.stroke(); ctx.setLineDash([]); }
      ctx.save(); ctx.beginPath(); ctx.arc(LX, LY, r, 0, 7); ctx.clip();
      let g = ctx.createRadialGradient(LX, LY, 0, LX, LY, r); g.addColorStop(0, '#140b26'); g.addColorStop(1, '#06050c'); ctx.fillStyle = g; ctx.fillRect(LX - r, LY - r, 2 * r, 2 * r);
      /* carte locale : projection centrée sur la banque, très agrandie */
      const S = LR / (ZD * RAD), MY = LY + LR * .32, l0 = b.p[0] * RAD, p0 = b.p[1] * RAD, sP = Math.sin(p0), cP = Math.cos(p0);
      const PL = (lo, la) => { const l = lo * RAD - l0, p = la * RAD, cp = Math.cos(p), sp = Math.sin(p), cl = Math.cos(l);
        return [LX + S * cp * Math.sin(l), MY - S * (cP * sp - sP * cp * cl), sP * sp + cP * cp * cl]; };
      ctx.strokeStyle = 'rgba(148,70,224,.22)'; ctx.lineWidth = .6;
      const g0 = Math.round(b.p[0]), g1 = Math.round(b.p[1]);
      for (let d = -18; d <= 18; d++) { const m = [], n = []; for (let k = -18; k <= 18; k += .5) { m.push(PL(g0 + d, g1 + k)); n.push(PL(g0 + k * 1.6, g1 + d)); } line(m); line(n); }
      const rings = nearRings(b);
      ctx.fillStyle = 'rgba(148,70,224,.13)'; ctx.strokeStyle = 'rgba(196,160,255,.8)'; ctx.lineWidth = 1.1;
      rings.forEach(rg => { ctx.beginPath(); let on = false; rg.forEach(([x, y]) => { const p = PL(x, y); if (p[2] > 0) { on ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); on = true; } }); ctx.fill(); ctx.stroke(); });
      /* lignes de balayage */
      ctx.fillStyle = 'rgba(255,255,255,.035)'; for (let y = LY - r; y < LY + r; y += 3) ctx.fillRect(LX - r, y, 2 * r, 1);
      /* position exacte */
      const c = PL(b.p[0], b.p[1]), pu = (tt * .9) % 1;
      ctx.strokeStyle = 'rgba(124,255,160,.35)'; ctx.setLineDash([2, 4]); ctx.beginPath(); ctx.moveTo(LX - r, c[1]); ctx.lineTo(LX + r, c[1]); ctx.moveTo(c[0], LY - r); ctx.lineTo(c[0], LY + r); ctx.stroke(); ctx.setLineDash([]);
      ctx.strokeStyle = `rgba(124,255,160,${1 - pu})`; ctx.beginPath(); ctx.arc(c[0], c[1], 5 + pu * 26, 0, 7); ctx.stroke();
      holo(b, c[0], c[1], LR * .66, tt);
      ctx.fillStyle = '#7cffa0'; ctx.beginPath(); ctx.arc(c[0], c[1], 3.5, 0, 7); ctx.fill();
      ctx.restore();
      /* cadran */
      ctx.strokeStyle = `rgba(176,124,240,${.8 * e})`; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(LX, LY, r, 0, 7); ctx.stroke();
      ctx.strokeStyle = `rgba(176,124,240,${.5 * e})`; ctx.lineWidth = 1; const sp = tt * .08;
      for (let k = 0; k < 72; k++) { const a = sp + k * Math.PI / 36, l = k % 6 ? 5 : 11; ctx.beginPath(); ctx.moveTo(LX + Math.cos(a) * (r + 4), LY + Math.sin(a) * (r + 4)); ctx.lineTo(LX + Math.cos(a) * (r + 4 + l), LY + Math.sin(a) * (r + 4 + l)); ctx.stroke(); }
      ctx.strokeStyle = `rgba(124,255,160,${.85 * e})`; ctx.lineWidth = 2; [0, 2.1, 4.2].forEach(o => { ctx.beginPath(); ctx.arc(LX, LY, r + 20, -tt * .35 + o, -tt * .35 + o + .5); ctx.stroke(); });
      const fz = Math.round(Math.max(11, Math.min(14, LR / 20)));
      ctx.font = `500 ${fz}px "IBM Plex Mono", monospace`; ctx.fillStyle = `rgba(124,255,160,${e})`; ctx.textAlign = 'center';
      ctx.fillText(t.zoom.toUpperCase() + ' · ' + b.s + ' · ' + tx(META[b.id].c), LX, LY - r - 30);
      ctx.fillStyle = `rgba(154,150,173,${e})`;
      ctx.fillText(`${Math.abs(b.p[1]).toFixed(4)}° ${b.p[1] >= 0 ? 'N' : 'S'} · ${Math.abs(b.p[0]).toFixed(4)}° ${b.p[0] >= 0 ? 'E' : (L === 'en' ? 'W' : 'O')}`, LX, LY + r + 36);
      ctx.fillText(t.holo, LX, LY + r + 36 + fz * 1.45); ctx.textAlign = 'start';
    }
    function draw(now) {
      if (!W || !H) return;
      const dt = Math.min(.1, (now - (lastNow || now)) / 1000); lastNow = now;
      const ready = introT !== Infinity && now > introT + 700, gzT = wide && target && !manual && ready ? 1 : 0, lzT = gzT && arrived && zb ? 1 : 0;
      gz += (gzT - gz) * Math.min(1, dt * 3.2); lz += (lzT - lz) * Math.min(1, dt * (lzT ? 2.6 : 7)); if (still) { gz = gzT; lz = lzT; }
      const eg = ease(Math.min(1, Math.max(0, gz))), R0 = Math.min(W * .46, H * .43), R1 = Math.min(W * .26, H * .42);
      const ik = introT === Infinity ? .02 : introT ? Math.max(.02, ease(Math.min(1, Math.max(0, (now - introT) / 1000)))) : 1;
      R = (R0 + (R1 - R0) * eg) * ik; GX = W / 2 + (W * .29 - W / 2) * eg * ik; GY = H / 2;
      ret.style.left = GX + 'px'; tag.style.left = (GX + 52) + 'px'; crs.style.transform = 'translateX(' + (GX - W / 2) + 'px)';
      setRot();
      const tt = (now - t0) / 1000, cx = GX, cy = GY; ctx.clearRect(0, 0, W, H);
      let g = ctx.createRadialGradient(cx, cy, R * .9, cx, cy, R * 1.35); g.addColorStop(0, 'rgba(148,70,224,.35)'); g.addColorStop(1, 'rgba(148,70,224,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, R * 1.35, 0, 7); ctx.fill();
      g = ctx.createRadialGradient(cx - R * .35, cy - R * .4, R * .1, cx, cy, R); g.addColorStop(0, '#1a1030'); g.addColorStop(1, '#07050d');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.fill();
      ctx.strokeStyle = 'rgba(148,70,224,.16)'; ctx.lineWidth = .6; GRAT.forEach(m => line(m.map(q => P(q[0], q[1]))));
      if (G) {
        ctx.strokeStyle = 'rgba(176,124,240,.35)'; ctx.lineWidth = .7;
        G.r.forEach(rg => { const pts = []; for (let i = 0; i < rg.length; i += 2) pts.push(P(rg[i] / 10, rg[i + 1] / 10)); line(pts); });
        const D = G.d, sz = Math.max(.75, R / 340);
        /* points regroupés par intensité : 8 tracés au lieu de 5 000, beaucoup plus rapide */
        const bk = [[], [], [], [], [], [], [], []];
        for (let i = 0; i < D.length; i += 2) { const q = P(D[i] / 10, D[i + 1] / 10); if (q[2] < .03) continue; bk[Math.min(7, q[2] * 8 | 0)].push(q[0], q[1]); }
        bk.forEach((pts, j) => { if (!pts.length) return; const a = (j + .5) / 8, rr = sz * (.7 + .5 * a); ctx.fillStyle = `rgba(${180 + 40 * a | 0},${130 + 60 * a | 0},255,${.3 + .7 * a})`;
          ctx.beginPath(); for (let i = 0; i < pts.length; i += 2) { ctx.moveTo(pts[i] + rr, pts[i + 1]); ctx.arc(pts[i], pts[i + 1], rr, 0, 6.283); } ctx.fill(); });
      }
      const sy = cy - R + ((tt * .22) % 1) * 2 * R;
      ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.clip();
      g = ctx.createLinearGradient(0, sy - 40, 0, sy + 2); g.addColorStop(0, 'rgba(124,255,160,0)'); g.addColorStop(1, 'rgba(124,255,160,.16)');
      ctx.fillStyle = g; ctx.fillRect(cx - R, sy - 40, 2 * R, 42); ctx.fillStyle = 'rgba(124,255,160,.5)'; ctx.fillRect(cx - R, sy, 2 * R, 1); ctx.restore();
      FL.forEach((f, k) => { const pp = (tt * .25 + k * .37) % 1.6, hot = target && (f.a === target.id || f.b === target.id), fade = Math.max(0, 1 - Math.max(0, pp - 1) / .6);
        ctx.lineWidth = hot ? 1.6 : 1; ctx.strokeStyle = hot ? `rgba(124,255,160,${.75 * fade})` : `rgba(176,124,240,${.5 * fade})`;
        let prev = null; ctx.beginPath();
        f.pts.forEach((p, s) => { const u = s / 48, q = P(p[0], p[1]); if (q[2] <= .02 || u > Math.min(pp, 1)) { prev = null; return; }
          const lift = Math.sin(Math.PI * u) * R * .08, n = Math.hypot(q[0] - cx, q[1] - cy) || 1, x = q[0] + (q[0] - cx) / n * lift, y = q[1] + (q[1] - cy) / n * lift;
          prev ? ctx.lineTo(x, y) : ctx.moveTo(x, y); prev = 1; });
        ctx.stroke(); });
      const fs = Math.round(Math.max(12, Math.min(15, R / 22)));
      B.forEach((b, k) => { const q = P(b.p[0], b.p[1]); if (q[2] <= .02) return; const [x, y] = q, on = target && target.id === b.id, pu = (tt * .8 + k * .13) % 1;
        ctx.strokeStyle = on ? `rgba(124,255,160,${1 - pu})` : `rgba(212,188,244,${.8 - .8 * pu})`; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(x, y, 4 + pu * (on ? 22 : 14), 0, 7); ctx.stroke();
        ctx.fillStyle = on ? '#7cffa0' : '#d4bcf4'; ctx.beginPath(); ctx.arc(x, y, on ? 4 : 3, 0, 7); ctx.fill();
        ctx.font = `500 ${fs}px "IBM Plex Mono", monospace`; ctx.fillStyle = on ? '#7cffa0' : 'rgba(236,235,242,.85)'; const o = on ? [12, -10] : (b.o || [9, -7]); ctx.fillText(b.s, x + o[0], y + o[1]);
        if (b.nw.any) { const w = ctx.measureText(b.s).width; ctx.fillStyle = '#ff4d6a'; ctx.beginPath(); ctx.arc(x + o[0] + w + 5, y + o[1] - fs * .65, 3, 0, 7); ctx.fill(); } });
      ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.strokeStyle = 'rgba(176,124,240,.55)'; ctx.lineWidth = 1.2; ctx.stroke();
      if (wide && zb && lz > .01) lens(zb, tt);
      hk('rot').textContent = (((rot[0] % 360) + 360) % 360).toFixed(1) + '°'; hk('lat').textContent = (-rot[1]).toFixed(2) + '°'; hk('lon').textContent = ((((-rot[0] + 180) % 360) + 360) % 360 - 180).toFixed(2) + '°';
    }
    const locked2 = b => { ret.classList.add('lock'); ph.textContent = b.s + ' · ' + tx(META[b.id].c); zb = b; arrived = true; holoT = (performance.now() - t0) / 1000; };
    function lock(b, user) {
      if (opened && opened !== b) leave();
      if (user) { pauseUntil = performance.now() + 20000; opened = b; }
      target = b; manual = false; arrived = false; side.querySelectorAll('.bk').forEach(e => e.classList.toggle('on', e.dataset.id === b.id));
      ret.classList.remove('lock'); tag.classList.remove('on'); ph.textContent = t.tri; fiche(b);
      const from = rot.slice(), to = [-b.p[0], -b.p[1]]; if (to[0] - from[0] > 180) to[0] -= 360; if (from[0] - to[0] > 180) to[0] += 360;
      const s = performance.now(), dur = still ? 0 : 1300;
      anim = now => { const u = dur ? Math.min(1, (now - s) / dur) : 1, e = ease(u); rot = [from[0] + (to[0] - from[0]) * e, from[1] + (to[1] - from[1]) * e]; if (u >= 1) { anim = null; locked2(b); } };
      if (still) { anim(performance.now()); draw(performance.now()); }
    }
    fic.addEventListener('pointerenter', () => { pauseUntil = performance.now() + 30000; });
    fic.addEventListener('scroll', () => { pauseUntil = performance.now() + 30000; }, {passive: true, capture: true});
    stg.addEventListener('pointerdown', e => { if (e.pointerType === 'touch') return; drag = {x: e.clientX, y: e.clientY, r: rot.slice()}; anim = null; manual = true; arrived = false; stg.setPointerCapture(e.pointerId); pauseUntil = performance.now() + 15000; });
    stg.addEventListener('pointermove', e => { if (!drag) return; const k = 90 / R; rot = [drag.r[0] + (e.clientX - drag.x) * k, Math.max(-80, Math.min(80, drag.r[1] - (e.clientY - drag.y) * k))];
      ret.classList.remove('lock'); tag.classList.remove('on'); ph.textContent = t.manual; if (still) draw(performance.now()); });
    const up = () => { drag = null; }; stg.addEventListener('pointerup', up); stg.addEventListener('pointercancel', up);
    /* sur mobile : glisser horizontalement fait tourner le globe, la page continue de défiler verticalement */
    let tch = null;
    stg.addEventListener('touchstart', e => { const p = e.touches[0]; tch = {x: p.clientX, y: p.clientY, r: rot.slice(), h: null}; pauseUntil = performance.now() + 15000; }, {passive: true});
    stg.addEventListener('touchmove', e => { if (!tch) return; const p = e.touches[0], dx = p.clientX - tch.x, dy = p.clientY - tch.y;
      if (tch.h == null && Math.hypot(dx, dy) > 8) tch.h = Math.abs(dx) > Math.abs(dy); if (!tch.h) return;
      e.preventDefault(); anim = null; manual = true; arrived = false; rot = [tch.r[0] + dx * 90 / R, tch.r[1]]; ret.classList.remove('lock'); tag.classList.remove('on'); ph.textContent = t.manual; }, {passive: false});
    stg.addEventListener('touchend', () => { tch = null; });
    let idx = 0, nextAt = performance.now() + 6000, first = true;
    function loop(now) {
      if (dead) return;
      if (root.isConnected) lastSeen = Date.now();
      if (!root.isConnected) { if (!loop.off) loop.off = now; else if (now - loop.off > 1000) return destroy(); raf = requestAnimationFrame(loop); return; }
      if (loop.off || first) { loop.off = 0; first = false; fit(); size(); if (root.classList.contains('pbg-nar')) cb.checked = false; }
      if (anim) anim(now); else if (!drag && !target) rot[0] += .08;
      if (cb.checked && now > nextAt && now > pauseUntil && !drag) { idx = (idx + 1) % B.length; lock(B[idx]); nextAt = now + 7000; }
      draw(now); raf = requestAnimationFrame(loop);
      if (!document.hidden && dprCap > 1.25) { if (!perf.t) perf.t = now; perf.n++; if (now - perf.t > 2500) { const fps = perf.n * 1000 / (now - perf.t); perf.n = 0; perf.t = now; if (fps < 40) { dprCap = dprCap > 1.75 ? 1.5 : 1.25; size(); } } }
    }
    ro = new ResizeObserver(() => { size(); draw(performance.now()); }); ro.observe(stg);
    lock(B[0]);
    Promise.resolve().then(() => { if (!dead) { fit(); size(); } });   /* mise en place avant le premier affichage : pas de saut d'écran */
    if (!G) geo().then(g => { G = g; if (still) draw(performance.now()); }, () => {});
    if (still) requestAnimationFrame(() => { fit(); size(); draw(performance.now()); }); else raf = requestAnimationFrame(loop);
    return root;
  }
  return {mount, preload: () => geo().catch(() => {})};
})();
