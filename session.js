/* Pleroma : un compte ne peut pas être utilisé en même temps sur deux appareils (article 11 des CGV).
   Si c'est le cas, toutes ses connexions sont coupées par la base, et chaque appareil doit se reconnecter. */
{
const SB_URL = 'https://sqmwcbydxiacabnasmws.supabase.co';
const SB_KEY = 'sb_publishable_ho8qvRNoJVnqQBcJyyGc1A_jNovTx-y';
const TOKEN_KEY = 'sb-sqmwcbydxiacabnasmws-auth-token';
const FLAG = 'pleroma-kicked';
const L = () => (document.documentElement.lang === 'en' ? 'en' : 'fr');
const T = {
fr: {
  t: 'Vous avez été déconnecté(e)',
  p: 'Votre compte était utilisé sur deux appareils en même temps. Un compte Pleroma est personnel et ne peut être utilisé que sur un seul appareil à la fois : toutes ses connexions ont donc été coupées.',
  p2: 'Reconnectez-vous pour continuer.',
  login: 'Se reconnecter', close: 'Fermer'
},
en: {
  t: 'You have been signed out',
  p: 'Your account was being used on two devices at the same time. A Pleroma account is personal and can only be used on one device at a time, so all its connections have been closed.',
  p2: 'Sign in again to continue.',
  login: 'Sign in again', close: 'Close'
}};
const t = k => T[L()][k];
const E = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };
const tok = () => { try { const x = JSON.parse(localStorage.getItem(TOKEN_KEY) || 'null'); return x && x.access_token ? x : null; } catch (e) { return null; } };

{ const st = document.createElement('style'); st.textContent = `
.ses-ov{position:fixed;inset:0;z-index:2147482000;background:rgba(5,6,10,.9);display:flex;align-items:center;justify-content:center;padding:18px;overflow:auto}
.ses-box{max-width:500px;width:100%;background:var(--bg2,#0d0f15);border:1px solid rgba(148,70,224,.6);border-radius:16px;padding:28px 26px 24px;color:var(--text,#e8e8ec);box-shadow:0 24px 80px -20px rgba(148,70,224,.55)}
.ses-box h3{font:400 23px/1.25 var(--display,Jost),Inter,sans-serif;margin:0 0 12px}
.ses-box p{color:var(--muted,#a3a6b2);font-size:14.5px;line-height:1.6;margin:0 0 12px}
.ses-row{display:flex;gap:10px;flex-wrap:wrap;justify-content:flex-end;margin-top:18px}
.ses-row .btn{min-height:44px}
@media (max-width:560px){.ses-row{flex-direction:column-reverse}.ses-row .btn{width:100%;justify-content:center}}
`; document.head.appendChild(st); }

function notice() {
  if (document.querySelector('.ses-ov')) return;
  const ov = E('div', 'ses-ov'), box = E('div', 'ses-box'); ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true');
  box.append(E('h3', '', t('t')), E('p', '', t('p')), E('p', '', t('p2')));
  const row = E('div', 'ses-row');
  const close = () => { ov.remove(); try { sessionStorage.removeItem(FLAG); } catch (e) {} };
  const b1 = E('button', 'btn', t('close')); b1.type = 'button'; b1.addEventListener('click', close);
  const b2 = E('button', 'btn primary', t('login')); b2.type = 'button';
  b2.addEventListener('click', () => { close(); if (window.PleromaAccount) window.PleromaAccount.login(); });
  row.append(b1, b2); box.appendChild(row); ov.appendChild(box); document.body.appendChild(ov);
}
/* déconnexion locale puis rechargement : le message s'affiche après */
async function kicked() {
  try { sessionStorage.setItem(FLAG, '1'); } catch (e) {}
  try { if (window.PleromaAuth) await window.PleromaAuth.signOut(); } catch (e) {}
  try { localStorage.removeItem(TOKEN_KEY); } catch (e) {}
  location.reload();
}
let busy = false;
async function ping() {
  const tk = tok(); if (!tk || busy || document.hidden) return;
  busy = true;
  try {
    const r = await fetch(SB_URL + '/rest/v1/rpc/session_ping', {method: 'POST', headers: {apikey: SB_KEY, Authorization: 'Bearer ' + tk.access_token, 'Content-Type': 'application/json'}, body: '{}'});
    if (r.ok) { const s = await r.json(); if (s && (s.state === 'conflict' || s.state === 'revoked')) { busy = false; return kicked(); } }
  } catch (e) {}
  busy = false;
}
/* page cachée, ordinateur mis en veille ou onglet fermé : cet appareil se retire tout de suite */
function leave() {
  const tk = tok(); if (!tk) return;
  try { fetch(SB_URL + '/rest/v1/rpc/session_leave', {method: 'POST', keepalive: true, headers: {apikey: SB_KEY, Authorization: 'Bearer ' + tk.access_token, 'Content-Type': 'application/json'}, body: '{}'}); } catch (e) {}
}
try { if (sessionStorage.getItem(FLAG)) notice(); } catch (e) {}
ping();
setInterval(ping, 15000);
document.addEventListener('visibilitychange', () => { if (document.hidden) leave(); else ping(); });
window.addEventListener('pagehide', leave);
window.addEventListener('focus', ping);
}
