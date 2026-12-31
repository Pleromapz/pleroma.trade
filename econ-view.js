/* Pleroma : rendu du calendrier économique (identique dans l'outil de publication et sur le site).
   PleromaEcon.render(conteneur, donnees, 'fr' | 'en', {edit, onChange})
   donnees = {month:'2026-12', postedAt, events:[{day:'2026-12-16', t:'2026-12-16T13:30:00Z' | null, c:'USD', fr, en, imp:0-3, fc, pr}]}
   t = heure exacte en UTC (null = toute la journée ou heure non fixée). edit = cellules modifiables et suppression de lignes. */
window.PleromaEcon = (() => {
  const T = {
    fr: {title: 'Calendrier économique', upd: 'Mis à jour le {d}', tz: 'Heures de votre appareil', tzH: 'Changements d’heure pris en compte automatiquement', time: 'Heure', ctry: 'Pays', imp: 'Importance',
      ev: 'Publication', fc: 'Prévision', pr: 'Précédent', ac: 'Réel', all: 'Journée', today: 'Aujourd’hui', tom: 'Demain', yest: 'Hier',
      next: 'Prochaine', inn: 'dans {t}', none: 'Aucune publication avec ces filtres.', countries: 'Pays', imps: 'Importance',
      high: 'Forte', med: 'Moyenne', low: 'Faible', fImp: 'Impact', fHi: 'Fort', fMd: 'Moyen', hol: 'Férié', del: 'Supprimer la ligne', cyc: 'Cliquer pour changer l’importance',
      go: 'Aller à aujourd’hui', flt: 'Filtres', ok: 'Voir les résultats', past: 'Voir les jours passés ({n})', hidePast: 'Masquer les jours passés', note: 'Horaires indicatifs : les instituts peuvent modifier leurs dates de publication.', empty: 'Aucune publication pour ce mois.'},
    en: {title: 'Economic calendar', upd: 'Updated {d}', tz: 'Your device time', tzH: 'Daylight saving changes handled automatically', time: 'Time', ctry: 'Country', imp: 'Impact',
      ev: 'Release', fc: 'Forecast', pr: 'Previous', ac: 'Actual', all: 'All day', today: 'Today', tom: 'Tomorrow', yest: 'Yesterday',
      next: 'Next', inn: 'in {t}', none: 'No release with these filters.', countries: 'Countries', imps: 'Impact',
      high: 'High', med: 'Medium', low: 'Low', fImp: 'Impact', fHi: 'High', fMd: 'Medium', hol: 'Holiday', del: 'Delete row', cyc: 'Click to change the impact',
      go: 'Jump to today', flt: 'Filters', ok: 'Show results', past: 'Show past days ({n})', hidePast: 'Hide past days', note: 'Indicative times: agencies may change their release dates.', empty: 'No release for this month.'}
  };
  const CT = {USD: ['US', 'États-Unis', 'United States'], EUR: ['EU', 'Zone euro', 'Euro area'], DEU: ['DE', 'Allemagne', 'Germany'], FRA: ['FR', 'France', 'France'], GBP: ['UK', 'Royaume-Uni', 'United Kingdom'],
    JPY: ['JP', 'Japon', 'Japan'], CNY: ['CN', 'Chine', 'China'], CHF: ['CH', 'Suisse', 'Switzerland'], CAD: ['CA', 'Canada', 'Canada'],
    AUD: ['AU', 'Australie', 'Australia'], NZD: ['NZ', 'Nouvelle-Zélande', 'New Zealand']};
  const ORDER = Object.keys(CT);
  const FLAG = {
    DEU: '<svg viewBox="0 0 30 20" aria-hidden="true"><rect width="30" height="6.67" fill="#000"/><rect y="6.67" width="30" height="6.67" fill="#dd0000"/><rect y="13.33" width="30" height="6.67" fill="#ffce00"/></svg>',
    FRA: '<svg viewBox="0 0 30 20" aria-hidden="true"><rect width="10" height="20" fill="#0055a4"/><rect x="10" width="10" height="20" fill="#fff"/><rect x="20" width="10" height="20" fill="#ef4135"/></svg>',
    USD: '<svg viewBox="0 0 30 20" aria-hidden="true"><rect width="30" height="20" fill="#b22234"/><path d="M0 2.3h30M0 5.4h30M0 8.5h30M0 11.6h30M0 14.7h30M0 17.8h30" stroke="#fff" stroke-width="1.55"/><rect width="13" height="10.8" fill="#3c3b6e"/></svg>',
    EUR: '<svg viewBox="0 0 30 20" aria-hidden="true"><rect width="30" height="20" fill="#039"/><g fill="#fc0"><circle cx="21.00" cy="10.00" r=".95"/><circle cx="20.20" cy="13.00" r=".95"/><circle cx="18.00" cy="15.20" r=".95"/><circle cx="15.00" cy="16.00" r=".95"/><circle cx="12.00" cy="15.20" r=".95"/><circle cx="9.80" cy="13.00" r=".95"/><circle cx="9.00" cy="10.00" r=".95"/><circle cx="9.80" cy="7.00" r=".95"/><circle cx="12.00" cy="4.80" r=".95"/><circle cx="15.00" cy="4.00" r=".95"/><circle cx="18.00" cy="4.80" r=".95"/><circle cx="20.20" cy="7.00" r=".95"/></g></svg>',
    GBP: '<svg viewBox="0 0 60 40" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="60" height="40" fill="#012169"/><path d="M0 0l60 40M60 0L0 40" stroke="#fff" stroke-width="7"/><path d="M0 0l60 40M60 0L0 40" stroke="#C8102E" stroke-width="2.5"/><path d="M30 0v40M0 20h60" stroke="#fff" stroke-width="11"/><path d="M30 0v40M0 20h60" stroke="#C8102E" stroke-width="6.5"/></svg>'
  };
  const TZ = [['Pacific/Honolulu', 'Honolulu'], ['America/Los_Angeles', 'Los Angeles'], ['America/Chicago', 'Chicago'], ['America/New_York', 'New York, Montréal'],
    ['America/Martinique', 'Martinique, Guadeloupe'], ['America/Sao_Paulo', 'São Paulo'], ['UTC', 'UTC'], ['Africa/Abidjan', 'Dakar, Abidjan'], ['Europe/London', 'Londres|London'],
    ['Africa/Casablanca', 'Casablanca'], ['Europe/Paris', 'Paris, Bruxelles, Berlin'], ['Africa/Lagos', 'Lagos, Kinshasa'], ['Europe/Athens', 'Athènes|Athens'],
    ['Africa/Johannesburg', 'Johannesburg'], ['Europe/Moscow', 'Moscou|Moscow'], ['Asia/Dubai', 'Dubaï|Dubai'], ['Indian/Reunion', 'La Réunion, Maurice|Réunion, Mauritius'],
    ['Asia/Kolkata', 'Bombay|Mumbai'], ['Asia/Bangkok', 'Bangkok'], ['Asia/Singapore', 'Singapour, Hong Kong|Singapore, Hong Kong'], ['Asia/Tokyo', 'Tokyo'],
    ['Australia/Sydney', 'Sydney'], ['Pacific/Noumea', 'Nouméa|Noumea'], ['Pacific/Auckland', 'Auckland']];
  const C = {panel: '#12141c', line: '#1f2230', line2: '#2a2e3e', text: '#e8e8ec', mute: '#8a8d99', dim: '#5d6070', vio: '#9446e0', hi: '#e0645c', md: '#e8a33d', lo: '#8a8d99'};
  let css = `
.pec{color:${C.text};font-family:Inter,system-ui,sans-serif;display:grid;gap:16px}
.pec .ech{display:flex;align-items:flex-end;justify-content:space-between;gap:8px 18px;flex-wrap:wrap}
.pec .ech h2{font:300 clamp(28px,3.6vw,40px)/1.05 Jost,Inter,sans-serif;margin:0;}
.pec .ech .ecu{color:${C.mute};font-size:13px}
.pec .ecb{border:1px solid rgba(148,70,224,.45);border-radius:16px;background:${C.panel};box-shadow:0 0 0 1px rgba(148,70,224,.12),0 14px 40px -20px rgba(148,70,224,.6);overflow:hidden;overflow:clip}
.pec .ecf{display:flex;flex-wrap:wrap;gap:10px 22px;align-items:center;padding:14px 16px;border-bottom:1px solid ${C.line2}}
/* la barre des filtres et la date du jour restent visibles en faisant défiler ; la date change dès qu'on passe au jour suivant */
.pec .ecf{position:sticky;top:var(--pec-top,0px);z-index:4;background:${C.panel};box-shadow:0 8px 18px -12px rgba(0,0,0,.8)}
.pec .ecd{position:sticky;top:calc(var(--pec-top,0px) + var(--pec-f,0px));z-index:3;background:#191a26!important;box-shadow:0 1px 0 ${C.line2}}
.pec .ecd.past{background:#15161f!important}
.pec thead th{position:sticky;top:calc(var(--pec-top,0px) + var(--pec-f,0px) + var(--pec-d,0px));z-index:2;background:${C.panel};box-shadow:inset 0 -1px 0 ${C.line2}}
@media(max-width:760px){.pec .ecf{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;padding:10px 12px;gap:8px 16px}.pec .ecf::-webkit-scrollbar{display:none}.pec .ecf .ecg{flex:none}}
.pec .ecf .ecg{display:flex;flex-wrap:wrap;gap:6px;align-items:center}
.pec .ecf .ecg>span{font-size:12px;color:${C.mute};margin-right:4px;text-transform:uppercase;letter-spacing:.06em}
.pec .ecf button{border:1px solid ${C.line2};background:none;color:${C.mute};border-radius:999px;padding:5px 11px;font:500 13px Inter,sans-serif;cursor:pointer}
.pec .ecf button.on{border-color:${C.vio};color:${C.text};background:rgba(148,70,224,.16)}
.pec .ecf .eib{display:inline-flex;align-items:center;gap:8px;padding:6px 14px 6px 11px;font-weight:600}
.pec .ecf .eib .imp{height:13px}
.pec .ecf .eib:not(.on) .imp i{background:${C.line2}!important}
.pec .ecf .eib.l3.on{border-color:${C.hi};background:rgba(224,100,92,.14)}
.pec .ecf .eib.l2.on{border-color:${C.md};background:rgba(232,163,61,.14)}
.pec .ecf .ectz{font:500 13px Inter,sans-serif;color:${C.text};padding:5px 10px;border:1px solid ${C.line2};border-radius:8px;background:#0d0f15;white-space:nowrap}
.pec .ecf select{background:#0d0f15;border:1px solid ${C.line2};color:${C.text};border-radius:8px;padding:5px 8px;font:500 13px Inter,sans-serif;max-width:250px}
.pec .ecd{padding:12px 16px 6px;font:600 16px Inter,sans-serif;border-top:1px solid ${C.line2};background:rgba(148,70,224,.07);display:flex;gap:10px;align-items:center}
.pec .ecd:first-of-type{border-top:0}
.pec .ecd.past{color:${C.mute}}
.pec .ecd small{font:600 11px Inter,sans-serif;color:#fff;background:${C.vio};border-radius:999px;padding:2px 9px}
.pec table{width:100%;border-collapse:collapse;font-size:14px;table-layout:fixed}
.pec col.t{width:76px}.pec col.c{width:84px}.pec col.i{width:92px}.pec col.ecv{width:98px}.pec col.ecx{width:36px}
.pec th{text-align:left;font:500 12px Inter,sans-serif;color:${C.mute};padding:9px 12px;border-bottom:1px solid ${C.line2};white-space:nowrap}
.pec th.ecv,.pec td.ecv{text-align:right}
.pec td{padding:10px 12px;border-bottom:1px solid ${C.line};vertical-align:middle}
.pec td.t{font-variant-numeric:tabular-nums;white-space:nowrap}
/* drapeaux ronds, avec un léger reflet et un contour fin */
.pec .fl{position:relative;display:inline-block;width:20px;height:20px;border-radius:50%;overflow:hidden;box-shadow:0 0 0 1.5px rgba(255,255,255,.22),0 2px 6px rgba(0,0,0,.45);flex:none}
.pec .fl svg{display:block;width:100%;height:100%}
.pec .fl::after{content:"";position:absolute;inset:0;border-radius:50%;background:radial-gradient(circle at 32% 28%,rgba(255,255,255,.35),rgba(255,255,255,0) 55%),linear-gradient(180deg,rgba(255,255,255,0) 55%,rgba(0,0,0,.18))}
.pec td.c .cw{display:inline-flex;align-items:center;gap:7px}
.pec .ecf button .fl{width:17px;height:17px;margin-right:7px;vertical-align:-4px}
.pec td.c span.cc{display:inline-block;font:600 11px ui-monospace,Menlo,monospace;border:1px solid ${C.line2};border-radius:6px;padding:2px 6px}
.pec td.e{overflow-wrap:anywhere}
.pec td.ecv{font-variant-numeric:tabular-nums;color:${C.mute};white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.pec tr.past td{opacity:.5}
.pec tr.nx td{background:rgba(148,70,224,.12)}
.pec tr.nx td.e b{display:inline-block;margin-left:8px;font:600 11px Inter,sans-serif;color:#fff;background:${C.vio};border-radius:999px;padding:2px 8px;vertical-align:1px}
.pec tr.h3 td.e{font-weight:600}
/* ordinateur : impact bien visible (trait épais, ligne teintée, heure en couleur) */
.pec:not(.ed) tbody tr.h3{background:linear-gradient(90deg,rgba(224,100,92,.2),rgba(224,100,92,.05) 45%,transparent 80%)}
.pec:not(.ed) tbody tr.h2{background:linear-gradient(90deg,rgba(232,163,61,.14),rgba(232,163,61,.03) 45%,transparent 80%)}
@media(min-width:761px){.pec:not(.ed) tbody tr.h3 td.t{box-shadow:inset 5px 0 0 ${C.hi};color:#ff8a80;font-weight:600}
.pec:not(.ed) tbody tr.h2 td.t{box-shadow:inset 5px 0 0 ${C.md};color:#f5b95a;font-weight:600}
.pec:not(.ed) tbody td.t{padding-left:18px}}
.pec .imp{display:inline-flex;gap:2px;align-items:flex-end;height:14px}
.pec .imp i{width:4px;border-radius:1px;background:${C.line2}}
.pec .imp i:nth-child(1){height:6px}.pec .imp i:nth-child(2){height:10px}.pec .imp i:nth-child(3){height:14px}
.pec .imp.l3 i{background:${C.hi}}.pec .imp.l2 i:nth-child(-n+2){background:${C.md}}.pec .imp.l1 i:nth-child(1){background:${C.lo}}
.pec .imp.h0{font:500 11px Inter,sans-serif;color:${C.mute};align-items:center}
.pec .ecm{display:none}
.pec .ece{padding:22px 16px;color:${C.mute}}
.pec .ecn{color:${C.mute};font-size:12.5px;font-style:italic;margin:0}
.pec.ed [contenteditable]{outline:1px dashed transparent;border-radius:4px;cursor:text}
.pec.ed [contenteditable]:hover{outline-color:${C.line2}}
.pec.ed [contenteditable]:focus{outline-color:${C.vio};background:#0d0f15}
.pec .ecd{scroll-margin-top:90px}
.pec .ecd.flash{animation:ecfl 1.6s ease-out}
@keyframes ecfl{0%{background:rgba(148,70,224,.45)}100%{background:rgba(148,70,224,.07)}}
.pec .ect{position:sticky;bottom:18px;justify-self:center;z-index:5;display:inline-flex;align-items:center;gap:8px;border:0;background:${C.vio};color:#fff;font:600 14px Inter,sans-serif;padding:11px 20px;border-radius:999px;cursor:pointer;box-shadow:0 8px 26px rgba(148,70,224,.55),0 0 0 1px rgba(255,255,255,.12)}
.pec .ect:hover{background:#a35bf0}
.pec .ect svg{width:16px;height:16px}
@media(max-width:980px){.pec .ect{bottom:calc(80px + env(safe-area-inset-bottom))}}
.pec .ecx{background:none;border:0;color:${C.dim};cursor:pointer;font-size:16px;padding:2px 6px;border-radius:6px}
.pec .ecx:hover{color:#f3c4d3;background:rgba(224,100,92,.15)}
@media(max-width:640px){.pec th.ecp,.pec td.ecp,.pec col.ecp,.pec th.i,.pec td.i,.pec col.i{display:none}.pec col.t{width:50px}.pec col.c{width:46px}.pec col.ecv{width:66px}
.pec td,.pec th{padding:9px 6px;font-size:13px}.pec td.c .cw{flex-direction:column;align-items:flex-start;gap:4px}.pec .ecm{display:flex;margin-top:5px}.pec td.c span.cc{padding:1px 4px}.pec tr.nx td.e b{display:block;width:fit-content;margin:4px 0 0}}`;
  css += `
/* ===== téléphone : bande des jours + bouton Filtres, annonces en cartes, jours passés repliés ===== */
.pec .ecmb,.pec .ecpb{display:none}
.pecs{display:none}
@media(max-width:760px){
.pec{contain:inline-size;min-width:0;max-width:100%;grid-template-columns:minmax(0,1fr)}
.pec>*{min-width:0}
.pec:not(.ed) .ecf{display:none}
.pec:not(.ed) .ecmb{min-width:0;display:flex;align-items:center;gap:8px;position:sticky;top:var(--pec-top,0px);z-index:4;background:${C.panel};border-bottom:1px solid ${C.line2};padding:8px 8px 8px 10px;box-shadow:0 8px 18px -12px rgba(0,0,0,.8)}
.pec .ecds{flex:1;min-width:0;display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;scroll-behavior:smooth;-webkit-overflow-scrolling:touch;padding:2px 0}
.pec .ecds::-webkit-scrollbar{display:none}
.pec .ecds button{flex:none;min-width:48px;height:50px;border-radius:12px;border:1px solid ${C.line2};background:#171925;color:${C.text};font:500 11px Inter,sans-serif;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;padding:0 6px;text-transform:capitalize}
.pec .ecds button b{font:600 17px Inter,sans-serif}
.pec .ecds button.pd{opacity:.45}
.pec .ecds button.td{border-color:${C.vio}}
.pec .ecds button.on{background:${C.vio};border-color:${C.vio};color:#fff;opacity:1;box-shadow:0 4px 14px -4px rgba(148,70,224,.8)}
.pec .ecfb{flex:none;height:50px;border-radius:12px;border:1px solid ${C.line2};background:#171925;color:${C.text};font:600 13px Inter,sans-serif;padding:0 12px;display:flex;align-items:center;gap:7px}
.pec .ecfb svg{width:17px;height:17px}
.pec .ecfb i{font-style:normal;background:${C.vio};color:#fff;border-radius:999px;font-size:11px;min-width:18px;height:18px;display:inline-flex;align-items:center;justify-content:center;padding:0 5px}
.pec:not(.ed) .ecd{position:static;padding:14px 14px 8px;font-size:15px;scroll-margin-top:calc(var(--pec-top,0px) + var(--pec-s,66px) + 4px)}
.pec:not(.ed) .ecpb{display:block;width:calc(100% - 24px);margin:12px;padding:12px;border-radius:12px;border:1px dashed ${C.line2};background:none;color:${C.mute};font:500 13px Inter,sans-serif}
.pec:not(.ed):not(.shp) .pday{display:none}
.pec:not(.ed) table,.pec:not(.ed) tbody{display:block}
.pec:not(.ed) colgroup,.pec:not(.ed) thead{display:none}
.pec:not(.ed) tbody tr{display:grid;grid-template-columns:60px 44px minmax(0,auto) minmax(0,1fr);grid-template-areas:"t f e e" "t . a b";column-gap:0;row-gap:4px;align-items:center;padding:12px 14px 12px 14px;border-bottom:1px solid ${C.line};box-shadow:inset 3px 0 0 transparent}
.pec:not(.ed) tbody tr.h3{box-shadow:inset 6px 0 0 ${C.hi};background:linear-gradient(90deg,rgba(224,100,92,.22),rgba(224,100,92,.05) 55%,transparent)}
.pec:not(.ed) tbody tr.h2{box-shadow:inset 6px 0 0 ${C.md};background:linear-gradient(90deg,rgba(232,163,61,.16),rgba(232,163,61,.03) 55%,transparent)}
.pec:not(.ed) tbody tr.h3 td.t{color:#ff8a80}
.pec:not(.ed) tbody tr.h2 td.t{color:#f5b95a}
.pec:not(.ed) tbody tr.nx{background:rgba(148,70,224,.12)}
.pec:not(.ed) tbody td{display:block;padding:0;border:0;background:none!important;font-size:14px}
.pec:not(.ed) td.t{grid-area:t;align-self:start;font:600 16px Inter,sans-serif;font-variant-numeric:tabular-nums;padding-top:1px}
.pec:not(.ed) td.c{grid-area:f}
.pec:not(.ed) td.c .ecm,.pec:not(.ed) td.i{display:none!important}
.pec:not(.ed) td.c{align-self:start}.pec:not(.ed) td.c .cw{display:flex;flex-direction:column;align-items:center;gap:4px}.pec:not(.ed) td.c span.cc{font-size:10px;padding:1px 4px}
.pec:not(.ed) td.e{grid-area:e;line-height:1.3;min-width:0}
.pec:not(.ed) td.ecv,.pec:not(.ed) td.ecp{display:block;grid-area:a;text-align:left;font-size:12px;color:${C.mute};margin-right:14px;overflow:visible;text-overflow:clip}
.pec:not(.ed) td.ecp{grid-area:b}
.pec:not(.ed) td.ecv::before{content:attr(data-l) ' ';color:${C.dim}}
.pec:not(.ed) td.ecv.ne{display:none}
.pec:not(.ed) .fl{width:20px;height:20px}
.pec:not(.ed) tr.nx td.e b{display:block;width:fit-content;margin:5px 0 0}
.pecs{display:block;position:fixed;inset:0;z-index:300;pointer-events:none}
.pecs .bk{position:absolute;inset:0;background:rgba(4,5,8,.6);opacity:0;transition:opacity .2s}
.pecs .sh{position:absolute;left:0;right:0;bottom:0;background:#141621;border-top:1px solid ${C.line2};border-radius:20px 20px 0 0;padding:10px 18px calc(18px + env(safe-area-inset-bottom));transform:translateY(105%);transition:transform .25s ease;max-height:85vh;overflow:auto;font-family:Inter,sans-serif;color:${C.text}}
.pecs.op{pointer-events:auto}.pecs.op .bk{opacity:1}.pecs.op .sh{transform:none}
.pecs .gr{width:40px;height:4px;border-radius:9px;background:${C.line2};margin:0 auto 14px}
.pecs h4{margin:16px 0 10px;font:600 11px Inter,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:${C.mute}}
.pecs .ro{display:flex;flex-wrap:wrap;gap:8px}
.pecs .ro button{height:46px;padding:0 16px;border-radius:12px;border:1px solid ${C.line2};background:#1a1c28;color:${C.mute};font:600 15px Inter,sans-serif;display:inline-flex;align-items:center;gap:9px}
.pecs .ro button .fl{position:relative;display:inline-block;width:22px;height:22px;border-radius:50%;overflow:hidden}
.pecs .ro button .fl svg{width:100%;height:100%;display:block}
.pecs .ro button.on{border-color:${C.vio};background:rgba(148,70,224,.2);color:#fff}
.pecs .ro button.l3.on{border-color:${C.hi};background:rgba(224,100,92,.16)}
.pecs .ro button.l2.on{border-color:${C.md};background:rgba(232,163,61,.14)}
.pecs .ro button .imp{display:inline-flex;gap:2px;align-items:flex-end;height:14px}
.pecs .ro button .imp i{width:3px;border-radius:1px;background:${C.dim}}
.pecs .ro button .imp i:nth-child(1){height:5px}.pecs .ro button .imp i:nth-child(2){height:9px}.pecs .ro button .imp i:nth-child(3){height:13px}
.pecs .ro button.l3 .imp i{background:${C.hi}}.pecs .ro button.l2 .imp i:nth-child(-n+2){background:${C.md}}
.pecs .tz{font-size:14px;color:${C.text};background:#1a1c28;border:1px solid ${C.line2};border-radius:12px;padding:12px 14px}
.pecs .go{margin-top:20px;width:100%;height:52px;border:0;border-radius:14px;background:${C.vio};color:#fff;font:600 16px Inter,sans-serif}
}`;
  const flagEl = c => { if (!FLAG[c]) return null; const f = document.createElement('span'); f.className = 'fl'; f.innerHTML = FLAG[c]; const sv = f.querySelector('svg'); if (sv) sv.setAttribute('preserveAspectRatio', 'xMidYMid slice'); return f; };
  const E = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };
  const tzOk = z => { try { new Intl.DateTimeFormat('en', {timeZone: z}); return true; } catch (e) { return false; } };
  const browserTz = (() => { try { return Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC'; } catch (e) { return 'UTC'; } })();
  const keyIn = (d, z) => { const p = new Intl.DateTimeFormat('en-CA', {timeZone: z, year: 'numeric', month: '2-digit', day: '2-digit'}).formatToParts(d); const g = t => p.find(x => x.type === t).value; return g('year') + '-' + g('month') + '-' + g('day'); };
  const keyAdd = (k, n) => { const d = new Date(k + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
  const offOf = z => { try { const v = (new Intl.DateTimeFormat('en-US', {timeZone: z, timeZoneName: 'longOffset'}).formatToParts(new Date()).find(x => x.type === 'timeZoneName') || {}).value || 'GMT'; const m = v.match(/GMT([+-]\d{2}:\d{2})?/); return m && m[1] ? m[1] : '+00:00'; } catch (e) { return '+00:00'; } };
  const offMin = o => (o[0] === '-' ? -1 : 1) * (parseInt(o.slice(1, 3)) * 60 + parseInt(o.slice(4, 6)));
  const TZK = 'pleroma-econ-tz', FK = 'pleroma-econ-flt';
  let st = null;
  function state() {
    if (st) return st;
    /* toujours le fuseau de l'appareil, comme la page Banques centrales ; l'ancien choix enregistré est oublié */
    st = {tz: browserTz, c: null, i: [3, 2, 1, 0], m: [3, 2]};
    try { localStorage.removeItem(TZK); } catch (e) {}
    try { const f = JSON.parse(localStorage.getItem(FK) || 'null'); if (f && Array.isArray(f.i)) { st.i = f.i; st.c = Array.isArray(f.c) ? f.c : null; } if (f && Array.isArray(f.m) && f.m.length) st.m = f.m.filter(v => v === 2 || v === 3);
      if (!st.m.length) st.m = [3, 2]; } catch (e) {}
    if (!tzOk(st.tz)) st.tz = 'UTC';
    return st;
  }
  const keep = () => { try { localStorage.setItem(FK, JSON.stringify({c: st.c, i: st.i, m: st.m})); } catch (e) {} };

  function render(root, data, lang, opts) {
    opts = opts || {};
    const t = T[lang === 'en' ? 'en' : 'fr'], en = lang === 'en', loc = en ? 'en-GB' : 'fr-FR', s = state(), edit = !!opts.edit;
    if (!document.getElementById('pec-css')) { const x = E('style'); x.id = 'pec-css'; x.textContent = css; document.head.appendChild(x); }
    const redraw = () => render(root, data, lang, opts);
    const changed = () => { if (opts.onChange) opts.onChange(data); redraw(); };
    root.textContent = '';
    const w = E('div', 'pec' + (edit ? ' ed' : '')); root.appendChild(w);
    const evs = (data.events || []).map((e, idx) => ({e, idx}));
    const hd = E('div', 'ech'); w.appendChild(hd);
    const mo = data.month ? new Date(data.month + '-15T12:00:00Z').toLocaleDateString(loc, {month: 'long', year: 'numeric', timeZone: 'UTC'}) : '';
    hd.appendChild(E('h2', '', t.title + (mo ? ' · ' + mo.charAt(0).toUpperCase() + mo.slice(1) : '')));
    if (data.postedAt) hd.appendChild(E('div', 'ecu', t.upd.replace('{d}', new Date(data.postedAt).toLocaleDateString(loc, {day: 'numeric', month: 'long', year: 'numeric'}))));
    const box = E('div', 'ecb'); w.appendChild(box);
    /* hauteur du menu fixe de la page (site : barre du haut) et de la barre des filtres, pour coller la date juste en dessous */
    const fixTop = () => { let top = 0; document.querySelectorAll('nav, header, .topbar').forEach(hd => { if (w.contains(hd) || hd.contains(w)) return; const cs = getComputedStyle(hd), r = hd.getBoundingClientRect(); if ((cs.position === 'fixed' || cs.position === 'sticky') && parseFloat(cs.top || '0') <= 1 && r.height < 200 && r.width > Math.min(innerWidth, document.documentElement.clientWidth) * .5) top = Math.max(top, r.height); });
      w.style.setProperty('--pec-top', Math.round(top) + 'px'); const f = box.querySelector('.ecf'); if (f) w.style.setProperty('--pec-f', f.offsetHeight + 'px'); const dh = box.querySelector('.ecd'); if (dh) w.style.setProperty('--pec-d', dh.offsetHeight + 'px'); const mb = box.querySelector('.ecmb'); if (mb && mb.offsetHeight) w.style.setProperty('--pec-s', mb.offsetHeight + 'px'); };
    requestAnimationFrame(fixTop); window.addEventListener('resize', fixTop, {passive: true}); if (window.ResizeObserver) new ResizeObserver(fixTop).observe(box);
    /* filtres : pays présents, importance, fuseau */
    const present = ORDER.filter(c => evs.some(x => x.e.c === c)).concat([...new Set(evs.map(x => x.e.c))].filter(c => c && !CT[c]));
    const cSel = s.c ? s.c.filter(c => present.includes(c)) : present.slice();
    const f = E('div', 'ecf'); box.appendChild(f);
    const g1 = E('div', 'ecg'); g1.appendChild(E('span', '', t.countries)); f.appendChild(g1);
    present.forEach(c => { const b = E('button', cSel.includes(c) ? 'on' : ''); b.type = 'button'; const fe = flagEl(c); if (fe) b.appendChild(fe); b.appendChild(document.createTextNode((CT[c] || [c])[0])); if (CT[c]) b.title = CT[c][en ? 2 : 1];
      b.addEventListener('click', () => { const cur = s.c ? s.c.slice() : present.slice(); s.c = cur.includes(c) ? cur.filter(v => v !== c) : cur.concat(c); keep(); redraw(); }); g1.appendChild(b); });
    /* impact : fort et/ou moyen (les deux peuvent être choisis ; on ne peut pas tout décocher) */
    const g2 = E('div', 'ecg eci'); g2.appendChild(E('span', '', t.fImp)); f.appendChild(g2);
    [[3, t.fHi], [2, t.fMd]].forEach(([lv, lab]) => { const on = s.m.includes(lv), b = E('button', 'eib l' + lv + (on ? ' on' : '')); b.type = 'button'; b.setAttribute('aria-pressed', on ? 'true' : 'false');
      const ic = E('span', 'imp l' + lv); ic.appendChild(E('i')); ic.appendChild(E('i')); ic.appendChild(E('i')); b.appendChild(ic); b.appendChild(document.createTextNode(lab));
      b.addEventListener('click', () => { const cur = s.m.slice(); if (cur.includes(lv)) { if (cur.length === 1) return; s.m = cur.filter(v => v !== lv); } else s.m = cur.concat(lv); keep(); redraw(); }); g2.appendChild(b); });
    const g3 = E('div', 'ecg'); g3.appendChild(E('span', '', t.tz)); f.appendChild(g3);
    /* fuseau de l'appareil, sans choix : chaque heure est convertie à la date de l'annonce, changements d'heure compris */
    const known = TZ.find(z => z[0] === s.tz), city = known ? (known[1].split('|')[en ? 1 : 0] || known[1].split('|')[0]).split(',')[0] : (s.tz === 'UTC' ? 'UTC' : s.tz.split('/').pop().replace(/_/g, ' '));
    const tzv = E('b', 'ectz', s.tz === 'UTC' ? 'UTC' : city + ' · UTC' + offOf(s.tz).replace(/^([+-])0?(\d+):00$/, '$1$2')); tzv.title = t.tzH; g3.appendChild(tzv);
    /* téléphone : bande des jours + bouton Filtres (ouvre un panneau en bas de l'écran avec les mêmes choix) */
    if (root._pecOff) { root._pecOff(); root._pecOff = null; }
    const nOff = (present.length - cSel.length) + (s.m.length < 2 ? 1 : 0);
    const mb = E('div', 'ecmb'), ds = E('div', 'ecds'), fb = E('button', 'ecfb'); fb.type = 'button';
    fb.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 6h16M7 12h10M10 18h4"/></svg>';
    fb.appendChild(document.createTextNode(t.flt)); if (nOff) fb.appendChild(E('i', '', String(nOff)));
    mb.appendChild(ds); mb.appendChild(fb); if (!edit) box.appendChild(mb);
    if (!edit) {
      const old = document.getElementById('pec-sheet'); if (old) old.remove();
      const sw = E('div', 'pecs' + (s.open ? ' op' : '')); sw.id = 'pec-sheet'; const bk = E('div', 'bk'), sh = E('div', 'sh'); sw.appendChild(bk); sw.appendChild(sh); sh.appendChild(E('div', 'gr'));
      const close = () => { s.open = false; sw.classList.remove('op'); };
      bk.addEventListener('click', close);
      sh.appendChild(E('h4', '', t.countries)); const r1 = E('div', 'ro'); sh.appendChild(r1);
      present.forEach(c => { const b = E('button', cSel.includes(c) ? 'on' : ''); b.type = 'button'; const fe = flagEl(c); if (fe) b.appendChild(fe); b.appendChild(document.createTextNode(CT[c] ? CT[c][en ? 2 : 1] : c));
        b.addEventListener('click', () => { const cur = s.c ? s.c.slice() : present.slice(); s.c = cur.includes(c) ? cur.filter(v => v !== c) : cur.concat(c); keep(); s.open = true; redraw(); }); r1.appendChild(b); });
      sh.appendChild(E('h4', '', t.fImp)); const r2 = E('div', 'ro'); sh.appendChild(r2);
      [[3, t.fHi], [2, t.fMd]].forEach(([lv, lab]) => { const b = E('button', 'l' + lv + (s.m.includes(lv) ? ' on' : '')); b.type = 'button';
        const ic = E('span', 'imp'); ic.appendChild(E('i')); ic.appendChild(E('i')); ic.appendChild(E('i')); b.appendChild(ic); b.appendChild(document.createTextNode(lab));
        b.addEventListener('click', () => { const cur = s.m.slice(); if (cur.includes(lv)) { if (cur.length === 1) return; s.m = cur.filter(v => v !== lv); } else s.m = cur.concat(lv); keep(); s.open = true; redraw(); }); r2.appendChild(b); });
      sh.appendChild(E('h4', '', t.tz)); sh.appendChild(E('div', 'tz', tzv.textContent));
      const okb = E('button', 'go', t.ok); okb.type = 'button'; okb.addEventListener('click', close); sh.appendChild(okb);
      fb.addEventListener('click', () => { s.open = true; sw.classList.add('op'); });
      document.body.appendChild(sw);
      root._pecOff = () => { sw.remove(); };
    }
    if (!evs.length) { box.appendChild(E('div', 'ece', t.empty)); return; }
    /* lignes : jour et heure dans le fuseau choisi, tri par heure puis importance */
    const tz = s.tz, now = Date.now(), today = keyIn(new Date(), tz);
    const rows = evs.map(x => { const d = x.e.t ? new Date(x.e.t) : null; return Object.assign({}, x, {d, k: d && !isNaN(d) ? keyIn(d, tz) : x.e.day, imp: x.e.imp == null ? 1 : +x.e.imp}); })
      .filter(r => r.k && (cSel.includes(r.e.c) || !present.includes(r.e.c)) && (r.imp < 2 || s.m.includes(r.imp)))
      .sort((a, b) => a.k.localeCompare(b.k) || (a.d ? 1 : 0) - (b.d ? 1 : 0) || (a.d && b.d ? a.d - b.d : 0) || b.imp - a.imp || (a.e.en || '').localeCompare(b.e.en || ''));
    if (!rows.length) { box.appendChild(E('div', 'ece', t.none)); return; }
    const next = rows.find(r => r.d && r.d.getTime() > now && r.imp > 0);
    const lbl = (k, o) => new Date(k + 'T12:00:00Z').toLocaleDateString(loc, Object.assign({timeZone: 'UTC'}, o));
    const rel = k => k === today ? t.today : k === keyAdd(today, 1) ? t.tom : k === keyAdd(today, -1) ? t.yest : null;
    const byDay = new Map(); rows.forEach(r => { if (!byDay.has(r.k)) byDay.set(r.k, []); byDay.get(r.k).push(r); });
    const ed = (el, field, r) => { if (!edit) return; el.contentEditable = 'plaintext-only'; el.spellcheck = false;
      el.addEventListener('keydown', ev => { if (ev.key === 'Enter') { ev.preventDefault(); el.blur(); } });
      el.addEventListener('blur', () => { const v = el.textContent.trim().replace(/^—$/, ''); if (v !== (r.e[field] || '')) { r.e[field] = v; if (opts.onChange) opts.onChange(data); } }); };
    const pastN = [...byDay.keys()].filter(k => k < today).length;
    if (!edit && pastN && [...byDay.keys()].some(k => k >= today)) { const pb = E('button', 'ecpb', s.past ? t.hidePast : t.past.replace('{n}', pastN)); pb.type = 'button';
      if (s.past) w.classList.add('shp'); pb.addEventListener('click', () => { s.past = !s.past; redraw(); }); box.appendChild(pb); }
    else if (!edit) w.classList.add('shp');
    byDay.forEach((list, k) => {
      if (!edit) { const sb = E('button', (k < today ? 'pd ' : '') + (k === today ? 'td' : '')); sb.type = 'button'; sb.dataset.k = k;
        sb.appendChild(document.createTextNode(lbl(k, {weekday: 'short'}).replace('.', ''))); sb.appendChild(E('b', '', String(+k.slice(8))));
        sb.addEventListener('click', () => { if (k < today && !s.past) { s.past = true; s.jump = k; redraw(); return; } const el = box.querySelector('.ecd[data-k="' + k + '"]'); if (el) el.scrollIntoView({behavior: 'smooth', block: 'start'}); });
        ds.appendChild(sb); }
      const lab = lbl(k, {weekday: 'long', day: 'numeric', month: 'long'}), rl = rel(k);
      const pc = k < today ? ' pday' : ''; const dh = E('div', 'ecd' + (k < today ? ' past' : '') + pc); dh.dataset.k = k; dh.appendChild(document.createTextNode(lab.charAt(0).toUpperCase() + lab.slice(1))); if (rl) dh.appendChild(E('small', '', rl)); box.appendChild(dh);
      const tb = E('table', pc.trim() || null), cg = E('colgroup'); ['t', 'c', 'i', 'e', 'ecv', 'ecv ecp'].concat(edit ? ['ecx'] : []).forEach(c => cg.appendChild(E('col', c))); tb.appendChild(cg);
      const th = E('tr'); [[t.time, ''], [t.ctry, ''], [t.imp, 'i'], [t.ev, ''], [t.fc, 'ecv'], [t.pr, 'ecv ecp']].concat(edit ? [['', '']] : []).forEach(([x, c]) => th.appendChild(E('th', c, x)));
      const thead = E('thead'); thead.appendChild(th); tb.appendChild(thead);
      const body = E('tbody'); tb.appendChild(body);
      let last = null;
      list.forEach(r => {
        const tt = r.d ? r.d.toLocaleTimeString(loc, {timeZone: tz, hour: '2-digit', minute: '2-digit'}) : t.all;
        const tr = E('tr', (tt === last ? 'grp ' : '') + (r.d && r.d.getTime() < now - 60000 ? 'past ' : '') + (r === next && !edit ? 'nx ' : '') + 'h' + r.imp); last = tt;
        tr.appendChild(E('td', 't', tt));
        const c = E('td', 'c'), cw = E('span', 'cw'); const fe = flagEl(r.e.c); if (fe) cw.appendChild(fe); const cs = E('span', 'cc', (CT[r.e.c] || [r.e.c || '?'])[0]); if (CT[r.e.c]) cw.title = CT[r.e.c][en ? 2 : 1]; cw.appendChild(cs); c.appendChild(cw); tr.appendChild(c);
        const im = E('span', 'imp ' + (r.imp ? 'l' + r.imp : 'h0')); if (r.imp) { im.appendChild(E('i')); im.appendChild(E('i')); im.appendChild(E('i')); } else im.textContent = t.hol;
        im.title = [t.hol, t.low, t.med, t.high][r.imp] || '';
        const ic = E('td', 'i'); ic.appendChild(im); tr.appendChild(ic);
        const mi = im.cloneNode(true); mi.classList.add('ecm'); c.appendChild(mi);
        const te = E('td', 'e'); const tx = E('span', '', (en ? r.e.en || r.e.fr : r.e.fr || r.e.en) || ''); ed(tx, en ? 'en' : 'fr', r); te.appendChild(tx);
        if (r === next && !edit) { const m = Math.max(1, Math.round((r.d - now) / 60000)); const d = m < 60 ? m + ' min' : m < 1440 ? Math.floor(m / 60) + ' h ' + String(m % 60).padStart(2, '0') : Math.round(m / 1440) + (en ? ' d' : ' j');
          te.appendChild(E('b', '', t.next + ' · ' + t.inn.replace('{t}', d))); }
        tr.appendChild(te);
        [['fc', 'ecv'], ['pr', 'ecv ecp']].forEach(([fl, cl]) => { const td = E('td', cl + (r.e[fl] ? '' : ' ne')); td.dataset.l = fl === 'fc' ? t.fc : t.pr; const sp = E('span', '', r.e[fl] || '—'); ed(sp, fl, r); td.appendChild(sp); tr.appendChild(td); });
        if (edit) { const xd = E('td'); const xb = E('button', 'ecx', '×'); xb.type = 'button'; xb.title = t.del; xb.addEventListener('click', () => { data.events.splice(data.events.indexOf(r.e), 1); changed(); }); xd.appendChild(xb); tr.appendChild(xd); }
        body.appendChild(tr);
      });
      box.appendChild(tb);
    });
    /* téléphone : le jour affiché s'allume dans la bande et reste visible */
    if (!edit) {
      let cur = null;
      const spy = () => { if (!mb.offsetHeight) return; const lim = mb.getBoundingClientRect().bottom + 8; let k = null;
        box.querySelectorAll('.ecd').forEach(d => { if (d.offsetParent && d.getBoundingClientRect().top <= lim) k = d.dataset.k; });
        if (!k) { const f0 = [...box.querySelectorAll('.ecd')].find(d => d.offsetParent); k = f0 && f0.dataset.k; }
        if (k === cur) return; cur = k; ds.querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.k === k));
        const b = ds.querySelector('button.on'); if (b) ds.scrollTo({left: b.offsetLeft - ds.clientWidth / 2 + b.offsetWidth / 2}); };
      window.addEventListener('scroll', spy, {passive: true}); requestAnimationFrame(spy);
      const prev = root._pecOff; root._pecOff = () => { window.removeEventListener('scroll', spy); if (prev) prev(); };
      if (s.jump) { const jk = s.jump; s.jump = null; requestAnimationFrame(() => { const el = box.querySelector('.ecd[data-k="' + jk + '"]'); if (el) el.scrollIntoView({block: 'start'}); }); }
    }
    /* bouton « Aujourd'hui » : uniquement sur le mois en cours, vers le jour même ou la prochaine date publiée */
    if (!edit && (!data.month || data.month === today.slice(0, 7))) {
      const days = [...byDay.keys()], tk = days.find(k => k >= today) || days[days.length - 1];
      const go = E('button', 'ect'); go.type = 'button';
      go.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 9.5h17M8 3v4M16 3v4"/><circle cx="12" cy="15" r="1.6" fill="currentColor"/></svg>';
      go.appendChild(document.createTextNode(t.go));
      go.addEventListener('click', () => { const el = box.querySelector('.ecd[data-k="' + tk + '"]'); if (!el) return;
        el.scrollIntoView({behavior: 'smooth', block: 'start'}); el.classList.remove('flash'); void el.offsetWidth; el.classList.add('flash'); });
      w.appendChild(go);
    }
  }
  return {render};
})();
