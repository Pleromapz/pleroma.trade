/* Pleroma : rendu de l'analyse « salle des marchés » (identique dans l'outil de publication et sur le site).
   PleromaMacro.render(conteneur, donnees, 'fr' | 'en', {edit, onChange})
   donnees = {date:'2026-12-07', postedAt, week:{fr:[paragraphes], en:[...]}, macro:{fr:[...], en:[...]}}
   edit = paragraphes modifiables (langue affichée), date modifiable. */
window.PleromaMacro = (() => {
  const T = {
    fr: {title: 'Analyse salle des marchés', of: 'Note du {d}', upd: 'Publiée le {d}', week: 'L’essentiel de la semaine', macro: 'Décryptage macroéconomique',
      weekS: 'Ce qui a marqué les marchés ces derniers jours', macroS: 'Les données et les messages à retenir', empty: 'Pas encore d’analyse publiée.'},
    en: {title: 'Trading floor analysis', of: 'Note of {d}', upd: 'Published {d}', week: 'Week in brief', macro: 'Macro insight',
      weekS: 'What moved markets over the past few days', macroS: 'The data and messages to remember', empty: 'No analysis published yet.'}
  };
  const C = {panel: '#12141c', line: '#1f2230', line2: '#2a2e3e', text: '#e8e8ec', mute: '#8a8d99', vio: '#9446e0', vio2: '#b07cf0', soft: '#d4bcf4'};
  const css = `
.pma{color:${C.text};font-family:Inter,system-ui,sans-serif;display:grid;gap:18px}
.pma .pmh{display:flex;align-items:flex-end;justify-content:space-between;gap:8px 18px;flex-wrap:wrap}
.pma .pmh h2{font:300 clamp(28px,3.6vw,40px)/1.05 Jost,Inter,sans-serif;margin:0}
.pma .pmd{display:inline-flex;align-items:center;gap:8px;font:600 13px Inter,sans-serif;color:${C.soft};border:1px solid rgba(148,70,224,.55);background:rgba(148,70,224,.14);border-radius:999px;padding:6px 14px}
.pma .pmd svg{width:15px;height:15px}
.pma .pmu{color:${C.mute};font-size:13px}
.pma .pmc{border:1px solid ${C.line2};border-radius:16px;background:${C.panel};padding:clamp(18px,2.6vw,28px);display:grid;gap:12px}
.pma .pmc.first{border-color:rgba(148,70,224,.55);box-shadow:0 0 0 1px rgba(148,70,224,.14),0 14px 40px -20px rgba(148,70,224,.6)}
.pma .pmt{display:flex;align-items:center;gap:12px}
.pma .pmt i{flex:none;width:36px;height:36px;border-radius:10px;display:grid;place-items:center;background:rgba(148,70,224,.16);color:${C.vio2}}
.pma .pmt i svg{width:20px;height:20px}
.pma .pmt h3{font:600 clamp(18px,2vw,21px)/1.2 Inter,sans-serif;margin:0}
.pma .pmt small{display:block;color:${C.mute};font:400 13px Inter,sans-serif;margin-top:3px}
.pma .pmc p{margin:0;font-size:15.5px;line-height:1.7;color:#d6d6de;max-width:85ch}
.pma .pmc p b{color:#fff;font-weight:600}
.pma .pme{color:${C.mute};padding:18px;border:1px solid ${C.line2};border-radius:12px;background:${C.panel}}
.pma.ed [contenteditable]{outline:1px dashed transparent;border-radius:6px;cursor:text}
.pma.ed [contenteditable]:hover{outline-color:${C.line2}}
.pma.ed [contenteditable]:focus{outline-color:${C.vio};background:#0d0f15}
.pma.ed .pmd input{background:none;border:0;color:inherit;font:inherit;color-scheme:dark;padding:0}`;
  const IC = {
    week: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M4 18l5-6 4 3 7-9"/><path d="M15 6h5v5"/></svg>',
    macro: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3Z"/></svg>',
    cal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 9.5h17M8 3v4M16 3v4"/></svg>'
  };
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
    left.appendChild(E('h2', '', t.title));
    const right = E('div'); right.style.cssText = 'display:flex;gap:12px;align-items:center;flex-wrap:wrap'; hd.appendChild(right);
    const dd = E('span', 'pmd'); dd.innerHTML = IC.cal; right.appendChild(dd);
    const fmt = d => new Date(d + 'T12:00:00Z').toLocaleDateString(loc, {day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC'});
    if (edit) {
      const inp = E('input'); inp.type = 'date'; inp.value = data.date || ''; inp.setAttribute('aria-label', 'Date');
      inp.addEventListener('change', () => { data.date = inp.value; if (opts.onChange) opts.onChange(data); });
      dd.appendChild(inp);
    } else dd.appendChild(document.createTextNode(data.date ? t.of.replace('{d}', fmt(data.date)) : ''));
    if (data.postedAt && !edit) right.appendChild(E('span', 'pmu', t.upd.replace('{d}', new Date(data.postedAt).toLocaleDateString(loc, {day: 'numeric', month: 'long'}))));
    [['week', t.week, t.weekS], ['macro', t.macro, t.macroS]].forEach(([k, title, sub], i) => {
      const sec = data[k] || {}, paras = (sec[L] && sec[L].length ? sec[L] : sec.fr || sec.en || []);
      if (!paras.length && !edit) return;
      const c = E('section', 'pmc' + (i === 0 ? ' first' : '')); w.appendChild(c);
      const th = E('div', 'pmt'); const ic = E('i'); ic.innerHTML = IC[k]; th.appendChild(ic);
      const tt = E('div'); tt.appendChild(E('h3', '', title)); tt.appendChild(E('small', '', sub)); th.appendChild(tt); c.appendChild(th);
      paras.forEach((txt, j) => {
        const p = E('p');
        if (edit) {
          p.textContent = txt; p.contentEditable = 'plaintext-only'; p.spellcheck = true;
          p.addEventListener('blur', () => { const v = p.textContent.trim(); sec[L] = sec[L] && sec[L].length ? sec[L] : paras.slice(); sec[L][j] = v; data[k] = sec; if (opts.onChange) opts.onChange(data); });
        } else rich(p, txt);
        c.appendChild(p);
      });
    });
  }
  return {render};
})();
