/* Pleroma : rendu de l'analyse « salle des marchés » (identique dans l'outil de publication et sur le site).
   PleromaMacro.render(conteneur, donnees, 'fr' | 'en', {edit, onChange})
   donnees = {date:'2026-12-07', postedAt, week:{fr:[paragraphes], en:[...]}, macro:{fr:[...], en:[...]}}
   edit = paragraphes modifiables (langue affichée), date modifiable. title = afficher le titre (outil uniquement, pas sur le site). */
window.PleromaMacro = (() => {
  const T = {
    fr: {title: 'Analyse salle des marchés', of: 'Note du {d}', upd: 'Publiée le {d}', week: 'L’essentiel de la semaine', macro: 'Décryptage macroéconomique',
      weekS: 'Ce qui a marqué les marchés ces derniers jours', macroS: 'Les données et les messages à retenir', empty: 'Pas encore d’analyse publiée.', lock: 'Analyse réservée aux membres Elite', cta: 'Débloquer avec Elite'},
    en: {title: 'Trading floor analysis', of: 'Note of {d}', upd: 'Published {d}', week: 'Week in brief', macro: 'Macro insight',
      weekS: 'What moved markets over the past few days', macroS: 'The data and messages to remember', empty: 'No analysis published yet.', lock: 'Analysis reserved for Elite members', cta: 'Unlock with Elite'}
  };
  const C = {panel: '#12141c', line: '#1f2230', line2: '#2a2e3e', text: '#e8e8ec', mute: '#8a8d99', vio: '#9446e0', vio2: '#b07cf0', soft: '#d4bcf4'};
  const css = `
.pma{color:${C.text};font-family:Inter,system-ui,sans-serif;display:grid;gap:18px}
.pma .pmh{display:flex;align-items:center;justify-content:space-between;gap:8px 18px;flex-wrap:wrap}
.pma .pmh h2{font:300 clamp(28px,3.6vw,40px)/1.05 Jost,Inter,sans-serif;margin:0}
.pma .pmd{display:inline-flex;align-items:center;gap:8px;font:600 13px Inter,sans-serif;color:${C.soft};border:1px solid rgba(148,70,224,.55);background:rgba(148,70,224,.14);border-radius:999px;padding:6px 14px}
.pma .pmd svg{width:15px;height:15px}
.pma .pmu{color:${C.mute};font-size:13px}
.pma .pmc{border:1px solid ${C.line2};border-radius:16px;background:${C.panel};padding:clamp(18px,2.6vw,28px);display:grid;gap:12px}
.pma .pmc.first{border-color:rgba(148,70,224,.55);box-shadow:0 0 0 1px rgba(148,70,224,.14),0 14px 40px -20px rgba(148,70,224,.6)}
.pma .pmt{display:flex;align-items:center;gap:12px}
.pma .pmt i{flex:none;width:36px;height:36px;border-radius:10px;display:grid;place-items:center;background:rgba(148,70,224,.16);color:${C.vio2}}
.pma .pmt i svg{width:20px;height:20px}
.pma .pmt h3{font:600 clamp(18px,2vw,21px)/1.2 Inter,sans-serif;margin:0;color:#b98cf5}
.pma .pmt small{display:block;color:${C.mute};font:400 13px Inter,sans-serif;margin-top:3px}
.pma .pmc p{margin:0;font-size:15.5px;line-height:1.7;color:#d6d6de;max-width:85ch}
.pma .pmc p b{color:#fff;font-weight:600}
.pma .pme{color:${C.mute};padding:18px;border:1px solid ${C.line2};border-radius:12px;background:${C.panel}}
.pma.ed [contenteditable]{outline:1px dashed transparent;border-radius:6px;cursor:text}
.pma.ed [contenteditable]:hover{outline-color:${C.line2}}
.pma.ed [contenteditable]:focus{outline-color:${C.vio};background:#0d0f15}
.pma .lk,.pbk .lk{filter:blur(6px);opacity:.75;user-select:none;pointer-events:none}
.pmk{display:flex;align-items:center;justify-content:space-between;gap:10px 16px;flex-wrap:wrap;border:1px solid rgba(148,70,224,.55);background:rgba(148,70,224,.12);border-radius:12px;padding:12px 16px}
.pmk span{display:flex;align-items:center;gap:8px;color:${C.text};font:500 14px Inter,sans-serif}
.pmk span svg{width:16px;height:16px;color:${C.vio2}}
.pmk a{display:inline-flex;align-items:center;gap:8px;background:${C.vio};color:#fff;font:600 14px Inter,sans-serif;padding:10px 16px;border-radius:10px;text-decoration:none;box-shadow:0 6px 22px rgba(148,70,224,.45)}
.pmk a:hover{background:#a35bf0}
.pmk a svg{width:15px;height:15px}
.pma.ed .pmd input{background:none;border:0;color:inherit;font:inherit;color-scheme:dark;padding:0}`;
  const IC = {
    week: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M4 18l5-6 4 3 7-9"/><path d="M15 6h5v5"/></svg>',
    macro: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3Z"/></svg>',
    cal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 9.5h17M8 3v4M16 3v4"/></svg>'
  };
  const LOCK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>';
  const STAR = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3Z"/></svg>';
  /* bandeau « réservé Elite » avec lien vers les offres */
  function lockBar(t, href) { const b = E('div', 'pmk'); const s = E('span'); s.innerHTML = LOCK; s.appendChild(document.createTextNode(t.lock)); b.appendChild(s);
    const a = E('a'); a.href = href || '#offres'; a.innerHTML = STAR; a.appendChild(document.createTextNode(t.cta)); b.appendChild(a); return b; }
  const E = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };
  /* chiffres et pourcentages mis en valeur, sans jamais interpréter le texte comme du HTML */
  function rich(p, text) {
    text = text.replace(/ (%|€|\$)/g, ' $1');
    const re = /[-+−]?\d+(?:[.,  ]\d+)*(?: ?(?:%|points?|pts?|Md|milliards?|millions?|billions?|bn))?/g;
    let last = 0, m;
    while ((m = re.exec(text))) {
      const v = m[0];
      if (/^(19|20)\d{2}$/.test(v) || (/^\d$/.test(v))) continue;
      p.appendChild(document.createTextNode(text.slice(last, m.index)));
      p.appendChild(E('b', '', v)); last = m.index + v.length;
    }
    p.appendChild(document.createTextNode(text.slice(last)));
  }
  function render(root, data, lang, opts) {
    opts = opts || {};
    const t = T[lang === 'en' ? 'en' : 'fr'], L = lang === 'en' ? 'en' : 'fr', loc = L === 'en' ? 'en-GB' : 'fr-FR', edit = !!opts.edit;
    if (!document.getElementById('pma-css')) { const x = E('style'); x.id = 'pma-css'; x.textContent = css; document.head.appendChild(x); }
    root.textContent = '';
    const w = E('div', 'pma' + (edit ? ' ed' : '')); root.appendChild(w);
    if (!data) { w.appendChild(E('div', 'pme', t.empty)); return; }
    const hd = E('div', 'pmh'); w.appendChild(hd);
    const left = E('div'); hd.appendChild(left);
    if (opts.title) left.appendChild(E('h2', '', t.title));
    else hd.style.justifyContent = 'flex-start';
    const right = E('div'); right.style.cssText = 'display:flex;gap:12px;align-items:center;flex-wrap:wrap'; hd.appendChild(right);
    const dd = E('span', 'pmd'); dd.innerHTML = IC.cal; right.appendChild(dd);
    const fmt = d => new Date(d + 'T12:00:00Z').toLocaleDateString(loc, {day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC'});
    if (edit) {
      const inp = E('input'); inp.type = 'date'; inp.value = data.date || ''; inp.setAttribute('aria-label', 'Date');
      inp.addEventListener('change', () => { data.date = inp.value; if (opts.onChange) opts.onChange(data); });
      dd.appendChild(inp);
    } else dd.appendChild(document.createTextNode(data.date ? t.of.replace('{d}', fmt(data.date)) : ''));
    if (opts.locked) w.appendChild(lockBar(t, opts.href));
    [['week', t.week, t.weekS], ['macro', t.macro, t.macroS]].forEach(([k, title, sub], i) => {
      const sec = data[k] || {}, paras = (sec[L] && sec[L].length ? sec[L] : sec.fr || sec.en || []);
      if (!paras.length && !edit) return;
      const c = E('section', 'pmc first'); w.appendChild(c);
      const th = E('div', 'pmt'); const ic = E('i'); ic.innerHTML = IC[k]; th.appendChild(ic);
      const tt = E('div'); tt.appendChild(E('h3', '', title)); tt.appendChild(E('small', '', sub)); th.appendChild(tt); c.appendChild(th);
      paras.forEach((txt, j) => {
        const p = E('p');
        if (edit) {
          p.textContent = txt; p.contentEditable = 'plaintext-only'; p.spellcheck = true;
          p.addEventListener('blur', () => { const v = p.textContent.trim(); sec[L] = sec[L] && sec[L].length ? sec[L] : paras.slice(); sec[L][j] = v; data[k] = sec; if (opts.onChange) opts.onChange(data); });
        } else rich(p, txt);
        if (opts.locked) p.classList.add('lk');
        c.appendChild(p);
      });
    });
  }

  /* ---- Banques centrales ----
     banque = {date, tone:{s:-2|-1|1|2, fr:[raisons], en:[...]}, now:{fr:[...], en:[...]}, ind:[{fr,en}], tools:{rates|omo|rrr|qe|qt:{on, fr, en}}, src:{proj|min|press|mpr|dec: 'YYYY-MM-DD'}} */
  const BK = {
    ecb: {fr: 'Banque centrale européenne (BCE)', en: 'European Central Bank (ECB)'},
    fed: {fr: 'Réserve fédérale américaine (Fed)', en: 'US Federal Reserve (Fed)'},
    boe: {fr: 'Banque d’Angleterre (BoE)', en: 'Bank of England (BoE)'}
  };
  const TL = {
    rates: {fr: 'Taux directeurs', en: 'Policy rates'},
    omo: {fr: 'Opérations d’open market (OMO)', en: 'Open market operations (OMO)'},
    rrr: {fr: 'Réserves obligatoires (RRR)', en: 'Reserve requirements (RRR)'},
    qe: {fr: 'Assouplissement quantitatif (QE)', en: 'Quantitative easing (QE)'},
    qt: {fr: 'Resserrement quantitatif (QT)', en: 'Quantitative tightening (QT)'}
  };
  const BT = {
    fr: {sec: 'Banques centrales', tone: 'Ton de la banque centrale', now: 'Où en est-on', dec: 'Dernière décision', ind: 'Indicateurs surveillés', tools: 'Outils utilisés',
      hawk: 'Hawkish', dove: 'Dovish', s1: 'plutôt', s2: 'nettement', on: 'Utilisé', off: 'Non utilisé', rm: 'Cliquer pour retirer cet outil', add: 'Ajouter un outil :', none: 'Analyse bientôt disponible pour cette banque centrale.',
      src: {proj: 'Projections économiques du {d}', min: 'Minutes du {d}', press: 'Conférence de presse du {d}', mpr: 'Monetary Policy Report du {d}', dec: 'Décision du {d}'},
      hint: 'Hawkish : plutôt favorable à des taux élevés pour freiner l’inflation. Dovish : plutôt favorable à des taux bas pour soutenir l’économie.', lock: 'Analyse réservée aux membres Elite', cta: 'Débloquer avec Elite'},
    en: {sec: 'Central banks', tone: 'Central bank stance', now: 'Where things stand', dec: 'Latest decision', ind: 'Indicators they watch', tools: 'Tools in use',
      hawk: 'Hawkish', dove: 'Dovish', s1: 'leaning', s2: 'clearly', on: 'In use', off: 'Not in use', rm: 'Click to remove this tool', add: 'Add a tool:', none: 'Analysis coming soon for this central bank.',
      src: {proj: 'Economic projections of {d}', min: 'Minutes of {d}', press: 'Press conference of {d}', mpr: 'Monetary Policy Report of {d}', dec: 'Decision of {d}'},
      hint: 'Hawkish: leaning towards high rates to curb inflation. Dovish: leaning towards low rates to support the economy.', lock: 'Analysis reserved for Elite members', cta: 'Unlock with Elite'}
  };
  const bcss = `
.pbk{display:grid;gap:14px}
.pbk .pbf{display:flex;gap:8px;flex-wrap:wrap}
.pbk .pbf button{border:1px solid ${C.line2};background:${C.panel};color:${C.mute};border-radius:999px;padding:9px 16px;font:500 14px Inter,sans-serif;cursor:pointer}
.pbk .pbf button.on{border-color:${C.vio};color:${C.text};background:rgba(148,70,224,.18);box-shadow:0 0 0 1px rgba(148,70,224,.4)}
.pbk .pbc{border:1px solid rgba(148,70,224,.55);border-radius:16px;background:${C.panel};box-shadow:0 0 0 1px rgba(148,70,224,.14),0 14px 40px -20px rgba(148,70,224,.6);padding:clamp(18px,2.6vw,28px);display:grid;gap:22px}
.pbk .pbg{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:22px 32px}
@media(max-width:820px){.pbk .pbg{grid-template-columns:1fr}}
.pbk h4{font:600 12px Inter,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:${C.vio2};margin:0 0 10px}
.pbk ul{margin:0;padding-left:18px;display:grid;gap:7px}
.pbk li{font-size:15px;line-height:1.6;color:#d6d6de}
.pbk li b{color:#fff;font-weight:600}
.pbk .pbt{display:grid;gap:12px}
.pbk .pbv{display:flex;align-items:center;gap:12px;flex-wrap:wrap}
.pbk .pbv strong{font:600 22px Inter,sans-serif}
.pbk .pbv strong.h{color:#f08a6c}.pbk .pbv strong.d{color:#5aa9e6}
.pbk .pbv small{color:${C.mute};font-size:13px}
.pbk .pbz{position:relative;height:10px;border-radius:999px;background:linear-gradient(90deg,#5aa9e6,#2a2e3e 50%,#f08a6c);max-width:420px}
.pbk .pbz i{position:absolute;top:50%;width:18px;height:18px;border-radius:50%;background:#fff;border:3px solid ${C.vio};transform:translate(-50%,-50%);box-shadow:0 0 0 4px rgba(148,70,224,.25)}
.pbk .pbz + div{display:flex;justify-content:space-between;max-width:420px;font-size:12px;color:${C.mute};margin-top:6px}
.pbk .pbo{display:grid;gap:8px}
.pbk .pbo div{display:grid;grid-template-columns:auto 1fr;gap:4px 10px;align-items:start}
.pbk .pbo span{font:600 11px Inter,sans-serif;border-radius:999px;padding:3px 9px;white-space:nowrap;margin-top:2px}
.pbk .pbo span.on{background:rgba(76,195,138,.16);color:#6fd7a4;border:1px solid rgba(76,195,138,.45)}
.pbk .pbo span.off{background:none;color:${C.mute};border:1px solid ${C.line2}}
.pbk .pbo p{margin:0;font-size:14.5px;line-height:1.5;color:#d6d6de}
.pbk .pbo p b{color:#fff}
.pbk .pbo div.off p{color:${C.mute}}
.pbk .pbs{color:${C.mute};font-size:12.5px;margin:0}
.pbk .pbn{color:${C.mute};font-size:12.5px;font-style:italic;margin:0}
.pbk .pbe{color:${C.mute};padding:18px;border:1px solid ${C.line2};border-radius:12px;background:${C.panel}}
.pbk.ed [contenteditable]{outline:1px dashed transparent;border-radius:6px;cursor:text}
.pbk.ed [contenteditable]:hover{outline-color:${C.line2}}
.pbk.ed [contenteditable]:focus{outline-color:${C.vio};background:#0d0f15}
.pbk.ed .pbv strong,.pbk.ed .pbo span{cursor:pointer}
.pbk .pba{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin-top:10px}
.pbk .pba small{color:${C.mute};font-size:12px}
.pbk .pba button{border:1px dashed ${C.line2};background:none;color:${C.mute};border-radius:999px;padding:3px 10px;font:500 12px Inter,sans-serif;cursor:pointer}
.pbk .pba button:hover{color:${C.text};border-color:${C.vio}}`;
  /* une banque : carte complète. edit = textes modifiables, clic sur le ton / un outil pour le changer */
  function renderBank(root, bank, d, lang, opts) {
    opts = opts || {};
    const L = lang === 'en' ? 'en' : 'fr', t = BT[L], loc = L === 'en' ? 'en-GB' : 'fr-FR', edit = !!opts.edit;
    if (!document.getElementById('pma-css')) { const x = E('style'); x.id = 'pma-css'; x.textContent = css; document.head.appendChild(x); }
    if (!document.getElementById('pbk-css')) { const x = E('style'); x.id = 'pbk-css'; x.textContent = bcss; document.head.appendChild(x); }
    root.textContent = '';
    const w = E('div', 'pbk' + (edit ? ' ed' : '')); root.appendChild(w);
    if (!d || !(d.tone || d.now)) { w.appendChild(E('div', 'pbe', t.none)); return; }
    const ch = () => { if (opts.onChange) opts.onChange(d); };
    const redraw = () => { ch(); renderBank(root, bank, d, lang, opts); };
    const fmt = x => new Date(x + 'T12:00:00Z').toLocaleDateString(loc, {day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC'});
    const list = (arr, obj, key) => { const ul = E('ul'); (arr || []).forEach((txt, j) => { const li = E('li');
      if (edit) { li.textContent = txt; li.contentEditable = 'plaintext-only'; li.addEventListener('blur', () => { obj[key][j] = li.textContent.trim(); ch(); }); } else rich(li, txt);
      ul.appendChild(li); }); return ul; };
    const loc2 = o => (o && (o[L] && o[L].length ? o[L] : o.fr || o.en)) || [];
    const c = E('div', 'pbc'); w.appendChild(c);
    if (opts.locked) c.appendChild(lockBar(t, opts.href));
    /* ton */
    if (d.tone) {
      const box = E('div', 'pbt'); c.appendChild(box); box.appendChild(E('h4', '', t.tone));
      const s = [-2, -1, 1, 2].includes(+d.tone.s) ? +d.tone.s : 1;
      const v = E('div', 'pbv'); box.appendChild(v);
      const st = E('strong', s > 0 ? 'h' : 'd', (s > 0 ? t.hawk : t.dove)); v.appendChild(st);
      v.appendChild(E('small', '', Math.abs(s) === 2 ? t.s2 : t.s1));
      if (edit) st.addEventListener('click', () => { const order = [-2, -1, 1, 2]; d.tone.s = order[(order.indexOf(s) + 1) % 4]; redraw(); });
      const z = E('div', 'pbz'); const dot = E('i'); dot.style.left = ({'-2': 8, '-1': 32, '1': 68, '2': 92})[s] + '%'; z.appendChild(dot); box.appendChild(z);
      const lab = E('div'); lab.appendChild(E('span', '', t.dove)); lab.appendChild(E('span', '', t.hawk)); box.appendChild(lab);
      const why = loc2(d.tone); if (!d.tone[L] || !d.tone[L].length) d.tone[L] = why.slice();
      if (why.length) box.appendChild(list(d.tone[L], d.tone, L));
    }
    const g = E('div', 'pbg'); c.appendChild(g);
    const nowA = loc2(d.now);
    if (nowA.length) { const b = E('div'); b.appendChild(E('h4', '', bank === 'boe' ? t.dec : t.now)); if (!d.now[L] || !d.now[L].length) d.now[L] = nowA.slice(); b.appendChild(list(d.now[L], d.now, L)); g.appendChild(b); }
    if (d.ind && d.ind.length) { const b = E('div'); b.appendChild(E('h4', '', t.ind)); const arr = d.ind.map(x => x[L] || x.fr || x.en || '');
      const ul = E('ul'); arr.forEach((txt, j) => { const li = E('li'); if (edit) { li.textContent = txt; li.contentEditable = 'plaintext-only'; li.addEventListener('blur', () => { d.ind[j][L] = li.textContent.trim(); ch(); }); } else rich(li, txt); ul.appendChild(li); });
      b.appendChild(ul); g.appendChild(b); }
    if (d.tools) {
      const keys = ['rates', 'omo', 'rrr', 'qe', 'qt'], used = keys.filter(k => d.tools[k] && d.tools[k].on), unused = keys.filter(k => !used.includes(k));
      if (used.length || edit) {
        const b = E('div'); b.appendChild(E('h4', '', t.tools)); const o = E('div', 'pbo'); b.appendChild(o);
        used.forEach(k => { const x = d.tools[k]; const row = E('div', 'on');
          const tag = E('span', 'on', t.on); row.appendChild(tag);
          if (edit) { tag.title = t.rm; tag.addEventListener('click', () => { d.tools[k] = Object.assign({}, x, {on: false}); redraw(); }); }
          const p = E('p'); p.appendChild(E('b', '', TL[k][L]));
          const note = x[L] || x.fr || x.en || '';
          if (edit) { p.appendChild(document.createTextNode(' : ')); const sp = E('span', '', note); sp.contentEditable = 'plaintext-only'; sp.style.cssText = 'font:inherit;color:inherit;background:none;border:0;padding:0;margin:0;white-space:normal';
            sp.addEventListener('blur', () => { d.tools[k] = Object.assign({}, d.tools[k] || x, {[L]: sp.textContent.trim()}); ch(); }); p.appendChild(sp); }
          else if (note) p.appendChild(document.createTextNode(' : ' + note));
          row.appendChild(p); o.appendChild(row); });
        /* outil : uniquement les outils utilisés ; dans l'outil d'édition, les autres peuvent être ajoutés d'un clic */
        if (edit && unused.length) { const add = E('div', 'pba'); add.appendChild(E('small', '', t.add));
          unused.forEach(k => { const bt = E('button', '', '+ ' + TL[k][L]); bt.type = 'button'; bt.addEventListener('click', () => { d.tools[k] = Object.assign({}, d.tools[k] || {}, {on: true}); redraw(); }); add.appendChild(bt); });
          b.appendChild(add); }
        g.appendChild(b);
      }
    }
    const src = d.src || {}, parts = ['proj', 'min', 'press', 'mpr', 'dec'].filter(k => src[k]).map(k => t.src[k].replace('{d}', fmt(src[k])));
    if (parts.length) c.appendChild(E('p', 'pbs', parts.join(' · ')));
    c.appendChild(E('p', 'pbn', t.hint));
    /* flouté : tout sauf les titres en violet */
    if (opts.locked) c.querySelectorAll('.pbv,.pbz,.pbz + div,ul,.pbo,.pbs,.pbn').forEach(x => x.classList.add('lk'));
  }
  /* section du site : titre, 3 filtres, carte de la banque choisie */
  let bSel = null;
  function renderBanks(root, banks, lang, opts) {
    opts = opts || {};
    const L = lang === 'en' ? 'en' : 'fr', t = BT[L];
    if (!document.getElementById('pbk-css')) { const x = E('style'); x.id = 'pbk-css'; x.textContent = bcss; document.head.appendChild(x); }
    root.textContent = '';
    const w = E('div', 'pbk'); root.appendChild(w);
    if (!bSel) { try { bSel = localStorage.getItem('pleroma-bank') || 'ecb'; } catch (e) { bSel = 'ecb'; } }
    const f = E('div', 'pbf'); w.appendChild(f);
    const body = E('div'); w.appendChild(body);
    ['ecb', 'fed', 'boe'].forEach(k => { const b = E('button', k === bSel ? 'on' : '', BK[k][L]); b.type = 'button';
      b.addEventListener('click', () => { bSel = k; try { localStorage.setItem('pleroma-bank', k); } catch (e) {} renderBanks(root, banks, lang, opts); }); f.appendChild(b); });
    renderBank(body, bSel, opts.locked ? (banks && banks[bSel] ? demoBank() : null) : banks && banks[bSel], lang, opts);
  }
  /* textes de démonstration, uniquement pour l'aperçu flouté : le vrai contenu n'est jamais envoyé aux non-membres */
  const LOREM = 'Les marchés ont réagi aux dernières publications économiques, avec des écarts marqués selon les régions et des attentes qui évoluent sur la suite des décisions monétaires.';
  const demoSdm = date => ({date, week: {fr: [LOREM, LOREM.slice(0, 90) + '.', LOREM], en: [LOREM, LOREM, LOREM]}, macro: {fr: [LOREM + ' ' + LOREM, LOREM, LOREM + ' ' + LOREM.slice(0, 80) + '.'], en: [LOREM, LOREM, LOREM]}});
  const demoBank = () => ({tone: {s: 1, fr: [LOREM.slice(0, 110) + '.', LOREM.slice(0, 95) + '.'], en: [LOREM.slice(0, 110) + '.']}, now: {fr: [LOREM.slice(0, 100) + '.', LOREM.slice(0, 80) + '.'], en: [LOREM.slice(0, 100) + '.']},
    ind: [{fr: LOREM.slice(0, 85) + '.', en: LOREM.slice(0, 85) + '.'}, {fr: LOREM.slice(0, 70) + '.', en: LOREM.slice(0, 70) + '.'}, {fr: LOREM.slice(0, 90) + '.', en: LOREM.slice(0, 90) + '.'}],
    tools: {rates: {on: true, fr: LOREM.slice(0, 60) + '.', en: LOREM.slice(0, 60) + '.'}, omo: {on: true, fr: LOREM.slice(0, 55) + '.', en: LOREM.slice(0, 55) + '.'}, qt: {on: true, fr: LOREM.slice(0, 50) + '.', en: LOREM.slice(0, 50) + '.'}},
    src: {proj: '2026-01-01'}});
  return {render, renderBank, renderBanks, demoSdm, demoBank, BANKS: BK, sectionTitle: l => BT[l === 'en' ? 'en' : 'fr'].sec};
})();
