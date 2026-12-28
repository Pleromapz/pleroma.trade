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
  const ctLabel = el => { const s = el.querySelector('span') || el; const m = CT[lang()].m; if (s.textContent !== m) s.textContent = m; };
  function ctDD(dd) {
    let b = dd.querySelector('[data-ct]');
    if (!b) { b = E('button'); b.type = 'button'; b.dataset.ct = '1'; b.setAttribute('role', 'menuitem'); b.innerHTML = ICM; b.appendChild(E('span'));
      b.addEventListener('click', () => { dd.classList.remove('open'); const mb = document.querySelector('.acc-mb'); if (mb) mb.setAttribute('aria-expanded', 'false'); contact(); }); }
    ctLabel(b);
    const hr = dd.querySelector('hr');
    if (hr) { if (b.nextElementSibling !== hr) hr.before(b); } else if (!b.isConnected) dd.appendChild(b);
  }
  function ctLinks(links) {
    let a = links.querySelector('.ct-m');
    if (!a) { a = E('a', 'ct-m'); a.href = '#'; a.addEventListener('click', e => { e.preventDefault(); links.classList.remove('open'); const bg = document.getElementById('burger'); if (bg) bg.setAttribute('aria-expanded', 'false'); contact(); }); }
    ctLabel(a);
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
