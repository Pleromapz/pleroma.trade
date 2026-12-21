/* ========= Essai gratuit Elite : 7 jours ouvrés, sans carte, une seule fois par personne =========
   Bandeau sur la page Offres + activation (cases à cocher, double confirmation). Offre ouverte jusqu'au 20 janvier 2027 inclus. */
{
const SB_URL = 'https://sqmwcbydxiacabnasmws.supabase.co';
const SB_KEY = 'sb_publishable_ho8qvRNoJVnqQBcJyyGc1A_jNovTx-y';
const TOKEN_KEY = 'sb-sqmwcbydxiacabnasmws-auth-token';
const OFFER_END = Date.parse('2027-01-21T00:00:00+01:00');
const L = () => (document.documentElement.lang === 'en' ? 'en' : 'fr');
const E = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };
const H = (tag, cls, html) => { const e = E(tag, cls); e.innerHTML = html; return e; };

const T = {
fr: {
  badge: 'Offre d’essai · jusqu’au 20 janvier 2027',
  title: 'Essayez Elite gratuitement pendant 7 jours ouvrés',
  sub: 'Accédez à toute la formule Elite : analyses techniques, analyse macroéconomique, Gamma exposure et RORO Index.',
  pts: ['<b>7 jours ouvrés</b> : les week-ends ne sont pas décomptés', '<b>Aucune carte bancaire</b> demandée pour l’activer', '<b>Aucun prélèvement</b> à la fin de l’essai : vous choisissez ensuite vous-même votre formule', '<b>Une seule fois</b> par personne'],
  go: 'Activer mon essai gratuit', open: 'Ouvrir l’espace membre',
  active: 'Votre essai Elite est actif jusqu’au {d}.', used: 'Vous avez déjà utilisé votre essai gratuit.', subbed: 'Vous avez déjà un abonnement en cours.',
  note: 'Sans engagement. L’accès s’arrête automatiquement à la fin de l’essai.',
  mT: 'Activer l’essai gratuit Elite',
  recap: 'Essai gratuit de la formule Elite : 0 €. Durée : 7 jours ouvrés (du lundi au vendredi, les week-ends ne sont pas décomptés). Si vous l’activez maintenant, il se terminera le {d} (heure de Paris). Aucune carte bancaire n’est demandée et aucun prélèvement n’aura lieu : à la fin de l’essai, l’accès Elite s’arrête automatiquement et aucun abonnement n’est créé. Pour continuer, vous souscrirez vous-même à la formule de votre choix. Essai utilisable une seule fois par personne.',
  c_cgv: 'J’ai lu et j’accepte les conditions générales de vente (version {v}), notamment l’article 5 bis sur l’essai gratuit.',
  c_risk: 'J’ai lu l’avertissement : le contenu est fourni à titre informatif et éducatif, il ne constitue pas un conseil en investissement, et le trading comporte un risque élevé de perte pouvant dépasser le capital investi.',
  c_trial: 'Je comprends que l’essai est gratuit, sans carte bancaire, qu’il prend fin automatiquement le {d} sans aucun prélèvement, et qu’il n’est utilisable qu’une seule fois.',
  c_perso: 'Je m’engage à garder le contenu pour mon usage personnel : je ne le partagerai pas, je ne le diffuserai pas et je ne prêterai pas mon compte (article 11 des CGV).',
  c_mark: 'Je suis informé(e) que les pages du site comportent un marquage invisible propre à mon compte, qui permet d’identifier le compte à l’origine d’une capture ou d’une diffusion.',
  scroll: 'Faites défiler les conditions jusqu’en bas pour pouvoir cocher la première case.', read: '✓ Vous avez lu les conditions jusqu’au bout.', loadCgv: 'Chargement des conditions…', errCgv: 'Les conditions n’ont pas pu se charger. Rechargez la page puis réessayez.',
  check: 'Cochez les cinq cases pour continuer.', back: 'Retour', cont: 'Continuer', close: 'Fermer',
  last: 'Dernière confirmation', lastP: 'Confirmez-vous l’activation de votre essai gratuit de la formule Elite, jusqu’au {d}, sans carte bancaire et sans aucun prélèvement ?', yes: 'Oui, activer mon essai', no: 'Non, revenir',
  loading: 'Activation…', okT: 'Votre essai est activé', ok: 'Votre essai gratuit Elite est actif jusqu’au {d}. Une confirmation vous est envoyée par e-mail.', proof: 'Acceptation n° {n} · CGV {v}',
  fail: 'L’activation n’a pas pu aboutir : {m}', who: 'Utilisé une seule fois par personne'
},
en: {
  badge: 'Trial offer · until 20 January 2027',
  title: 'Try Elite free for 7 business days',
  sub: 'Get the full Elite plan: technical analyses, macroeconomic analysis, Gamma exposure and the RORO Index.',
  pts: ['<b>7 business days</b>: weekends are not counted', '<b>No bank card</b> needed to activate it', '<b>No charge</b> when the trial ends: you then choose your plan yourself', '<b>Once</b> per person'],
  go: 'Activate my free trial', open: 'Open the member area',
  active: 'Your Elite trial is active until {d}.', used: 'You have already used your free trial.', subbed: 'You already have an active subscription.',
  note: 'No commitment. Access stops automatically when the trial ends.',
  mT: 'Activate the free Elite trial',
  recap: 'Free trial of the Elite plan: €0. Length: 7 business days (Monday to Friday, weekends are not counted). If you activate it now, it will end on {d} (Paris time). No bank card is requested and no payment will be taken: when the trial ends, Elite access stops automatically and no subscription is created. To continue, you will subscribe yourself to the plan of your choice. The trial can be used once per person.',
  c_cgv: 'I have read and accept the terms of sale (version {v}), including article 5 bis on the free trial.',
  c_risk: 'I have read the warning: the content is provided for information and education only, it is not investment advice, and trading involves a high risk of loss that may exceed the capital invested.',
  c_trial: 'I understand that the trial is free, with no bank card, that it ends automatically on {d} with no charge, and that it can only be used once.',
  c_perso: 'I undertake to keep the content for my personal use: I will not share or distribute it and I will not lend my account (article 11 of the terms).',
  c_mark: 'I am informed that the site pages carry an invisible marking specific to my account, which makes it possible to identify the account behind a screenshot or a distribution.',
  scroll: 'Scroll the terms all the way down to be able to tick the first box.', read: '✓ You have read the terms to the end.', loadCgv: 'Loading the terms…', errCgv: 'The terms could not load. Reload the page and try again.',
  check: 'Tick all five boxes to continue.', back: 'Back', cont: 'Continue', close: 'Close',
  last: 'Final confirmation', lastP: 'Do you confirm the activation of your free Elite trial, until {d}, with no bank card and no charge?', yes: 'Yes, activate my trial', no: 'No, go back',
  loading: 'Activating…', okT: 'Your trial is active', ok: 'Your free Elite trial is active until {d}. A confirmation is being sent to you by email.', proof: 'Acceptance no. {n} · Terms {v}',
  fail: 'The activation could not be completed: {m}', who: 'Once per person'
}};
const t = k => T[L()][k];
const f = (k, o) => String(t(k)).replace(/\{(\w)\}/g, (m, x) => (o && o[x] != null ? o[x] : m));
const fdt = ms => new Date(ms).toLocaleString(L() === 'en' ? 'en-GB' : 'fr-FR', {weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Paris'});
function token() { try { const x = JSON.parse(localStorage.getItem(TOKEN_KEY) || 'null'); return x && x.access_token ? x : null; } catch (e) { return null; } }
async function rpc(n, b) {
  const tk = token(); if (!tk) throw new Error('auth');
  const r = await fetch(SB_URL + '/rest/v1/rpc/' + n, {method: 'POST', headers: {apikey: SB_KEY, Authorization: 'Bearer ' + tk.access_token, 'Content-Type': 'application/json'}, body: JSON.stringify(b || {})});
  const txt = await r.text(); let j = null; try { j = JSON.parse(txt); } catch (e) {}
  if (!r.ok) throw new Error((j && (j.message || j.hint)) || ('HTTP ' + r.status));
  return j;
}
/* même calcul que le serveur : 7 jours ouvrés, heure de Paris (date affichée avant l'activation) */
function trialEnd(now) {
  const parts = d => { const p = {}; new Intl.DateTimeFormat('en-GB', {timeZone: 'Europe/Paris', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false, weekday: 'short'}).formatToParts(d).forEach(x => { p[x.type] = x.value; }); return p; };
  const p = parts(new Date(now));
  let y = +p.year, mo = +p.month, da = +p.day, hh = +p.hour % 24, mi = +p.minute;
  let dow = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].indexOf(p.weekday) + 1;
  const cal = new Date(Date.UTC(y, mo - 1, da));
  if (dow === 6) { cal.setUTCDate(cal.getUTCDate() + 2); hh = 0; mi = 0; dow = 1; } else if (dow === 7) { cal.setUTCDate(cal.getUTCDate() + 1); hh = 0; mi = 0; dow = 1; }
  let n = 0; while (n < 7) { cal.setUTCDate(cal.getUTCDate() + 1); const w = cal.getUTCDay(); if (w !== 0 && w !== 6) n++; }
  /* heure de Paris → instant réel (gère le passage heure d'hiver / d'été) */
  const guess = Date.UTC(cal.getUTCFullYear(), cal.getUTCMonth(), cal.getUTCDate(), hh, mi);
  const q = parts(new Date(guess)), shown = Date.UTC(+q.year, +q.month - 1, +q.day, +q.hour % 24, +q.minute);
  return guess - (shown - guess);
}

/* ---------- styles ---------- */
{ const st = document.createElement('style'); st.textContent = `
.tr-box{position:relative;overflow:hidden;max-width:920px;margin:0 auto 32px;border:1px solid rgba(124,255,160,.55);border-radius:18px;padding:30px 34px;
  background:radial-gradient(90% 140% at 100% 0%,rgba(148,70,224,.28),rgba(148,70,224,0) 60%),radial-gradient(80% 120% at 0% 100%,rgba(124,255,160,.10),rgba(124,255,160,0) 60%),var(--bg2);
  box-shadow:0 0 0 1px rgba(124,255,160,.25),0 14px 50px -14px rgba(148,70,224,.7);display:grid;grid-template-columns:1.3fr 1fr;gap:30px;align-items:center}
.tr-badge{display:inline-flex;align-items:center;gap:8px;font:600 11.5px var(--mono);letter-spacing:.12em;text-transform:uppercase;color:#0a0b10;background:#7CFFA0;border-radius:999px;padding:6px 12px;margin-bottom:14px}
.tr-box h3{font:300 clamp(26px,3.1vw,36px)/1.15 var(--display);margin:0 0 10px;color:#fff}
.tr-box .tr-sub{color:#c9c9d3;font-size:15px;line-height:1.6;margin:0 0 16px;max-width:56ch}
.tr-pts{list-style:none;margin:0;padding:0;display:grid;gap:9px}
.tr-pts li{display:flex;gap:10px;align-items:flex-start;font-size:14.5px;color:#d2d2db;line-height:1.5}
.tr-pts li b{color:#fff;font-weight:600}
.tr-pts svg{width:18px;height:18px;flex:none;color:#7CFFA0;margin-top:1px}
.tr-side{display:flex;flex-direction:column;align-items:center;text-align:center;gap:12px;border:1px solid rgba(148,70,224,.6);border-radius:14px;background:rgba(10,11,16,.55);padding:24px 20px}
.tr-price{display:flex;align-items:baseline;gap:8px}
.tr-price b{font:300 62px/1 var(--display);color:#fff}
.tr-price span{color:var(--muted);font-size:14px}
.tr-days{font:500 13px var(--mono);letter-spacing:.08em;color:#d9c4f7;text-transform:uppercase}
.tr-side .btn{width:100%;justify-content:center;min-height:48px;font-size:15px}
.tr-side small{font-size:12.5px;color:var(--muted);line-height:1.5}
.tr-state{font-size:14px;color:#7CFFA0;line-height:1.5}
.tr-state.off{color:var(--muted)}
@media (max-width:860px){.tr-box{grid-template-columns:1fr;padding:24px 20px;gap:22px}}
`; document.head.appendChild(st); }

/* ---------- bandeau sur la page Offres ---------- */
let acc = null, accAt = 0;
async function account(force) {
  if (!token()) { acc = null; return null; }
  if (!force && acc && Date.now() - accAt < 30000) return acc;
  try { acc = await rpc('my_account'); accAt = Date.now(); } catch (e) { acc = null; }
  return acc;
}
const CHECK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M5 12.5l4.5 4.5L19 7"/></svg>';
function banner() {
  const page = document.getElementById('p-offres'), anchor = document.getElementById('offersBox');
  let box = document.getElementById('trialBox');
  if (Date.now() >= OFFER_END) { if (box) box.remove(); return; }
  if (!page || !anchor) return;
  if (!box) { box = E('div', 'tr-box'); box.id = 'trialBox'; anchor.before(box); }
  box.textContent = '';
  const a = E('div');
  a.appendChild(E('div', 'tr-badge', t('badge')));
  a.appendChild(E('h3', '', t('title')));
  a.appendChild(E('p', 'tr-sub', t('sub')));
  const ul = E('ul', 'tr-pts'); t('pts').forEach(p => ul.appendChild(H('li', '', CHECK + '<span>' + p + '</span>'))); a.appendChild(ul);
  const s = E('div', 'tr-side');
  const pr = E('div', 'tr-price'); pr.append(E('b', '', L() === 'en' ? '€0' : '0 €'), E('span', '', L() === 'en' ? 'no card' : 'sans carte')); s.appendChild(pr);
  s.appendChild(E('div', 'tr-days', L() === 'en' ? '7 business days · Elite' : '7 jours ouvrés · Elite'));
  const zone = E('div'); zone.style.width = '100%'; s.appendChild(zone);
  s.appendChild(E('small', '', t('note')));
  box.append(a, s);
  const draw = ac => {
    zone.textContent = '';
    if (ac && ac.trial) { zone.appendChild(E('div', 'tr-state', f('active', {d: fdt(Date.parse(ac.trial.ends_at))}))); const b = E('a', 'btn', t('open')); b.href = '#vip'; b.style.marginTop = '10px'; zone.appendChild(b); return; }
    if (ac && ac.trial_used) { zone.appendChild(E('div', 'tr-state off', t('used'))); return; }
    if (ac && ac.active) { zone.appendChild(E('div', 'tr-state off', t('subbed'))); return; }
    const b = E('button', 'btn primary', t('go')); b.type = 'button'; b.addEventListener('click', start); zone.appendChild(b);
  };
  draw(acc);
  account().then(draw);
}

/* ---------- activation : cases à cocher, puis double confirmation ---------- */
function modal() {
  const ov = E('div', 'acc-ov'), box = E('div', 'acc-box'); ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true');
  const x = E('button', 'acc-x', '×'); x.type = 'button'; x.setAttribute('aria-label', t('close'));
  const body = E('div'); box.append(x, body); ov.appendChild(box);
  const esc = e => { if (e.key === 'Escape') close(); };
  function close() { ov.remove(); document.removeEventListener('keydown', esc); }
  x.addEventListener('click', close); ov.addEventListener('click', e => { if (e.target === ov) close(); });
  document.addEventListener('keydown', esc); document.body.appendChild(ov);
  return {body, close};
}
const btn = (label, cls, fn) => { const b = E('button', 'btn' + (cls ? ' ' + cls : ''), label); b.type = 'button'; if (fn) b.addEventListener('click', fn); return b; };
const msg = (host, txt, err) => { let m = host.querySelector('.acc-msg'); if (!m) { m = E('div', 'acc-msg'); host.appendChild(m); } m.textContent = txt; m.classList.toggle('err', !!err); };
async function start() {
  if (!token()) { if (window.PleromaAccount) window.PleromaAccount.login('trial'); return; }
  const ac = await account(true);
  if (ac && (ac.trial || ac.trial_used || ac.active)) { banner(); return; }
  const end = trialEnd(Date.now()), d = fdt(end), ver = (window.PleromaAccount && window.PleromaAccount.cgvVersion) || '';
  const items = [['cgv', f('c_cgv', {v: ver})], ['risk', t('c_risk')], ['trial', f('c_trial', {d})], ['perso', t('c_perso')], ['mark', t('c_mark')]];
  const state = {cgv: false, risk: false, trial: false, perso: false, mark: false, read: false};
  const recap = f('recap', {d});
  const m = modal();
  const stepA = () => {
    m.body.textContent = '';
    m.body.appendChild(E('h3', '', t('mT')));
    const rc = E('div', 'acc-recap'); rc.append(E('b', '', 'Elite · ' + (L() === 'en' ? '€0' : '0 €') + ' · ' + (L() === 'en' ? '7 business days' : '7 jours ouvrés')), document.createTextNode(recap)); m.body.appendChild(rc);
    const box = E('div', 'acc-cgv', t('loadCgv')); box.tabIndex = 0; m.body.appendChild(box);
    const hint = E('div', 'acc-cgvh', t('scroll')); m.body.appendChild(hint);
    const go = btn(t('cont'), 'primary');
    const upd = () => { go.disabled = !(state.cgv && state.risk && state.trial && state.perso && state.mark); };
    let cgvBox = null;
    const setRead = () => { state.read = true; hint.textContent = t('read'); hint.classList.add('ok'); if (cgvBox) { cgvBox.disabled = false; cgvBox.parentNode.classList.remove('off'); } };
    const check = () => { if (!state.read && box.dataset.ok && box.scrollTop + box.clientHeight >= box.scrollHeight - 12) setRead(); };
    box.addEventListener('scroll', check, {passive: true});
    (window.PleromaAccount && window.PleromaAccount.loadCgv ? window.PleromaAccount.loadCgv() : Promise.reject())
      .then(nodes => { box.textContent = ''; nodes.forEach(n => box.appendChild(n)); box.dataset.ok = '1'; if (state.read) setRead(); else check(); })
      .catch(() => { box.textContent = t('errCgv'); });
    items.forEach(([k, txt]) => {
      const l = E('label', 'acc-chk'), c = E('input'); c.type = 'checkbox'; c.checked = state[k];
      if (k === 'cgv') { cgvBox = c; if (!state.read) { c.disabled = true; l.classList.add('off'); } }
      c.addEventListener('change', () => { state[k] = c.checked; upd(); });
      l.append(c, E('span', '', txt)); m.body.appendChild(l);
    });
    const row = E('div', 'acc-row'); row.append(btn(t('back'), '', m.close), go); m.body.appendChild(row);
    go.addEventListener('click', () => { if (go.disabled) { msg(m.body, t('check'), true); return; } stepB(); });
    upd();
  };
  const stepB = () => {
    m.body.textContent = '';
    m.body.appendChild(E('h3', '', t('last')));
    m.body.appendChild(E('p', '', f('lastP', {d})));
    items.forEach(([, txt]) => m.body.appendChild(E('p', '', '✓ ' + txt)));
    const row = E('div', 'acc-row'), yes = btn(t('yes'), 'primary');
    yes.addEventListener('click', async () => {
      yes.disabled = true; msg(m.body, t('loading'));
      try {
        const r = await rpc('start_trial', {p_items: items.map(([k, txt]) => (k === 'cgv' ? {key: k, label: txt, checked: true, read_to_end: true, shown_in: 'cadre défilant sur la page'} : {key: k, label: txt, checked: true})), p_summary: recap + ' [' + L() + ']'});
        acc = null; try { window.dispatchEvent(new Event('pleroma-account-changed')); } catch (e) {}
        m.body.textContent = '';
        m.body.appendChild(E('h3', '', t('okT')));
        m.body.appendChild(E('p', '', f('ok', {d: fdt(Date.parse(r.ends_at))})));
        m.body.appendChild(E('div', 'acc-hash', f('proof', {n: r.seq, v: r.doc_version})));
        const r2 = E('div', 'acc-row'); r2.append(btn(t('close'), '', () => { m.close(); banner(); }), btn(t('open'), 'primary', () => { m.close(); location.hash = 'vip'; setTimeout(() => location.reload(), 50); })); m.body.appendChild(r2);
        banner();
      } catch (e) { yes.disabled = false; msg(m.body, f('fail', {m: e.message}), true); }
    });
    row.append(btn(t('no'), '', stepA), yes); m.body.appendChild(row);
  };
  stepA();
}

banner();
window.addEventListener('hashchange', () => { if (location.hash === '#offres') banner(); });
window.addEventListener('pleroma-account-changed', () => { acc = null; banner(); });
document.querySelectorAll('.lang button').forEach(b => b.addEventListener('click', () => setTimeout(banner, 0)));
{ const ab = document.getElementById('authBtn'); if (ab && window.MutationObserver) new MutationObserver(() => { acc = null; banner(); }).observe(ab, {childList: true}); }
window.PleromaTrial = {start};
}
