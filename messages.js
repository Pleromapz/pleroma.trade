/* ========= Menu du compte : « Notifications » et « Messages importants » =========
   Les messages importants sont envoyés depuis la tour de contrôle. Ils restent visibles ici (avec l'historique),
   dans la langue du membre, même s'il n'a pas activé les notifications. */
{
const SB_URL = 'https://sqmwcbydxiacabnasmws.supabase.co';
const SB_KEY = 'sb_publishable_ho8qvRNoJVnqQBcJyyGc1A_jNovTx-y';
const TOKEN_KEY = 'sb-sqmwcbydxiacabnasmws-auth-token';
const TX = {
  fr: {notif: 'Notifications', msg: 'Messages importants', title: 'Messages importants', lead: 'Les annonces importantes de Pleroma, de la plus récente à la plus ancienne.',
    none: 'Aucun message pour le moment.', load: 'Chargement…', err: 'Les messages n’ont pas pu se charger. Réessayez dans un instant.', open: 'Voir', close: 'Fermer', fresh: 'Nouveau', hubD: 'Les annonces importantes de Pleroma et leur historique.', hubN1: '1 nouveau message', hubNn: '{n} nouveaux messages', go: 'Ouvrir', unreadL: '{n} message(s) non lu(s)'},
  en: {notif: 'Notifications', msg: 'Important messages', title: 'Important messages', lead: 'Important announcements from Pleroma, newest first.',
    none: 'No messages yet.', load: 'Loading…', err: 'Messages could not load. Please try again shortly.', open: 'View', close: 'Close', fresh: 'New', hubD: 'Important announcements from Pleroma and their history.', hubN1: '1 new message', hubNn: '{n} new messages', go: 'Open', unreadL: '{n} unread message(s)'}};
const L = () => (document.documentElement.lang === 'en' ? 'en' : 'fr');
const t = k => TX[L()][k];
const E = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
const ICO = {
  notif: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M6 8a6 6 0 1 1 12 0c0 7 3 8 3 8H3s3-1 3-8"/><path d="M10.3 20a1.9 1.9 0 0 0 3.4 0"/></svg>',
  msg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 5h16v11H8l-4 4V5Z"/><path d="M12 8v3.5M12 14h.01"/></svg>'
};
function token() { try { const s = JSON.parse(localStorage.getItem(TOKEN_KEY) || 'null'); return s && s.access_token ? s : null; } catch (e) { return null; } }
const uid = () => { const s = token(); return s && s.user ? s.user.id : ''; };

{ const st = document.createElement('style'); st.textContent = `
.acc-dd button .pm-n{margin-left:auto;min-width:20px;height:20px;border-radius:10px;background:#e5484d;color:#fff;font:600 11.5px Inter,sans-serif;display:inline-flex;align-items:center;justify-content:center;padding:0 6px}
.acc-mb,.burger{position:relative}
.pm-dot{position:absolute;top:-7px;right:-7px;min-width:19px;height:19px;border-radius:10px;background:#e5484d;color:#fff;font:700 11px/19px Inter,sans-serif;text-align:center;padding:0 5px;box-shadow:0 0 0 2px var(--bg,#0a0b10);pointer-events:none}
.pm-red{display:inline-flex;align-items:center;justify-content:center;min-width:22px;height:22px;border-radius:11px;background:#e5484d;color:#fff;font:700 12px Inter,sans-serif;padding:0 7px}
.mnotb.pmh{position:relative}
.mnotb.pmh.un{border-color:rgba(148,70,224,.9);background:linear-gradient(90deg,rgba(148,70,224,.16),rgba(148,70,224,.04));box-shadow:0 0 0 1px rgba(148,70,224,.35),0 10px 34px -14px rgba(148,70,224,.8)}
.mnotb.pmh .ic{position:relative}
.mnotb.pmh .ic .pm-red{position:absolute;top:-8px;right:-10px;min-width:20px;height:20px;font-size:11px;box-shadow:0 0 0 2px var(--bg2,#0d0f15)}
.mnotb.pmh .nw{display:block;color:#fff;font-size:14px;margin-top:2px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:100%}
.mnotb.pmh .tx{min-width:0}
.links .acc-m.pm .pm-n{margin-left:8px;display:inline-flex;min-width:20px;height:20px;border-radius:10px;background:#e5484d;color:#fff;font:600 11.5px Inter,sans-serif;align-items:center;justify-content:center;padding:0 6px;vertical-align:middle}
.pm-list{display:grid;gap:12px;margin-top:14px}
.pm-it{border:1px solid var(--line2,#2a2e3e);border-radius:12px;padding:14px 16px;background:rgba(255,255,255,.015)}
.pm-it.new{border-color:rgba(148,70,224,.7);background:rgba(148,70,224,.08)}
.pm-it .d{display:flex;align-items:center;gap:8px;font-size:12.5px;color:var(--muted,#a3a6b2);margin-bottom:4px}
.pm-it .d b{font:600 11px Inter,sans-serif;letter-spacing:.06em;text-transform:uppercase;color:#d9c2fb;border:1px solid rgba(148,70,224,.6);border-radius:999px;padding:1px 8px}
.pm-it h4{margin:0 0 4px;font:600 16px Inter,sans-serif;color:var(--text,#e8e8ec)}
.pm-it p{margin:0;color:var(--muted,#a3a6b2);font-size:14.5px;line-height:1.55;white-space:pre-wrap}
.pm-it a{display:inline-block;margin-top:8px;color:var(--violet-2,#b07cf0);font-size:14px;font-weight:600;text-decoration:none}
.pm-lead{color:var(--muted,#a3a6b2);font-size:14.5px;margin:0}
`; document.head.appendChild(st); }

let list = null, req = null, failed = false;
const seenKey = () => 'pleroma-ann-seen-' + uid();
const seen = () => { try { return +localStorage.getItem(seenKey()) || 0; } catch (e) { return 0; } };
const unread = () => (list || []).filter(m => m.id > seen()).length;
function fetchList() {
  const s = token(); if (!s) { list = null; badge(); return Promise.resolve(); }
  if (req) return req;
  req = fetch(SB_URL + '/rest/v1/rpc/my_announcements', {method: 'POST', headers: {apikey: SB_KEY, Authorization: 'Bearer ' + s.access_token, 'Content-Type': 'application/json'}, body: '{}'})
    .then(async r => { if (!r.ok) throw 0; list = await r.json(); failed = false; })
    .catch(() => { failed = !list; }).finally(() => { req = null; badge(); });
  return req;
}

/* pastille sur le bouton du menu (ordinateur) et sur le menu principal (téléphone) */
function badge() {
  const n = token() ? unread() : 0;
  document.querySelectorAll('.acc-mb, #burger').forEach(b => { let d = b.querySelector('.pm-dot'); if (n && !d) { d = E('span', 'pm-dot'); b.appendChild(d); } if (!n && d) d.remove(); if (d) { d.textContent = n > 9 ? '9+' : String(n); d.setAttribute('aria-label', t('unreadL').replace('{n}', n)); } });
  syncPhone(); hub();
}

function openNotifPage() {
  const go = () => { const b = document.querySelector('#mHub .mnotb'); if (b) b.click(); };
  if (location.hash !== '#vip') { location.hash = 'vip'; setTimeout(go, 80); } else go();
}
function openMessages() {
  document.querySelectorAll('.acc-ov').forEach(o => o.remove());
  const ov = E('div', 'acc-ov'), box = E('div', 'acc-box'); ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-labelledby', 'pmT');
  const x = E('button', 'acc-x', '×'); x.type = 'button'; x.setAttribute('aria-label', t('close'));
  const body = E('div'); box.append(x, body); ov.appendChild(box);
  const onKey = e => { if (e.key === 'Escape') close(); };
  function close() { ov.remove(); document.removeEventListener('keydown', onKey); }
  x.addEventListener('click', close); ov.addEventListener('click', e => { if (e.target === ov) close(); });
  document.addEventListener('keydown', onKey); document.body.appendChild(ov); x.focus();
  const before = seen();
  const draw = () => {
    body.textContent = '';
    const h = E('h3', '', t('title')); h.id = 'pmT'; body.appendChild(h); body.appendChild(E('p', 'pm-lead', t('lead')));
    if (!list) { body.appendChild(E('p', 'pm-lead', t(failed ? 'err' : 'load'))); return; }
    if (!list.length) { body.appendChild(E('p', 'pm-lead', t('none'))); return; }
    const en = L() === 'en', loc = en ? 'en-GB' : 'fr-FR', wrap = E('div', 'pm-list'); body.appendChild(wrap);
    list.forEach(m => {
      const it = E('article', 'pm-it' + (m.id > before ? ' new' : ''));
      const d = E('div', 'd', new Date(m.at).toLocaleString(loc, {day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit'}));
      if (m.id > before) d.prepend(E('b', '', t('fresh')));
      it.appendChild(d); it.appendChild(E('h4', '', en ? m.te : m.tf)); it.appendChild(E('p', '', en ? m.be : m.bf));
      if (m.url && /^\/[^/]/.test(m.url) || m.url === '/') { const a = E('a', '', t('open') + ' →'); a.href = m.url; a.addEventListener('click', close); it.appendChild(a); }
      wrap.appendChild(it);
    });
    try { const top = Math.max(...list.map(m => m.id)); if (top > seen()) localStorage.setItem(seenKey(), String(top)); } catch (e) {}
    badge();
  };
  draw();
  fetchList().then(() => { if (ov.isConnected) draw(); });
  new MutationObserver(() => { if (ov.isConnected) draw(); }).observe(document.documentElement, {attributes: true, attributeFilter: ['lang']});
}

/* espace membre : barre « Messages importants », juste sous « Notifications », mise en avant quand un message n'est pas lu */
function hub() {
  const h = document.getElementById('mHub'); if (!h) return;
  let b = h.querySelector('.pmh');
  if (!token()) { if (b) b.remove(); return; }
  const anchor = h.querySelector('.mnotb:not(.pmh)'); if (!anchor) return;
  if (!b) { b = E('a', 'mnotb pmh'); b.href = '#vip'; b.addEventListener('click', e => { e.preventDefault(); openMessages(); }); }
  if (b.previousElementSibling !== anchor) anchor.after(b);
  const n = unread(), last = (list || []).find(m => m.id > seen()), en = L() === 'en';
  b.classList.toggle('un', !!n);
  b.innerHTML = '<span class="ic">' + ICO.msg + '</span>';
  if (n) { const r = E('span', 'pm-red', n > 9 ? '9+' : String(n)); r.setAttribute('aria-hidden', 'true'); b.querySelector('.ic').appendChild(r); }
  const tx = E('span', 'tx'); tx.appendChild(E('b', '', t('msg')));
  if (n && last) { tx.appendChild(E('span', 'd', (n === 1 ? t('hubN1') : t('hubNn').replace('{n}', n)))); tx.appendChild(E('span', 'nw', en ? last.te : last.tf)); }
  else tx.appendChild(E('span', 'd', t('hubD')));
  b.appendChild(tx); b.appendChild(E('span', 'go', t('go') + ' →'));
  b.setAttribute('aria-label', t('msg') + (n ? ' · ' + t('unreadL').replace('{n}', n) : ''));
}
{ let mo = null; const watch = () => { const h = document.getElementById('mHub'); if (!h) return false; new MutationObserver(() => { if (!h.querySelector('.pmh') || h.querySelector('.pmh').previousElementSibling !== h.querySelector('.mnotb:not(.pmh)')) hub(); }).observe(h, {childList: true}); hub(); return true; };
  if (!watch()) { mo = new MutationObserver(() => { if (watch()) mo.disconnect(); }); mo.observe(document.body, {childList: true, subtree: true}); } }
new MutationObserver(() => hub()).observe(document.documentElement, {attributes: true, attributeFilter: ['lang']});

/* menu déroulant du compte (ordinateur) : redessiné à chaque ouverture par compte.js, on ajoute nos deux entrées */
function addToDD(dd) {
  if (dd.querySelector('[data-pm]')) return;
  const hr = dd.querySelector('hr');
  const mk = (k, fn) => { const b = E('button'); b.type = 'button'; b.dataset.pm = k; b.setAttribute('role', 'menuitem'); b.innerHTML = ICO[k]; b.appendChild(E('span', '', t(k)));
    if (k === 'msg' && unread()) { const n = E('span', 'pm-n', String(unread())); n.setAttribute('aria-label', unread() + ' ' + t('fresh')); b.appendChild(n); }
    b.addEventListener('click', () => { dd.classList.remove('open'); const mb = document.querySelector('.acc-mb'); if (mb) mb.setAttribute('aria-expanded', 'false'); fn(); });
    return b; };
  const a = mk('notif', openNotifPage), m = mk('msg', openMessages);
  if (hr) { hr.before(a); hr.before(m); } else { dd.append(a, m); }
}
function watchDD() {
  const dd = document.querySelector('.acc-dd');
  if (!dd) return false;
  new MutationObserver(() => addToDD(dd)).observe(dd, {childList: true});
  addToDD(dd); return true;
}
if (!watchDD()) { const mo = new MutationObserver(() => { if (watchDD()) mo.disconnect(); }); mo.observe(document.body, {childList: true}); }

/* menu principal (téléphone) : mêmes entrées, juste avant « Abonnement » */
let phone = null;
function syncPhone() {
  const links = document.getElementById('links'); if (!links) return;
  const on = !!token();
  if (!phone) {
    phone = [['notif', openNotifPage], ['msg', openMessages]].map(([k, fn]) => { const a = E('a', 'acc-m pm'); a.href = '#'; a.dataset.k = 'pm-' + k;
      a.addEventListener('click', e => { e.preventDefault(); links.classList.remove('open'); const b = document.getElementById('burger'); if (b) b.setAttribute('aria-expanded', 'false'); fn(); }); return a; });
  }
  const sub = links.querySelector('.acc-m[data-k="sub"]');
  phone.forEach(a => { if (!a.isConnected || (sub && a.compareDocumentPosition(sub) & Node.DOCUMENT_POSITION_PRECEDING)) { if (sub) sub.before(a); else links.appendChild(a); } });
  phone.forEach(a => { a.classList.toggle('on', on); const k = a.dataset.k.slice(3); a.textContent = t(k); if (k === 'msg' && on && unread()) a.appendChild(E('span', 'pm-n', String(unread()))); });
}

fetchList();
setInterval(() => { if (!document.hidden) fetchList(); }, 5 * 60 * 1000);
document.addEventListener('visibilitychange', () => { if (!document.hidden) fetchList(); });
window.addEventListener('storage', e => { if (e.key === TOKEN_KEY) { list = null; fetchList(); } });
new MutationObserver(() => syncPhone()).observe(document.documentElement, {attributes: true, attributeFilter: ['lang']});
{ const ab = document.getElementById('authBtn'); if (ab) new MutationObserver(() => { list = null; fetchList(); }).observe(ab, {childList: true}); }
setTimeout(badge, 1500);
window.PleromaMessages = {open: openMessages, refresh: fetchList};
/* clic sur une notification alors que le site est déjà ouvert : on ouvre la page demandée (bonne banque, bon actif…) */
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.addEventListener('message', e => { const d = e.data; if (!d || d.pleroma !== 'open' || typeof d.url !== 'string') return;
    try { const u = new URL(d.url, location.origin); if (u.origin !== location.origin) return; if (u.href === location.href) location.reload(); else location.assign(u.href); } catch (_) {} });
  navigator.serviceWorker.getRegistration().then(r => { if (r) r.update().catch(() => {}); }).catch(() => {});
}
}
