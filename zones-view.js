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
     d.zk = {reg:'acc'|'amo'|'neu', flip:[a,b], res:[a,b], sup:[a,b], sup2:[a,b], amp:[a,b], unit, com, who, conf:'none'|'may', at:ISO} */
  const ZT = {
    fr: {at: 'Analyse rédigée le {d} à {h} (heure de Paris)', reg: 'Lecture du régime', regD: 'comportement probable du marché selon notre lecture',
      flipNo: 'Aucune pour l’instant', acc: 'Plutôt accélérateur', amo: 'Plutôt amortisseur', neu: 'Plutôt neutre',
      flip: 'Zone de bascule', flipD: 'zone où le comportement pourrait changer', res: 'Résistance possible', resD: 'zone où le prix pourrait ralentir',
      sup: 'Soutien possible', supD: 'zone où le prix pourrait ralentir à la baisse', sup2: 'Soutien secondaire', sup2D: 'si le premier soutien cède',
      amp: 'Amplitude envisagée', ampD: 'variation jugée plausible sur la séance', ampV: '≈ {a} à {b} {u}', pts: 'points', pips: 'pips',
      by: 'Rédigé par {w} · analyse non personnalisée', byNo: 'Analyse non personnalisée',
      hp: {reg: 'Notre lecture de la façon dont le marché pourrait réagir pendant la séance : plutôt en accélérant les mouvements, ou plutôt en les freinant.', flip: 'La zone autour de laquelle, selon notre lecture, le comportement du marché pourrait changer.', res: 'Une zone où le prix pourrait ralentir ou marquer une pause à la hausse. Ce n’est qu’un repère.', sup: 'Une zone où le prix pourrait ralentir ou marquer une pause à la baisse. Ce n’est qu’un repère.', sup2: 'La zone suivante à surveiller si le premier soutien ne tient pas.', amp: 'L’ordre de grandeur de variation jugé plausible sur la séance. Le prix peut en sortir.'},
      hpL: 'Que signifie cette case ?',
      warnT: 'À lire avant d’utiliser cette analyse.', warn: 'Analyse à caractère purement informatif, établie par son auteur à partir de son analyse technique personnelle. Elle exprime une opinion à la date et à l’heure indiquées, peut être erronée et peut devenir obsolète à tout moment. Les zones sont approximatives. Elle ne constitue ni un conseil en investissement, ni une recommandation personnalisée, ni une incitation à acheter ou à vendre un instrument financier ; elle ne tient pas compte de votre situation. Le trading de contrats à terme et de produits à effet de levier comporte un risque élevé de perte, pouvant dépasser le capital investi.',
      confT: 'Conflits d’intérêts :', confN: 'l’auteur ne détient pas de position sur l’instrument mentionné au moment de la rédaction.', confM: 'l’auteur peut détenir une position sur l’instrument mentionné au moment de la rédaction.', confE: 'Chacun reste seul responsable de ses décisions.',
      lkT: 'Analyse réservée à l’offre Elite', lkB: 'Débloquer avec Elite', lkS: 'Les zones et le commentaire de cette analyse sont réservés aux abonnés Elite.'},
    en: {at: 'Analysis written on {d} at {h} (Paris time)', reg: 'Regime reading', regD: 'likely market behaviour according to our reading',
      flipNo: 'None for now', acc: 'Rather accelerating', amo: 'Rather dampening', neu: 'Rather neutral',
      flip: 'Pivot zone', flipD: 'zone where behaviour could change', res: 'Possible resistance', resD: 'zone where price could slow down',
      sup: 'Possible support', supD: 'zone where price could slow its fall', sup2: 'Secondary support', sup2D: 'if the first support gives way',
      amp: 'Expected range', ampD: 'move considered plausible for the session', ampV: '≈ {a} to {b} {u}', pts: 'points', pips: 'pips',
      by: 'Written by {w} · non-personalised analysis', byNo: 'Non-personalised analysis',
      hp: {reg: 'Our reading of how the market could behave during the session: rather accelerating moves, or rather slowing them down.', flip: 'The zone around which, in our reading, market behaviour could change.', res: 'A zone where price could slow down or pause on the way up. It is only a reference.', sup: 'A zone where price could slow down or pause on the way down. It is only a reference.', sup2: 'The next zone to watch if the first support does not hold.', amp: 'The order of magnitude of move considered plausible for the session. Price can go beyond it.'},
      hpL: 'What does this box mean?',
      warnT: 'Read before using this analysis.', warn: 'Analysis for information purposes only, prepared by its author from his own technical analysis. It expresses an opinion at the date and time shown, may be wrong and may become outdated at any time. Zones are approximate. It is neither investment advice, nor a personalised recommendation, nor an invitation to buy or sell any financial instrument; it does not take your situation into account. Trading futures and leveraged products carries a high risk of loss, which may exceed the capital invested.',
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

  return {render};
})();
