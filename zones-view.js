/* Pleroma : affichage des Zones clés (identique dans la tour de contrôle et dans l'espace membre).
   PleromaZones.render(conteneur, données, 'fr' | 'en', {locked, href}) : locked floute les zones avec un lien vers l'offre Elite. */
window.PleromaZones = (() => {
  const C = {bg: '#0d0f15', panel: '#12141c', line: '#1f2230', line2: '#2a2e3e', text: '#e8e8ec', mute: '#8a8d99', dim: '#5d6070',
    vio: '#9446e0', vio2: '#b07cf0', up: '#4cc38a', down: '#e0645c', flip: '#5aa9e6'};
  const css = `
.gxp{--v:${C.vio};color:${C.text};font-family:Inter,system-ui,sans-serif;display:grid;gap:18px}
.gxp *{box-sizing:border-box}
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
.gxp .bn a{display:inline-flex;align-items:center;gap:8px;background:${C.vio};color:#fff;font-weight:600;font-size:14px;padding:11px 18px;border-radius:10px;text-decoration:none;box-shadow:0 6px 22px rgba(148,70,224,.45);white-space:nowrap}
.gxp .bn a:hover{background:#a35bf0}
.gxp .bn{display:flex;align-items:center;justify-content:space-between;gap:12px 18px;flex-wrap:wrap;border:1px solid ${C.vio};border-radius:14px;padding:14px 18px;background:rgba(148,70,224,.12)}
.gxp .bn span{font-size:14.5px;display:flex;align-items:center;gap:10px}
.gxp .bn svg{width:18px;height:18px;color:${C.vio2};flex:none}
@media(max-width:560px){.gxp .tl{grid-template-columns:1fr 1fr;gap:10px}.gxp .t{padding:12px}.gxp .t .v{font-size:20px;white-space:normal}.gxp .t .d{display:none}}`;
  const E = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const LOCK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>';
  /* d.zk : analyse rédigée à la main dans la tour de contrôle
     d.zk = {reg:''|'acc'|'amo'|'neu', flip:[a,b], res:[a,b], res2, res3, sup:[a,b], sup2, sup3, amp:[a,b], unit, com, who, conf:'none'|'may', at:ISO} */
  const ZT = {
    fr: {at: 'Analyse rédigée le {d} à {h} (heure de Paris)', reg: 'Lecture du régime', regD: 'comportement probable du marché selon notre lecture',
      flipNo: 'Aucun pour l’instant', acc: 'Plutôt accélérateur', amo: 'Plutôt amortisseur', neu: 'Plutôt neutre',
      flip: 'Niveau de bascule', flipD: 'zone où le comportement pourrait changer', res: 'Résistance possible', resD: 'zone où le prix pourrait ralentir',
      sup: 'Soutien possible', supD: 'zone où le prix pourrait ralentir à la baisse', 
      amp: 'Amplitude envisagée', ampD: 'variation jugée plausible sur la séance', ampV: '≈ {a} à {b} {u}', pts: 'points', pips: 'pips',
      by: 'Rédigé par {w} · analyse non personnalisée', byNo: 'Analyse non personnalisée',
      hp: {reg: 'Notre lecture de la façon dont le marché pourrait réagir pendant la séance : plutôt en accélérant les mouvements, ou plutôt en les freinant.', flip: 'Le niveau de prix autour duquel, selon notre lecture, le comportement du marché pourrait changer.', res: 'Un niveau où le prix pourrait ralentir ou marquer une pause à la hausse. Ce n’est qu’un repère.', sup: 'Un niveau où le prix pourrait ralentir ou marquer une pause à la baisse. Ce n’est qu’un repère.', amp: 'L’ordre de grandeur de variation jugé plausible sur la séance. Le prix peut en sortir.'},
      hpL: 'Que signifie ce repère ?', ill: 'Illustration : la courbe est décorative, elle ne montre ni le cours réel ni une prévision. Les écarts ne sont pas à l’échelle.', flL: 'Niveau de bascule',
      warnT: 'À lire avant d’utiliser cette analyse.', warn: 'Analyse à caractère purement informatif, établie par son auteur à partir de son analyse technique personnelle. Elle exprime une opinion à la date et à l’heure indiquées, peut être erronée et peut devenir obsolète à tout moment. Les niveaux sont approximatifs. Elle ne constitue ni un conseil en investissement, ni une recommandation personnalisée, ni une incitation à acheter ou à vendre un instrument financier ; elle ne tient pas compte de votre situation. Le trading de contrats à terme et de produits à effet de levier comporte un risque élevé de perte, pouvant dépasser le capital investi.',
      confT: 'Conflits d’intérêts :', confN: 'l’auteur ne détient pas de position sur l’instrument mentionné au moment de la rédaction.', confM: 'l’auteur peut détenir une position sur l’instrument mentionné au moment de la rédaction.', confE: 'Chacun reste seul responsable de ses décisions.',
      lkT: 'Analyse réservée à l’offre Elite', lkB: 'Débloquer avec Elite', lkS: 'Les zones et le commentaire de cette analyse sont réservés aux abonnés Elite.'},
    en: {at: 'Analysis written on {d} at {h} (Paris time)', reg: 'Regime reading', regD: 'likely market behaviour according to our reading',
      flipNo: 'None for now', acc: 'Rather accelerating', amo: 'Rather dampening', neu: 'Rather neutral',
      flip: 'Pivot level', flipD: 'zone where behaviour could change', res: 'Possible resistance', resD: 'zone where price could slow down',
      sup: 'Possible support', supD: 'zone where price could slow its fall', 
      amp: 'Expected range', ampD: 'move considered plausible for the session', ampV: '≈ {a} to {b} {u}', pts: 'points', pips: 'pips',
      by: 'Written by {w} · non-personalised analysis', byNo: 'Non-personalised analysis',
      hp: {reg: 'Our reading of how the market could behave during the session: rather accelerating moves, or rather slowing them down.', flip: 'The price level around which, in our reading, market behaviour could change.', res: 'A level where price could slow down or pause on the way up. It is only a reference.', sup: 'A level where price could slow down or pause on the way down. It is only a reference.', amp: 'The order of magnitude of move considered plausible for the session. Price can go beyond it.'},
      hpL: 'What does this marker mean?', ill: 'Illustration: the curve is decorative, it shows neither the real price nor a forecast. Distances are not to scale.', flL: 'Pivot level',
      warnT: 'Read before using this analysis.', warn: 'Analysis for information purposes only, prepared by its author from his own technical analysis. It expresses an opinion at the date and time shown, may be wrong and may become outdated at any time. Levels are approximate. It is neither investment advice, nor a personalised recommendation, nor an invitation to buy or sell any financial instrument; it does not take your situation into account. Trading futures and leveraged products carries a high risk of loss, which may exceed the capital invested.',
      confT: 'Conflicts of interest:', confN: 'the author holds no position in the instrument mentioned at the time of writing.', confM: 'the author may hold a position in the instrument mentioned at the time of writing.', confE: 'Everyone remains solely responsible for their decisions.',
      lkT: 'Analysis reserved for the Elite plan', lkB: 'Unlock with Elite', lkS: 'The zones and comment of this analysis are reserved for Elite subscribers.'}
  };
  const zcss = `
.gxp .zg{position:relative;border:1px solid rgba(148,70,224,.4);border-radius:16px;overflow:hidden;background:radial-gradient(120% 80% at 50% 50%,rgba(148,70,224,.16),transparent 70%),#0b0c13}
.gxp .zg .zgt{display:flex;border-bottom:1px solid rgba(176,124,240,.22);background:rgba(18,20,28,.72)}
.gxp .zg .zgt>div{flex:1;padding:13px 20px;min-width:0}
.gxp .zg .zgt>div+div{border-left:1px solid rgba(176,124,240,.22)}
.gxp .zg .n{display:flex;align-items:center;gap:8px;font:500 13.5px/1.3 Inter,sans-serif;color:#c9cad4}
.gxp .zg .zgt .v{font:400 21px/1.25 Jost,Inter,sans-serif;margin-top:3px}
.gxp .zg .hi{flex:none;width:19px;height:19px;border-radius:50%;border:1px solid rgba(176,124,240,.55);background:rgba(20,16,36,.85);color:${C.vio2};font:italic 700 11px Georgia,serif;display:inline-flex;align-items:center;justify-content:center;cursor:help;padding:0;position:relative}
.gxp .zg .hi:after{content:'';position:absolute;inset:-11px}
.gxp .zg .hi:hover,.gxp .zg .hi:focus-visible,.gxp .zg .hi.on{background:${C.vio};border-color:${C.vio};color:#fff;outline:none}
.gxp .zg .pl{position:relative}
.gxp .zg .pl>svg{position:absolute;inset:0;width:100%;height:100%;display:block}
.gxp .zg .b{position:absolute;left:0;right:0;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:0 20px;border:0 solid;border-width:1px 0}
.gxp .zg .b.ln{border:0}
.gxp .zg .b.ln:before{content:'';position:absolute;left:0;right:0;top:50%;border-top:2px solid var(--k);transform:translateY(-1px);filter:drop-shadow(0 0 6px var(--k))}
.gxp .zg .b.ln.s2:before{border-top-style:dashed;opacity:.75}
.gxp .zg .b.ln>*{position:relative}
.gxp .zg .b.ln .n,.gxp .zg .b.ln .v{background:#0d0e16;border:1px solid var(--k)}
.gxp .zg .b.s2{border-top-style:dashed;border-bottom-style:dashed}
.gxp .zg .b .n{color:${C.text};font-size:15px;font-weight:600;background:rgba(11,12,19,.78);border-radius:999px;padding:5px 7px 5px 13px}
.gxp .zg .b .v{font:500 24px/1 Jost,Inter,sans-serif;font-variant-numeric:tabular-nums;white-space:nowrap;background:rgba(11,12,19,.78);border-radius:10px;padding:7px 12px}
.gxp .zg .ft{padding:10px 20px;border-top:1px solid rgba(176,124,240,.16);font-size:12px;color:${C.mute}}
.gxp .zg .cv{stroke-dasharray:1;stroke-dashoffset:1;animation:zgd 2.2s .15s ease-out forwards}
.gxp .zg .ar{opacity:0;animation:zga 1s 1.2s forwards}
@keyframes zgd{to{stroke-dashoffset:0}}@keyframes zga{to{opacity:1}}
.gxp .zg.st .cv{animation:none;stroke-dashoffset:0}.gxp .zg.st .ar{animation:none;opacity:1}
@media(prefers-reduced-motion:reduce){.gxp .zg .cv{animation:none;stroke-dashoffset:0}.gxp .zg .ar{animation:none;opacity:1}}
.gxp.lock .zg .v{filter:blur(8px);user-select:none;pointer-events:none}
@media(max-width:600px){.gxp .zg .zgt{flex-direction:column}.gxp .zg .zgt>div{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 12px}.gxp .zg .zgt>div+div{border-left:0;border-top:1px solid rgba(176,124,240,.16)}.gxp .zg .zgt .n{font-size:13px;white-space:nowrap}.gxp .zg .zgt .v{font-size:14.5px;margin:0;text-align:right}.gxp .zg .b{padding:0 12px;flex-direction:column;align-items:flex-start;justify-content:center;gap:2px}.gxp .zg .b .n{font-size:13px;padding:0;background:none}.gxp .zg .b .v{font-size:21px;line-height:1.15;padding:0;background:none}.gxp .zg .ft{padding:10px 12px}.gxp .zg .b.ln{flex-direction:row;align-items:center;justify-content:space-between;padding:0 8px}.gxp .zg .b.ln .n{font-size:12.5px;padding:4px 5px 4px 10px;gap:6px;white-space:nowrap}.gxp .zg .b.ln .v{font-size:18px;padding:5px 9px}}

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
  function render(root, d, lang, opt) {
    const en = lang === 'en', t = ZT[en ? 'en' : 'fr'], z = d.zk || {}, locked = !!(opt && opt.locked), href = (opt && opt.href) || '#offres';
    if (!document.getElementById('zkv-css')) { const st = E('style'); st.id = 'zkv-css'; st.textContent = css; document.head.appendChild(st); }
    if (!document.getElementById('zkv2-css')) { const st = E('style'); st.id = 'zkv2-css'; st.textContent = zcss; document.head.appendChild(st); }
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
    const KS = ['res', 'res2', 'res3', 'flip', 'sup', 'sup2', 'sup3'], kind = k => k.replace(/\d$/, ''), col = {}, zones = []; KS.forEach(k => { col[k] = {flip: C.flip, res: C.up, sup: C.down}[kind(k)]; });
    KS.forEach(k => { const a = z[k]; if (Array.isArray(a) && a[0] !== '' && a[0] != null) zones.push([+a[0], +(a[1] === '' || a[1] == null ? a[0] : a[1]), col[k]]); });
    const num = s => +String(s).replace(/[\s\u00a0\u202f]/g, '').replace(',', '.');
    const zc = E('p', 'zc'); if (String(z.com || '').trim()) c.appendChild(zc);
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
    /* graphique : décor + chiffres saisis, avec l'explication sur le « i » */
    const g = E('div', 'zg' + (opt && opt.still ? ' st' : '')); c.appendChild(g);
    const name = (k, l) => { const lb = E('div', 'n', l), hi = E('button', 'hi', 'i'); hi.type = 'button'; hi.setAttribute('aria-label', l + ' : ' + t.hpL);
      const sh = () => hShow(hi, l, t.hp[k]); hi.addEventListener('mouseenter', sh); hi.addEventListener('mouseleave', hHide); hi.addEventListener('focus', sh); hi.addEventListener('blur', hHide);
      hi.addEventListener('click', e => { e.preventDefault(); sh(); }); lb.appendChild(hi); return lb; };
    const reg = ['acc', 'amo', 'neu'].includes(z.reg) ? z.reg : '', top = E('div', 'zgt'); g.appendChild(top);
    const head = (k, l, v, cc) => { const x = E('div'); x.appendChild(name(k, l)); const q = E('div', 'v', v); q.style.color = cc; x.appendChild(q); top.appendChild(x); };
    if (reg) head('reg', t.reg, t[reg], reg === 'acc' ? C.down : reg === 'amo' ? C.up : C.text);
    const am = Array.isArray(z.amp) ? z.amp : [], u = t[z.unit === 'pips' ? 'pips' : 'pts'];
    if (am[0] != null && am[0] !== '') head('amp', t.amp, am[1] != null && am[1] !== '' && +am[1] !== +am[0] ? t.ampV.replace('{a}', am[0]).replace('{b}', am[1]).replace('{u}', u) : '≈ ' + am[0] + ' ' + u, C.text);
    if (rg(z.flip) === '—') head('flip', t.flL, t.flipNo, C.flip);
    /* bandes : ordre des prix respecté, écarts arrondis pour rester lisibles */
    const has = k => rg(z[k]) !== '—', numb = k => { const g3 = KS.filter(x => kind(x) === kind(k) && has(x)); return g3.length > 1 ? ' ' + (/\d$/.test(k) ? k.slice(-1) : '1') : ''; };
    const bd = KS.filter(has).map(k => { const a = +z[k][0], b = z[k][1] == null || z[k][1] === '' ? a : +z[k][1]; return {k, hi: Math.max(a, b), lo: Math.min(a, b)}; }).sort((a, b) => b.hi + b.lo - a.hi - a.lo);
    /* chaque niveau a sa propre hauteur réservée : même deux prix voisins ou identiques ne se chevauchent pas */
    const BH = bd.some(q => q.hi !== q.lo) ? ((root.clientWidth || 900) < 600 ? 68 : 54) : 46, MIN = 8;
    const gaps = bd.slice(1).map((q, i) => Math.max(0, bd[i].lo - q.hi)), gs = gaps.reduce((a, v) => a + v, 0) || 1, free = gaps.length ? Math.max(200, 300 - 20 * gaps.length) : 0;
    let y = 30; bd.forEach((q, i) => { if (i) y += MIN + free * gaps[i - 1] / gs; q.y = y; y += BH; }); const H = Math.max(bd.length ? y + 30 : 0, 300);
    if (!bd.length && !reg && (am[0] == null || am[0] === '')) g.style.display = 'none'; /* rien à montrer : seul le commentaire s'affiche */
    const pl = E('div', 'pl'); pl.style.height = H + 'px'; g.appendChild(pl);
    /* la courbe décorative passe dans le plus grand espace libre ; sa forme illustre seulement la lecture du régime */
    let y0 = 40, y1 = H - 40; if (bd.length > 1) { const i = gaps.indexOf(Math.max(...gaps)); y0 = bd[i].y + BH * .55; y1 = bd[i + 1].y + BH * .45; }
    const mid = (y0 + y1) / 2, am2 = (y1 - y0) / 2, P = []; for (let i = 0; i <= 150; i++) { const x = i / 150, en2 = reg === 'acc' ? .18 + .82 * x * x : reg === 'amo' ? .2 + .8 * (1 - x) * (1 - x) : .55;
      P.push([x * 1000, mid + am2 * en2 * (.74 * Math.sin(x * 31 + .6) + .17 * Math.sin(x * 73 + 1) + .09 * Math.sin(x * 149))]); }
    const line = P.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(''), id = 'zg' + Math.random().toString(36).slice(2, 8);
    let gl = ''; for (let i = 1; i < 10; i++) gl += `<path d="M${i * 100} 0V${H}"/>`; for (let v = 50; v < H; v += 50) gl += `<path d="M0 ${v}H1000"/>`;
    pl.innerHTML = `<svg viewBox="0 0 1000 ${H}" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="${id}a" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="${C.vio}" stop-opacity=".15"/><stop offset=".3" stop-color="${C.vio2}"/><stop offset=".85" stop-color="#d9bfff"/><stop offset="1" stop-color="${C.vio2}" stop-opacity=".25"/></linearGradient><linearGradient id="${id}b" x1="0" x2="0" y1="${y0}" y2="${H}" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${C.vio}" stop-opacity=".34"/><stop offset=".7" stop-color="${C.vio}" stop-opacity="0"/></linearGradient></defs><g stroke="#fff" stroke-opacity=".045" fill="none" vector-effect="non-scaling-stroke">${gl}</g><path class="ar" d="${line}L1000 ${H}L0 ${H}Z" fill="url(#${id}b)"/><path class="cv" pathLength="1" d="${line}" fill="none" stroke="${C.vio}" stroke-opacity=".3" stroke-width="9" stroke-linejoin="round"/><path class="cv" pathLength="1" d="${line}" fill="none" stroke="url(#${id}a)" stroke-width="2.6" stroke-linejoin="round"/></svg>`;
    bd.forEach(q => { const cc = col[q.k], one = q.hi === q.lo, b = E('div', 'b' + (one ? ' ln' : '') ), dim = false; b.style.cssText = one ? `--k:${cc};top:${q.y}px;height:${BH}px;background:linear-gradient(180deg,transparent,${cc}${dim ? '14' : '26'} 50%,transparent)` : `top:${q.y}px;height:${BH}px;border-color:${cc}${dim ? '66' : '99'};background:linear-gradient(90deg,${cc}${dim ? '1c' : '38'},${cc}0d 50%,${cc}${dim ? '1c' : '38'})`;
      b.appendChild(name(kind(q.k), t[kind(q.k)] + numb(q.k))); const v = E('div', 'v', rg(z[q.k])); v.style.color = cc; b.appendChild(v); pl.appendChild(b); });
    g.appendChild(E('div', 'ft', t.ill));
    const zs = E('div', 'zs'); c.appendChild(zs);
    zs.appendChild(document.createTextNode('✍ '));
    if (z.who) { const parts = t.by.split('{w}'); zs.appendChild(document.createTextNode(parts[0])); zs.appendChild(E('b', '', z.who)); zs.appendChild(document.createTextNode(parts[1])); }
    else zs.appendChild(document.createTextNode(t.byNo));
    const zw = E('div', 'zw'); c.appendChild(zw);
    zw.appendChild(E('b', '', t.warnT)); zw.appendChild(document.createTextNode(' ' + t.warn + ' '));
    zw.appendChild(E('b', '', t.confT)); zw.appendChild(document.createTextNode(' ' + (z.conf === 'may' ? t.confM : t.confN) + ' ' + t.confE));
    return w;
  }

  return {render};
})();
