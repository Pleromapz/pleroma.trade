/* Pleroma : un seul appareil actif à la fois par compte, 2 appareils enregistrés au plus (article 11 des CGV).
   Le contrôle est fait par la base : un appareil qui n'a pas la main ne reçoit plus le contenu réservé. */
{
const SB_URL = 'https://sqmwcbydxiacabnasmws.supabase.co';
const SB_KEY = 'sb_publishable_ho8qvRNoJVnqQBcJyyGc1A_jNovTx-y';
const TOKEN_KEY = 'sb-sqmwcbydxiacabnasmws-auth-token';
const DEV_KEY = 'pleroma-device';
const L = () => (document.documentElement.lang === 'en' ? 'en' : 'fr');
const T = {
fr: {
  kT: 'Votre compte est ouvert sur un autre appareil',
  kP: 'Un compte Pleroma ne peut être utilisé que sur un seul appareil à la fois. Il est actuellement utilisé sur : {d}.',
  kP0: 'Un compte Pleroma ne peut être utilisé que sur un seul appareil à la fois. Il est actuellement utilisé sur un autre appareil.',
  take: 'Reprendre ici', out: 'Se déconnecter',
  lT: 'Ce compte est déjà enregistré sur 2 appareils',
  lP: 'Un compte peut être enregistré sur 2 appareils au plus. Pour utiliser celui-ci, remplacez l’un des deux (1 remplacement par mois).',
  rep: 'Remplacer', seen: 'dernière utilisation le {d}',
  lNo: 'Vous avez déjà remplacé un appareil ce mois-ci. Prochain remplacement possible le {d}. Besoin d’aide : pleroma.pz@gmail.com',
  wait: 'Un instant…', err: 'L’opération n’a pas pu aboutir : {m}'
},
en: {
  kT: 'Your account is open on another device',
  kP: 'A Pleroma account can only be used on one device at a time. It is currently in use on: {d}.',
  kP0: 'A Pleroma account can only be used on one device at a time. It is currently in use on another device.',
  take: 'Use it here', out: 'Sign out',
  lT: 'This account is already registered on 2 devices',
  lP: 'An account can be registered on 2 devices at most. To use this one, replace one of them (1 replacement per month).',
  rep: 'Replace', seen: 'last used on {d}',
  lNo: 'You have already replaced a device this month. Next replacement possible on {d}. Need help: pleroma.pz@gmail.com',
  wait: 'One moment…', err: 'The operation could not be completed: {m}'
}};
const t = k => T[L()][k];
const fd = iso => { try { return new Date(iso).toLocaleString(L() === 'en' ? 'en-GB' : 'fr-FR', {day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Paris'}); } catch (e) { return ''; } };
const E = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };
const tok = () => { try { const x = JSON.parse(localStorage.getItem(TOKEN_KEY) || 'null'); return x && x.access_token ? x : null; } catch (e) { return null; } };
function device() {
  let d = null; try { d = localStorage.getItem(DEV_KEY); } catch (e) {}
  if (!d || d.length < 16) {
    const a = new Uint8Array(16); (window.crypto || {}).getRandomValues ? crypto.getRandomValues(a) : a.forEach((x, i) => { a[i] = Math.random() * 256; });
    d = 'd' + Array.from(a, b => b.toString(16).padStart(2, '0')).join('');
    try { localStorage.setItem(DEV_KEY, d); } catch (e) {}
  }
  return d;
}
function label() {
  const u = navigator.userAgent || '';
  const os = /iPhone/.test(u) ? 'iPhone' : /iPad/.test(u) || (/Macintosh/.test(u) && navigator.maxTouchPoints > 1) ? 'iPad' : /Android/.test(u) ? 'Android'
    : /Mac OS X|Macintosh/.test(u) ? 'Mac' : /Windows/.test(u) ? 'Windows' : /Linux/.test(u) ? 'Linux' : (L() === 'en' ? 'Device' : 'Appareil');
  const br = /Edg\//.test(u) ? 'Edge' : /OPR\//.test(u) ? 'Opera' : /Firefox\//.test(u) ? 'Firefox' : /Chrome\//.test(u) || /CriOS/.test(u) ? 'Chrome' : /Safari\//.test(u) ? 'Safari' : '';
  return br ? os + ' · ' + br : os;
}
async function rpc(n, b) {
  const tk = tok(); if (!tk) throw new Error('auth');
  const r = await fetch(SB_URL + '/rest/v1/rpc/' + n, {method: 'POST', headers: {apikey: SB_KEY, Authorization: 'Bearer ' + tk.access_token, 'Content-Type': 'application/json'}, body: JSON.stringify(b || {})});
  const txt = await r.text(); let j = null; try { j = JSON.parse(txt); } catch (e) {}
  if (!r.ok) { const er = new Error((j && (j.message || j.hint)) || ('HTTP ' + r.status)); er.status = r.status; throw er; }
  return j;
}

/* ---------- fenêtre bloquante ---------- */
{ const st = document.createElement('style'); st.textContent = `
.ses-ov{position:fixed;inset:0;z-index:2147482000;background:rgba(5,6,10,.96);display:flex;align-items:center;justify-content:center;padding:18px;overflow:auto}
.ses-box{max-width:520px;width:100%;background:var(--bg2,#0d0f15);border:1px solid rgba(148,70,224,.6);border-radius:16px;padding:28px 26px 24px;color:var(--text,#e8e8ec);box-shadow:0 24px 80px -20px rgba(148,70,224,.55)}
.ses-box h3{font:400 23px/1.25 var(--display,Jost),Inter,sans-serif;margin:0 0 12px}
.ses-box p{color:var(--muted,#a3a6b2);font-size:14.5px;line-height:1.6;margin:0 0 14px}
.ses-row{display:flex;gap:10px;flex-wrap:wrap;justify-content:flex-end;margin-top:18px}
.ses-row .btn{min-height:44px}
.ses-dev{display:flex;align-items:center;justify-content:space-between;gap:12px;border:1px solid var(--line2,#2a2e3e);border-radius:12px;padding:12px 14px;margin:0 0 10px}
.ses-dev b{display:block;font-weight:500}.ses-dev small{color:var(--dim,#6b6e7c);font-size:12.5px}
.ses-msg{font-size:14px;color:#F09A93;margin-top:12px}
@media (max-width:560px){.ses-row{flex-direction:column-reverse}.ses-row .btn{width:100%;justify-content:center}}
`; document.head.appendChild(st); }
let ov = null;
function close() { if (ov) { ov.remove(); ov = null; } document.documentElement.style.overflow = ''; }
function open(build) {
  close(); ov = E('div', 'ses-ov'); ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true');
  const box = E('div', 'ses-box'); ov.appendChild(box); build(box); document.body.appendChild(ov);
  document.documentElement.style.overflow = 'hidden';
}
const btn = (txt, cls, fn) => { const b = E('button', 'btn' + (cls ? ' ' + cls : ''), txt); b.type = 'button'; b.addEventListener('click', fn); return b; };
async function signOut() { close(); try { if (window.PleromaAuth) await window.PleromaAuth.signOut(); else localStorage.removeItem(TOKEN_KEY); } catch (e) {} location.reload(); }
function reloadOnce() { try { sessionStorage.setItem('pleroma-ses-reload', String(Date.now())); } catch (e) {} location.reload(); }

function showKicked(s) {
  open(box => {
    box.appendChild(E('h3', '', t('kT')));
    box.appendChild(E('p', '', s.active_label ? t('kP').replace('{d}', s.active_label) : t('kP0')));
    const row = E('div', 'ses-row'), take = btn(t('take'), 'primary', async () => {
      take.disabled = true; take.textContent = t('wait');
      try { const r = await claim(); if (r && r.ok) reloadOnce(); } catch (e) { take.disabled = false; take.textContent = t('take'); box.appendChild(E('div', 'ses-msg', t('err').replace('{m}', e.message))); }
    });
    row.append(btn(t('out'), '', signOut), take); box.appendChild(row);
  });
}
function showLimit(r) {
  open(box => {
    box.appendChild(E('h3', '', t('lT')));
    box.appendChild(E('p', '', t('lP')));
    (r.devices || []).forEach(d => {
      const row = E('div', 'ses-dev'), i = E('div'); i.append(E('b', '', d.label || '—'), E('small', '', t('seen').replace('{d}', fd(d.last_seen)))); row.appendChild(i);
      if (!r.next_replace) {
        const b = btn(t('rep'), '', async () => {
          b.disabled = true; b.textContent = t('wait');
          try { const x = await claim(d.id); if (x && x.ok) reloadOnce(); else if (x) showLimit(x); }
          catch (e) { b.disabled = false; b.textContent = t('rep'); box.appendChild(E('div', 'ses-msg', t('err').replace('{m}', e.message))); }
        });
        row.appendChild(b);
      }
      box.appendChild(row);
    });
    if (r.next_replace) box.appendChild(E('p', '', t('lNo').replace('{d}', fd(r.next_replace))));
    const row = E('div', 'ses-row'); row.appendChild(btn(t('out'), '', signOut)); box.appendChild(row);
  });
}
async function claim(replace) {
  const r = await rpc('session_claim', {p_device: device(), p_label: label(), p_replace: replace || null});
  if (r && r.ok === false && r.reason === 'limit') { showLimit(r); return null; }
  return r;
}

/* ---------- vérification ---------- */
let busy = false, lastUid = null;
async function check(first) {
  if (busy) return; const tk = tok();
  if (!tk) { lastUid = null; close(); return; }
  const uid = tk.user ? tk.user.id : null;
  if (uid !== lastUid) { lastUid = uid; first = true; }
  busy = true;
  try {
    const s = await rpc(first ? 'session_status' : 'session_ping', {p_device: device()});
    if (!s || s.state === 'anon') { close(); return; }
    if (s.state === 'active') { close(); return; }
    /* nouvelle connexion (session jamais utilisée) ou même appareil : cet appareil prend la main tout seul */
    if (s.state === 'none' || (s.state === 'other' && (!s.seen || s.same_device))) {
      const r = await claim();
      if (r && r.ok) {
        let recent = 0; try { recent = +sessionStorage.getItem('pleroma-ses-reload') || 0; } catch (e) {}
        if (Date.now() - recent > 20000) reloadOnce(); else close();
      }
      return;
    }
    showKicked(s);
  } catch (e) { /* jeton expiré ou réseau : on réessaie au prochain passage */ }
  finally { busy = false; }
}
check(true);
setInterval(() => { if (!document.hidden) check(false); }, 30000);
document.addEventListener('visibilitychange', () => { if (!document.hidden) check(false); });
window.addEventListener('focus', () => check(false));
window.addEventListener('storage', e => { if (!e.key || e.key === TOKEN_KEY) check(true); });
window.addEventListener('pleroma-account-changed', () => check(false));
}
