/* Contenu verrouillé de l'espace membre quand on n'est pas connecté :
   - les boutons « Voir les offres » mènent directement aux offres ;
   - les boutons du type « Débloquer avec Elite » proposent deux choix :
     se connecter (déjà abonné) ou découvrir les offres (nouveau client).
   Écouteur placé sur window en phase de capture : il passe avant celui de compte.js. */
(() => {
  const KEY = 'sb-sqmwcbydxiacabnasmws-auth-token';
  const logged = () => { try { const x = JSON.parse(localStorage.getItem(KEY) || 'null'); return !!(x && x.access_token); } catch (e) { return false; } };
  const T = {
    fr: { t: 'Accéder à ce contenu', p: 'Déjà abonné ? Connectez-vous avec votre compte Google pour retrouver votre accès.', g: 'Continuer avec Google', or: 'ou', n: 'Nouveau sur Pleroma ?', o: 'Découvrir les offres', x: 'Fermer', r: 'Redirection vers Google…', e: 'La connexion n’a pas pu démarrer. Rechargez la page puis réessayez.',
      l: 'En continuant, vous acceptez notre <a href="confidentialite.html">politique de confidentialité</a>. Nous recevons uniquement votre nom et votre adresse e-mail.' },
    en: { t: 'Access this content', p: 'Already a subscriber? Sign in with your Google account to get your access back.', g: 'Continue with Google', or: 'or', n: 'New to Pleroma?', o: 'Discover the plans', x: 'Close', r: 'Redirecting to Google…', e: 'Sign-in could not start. Reload the page and try again.',
      l: 'By continuing, you accept our <a href="privacy.html">privacy policy</a>. We only receive your name and email address.' }
  };
  const lang = () => (document.documentElement.lang || '').toLowerCase().startsWith('en') ? 'en' : 'fr';
  const G = '<svg viewBox="0 0 48 48" width="18" height="18"><path fill="#FFC107" d="M43.6 20.1H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.6-.4-3.9z"/><path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.1H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.6-.4-3.9z"/></svg>';
  const E = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };

  function choose() {
    const t = T[lang()];
    document.querySelectorAll('.acc-ov').forEach(o => o.remove());
    const ov = E('div', 'acc-ov'), box = E('div', 'acc-box'), body = E('div');
    ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-label', t.t);
    const x = E('button', 'acc-x', '×'); x.type = 'button'; x.setAttribute('aria-label', t.x);
    const esc = e => { if (e.key === 'Escape') close(); };
    function close() { ov.remove(); document.removeEventListener('keydown', esc); }
    x.addEventListener('click', close); ov.addEventListener('click', e => { if (e.target === ov) close(); }); document.addEventListener('keydown', esc);
    body.appendChild(E('h3', '', t.t)); body.appendChild(E('p', '', t.p));
    const g = E('div', 'acc-g'), b = E('button', 'gbtn'); b.type = 'button'; b.innerHTML = G; b.appendChild(E('span', '', t.g));
    const info = E('p', 'acc-msg');
    b.addEventListener('click', () => {
      if (!window.PleromaAuth) { info.textContent = t.e; return; }
      info.textContent = t.r;
      try { window.PleromaAuth.signIn(b); } catch (e) { info.textContent = t.e; }
    });
    g.appendChild(b); body.appendChild(g); body.appendChild(info);
    const s = E('small', 'acc-small'); s.innerHTML = t.l; body.appendChild(s);
    body.appendChild(E('div', 'acc-or', t.or));
    body.appendChild(E('p', 'acc-new', t.n));
    const o = E('div', 'acc-g'), ob = E('button', 'btn primary acc-offers', t.o); ob.type = 'button';
    ob.addEventListener('click', () => { close(); location.hash = 'offres'; });
    o.appendChild(ob); body.appendChild(o);
    box.append(x, body); ov.appendChild(box); document.body.appendChild(ov); b.focus();
  }

  /* fenêtre de connexion classique en anglais : le lien vers la politique de confidentialité mène à la version anglaise */
  new MutationObserver(() => {
    if (lang() !== 'en') return;
    document.querySelectorAll('.acc-small a[href="confidentialite.html"]').forEach(l => {
      l.setAttribute('href', 'privacy.html');
      const n = l.nextSibling; if (n && n.nodeType === 3) n.textContent = n.textContent.replace(/^\s*\(in French\)/, '');
    });
  }).observe(document.body, {childList: true, subtree: true});

  /* « Nous contacter » : menu du compte (ordinateur) et menu principal (téléphone) */
  const MAIL = 'pleroma.pz' + '@' + 'gmail.com';
  const CT = {
    fr: { m: 'Nous contacter', t: 'Nous contacter', p: 'Une question, quelle qu’elle soit ? Écrivez-nous : nous vous répondons dans les meilleurs délais.', c: 'Copier l’adresse', ok: 'Adresse copiée', x: 'Fermer' },
    en: { m: 'Contact us', t: 'Contact us', p: 'Any question at all? Write to us: we will get back to you as soon as possible.', c: 'Copy address', ok: 'Address copied', x: 'Close' }
  };
  const ICM = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>';
  if (!document.getElementById('ct-css')) { const st = E('style'); st.id = 'ct-css';
    st.textContent = '.links .ct-m{display:none}@media (max-width:980px){.links.open .ct-m{display:block}}.ct-mail{display:block;text-align:center;font:500 18px Inter,sans-serif;color:var(--violet-2,#b07cf0);text-decoration:none;border:1px solid rgba(148,70,224,.55);border-radius:12px;padding:14px;margin:6px 0 12px;word-break:break-all}.ct-mail:hover{background:rgba(148,70,224,.12)}.ct-copy{display:block;margin:0 auto;background:none;border:1px solid var(--line2,#2a2e3e);border-radius:999px;color:var(--muted,#a3a6b2);font:500 13.5px Inter,sans-serif;padding:8px 16px;cursor:pointer}.ct-copy:hover{color:var(--text,#e8e8ec)}';
    document.head.appendChild(st); }
  function contact() {
    const t = CT[lang()];
    document.querySelectorAll('.acc-ov').forEach(o => o.remove());
    const ov = E('div', 'acc-ov'), box = E('div', 'acc-box');
    ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-label', t.t);
    const x = E('button', 'acc-x', '×'); x.type = 'button'; x.setAttribute('aria-label', t.x);
    const esc = e => { if (e.key === 'Escape') close(); };
    function close() { ov.remove(); document.removeEventListener('keydown', esc); }
    x.addEventListener('click', close); ov.addEventListener('click', e => { if (e.target === ov) close(); }); document.addEventListener('keydown', esc);
    const a = E('a', 'ct-mail', MAIL); a.href = 'mailto:' + MAIL;
    const c = E('button', 'ct-copy', t.c); c.type = 'button';
    c.addEventListener('click', () => { try { navigator.clipboard.writeText(MAIL).then(() => { c.textContent = t.ok; }); } catch (e) {} });
    box.append(x, E('h3', '', t.t), E('p', '', t.p), a, c); ov.appendChild(box); document.body.appendChild(ov); a.focus();
  }
  /* « Codes promo actifs » : codes publiés depuis la tour (message important), à copier en un clic */
  const PR = {
    fr: { m: 'Codes promo actifs', p: 'Utilisez un code au moment de souscrire à l’offre Custom : la réduction s’applique sur 1 à 3 outils de votre choix, et vous la gardez tant que votre abonnement reste actif. Un code s’utilise une seule fois par compte.', none: 'Aucun code promo en ce moment. Revenez bientôt !', until: 'Jusqu’au {d}', noEnd: 'Sans date de fin', copy: 'Copier', ok: 'Copié', go: 'Voir les offres', load: 'Chargement…', err: 'Impossible de charger les codes pour le moment.' },
    en: { m: 'Active promo codes', p: 'Use a code when subscribing to the Custom plan: the discount applies to 1 to 3 tools of your choice, and you keep it as long as your subscription stays active. Each code can be used once per account.', none: 'No promo code right now. Check back soon!', until: 'Until {d}', noEnd: 'No end date', copy: 'Copy', ok: 'Copied', go: 'See the plans', load: 'Loading…', err: 'Cannot load the codes right now.' }
  };
  const ICP = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2a2 2 0 0 0 0-4z"/><path d="M9.5 14.5l5-5"/></svg>';
  { const st = E('style');
    st.textContent = '.links .pr-m{display:none}@media (max-width:980px){.links.open .pr-m{display:block}}'
      + '.pr-row{display:flex;align-items:center;justify-content:space-between;gap:12px;border:1px solid rgba(148,70,224,.55);border-radius:12px;padding:12px 14px;margin:0 0 10px;background:rgba(148,70,224,.08)}'
      + '.pr-row b{display:block;font:600 17px "IBM Plex Mono",monospace;letter-spacing:.06em;color:#fff}.pr-row small{display:block;color:var(--muted,#a3a6b2);font-size:12.5px;margin-top:2px}'
      + '.pr-row .pc{font:600 13px Inter,sans-serif;color:#7CFFA0;border:1px solid rgba(124,255,160,.5);border-radius:6px;padding:2px 8px;margin-right:6px}'
      + '.pr-row button{flex:none;background:var(--violet,#9446e0);border:0;border-radius:10px;color:#fff;font:600 13.5px Inter,sans-serif;padding:9px 14px;cursor:pointer}'
      + '.pr-go{display:block;width:100%;margin-top:6px;background:none;border:1px solid var(--line2,#2a2e3e);border-radius:10px;color:var(--text,#e8e8ec);font:500 14px Inter,sans-serif;padding:11px;cursor:pointer}';
    document.head.appendChild(st); }
  async function promos() {
    const t = PR[lang()];
    document.querySelectorAll('.acc-ov').forEach(o => o.remove());
    const ov = E('div', 'acc-ov'), box = E('div', 'acc-box');
    ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-label', t.m);
    const x = E('button', 'acc-x', '×'); x.type = 'button'; x.setAttribute('aria-label', CT[lang()].x);
    const esc = e => { if (e.key === 'Escape') close(); };
    function close() { ov.remove(); document.removeEventListener('keydown', esc); }
    x.addEventListener('click', close); ov.addEventListener('click', e => { if (e.target === ov) close(); }); document.addEventListener('keydown', esc);
    const list = E('div', '', t.load);
    const go = E('button', 'pr-go', t.go); go.type = 'button'; go.addEventListener('click', () => { close(); location.hash = 'offres'; });
    box.append(x, E('h3', '', t.m), E('p', '', t.p), list, go); ov.appendChild(box); document.body.appendChild(ov);
    let rows = null;
    try {
      const r = await fetch(window.PLEROMA_URL + '/rest/v1/rpc/public_promos', {method: 'POST', headers: {apikey: window.PLEROMA_KEY, 'Content-Type': 'application/json'}, body: '{}'});
      rows = r.ok ? await r.json() : null;
    } catch (e) { rows = null; }
    list.textContent = '';
    if (!Array.isArray(rows)) { list.appendChild(E('p', '', t.err)); return; }
    if (!rows.length) { list.appendChild(E('p', '', t.none)); return; }
    rows.forEach(c => {
      const row = E('div', 'pr-row'), l = E('div');
      l.appendChild(E('b', '', c.code));
      const sm = E('small'); sm.appendChild(E('span', 'pc', '−' + c.pct + ' %'));
      sm.appendChild(document.createTextNode(c.ends_at ? t.until.replace('{d}', new Date(c.ends_at).toLocaleString(lang() === 'en' ? 'en-GB' : 'fr-FR', {timeZone: 'Europe/Paris', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit'})) : t.noEnd));
      l.appendChild(sm);
      const b = E('button', '', t.copy); b.type = 'button';
      b.addEventListener('click', () => { const done = () => { b.textContent = t.ok; setTimeout(() => { b.textContent = t.copy; }, 1800); };
        try { navigator.clipboard.writeText(c.code).then(done, () => {}); } catch (e) {}
        try { sessionStorage.setItem('pleroma-promo-copied', c.code); } catch (e) {} });
      row.append(l, b); list.appendChild(row);
    });
  }
  const ctLabel = el => { const s = el.querySelector('span') || el; const m = CT[lang()].m; if (s.textContent !== m) s.textContent = m; };
  function ctDD(dd) {
    let b = dd.querySelector('[data-ct]');
    if (!b) { b = E('button'); b.type = 'button'; b.dataset.ct = '1'; b.setAttribute('role', 'menuitem'); b.innerHTML = ICM; b.appendChild(E('span'));
      b.addEventListener('click', () => { dd.classList.remove('open'); const mb = document.querySelector('.acc-mb'); if (mb) mb.setAttribute('aria-expanded', 'false'); contact(); }); }
    ctLabel(b);
    let pb = dd.querySelector('[data-pr]');
    if (!pb) { pb = E('button'); pb.type = 'button'; pb.dataset.pr = '1'; pb.setAttribute('role', 'menuitem'); pb.innerHTML = ICP; pb.appendChild(E('span'));
      pb.addEventListener('click', () => { dd.classList.remove('open'); const mb = document.querySelector('.acc-mb'); if (mb) mb.setAttribute('aria-expanded', 'false'); promos(); }); }
    { const sp = pb.querySelector('span'); if (sp.textContent !== PR[lang()].m) sp.textContent = PR[lang()].m; }
    const hr = dd.querySelector('hr');
    if (hr) { if (b.nextElementSibling !== hr) hr.before(b); if (pb.nextElementSibling !== b) b.before(pb); } else if (!b.isConnected) { dd.appendChild(pb); dd.appendChild(b); }
  }
  function ctLinks(links) {
    let a = links.querySelector('.ct-m');
    if (!a) { a = E('a', 'ct-m'); a.href = '#'; a.addEventListener('click', e => { e.preventDefault(); links.classList.remove('open'); const bg = document.getElementById('burger'); if (bg) bg.setAttribute('aria-expanded', 'false'); contact(); }); }
    ctLabel(a);
    let pa = links.querySelector('.pr-m');
    if (!pa) { pa = E('a', 'pr-m'); pa.href = '#'; pa.addEventListener('click', e => { e.preventDefault(); links.classList.remove('open'); const bg = document.getElementById('burger'); if (bg) bg.setAttribute('aria-expanded', 'false'); promos(); }); }
    if (pa.textContent !== PR[lang()].m) pa.textContent = PR[lang()].m;
    if (pa.nextElementSibling !== a) a.before(pa);
    const out = links.querySelector('.acc-m[data-k="out"]');
    if (out && out.classList.contains('on')) { if (a.nextElementSibling !== out) out.before(a); }
    else if (links.lastElementChild !== a) links.appendChild(a);
  }
  let ddSeen = null;
  const ctAll = () => {
    const links = document.getElementById('links'); if (links) ctLinks(links);
    const dd = document.querySelector('.acc-dd');
    if (dd) { if (dd !== ddSeen) { ddSeen = dd; new MutationObserver(() => ctDD(dd)).observe(dd, {childList: true}); } ctDD(dd); }
  };
  ctAll();
  { const links = document.getElementById('links'); if (links) new MutationObserver(ctAll).observe(links, {childList: true, subtree: true, attributes: true, attributeFilter: ['class']}); }
  new MutationObserver(() => { if (document.querySelector('.acc-dd') !== ddSeen) ctAll(); }).observe(document.body, {childList: true});
  new MutationObserver(ctAll).observe(document.documentElement, {attributes: true, attributeFilter: ['lang']});

  /* menu aux 3 traits quand on n'est pas connecté (ordinateur) : se connecter, nous contacter, le reste grisé */
  const OUT = {
    fr: { in: 'Se connecter', member: 'Espace membre', sub: 'Abonnement', notif: 'Notifications', msg: 'Messages importants', need: 'Connectez-vous pour y accéder', menu: 'Menu' },
    en: { in: 'Sign in', member: 'Member area', sub: 'Subscription', notif: 'Notifications', msg: 'Important messages', need: 'Sign in to access', menu: 'Menu' }
  };
  const SV = p => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">' + p + '</svg>';
  const IO = {
    in: SV('<path d="M10 17l5-5-5-5M15 12H3M14 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4"/>'),
    member: SV('<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3Z"/>'),
    sub: SV('<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10h18M7 15h4"/>'),
    notif: SV('<path d="M6 8a6 6 0 1 1 12 0c0 7 3 8 3 8H3s3-1 3-8"/><path d="M10.3 20a1.9 1.9 0 0 0 3.4 0"/>'),
    msg: SV('<path d="M4 5h16v11H8l-4 4V5Z"/><path d="M12 8v3.5M12 14h.01"/>'),
    lock: SV('<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>')
  };
  { const st = E('style');
    st.textContent = '@media (min-width:981px){.acc-mb.ct-out{display:inline-flex}}'
      + '.ct-dd{position:absolute;z-index:250;min-width:240px;background:var(--bg2,#0d0f15);border:1px solid rgba(148,70,224,.55);border-radius:12px;box-shadow:0 18px 50px -10px rgba(0,0,0,.7);padding:6px;display:none}'
      + '.ct-dd.open{display:block}'
      + '.ct-dd button{display:flex;align-items:center;gap:10px;width:100%;text-align:left;background:none;border:0;border-radius:8px;color:var(--text,#e8e8ec);font:500 14.5px Inter,sans-serif;padding:11px 12px;cursor:pointer}'
      + '.ct-dd button:not(:disabled):hover{background:rgba(148,70,224,.14)}'
      + '.ct-dd button svg{width:17px;height:17px;color:var(--violet-2,#b07cf0);flex:none}'
      + '.ct-dd button:disabled{opacity:.38;cursor:not-allowed}.ct-dd button:disabled svg{color:var(--muted,#a3a6b2)}'
      + '.ct-dd button .lk{margin-left:auto;width:14px;height:14px;color:var(--muted,#a3a6b2)}'
      + '.ct-dd hr{border:0;border-top:1px solid var(--line,#1f2230);margin:4px 6px}';
    document.head.appendChild(st); }
  let odd = null;
  const oclose = () => { if (odd) odd.classList.remove('open'); const mb = document.querySelector('.acc-mb'); if (mb && !logged()) mb.setAttribute('aria-expanded', 'false'); };
  function oopen(mb) {
    const t = OUT[lang()];
    if (!odd) { odd = E('div', 'ct-dd'); odd.setAttribute('role', 'menu'); document.body.appendChild(odd);
      document.addEventListener('click', e => { if (odd.classList.contains('open') && !odd.contains(e.target) && !e.target.closest('.acc-mb')) oclose(); });
      document.addEventListener('keydown', e => { if (e.key === 'Escape') oclose(); });
      window.addEventListener('resize', oclose); window.addEventListener('hashchange', oclose); }
    odd.textContent = '';
    const it = (k, lbl, fn) => { const b = E('button'); b.type = 'button'; b.setAttribute('role', 'menuitem'); b.innerHTML = k === 'ct' ? ICM : k === 'pr' ? ICP : IO[k]; b.appendChild(E('span', '', lbl));
      if (fn) b.addEventListener('click', () => { oclose(); fn(); });
      else { b.disabled = true; b.title = t.need; b.setAttribute('aria-disabled', 'true'); b.insertAdjacentHTML('beforeend', IO.lock); b.lastElementChild.setAttribute('class', 'lk'); }
      odd.appendChild(b); };
    it('in', t.in, () => { const a = document.getElementById('authBtn'); if (a) a.click(); else if (window.PleromaAuth) window.PleromaAuth.signIn(); });
    it('pr', PR[lang()].m, promos);
    it('ct', CT[lang()].m, contact);
    odd.appendChild(E('hr'));
    it('member', t.member); it('sub', t.sub); it('notif', t.notif); it('msg', t.msg);
    const r = mb.getBoundingClientRect();
    odd.style.top = (window.scrollY + r.bottom + 8) + 'px'; odd.style.left = Math.max(10, window.scrollX + r.right - 250) + 'px';
    odd.classList.add('open'); mb.setAttribute('aria-expanded', 'true');
  }
  window.addEventListener('click', e => {
    const mb = e.target && e.target.closest ? e.target.closest('.acc-mb') : null;
    if (!mb || logged()) return;
    e.preventDefault(); e.stopPropagation();
    if (odd && odd.classList.contains('open')) oclose(); else oopen(mb);
  }, true);
  const outSync = () => {
    const mb = document.querySelector('.acc-mb'); if (!mb) return false;
    const off = !logged();
    if (mb.classList.contains('ct-out') !== off) mb.classList.toggle('ct-out', off);
    if (off && mb.getAttribute('aria-label') !== OUT[lang()].menu) mb.setAttribute('aria-label', OUT[lang()].menu);
    if (!off) oclose();
    return true;
  };
  { let w = null; const hook = () => { const mb = document.querySelector('.acc-mb'); if (!mb || mb === w) return; w = mb; new MutationObserver(outSync).observe(mb, {attributes: true, attributeFilter: ['class']}); outSync(); };
    hook(); new MutationObserver(hook).observe(document.body, {childList: true, subtree: true});
    window.addEventListener('storage', e => { if (e.key === KEY) outSync(); });
    setInterval(outSync, 3000); }

  /* espace membre : les 4 cartes reprennent le visuel des 4 outils de l'accueil */
  { const st = E('style');
    st.textContent = '#mHub .mcard.nhs{background:linear-gradient(180deg,rgba(148,70,224,.10),rgba(148,70,224,0) 55%),var(--bg2,#0d0f15);padding:20px}'
      + '#mHub .mcard.nhs .nh-mini{display:block;width:100%;height:auto;max-height:120px;margin:4px 0 16px}'
      + '#mHub .mcard.nhs h3{font:600 18px Inter,sans-serif;color:#b98cf5;margin:2px 0 8px}'
      + '#mHub .mcard.nhs p{color:#a9acb8;font-size:14px;line-height:1.6}';
    document.head.appendChild(st); }
  const ORDER = [0, 1, 2, 3]; /* cartes : analyses, macro, zones clés, roro → visuels de l'accueil, dans le même ordre : zone, globe, zones clés, jauge */
  const looks = () => {
    const src = document.querySelectorAll('#p-home .nh-tool .nh-mini'); if (src.length < 4) return;
    document.querySelectorAll('#mHub .mgrid').forEach(g => {
      [...g.children].filter(c => c.classList.contains('mcard')).slice(0, 4).forEach((c, i) => {
        if (c.classList.contains('nhs')) return;
        const s = src[ORDER[i]].cloneNode(true); s.setAttribute('aria-hidden', 'true');
        const ic = c.querySelector('.ic'); if (ic) ic.replaceWith(s); else c.prepend(s);
        c.classList.add('nhs');
      });
    });
  };
  /* page macro : « Analyse macroéconomique » d'abord, puis le calendrier, avec le même visuel */
  const CALSVG = '<svg class="nh-mini" viewBox="0 0 240 110" aria-hidden="true"><rect class="gl" x="58" y="10" width="124" height="94" rx="10"/><line class="gm" x1="58" y1="32" x2="182" y2="32"/><rect class="pt" x="84" y="4" width="4" height="13" rx="2"/><rect class="pt" x="152" y="4" width="4" height="13" rx="2"/>'
    + [0, 1, 2].map(r => [0, 1, 2, 3, 4, 5].map(c => { const x = 68 + c * 18.5, y = 40 + r * 20, k = r * 6 + c;
        const cls = k === 8 ? 'pt live' : (k === 3 || k === 11 || k === 15) ? 'pt' : 'gm'; return '<rect class="' + cls + '" x="' + x + '" y="' + y + '" width="11" height="11" rx="2.5"' + (cls === 'gm' ? ' fill="rgba(176,124,240,.12)"' : '') + '/>'; }).join('')).join('')
    + '</svg>';
  const looksMac = () => {
    const src = document.querySelectorAll('#p-home .nh-tool .nh-mini'); if (src.length < 4) return;
    document.querySelectorAll('#mMac .mgrid.two').forEach(g => {
      const cs = [...g.children].filter(c => c.classList.contains('mcard')); if (cs.length !== 2 || cs[0].classList.contains('nhs')) return;
      const [cal, ana] = cs;
      const put = (c, s) => { const ic = c.querySelector('.ic'); if (ic) ic.replaceWith(s); else c.prepend(s); c.classList.add('nhs'); };
      const t = document.createElement('div'); t.innerHTML = CALSVG; put(cal, t.firstChild);
      const gl = src[1].cloneNode(true); gl.setAttribute('aria-hidden', 'true'); put(ana, gl);
      g.insertBefore(ana, cal);
    });
  };
  { const st = E('style');
    st.textContent = '#mMac .mcard.nhs{background:linear-gradient(180deg,rgba(148,70,224,.10),rgba(148,70,224,0) 55%),var(--bg2,#0d0f15);padding:20px}'
      + '#mMac .mcard.nhs .nh-mini{display:block;width:100%;height:auto;max-height:120px;margin:4px 0 16px}'
      + '#mMac .mcard.nhs h3{font:600 18px Inter,sans-serif;color:#b98cf5;margin:2px 0 8px}'
      + '#mMac .mcard.nhs p{color:#a9acb8;font-size:14px;line-height:1.6}';
    document.head.appendChild(st); }
  looks(); looksMac();
  new MutationObserver(() => { looks(); looksMac(); }).observe(document.body, {childList: true, subtree: true});

  /* pied de page : lien Sécurité dans la langue de la page */
  const sec = () => document.querySelectorAll('a[data-sec]').forEach(a => {
    const en = lang() === 'en', t = en ? 'Security' : 'Sécurité', h = en ? 'security.html' : 'securite.html';
    if (a.textContent !== t) a.textContent = t;
    if (a.getAttribute('href') !== h) a.setAttribute('href', h);
  });
  sec();
  new MutationObserver(sec).observe(document.documentElement, {attributes: true, attributeFilter: ['lang']});

  window.addEventListener('click', e => {
    if (logged()) return;
    const a = e.target && e.target.closest ? e.target.closest('a[href="#offres"]') : null;
    if (!a || !a.closest('#p-vip')) return;
    /* les boutons qui mènent explicitement aux offres : on laisse passer le lien, sans la fenêtre de connexion */
    if (a.matches('[data-direct], .vl-go, .ngate a, .tile-link')) { e.stopPropagation(); return; }
    e.preventDefault(); e.stopPropagation(); choose();
  }, true);
})();
