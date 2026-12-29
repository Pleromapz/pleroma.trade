/* ========= Compte : connexion, menu du compte, gestion de l'abonnement et souscription =========
   - Pas connecté : le bouton « Se connecter » ouvre la connexion Google ; souscrire demande d'abord de se connecter.
   - Connecté : menu (3 traits) avec Espace membre, Abonnement, Se déconnecter.
   - Toutes les actions (souscription, changement de formule, résiliation, rétractation) passent par une double confirmation
     et sont enregistrées côté serveur avec la date, l'heure, l'adresse IP et le navigateur (fonctions Supabase). */
{
const SB_URL = window.PLEROMA_URL;   /* adresse du projet, définie dans config.js */
const SB_KEY = window.PLEROMA_KEY;   /* clé publique du projet, définie dans config.js */
const TOKEN_KEY = window.PLEROMA_SESSION;   /* nom de la session enregistrée, défini dans config.js */
const CGV_VERSION = 'v11-2026-12-29';
const PLAN_NAME = {essential: 'Essential', elite: 'Elite', custom: 'Custom', private: 'Accès privé'};
/* formules : Elite (tous les outils) ou Custom (outil par outil) ; prix mensuels TTC */
const TOOLS = ['ta', 'mc', 'gx', 'ro'];
const TOOL_P = {ta: 50, mc: 20, gx: 30, ro: 20}, ELITE_P = 99;
const TOOL_N = {fr: {ta: 'Analyses techniques', mc: 'Analyse macroéconomique', gx: 'Gamma exposure', ro: 'RORO Index'}, en: {ta: 'Technical analyses', mc: 'Macroeconomic analysis', gx: 'Gamma exposure', ro: 'RORO Index'}};
const priceOf = p => p === 'elite' ? ELITE_P : p === 'essential' ? 50 : null;
/* même calcul que la base : réduction arrondie au centime, outil par outil */
const combo = (plan, tools, pct, pt) => plan === 'elite' ? ELITE_P : (tools || []).reduce((x, k) => x + Math.round(TOOL_P[k] * (pct && (pt || []).includes(k) ? 100 - pct : 100)) / 100, 0);
const sortT = l => TOOLS.filter(k => (l || []).includes(k));

function planLabel(plan, tools) { if (plan !== 'custom') return PLAN_NAME[plan] || plan || ''; const n = TOOL_N[L() === 'en' ? 'en' : 'fr']; return 'Custom (' + sortT(tools).map(k => n[k]).join(', ') + ')'; }
const money = v => Number(v).toLocaleString(L() === 'en' ? 'en-US' : 'fr-FR', {minimumFractionDigits: Number(v) % 1 ? 2 : 0, maximumFractionDigits: 2});
const TX = {
fr: {
  login: 'Se connecter', loginT: 'Connexion', loginP: 'Connectez-vous avec votre compte Google pour accéder à votre espace membre.',
  loginSub: 'Pour souscrire à {p}, connectez-vous d’abord avec votre compte Google. Vous reviendrez ensuite sur la page des offres.', loginTrial: 'Pour activer votre essai gratuit Elite, connectez-vous d’abord avec votre compte Google. Vous reviendrez ensuite sur la page des offres.',
  trialT: 'Essai gratuit Elite', trialP: 'Accès complet à Elite jusqu’au {d}. Aucune carte n’a été demandée : rien ne sera prélevé à la fin de l’essai.', trialPill: 'Essai en cours',
  google: 'Continuer avec Google', redirect: 'Redirection vers Google…', loginErr: 'La connexion n’a pas pu démarrer. Rechargez la page puis réessayez.',
  legal: 'En continuant, vous acceptez notre <a href="confidentialite.html">politique de confidentialité</a>. Nous recevons uniquement votre nom et votre adresse e-mail.',
  menu: 'Menu du compte', member: 'Espace membre', subscription: 'Abonnement', logout: 'Se déconnecter',
  subT: 'Mon abonnement', loading: 'Chargement…', err: 'Impossible de charger votre abonnement. Réessayez dans un instant.', retry: 'Réessayer',
  none: 'Aucun abonnement en cours', noneP: 'Vous avez accès à tout le contenu gratuit. Choisissez une formule pour débloquer le reste.', seeOffers: 'Voir les offres',
  priv: 'Accès privé', privP: 'Vous avez un accès complet, sans abonnement ni échéance.',
  perMonth: '{v} € / mois', manage: 'Gérer', hide: 'Fermer la gestion',
  stActive: 'Actif', stCancel: 'Résiliation programmée',   next: 'Prochaine échéance', nextV: '{d} · {v} € / mois', endOn: 'Fin de l’accès le {d}. Aucun nouveau paiement ne sera prélevé.',
    since: 'Abonné depuis le {d}',
      cancelT: 'Résilier votre contrat', cancelP: 'Sans frais. Vous gardez l’accès jusqu’à la fin de la période déjà payée.',
  reactT: 'Annuler la résiliation',   wdT: 'Renoncer au contrat ici', wdP: 'Droit de rétractation, possible jusqu’au {d} inclus.',
  wdName: 'Nom et prénom', wdContract: 'Contrat concerné : abonnement {p} souscrit le {d}.', wdAck: 'L’accusé de réception vous sera envoyé à {e}.', wdNote: 'Motif : {m}',
  loginLock: 'Connectez-vous avec votre compte Google pour débloquer ce contenu. Vous verrez ensuite les offres disponibles.',
  delT: 'Supprimer mon compte', delBlocked: 'Votre abonnement {p} est en cours jusqu’au {d}. Résiliez-le d’abord : vous pourrez supprimer votre compte une fois l’accès terminé.',
  delC1: 'Votre compte sera supprimé : nom, adresse e-mail de connexion et photo. Les preuves liées à vos commandes (acceptations, résiliations, rétractations, remboursements) sont conservées 10 ans, comme la loi l’exige. Vous pourrez revenir quand vous voulez en vous reconnectant avec Google : un nouveau compte, sans abonnement, sera créé.',
  delPriv: ' Votre accès privé sera perdu.', delC2: 'Confirmez-vous la suppression définitive de votre compte ?', delYes: 'Oui, supprimer mon compte', delDone: 'Votre compte a été supprimé. À bientôt.',
  wdSent: 'Demande de rétractation {r} envoyée le {d}', wdSt: {pending: 'en cours de traitement', accepted: 'acceptée, remboursement en cours', refunded: 'remboursée', refused: 'refusée', canceled: 'annulée'},
  history: 'Historique de mon compte', noHist: 'Aucune action pour le moment.',
  billT: 'Carte et factures', billP: 'Changer de carte bancaire, télécharger vos factures.',
  payProb: 'Le dernier paiement a échoué. Mettez à jour votre carte avec « Carte et factures » pour garder votre accès.',
  lockS: 'Vous conservez ce tarif, même si les tarifs changent, tant que votre abonnement reste actif.',
  payOkT: 'Paiement reçu', payOk: 'Activation de votre abonnement…', payDone: 'Votre abonnement {p} est actif. La confirmation de commande vous est envoyée par e-mail.', payWait: 'Votre paiement est bien reçu. L’activation peut prendre une minute : rouvrez « Abonnement » dans un instant.',
  payCanT: 'Paiement annulé', payCan: 'Aucun montant n’a été prélevé. Vous pouvez reprendre la commande quand vous voulez depuis la page Offres.',
  toPay: 'Acceptation enregistrée (n° {n}). Redirection vers la page de paiement sécurisée…',
    ev: {subscribed: 'Abonnement payé', renewal: 'Échéance payée', payment_failed: 'Paiement refusé', upgrade: 'Changement immédiat de formule', subscription_ended: 'Abonnement terminé', subscribe_consent: 'Souscription acceptée', upgrade_consent: 'Changement de formule accepté', plan_change: 'Changement de formule programmé', plan_change: 'Changement de formule programmé', upgrade_request: 'Demande de passage à Elite', downgrade: 'Passage à Essential programmé', undo_change: 'Changement de formule annulé', cancel: 'Résiliation demandée', reactivate: 'Résiliation annulée', withdrawal_request: 'Demande de rétractation', withdrawal_accepted: 'Rétractation acceptée', withdrawal_refunded: 'Remboursement effectué', refund: 'Remboursement effectué', withdrawal_refused: 'Rétractation refusée', trial_start: 'Essai gratuit Elite activé', trial_reminder: 'Rappel de fin d’essai', trial_end: 'Essai gratuit terminé'},
  back: 'Retour', cont: 'Continuer', close: 'Fermer', last: 'Dernière confirmation', yes: 'Oui, je confirme', no: 'Non, revenir',
          cancelC1: 'Votre abonnement {p} prendra fin le {d}. Vous gardez l’accès jusqu’à cette date, puis plus aucun paiement ne sera prélevé. Vous pourrez annuler cette résiliation avant cette date et garder votre tarif actuel. Une fois l’abonnement terminé, une nouvelle souscription se fera au tarif alors affiché.',
  cancelC2: 'Confirmez-vous la résiliation de votre abonnement {p} ?', cancelYes: 'Oui, je résilie',
  wdC1: 'Vous pouvez vous rétracter sans donner de motif. Comme vous avez demandé un accès immédiat, la part déjà utilisée (au prorata des jours écoulés) reste due : le reste vous est remboursé sous 14 jours maximum, sur le même moyen de paiement. Votre accès prend fin dès l’acceptation de la demande.',
  wdReason: 'Motif (facultatif)', wdC2: 'Confirmez-vous vouloir vous rétracter de votre abonnement {p} ?', wdYes: 'Confirmer la rétractation',
  wdDone: 'Votre demande de rétractation est enregistrée sous la référence {r}. Nous vous répondrons rapidement.',
  done: 'C’est enregistré.',
  already: 'Vous êtes déjà abonné à {p}.', alreadyPriv: 'Vous avez un accès privé : tout le contenu est déjà inclus.', manageBtn: 'Gérer mon abonnement',
  subT2: 'Souscrire à {p}',   recap: 'Abonnement {p} : {v} € TTC par mois{r}, renouvelé automatiquement chaque mois jusqu’à résiliation. Vous conservez ce prix de souscription, même si les tarifs changent, tant que votre abonnement reste actif. S’il prend fin, une nouvelle souscription se fera au tarif alors affiché. Résiliable à tout moment depuis « Abonnement », sans frais : l’accès continue jusqu’à la fin de la période payée. Droit de rétractation de 14 jours.',
    stChange: 'Changement de formule programmé',
  changeOn: 'Vous gardez votre formule actuelle jusqu’au {d}. Ensuite : {n}, à {v} € / mois.',
  undoT: 'Annuler le changement de formule',
  chT: 'Modifier ma formule', chP: 'Ajouter un outil ou passer à Elite : c’est immédiat, vous payez seulement la différence pour les jours restants. Retirer un outil : à votre prochaine échéance.',
  chPick: 'Choisissez votre nouvelle formule. Ajout d’outil ou passage à Elite : immédiat, au prorata. Retrait d’outil : le {d}, à votre prochaine échéance.',
  chLater: 'Ce changement retire un outil : il prendra effet le {d}, à votre prochaine échéance. Rien n’est prélevé aujourd’hui.', chMixP: 'À payer maintenant : {x} € (différence au prorata jusqu’au {d}), sur la page de paiement sécurisée Stripe : les nouveaux outils s’ouvrent dès le paiement confirmé. Les outils retirés restent accessibles jusqu’au {d}. Ensuite {v} € par mois.',
  chDoneMix: 'C’est fait : vos nouveaux outils sont accessibles dès maintenant, {x} € ont été prélevés aujourd’hui (différence au prorata). Les outils retirés restent accessibles jusqu’au {d}, puis vous passez à {n}, à {v} € par mois. Une confirmation vous est envoyée par e-mail.',
  recapMix: 'Changement de formule vers {p}, à {v} € TTC par mois{r}, renouvelé automatiquement chaque mois jusqu’à résiliation. Les outils ajoutés s’ouvrent dès le paiement confirmé : à payer maintenant, sur la page de paiement sécurisée Stripe, {x} € TTC, différence au prorata des jours restants jusqu’à votre prochaine échéance du {d}. Sans paiement, votre formule ne change pas. Les outils retirés restent accessibles jusqu’au {d}, sans remboursement, et perdent définitivement leur éventuelle réduction. Vous conservez ce nouveau prix, même si les tarifs changent, tant que votre abonnement reste actif. Résiliable à tout moment depuis « Abonnement », sans frais.', chNowP: 'À payer maintenant : {x} € (différence au prorata jusqu’au {d}), sur la page de paiement sécurisée Stripe. Vos nouveaux outils s’ouvrent dès le paiement confirmé. Ensuite {v} € par mois.', chCalc: 'Calcul du montant à payer aujourd’hui…',
  chPay: 'Valider et payer {x} €', payUpT: 'Paiement reçu', payUp: 'Paiement reçu : nous activons vos nouveaux outils…', payUpDone: 'C’est fait : vos nouveaux outils sont accessibles. Votre formule : {p}.', payUpLater: 'Le retrait d’outil demandé est programmé pour votre prochaine échéance.', payUpWait: 'Le paiement est bien reçu. L’activation prend parfois une minute : rechargez la page dans un instant.', payUpCan: 'Paiement annulé : votre formule n’a pas changé.',
  chDoneNow: 'C’est fait : vous êtes passé à {n}, vos nouveaux outils sont accessibles dès maintenant. {x} € ont été prélevés aujourd’hui (différence au prorata). Ensuite {v} € par mois à partir du {d}. Une confirmation vous est envoyée par e-mail.',
  recapUp: 'Changement immédiat de formule : {p}, à {v} € TTC par mois{r}, renouvelé automatiquement chaque mois jusqu’à résiliation. À payer maintenant, sur la page de paiement sécurisée Stripe : {x} € TTC, différence au prorata des jours restants jusqu’à votre prochaine échéance du {d}. Le changement s’applique dès le paiement confirmé ; sans paiement, votre formule ne change pas. Vous conservez ce nouveau prix, même si les tarifs changent, tant que votre abonnement reste actif. Résiliable à tout moment depuis « Abonnement », sans frais.',
  chElite: 'Elite · tous les outils', chCustom: 'Custom · outils au choix', chNone: 'Cochez au moins un outil.',
  chKeep: 'Votre réduction de {p} % reste appliquée sur les outils que vous gardez. Un outil retiré perd définitivement sa réduction.',
  chSame: 'C’est déjà votre formule actuelle.', chOrder: 'Valider le changement', chNew: 'Nouveau prix',
  chDone: 'C’est enregistré. Vous gardez votre formule actuelle jusqu’au {d}, puis vous passez à {n}, à {v} € par mois. Une confirmation vous est envoyée par e-mail.',
  recapCh: 'Changement de formule à votre prochaine échéance, le {d} : {p}, à {v} € TTC par mois{r}, renouvelé automatiquement chaque mois jusqu’à résiliation. Rien n’est prélevé aujourd’hui : vous gardez votre formule actuelle jusqu’à cette date. Vous conservez ce nouveau prix, même si les tarifs changent, tant que votre abonnement reste actif. Résiliable à tout moment depuis « Abonnement », sans frais.',
  promoR: ', réduction de {x} % comprise sur {t}, conservée tant que l’abonnement reste actif',
  priceChanged: 'Le prix calculé a changé ({v} €). Vérifiez votre commande puis recommencez.',
  c_cgv: 'J’ai lu et j’accepte les conditions générales de vente (version {v}).',
  c_risk: 'J’ai lu l’avertissement : le contenu est fourni à titre informatif et éducatif, il ne constitue pas un conseil en investissement, et le trading comporte un risque élevé de perte pouvant dépasser le capital investi.',
  c_exec: 'Je demande à accéder au service immédiatement, avant la fin du délai de rétractation de 14 jours. Je reconnais que si je me rétracte, je devrai payer la part du service déjà fournie, calculée au prorata du prix.',
  c_perso: 'Je m’engage à garder le contenu pour mon usage personnel : je ne le partagerai pas, je ne le diffuserai pas et je ne prêterai pas mon compte (article 11 des CGV).',
  c_mark: 'Je suis informé(e) que les pages du site comportent un marquage invisible propre à mon compte, qui permet d’identifier le compte à l’origine d’une capture ou d’une diffusion.',
  readCgv: 'Lire les conditions générales de vente', checkAll: 'Cochez les cinq cases pour continuer.',
  cgvT: 'Conditions générales de vente', cgvScroll: 'Faites défiler les conditions jusqu’en bas pour pouvoir cocher la première case.', cgvRead: '✓ Vous avez lu les conditions jusqu’au bout.', cgvLoad: 'Chargement des conditions…', cgvErr: 'Les conditions n’ont pas pu se charger. Rechargez la page puis réessayez.',
  verify: 'Vérifiez votre commande', order: 'Commander avec obligation de paiement', edit: 'Modifier',
  okT: 'Acceptation enregistrée',   proof: 'Empreinte de la preuve : {h}', fail: 'L’opération n’a pas pu aboutir : {m}'
},
en: {
  login: 'Sign in', loginT: 'Sign in', loginP: 'Sign in with your Google account to access your member area.',
  loginSub: 'To subscribe to {p}, please sign in with your Google account first. You will come back to the plans page afterwards.', loginTrial: 'To activate your free Elite trial, please sign in with your Google account first. You will come back to the plans page afterwards.',
  trialT: 'Free Elite trial', trialP: 'Full Elite access until {d}. No card was requested: nothing will be charged when the trial ends.', trialPill: 'Trial running',
  google: 'Continue with Google', redirect: 'Redirecting to Google…', loginErr: 'Sign-in could not start. Reload the page and try again.',
  legal: 'By continuing, you accept our <a href="confidentialite.html">privacy policy</a> (in French). We only receive your name and email address.',
  menu: 'Account menu', member: 'Member area', subscription: 'Subscription', logout: 'Sign out',
  subT: 'My subscription', loading: 'Loading…', err: 'Your subscription could not be loaded. Please try again shortly.', retry: 'Try again',
  none: 'No active subscription', noneP: 'You have access to all the free content. Pick a plan to unlock the rest.', seeOffers: 'See the plans',
  priv: 'Private access', privP: 'You have full access, with no subscription or renewal date.',
  perMonth: '€{v} / month', manage: 'Manage', hide: 'Close',
  stActive: 'Active', stCancel: 'Cancellation scheduled',   next: 'Next renewal', nextV: '{d} · €{v} / month', endOn: 'Access ends on {d}. No further payment will be taken.',
    since: 'Subscriber since {d}',
      cancelT: 'Cancel your contract', cancelP: 'Free of charge. You keep access until the end of the period already paid.',
  reactT: 'Undo the cancellation',   wdT: 'Withdraw from contract here', wdP: 'Right of withdrawal, available until {d} included.',
  wdName: 'First and last name', wdContract: 'Contract: {p} subscription taken out on {d}.', wdAck: 'The acknowledgement of receipt will be sent to {e}.', wdNote: 'Reason: {m}',
  loginLock: 'Sign in with your Google account to unlock this content. You will then see the available plans.',
  delT: 'Delete my account', delBlocked: 'Your {p} subscription is active until {d}. Cancel it first: you can delete your account once access has ended.',
  delC1: 'Your account will be deleted: name, sign-in email and photo. Records of your orders (acceptances, cancellations, withdrawals, refunds) are kept for 10 years, as required by law. You can come back anytime by signing in with Google again: a new account, with no subscription, will be created.',
  delPriv: ' Your private access will be lost.', delC2: 'Do you confirm the permanent deletion of your account?', delYes: 'Yes, delete my account', delDone: 'Your account has been deleted. See you soon.',
  wdSent: 'Withdrawal request {r} sent on {d}', wdSt: {pending: 'being processed', accepted: 'accepted, refund in progress', refunded: 'refunded', refused: 'refused', canceled: 'cancelled'},
  history: 'Account history', noHist: 'No activity yet.',
  billT: 'Card and invoices', billP: 'Change your bank card, download your invoices.',
  payProb: 'The last payment failed. Update your card with “Card and invoices” to keep your access.',
  lockS: 'You keep this price, even if prices change, as long as your subscription stays active.',
  payOkT: 'Payment received', payOk: 'Activating your subscription…', payDone: 'Your {p} subscription is active. The order confirmation is being sent to you by email.', payWait: 'Your payment has been received. Activation can take a minute: reopen “Subscription” shortly.',
  payCanT: 'Payment cancelled', payCan: 'Nothing has been charged. You can resume your order anytime from the plans page.',
  toPay: 'Acceptance recorded (no. {n}). Redirecting to the secure payment page…',
    ev: {subscribed: 'Subscription paid', renewal: 'Renewal paid', payment_failed: 'Payment declined', upgrade: 'Immediate plan change', subscription_ended: 'Subscription ended', subscribe_consent: 'Subscription accepted', upgrade_consent: 'Plan change accepted', plan_change: 'Plan change scheduled', upgrade_request: 'Upgrade to Elite requested', downgrade: 'Switch to Essential scheduled', undo_change: 'Plan change undone', cancel: 'Cancellation requested', reactivate: 'Cancellation undone', withdrawal_request: 'Withdrawal requested', withdrawal_accepted: 'Withdrawal accepted', withdrawal_refunded: 'Refund made', withdrawal_refused: 'Withdrawal refused', refund: 'Refund made', trial_start: 'Free Elite trial activated', trial_reminder: 'Trial ending reminder', trial_end: 'Free trial ended'},
  back: 'Back', cont: 'Continue', close: 'Close', last: 'Final confirmation', yes: 'Yes, I confirm', no: 'No, go back',
          cancelC1: 'Your {p} subscription will end on {d}. You keep access until then, and no further payment will be taken. You can undo this cancellation before that date and keep your current price. Once the subscription has ended, a new subscription will be at the price shown at that time.',
  cancelC2: 'Do you confirm the cancellation of your {p} subscription?', cancelYes: 'Yes, cancel it',
  wdC1: 'You can withdraw without giving a reason. As you asked for immediate access, the share already used (pro rata of the days elapsed) remains due: the rest is refunded within 14 days at most, to the same payment method. Your access ends once the request is accepted.',
  wdReason: 'Reason (optional)', wdC2: 'Do you confirm you want to withdraw from your {p} subscription?', wdYes: 'Confirm withdrawal',
  wdDone: 'Your withdrawal request is recorded under reference {r}. We will get back to you shortly.',
  done: 'Saved.',
  already: 'You are already subscribed to {p}.', alreadyPriv: 'You have private access: all the content is already included.', manageBtn: 'Manage my subscription',
  subT2: 'Subscribe to {p}',   recap: '{p} subscription: €{v} per month including tax{r}, renewed automatically every month until cancelled. You keep this subscription price, even if prices change, as long as your subscription stays active. If it ends, a new subscription will be at the price shown at that time. Cancel anytime from “Subscription”, free of charge: access continues until the end of the paid period. 14-day right of withdrawal.',
    stChange: 'Plan change scheduled',
  changeOn: 'You keep your current plan until {d}. After that: {n}, at €{v} / month.',
  undoT: 'Undo the plan change',
  chT: 'Change my plan', chP: 'Adding a tool or moving to Elite is immediate: you only pay the difference for the remaining days. Removing a tool: at your next renewal.',
  chPick: 'Choose your new plan. Adding a tool or moving to Elite: immediate, prorated. Removing a tool: on {d}, at your next renewal.',
  chLater: 'This change removes a tool: it takes effect on {d}, at your next renewal. Nothing is charged today.', chMixP: 'To pay now: €{x} (prorated difference until {d}), on Stripe’s secure payment page: new tools open as soon as the payment is confirmed. Removed tools stay available until {d}. Then €{v} per month.',
  chDoneMix: 'Done: your new tools are available right away, and €{x} was charged today (prorated difference). Removed tools stay available until {d}, then you move to {n} at €{v} per month. A confirmation is on its way by email.',
  recapMix: 'Plan change to {p}, at €{v} per month including tax{r}, renewed automatically every month until cancelled. Added tools open once the payment is confirmed: €{x} including tax to pay now on Stripe’s secure payment page, the prorated difference for the remaining days until your next renewal on {d}. Without payment, your plan does not change. Removed tools stay available until {d}, with no refund, and permanently lose any discount. You keep this new price, even if prices change, as long as your subscription stays active. Cancel anytime from “Subscription”, free of charge.', chNowP: 'To pay now: €{x} (prorated difference until {d}), on Stripe’s secure payment page. Your new tools open as soon as the payment is confirmed. Then €{v} per month.', chCalc: 'Working out the amount due today…',
  chPay: 'Confirm and pay €{x}', payUpT: 'Payment received', payUp: 'Payment received: activating your new tools…', payUpDone: 'Done: your new tools are available. Your plan: {p}.', payUpLater: 'The tool removal you asked for is scheduled for your next renewal.', payUpWait: 'Your payment was received. Activation can take a minute: reload the page shortly.', payUpCan: 'Payment cancelled: your plan has not changed.',
  chDoneNow: 'Done: you are now on {n}, and your new tools are available right away. €{x} was charged today (prorated difference). Then €{v} per month from {d}. A confirmation is on its way by email.',
  recapUp: 'Immediate plan change: {p}, at €{v} per month including tax{r}, renewed automatically every month until cancelled. To pay now, on Stripe’s secure payment page: €{x} including tax, the prorated difference for the remaining days until your next renewal on {d}. The change applies once the payment is confirmed; without payment, your plan does not change. You keep this new price, even if prices change, as long as your subscription stays active. Cancel anytime from “Subscription”, free of charge.',
  chElite: 'Elite · all tools', chCustom: 'Custom · tools of your choice', chNone: 'Tick at least one tool.',
  chKeep: 'Your {p}% discount stays on the tools you keep. A removed tool permanently loses its discount.',
  chSame: 'This is already your current plan.', chOrder: 'Confirm the change', chNew: 'New price',
  chDone: 'Done. You keep your current plan until {d}, then you move to {n}, at €{v} per month. A confirmation is sent to you by email.',
  recapCh: 'Plan change at your next renewal, on {d}: {p}, at €{v} per month including tax{r}, renewed automatically every month until cancelled. Nothing is charged today: you keep your current plan until that date. You keep this new price, even if prices change, as long as your subscription stays active. Cancel anytime from “Subscription”, free of charge.',
  promoR: ', {x}% discount included on {t}, kept as long as the subscription stays active',
  priceChanged: 'The calculated price has changed (€{v}). Check your order and start again.',
  c_cgv: 'I have read and accept the terms of sale (version {v}).',
  c_risk: 'I have read the warning: the content is provided for information and education only, it is not investment advice, and trading involves a high risk of loss that may exceed the capital invested.',
  c_exec: 'I ask for immediate access to the service, before the end of the 14-day withdrawal period. I acknowledge that if I withdraw, I will pay for the share of the service already provided, pro rata of the price.',
  c_perso: 'I undertake to keep the content for my personal use: I will not share or distribute it and I will not lend my account (article 11 of the terms).',
  c_mark: 'I am informed that the site pages carry an invisible marking specific to my account, which makes it possible to identify the account behind a screenshot or a distribution.',
  readCgv: 'Read the terms of sale (in French)', checkAll: 'Tick all five boxes to continue.',
  cgvT: 'Terms of sale (in French)', cgvScroll: 'Scroll the terms all the way down to be able to tick the first box.', cgvRead: '✓ You have read the terms to the end.', cgvLoad: 'Loading the terms…', cgvErr: 'The terms could not load. Reload the page and try again.',
  verify: 'Review your order', order: 'Order with obligation to pay', edit: 'Edit',
  okT: 'Acceptance recorded',   proof: 'Proof fingerprint: {h}', fail: 'The operation could not be completed: {m}'
}};
const L = () => (document.documentElement.lang === 'en' ? 'en' : 'fr');
const t = k => (TX[L()][k] != null ? TX[L()][k] : TX.fr[k]);
const f = (k, o) => String(t(k)).replace(/\{(\w)\}/g, (m, x) => (o && o[x] != null ? o[x] : m));
const E = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };
const fd = iso => { try { return new Date(iso).toLocaleDateString(L() === 'en' ? 'en-US' : 'fr-FR', {day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Paris'}); } catch (e) { return ''; } };
const fdt = iso => { try { return new Date(iso).toLocaleString(L() === 'en' ? 'en-US' : 'fr-FR', {day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Paris'}); } catch (e) { return ''; } };
/* la fin du délai est minuit : on affiche le dernier jour inclus */
const fdLast = iso => fd(new Date(Date.parse(iso) - 60000).toISOString());
function token() { try { const x = JSON.parse(localStorage.getItem(TOKEN_KEY) || 'null'); return x && x.access_token ? x : null; } catch (e) { return null; } }
async function api(path, body) {
  const tk = token(); if (!tk) throw new Error('auth');
  const r = await fetch(SB_URL + '/rest/v1/' + path, body === undefined
    ? {headers: {apikey: SB_KEY, Authorization: 'Bearer ' + tk.access_token}}
    : {method: 'POST', headers: {apikey: SB_KEY, Authorization: 'Bearer ' + tk.access_token, 'Content-Type': 'application/json'}, body: JSON.stringify(body)});
  const txt = await r.text(); let j = null; try { j = JSON.parse(txt); } catch (e) {}
  if (!r.ok) throw new Error((j && (j.message || j.hint)) || ('HTTP ' + r.status));
  return j;
}
/* paiement et gestion de l'abonnement : fonction serveur stripe-pay (Stripe) */
async function pay(action, body) {
  const tk = token(); if (!tk) throw new Error('auth');
  const r = await fetch(SB_URL + '/functions/v1/stripe-pay', {method: 'POST', headers: {apikey: SB_KEY, Authorization: 'Bearer ' + tk.access_token, 'Content-Type': 'application/json'}, body: JSON.stringify(Object.assign({action, lang: L()}, body || {}))});
  const txt = await r.text(); let j = null; try { j = JSON.parse(txt); } catch (e) {}
  if (!r.ok || !j || j.error) throw new Error((j && j.error) || ('HTTP ' + r.status));
  try { window.dispatchEvent(new Event('pleroma-account-changed')); } catch (e) {}
  return j;
}
const rpc = (n, b) => api('rpc/' + n, b || {}).then(r => { if (n !== 'my_account') { try { window.dispatchEvent(new Event('pleroma-account-changed')); } catch (e) {} } return r; });
/* page Offres : vérification d'un code promo (le serveur revérifie tout au moment de la commande) */
window.PleromaPromo = code => token() ? api('rpc/promo_check', {p_code: String(code || '')}) : Promise.resolve({ok: false, why: 'auth'});
window.PleromaLogin = () => login('custom');

/* ---------- styles ---------- */
{ const st = document.createElement('style'); st.textContent = `
.acc-ov{position:fixed;inset:0;z-index:300;background:rgba(5,6,10,.8);display:flex;align-items:center;justify-content:center;padding:18px;overflow:auto}
.acc-box{position:relative;background:var(--bg2,#0d0f15);border:1px solid rgba(148,70,224,.55);border-radius:16px;box-shadow:0 0 0 1px rgba(148,70,224,.18),0 24px 80px -20px rgba(148,70,224,.55);padding:28px 26px 24px;width:100%;max-width:560px;max-height:calc(100vh - 36px);overflow:auto;color:var(--text,#e8e8ec)}
.acc-box h3{font:400 23px/1.25 var(--display,Jost),Inter,sans-serif;margin:0 34px 12px 0}
.acc-box p{color:var(--muted,#a3a6b2);font-size:14.5px;line-height:1.6;margin:0 0 14px}
.acc-x{position:absolute;top:12px;right:12px;width:36px;height:36px;border-radius:50%;border:1px solid var(--line2,#2a2e3e);background:none;color:var(--muted,#a3a6b2);font-size:20px;line-height:1;cursor:pointer}
.acc-x:hover{color:#fff}
.acc-row{display:flex;gap:10px;flex-wrap:wrap;justify-content:flex-end;margin-top:18px}
.acc-row .btn{min-height:44px}
.acc-danger{background:#7A2E4A!important;border-color:#7A2E4A!important;color:#fff!important}
.acc-g{display:flex;justify-content:center;margin:18px 0 6px}
.acc-small{display:block;text-align:center;font-size:12.5px;color:var(--dim,#6b6e7c);margin-top:14px;line-height:1.5}
.acc-small a{color:var(--muted,#a3a6b2)}
.acc-msg{font-size:14px;color:var(--muted,#a3a6b2);margin-top:12px;text-align:center}
.acc-msg.err{color:#F09A93}
.acc-chk{display:flex;gap:11px;align-items:flex-start;font-size:14px;line-height:1.55;color:var(--text,#e8e8ec);margin:0 0 12px;cursor:pointer}
.acc-chk input{width:19px;height:19px;flex:none;margin-top:2px;accent-color:var(--violet,#9446e0)}
.acc-recap{border:1px solid var(--line2,#2a2e3e);border-radius:12px;background:rgba(148,70,224,.07);padding:14px 16px;margin:0 0 16px;font-size:14px;line-height:1.6;color:var(--text,#e8e8ec)}
.acc-recap b{display:block;font-size:16px;margin-bottom:4px}
.acc-link{display:inline-block;font-size:13.5px;color:var(--violet-2,#b07cf0);margin:0 0 14px}
.acc-hash{font:12px/1.5 var(--mono,monospace);color:var(--dim,#6b6e7c);word-break:break-all;margin-top:10px}
.acc-card{border:1px solid var(--line2,#2a2e3e);border-radius:12px;padding:16px 18px;margin:0 0 12px}
.acc-card.main{border-color:rgba(148,70,224,.7);background:rgba(148,70,224,.07)}
.acc-plan{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}
.acc-plan b{font:400 24px var(--display,Jost),Inter,sans-serif}
.acc-pill{font-size:12px;font-weight:600;border-radius:999px;padding:4px 10px;color:#7FE0B0;background:rgba(76,195,138,.13);border:1px solid rgba(76,195,138,.4)}
.acc-pill.warn{color:#F5C27A;background:rgba(232,163,61,.12);border-color:rgba(232,163,61,.45)}
.acc-kv{font-size:14px;color:var(--muted,#a3a6b2);margin-top:8px;line-height:1.55}
.acc-kv strong{color:var(--text,#e8e8ec);font-weight:500}
.acc-act{display:grid;gap:10px;margin-top:4px}
.acc-act button{display:flex;flex-direction:column;align-items:flex-start;gap:2px;text-align:left;width:100%;border:1px solid var(--line2,#2a2e3e);border-radius:12px;background:var(--bg,#0a0b10);color:var(--text,#e8e8ec);padding:12px 14px;cursor:pointer;font:500 14.5px Inter,sans-serif;min-height:48px}
.acc-act button small{font-weight:400;font-size:12.5px;color:var(--muted,#a3a6b2)}
.acc-act button:hover{border-color:var(--violet,#9446e0)}
.acc-act button.up{border-color:rgba(148,70,224,.7)}
.acc-act button.bad{color:#F3C4D3}
.acc-act button.bad:hover{border-color:#b8463f}
.acc-h{font-size:13px;font-weight:600;color:var(--muted,#a3a6b2);margin:18px 0 8px;text-transform:uppercase;letter-spacing:.06em}
.acc-ev{display:grid;gap:6px;font-size:13.5px}
.acc-ev div{display:flex;justify-content:space-between;gap:12px;border-bottom:1px solid var(--line,#1f2230);padding:6px 0;color:var(--text,#e8e8ec)}
.acc-ev span{color:var(--dim,#6b6e7c);white-space:nowrap}
.acc-note{font-size:13.5px;color:#F5C27A;border:1px solid rgba(232,163,61,.4);border-radius:10px;padding:10px 12px;margin:0 0 12px;line-height:1.5}
.acc-box textarea{width:100%;min-height:80px;background:var(--bg,#0a0b10);border:1px solid var(--line2,#2a2e3e);border-radius:10px;color:var(--text,#e8e8ec);font:14px Inter,sans-serif;padding:10px 12px;resize:vertical}
.acc-foot{margin-top:20px;padding-top:12px;border-top:1px solid var(--line,#1f2230);display:grid;gap:10px;justify-items:start}
.acc-foot button{background:none;border:0;padding:0;color:var(--muted,#a3a6b2);text-decoration:underline;text-underline-offset:3px;font:13.5px Inter,sans-serif;cursor:pointer;text-align:left}
.acc-foot button:hover{color:var(--text,#e8e8ec)}
.acc-foot small{color:var(--dim,#6b6e7c);font-size:12.5px;margin-left:6px;text-decoration:none}
.acc-box input.acc-in{width:100%;min-height:44px;background:var(--bg,#0a0b10);border:1px solid var(--line2,#2a2e3e);border-radius:10px;color:var(--text,#e8e8ec);font:14.5px Inter,sans-serif;padding:10px 12px;margin:0 0 12px}
.acc-cgv{max-height:260px;overflow:auto;border:1px solid var(--line2,#2a2e3e);border-radius:12px;background:var(--bg,#0a0b10);padding:14px 16px;margin:0 0 8px;font-size:13px;line-height:1.6;color:var(--muted,#a3a6b2);overscroll-behavior:contain}
.acc-cgv h1{font:400 18px var(--display,Jost),Inter,sans-serif;color:var(--text,#e8e8ec);margin:0 0 4px}
.acc-cgv h2{font:500 14px Inter,sans-serif;color:var(--text,#e8e8ec);margin:16px 0 6px}
.acc-cgv p,.acc-cgv li{margin:0 0 8px;color:var(--muted,#a3a6b2);font-size:13px}
.acc-cgv ul{margin:0 0 8px 18px}
.acc-cgv .date{font-size:12px;margin:0 0 6px;color:var(--dim,#6b6e7c);word-break:break-all}
.acc-cgv .box,.acc-cgv .form{border:1px solid var(--line,#1f2230);border-radius:8px;padding:10px 12px;margin:6px 0 10px;white-space:pre-wrap}
.acc-cgv .todo{color:#F5C27A}
.acc-cgvh{font-size:12.5px;color:#F5C27A;margin:0 0 14px}
.acc-cgvh.ok{color:#7FE0B0}
.acc-chk.off{opacity:.45;cursor:not-allowed}
.acc-box.acc-inline{position:relative;max-width:720px;max-height:none;margin:40px auto 0;text-align:left;overflow:visible;box-shadow:0 0 0 1px rgba(148,70,224,.18),0 10px 40px -16px rgba(148,70,224,.5)}
.acc-box.acc-inline h3{margin-right:0}
.acc-lbl{display:block;font-size:13px;color:var(--muted,#a3a6b2);margin:0 0 6px}
.acc-mb{display:none;align-items:center;justify-content:center;width:42px;height:42px;border-radius:10px;border:1px solid rgba(148,70,224,.85);background:none;color:var(--text,#e8e8ec);cursor:pointer;flex:none;box-shadow:0 0 0 1px rgba(148,70,224,.4),0 6px 22px -8px rgba(148,70,224,.6)}
.acc-mb svg{width:20px;height:20px}
.acc-mb.on{display:inline-flex}
.acc-dd{position:absolute;z-index:250;min-width:230px;background:var(--bg2,#0d0f15);border:1px solid rgba(148,70,224,.55);border-radius:12px;box-shadow:0 18px 50px -10px rgba(0,0,0,.7);padding:6px;display:none}
.acc-dd.open{display:block}
.acc-dd button{display:flex;align-items:center;gap:10px;width:100%;text-align:left;background:none;border:0;border-radius:8px;color:var(--text,#e8e8ec);font:500 14.5px Inter,sans-serif;padding:11px 12px;cursor:pointer}
.acc-dd button:hover{background:rgba(148,70,224,.14)}
.acc-dd button svg{width:17px;height:17px;color:var(--violet-2,#b07cf0);flex:none}
.acc-dd hr{border:0;border-top:1px solid var(--line,#1f2230);margin:4px 6px}
.links .acc-m{display:none}
@media (max-width:980px){.acc-mb.on{display:none}.links.open .acc-m.on{display:block}}
@media (max-width:560px){.acc-box{padding:24px 18px 20px}.acc-row{flex-direction:column-reverse}.acc-row .btn{width:100%;justify-content:center}}
`; document.head.appendChild(st); }

/* ---------- fenêtre ---------- */
let cur = null;
function modal() {
  if (cur) cur.close();
  const ov = E('div', 'acc-ov'), box = E('div', 'acc-box'); ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true');
  const x = E('button', 'acc-x', '×'); x.type = 'button'; x.setAttribute('aria-label', t('close'));
  const body = E('div'); box.append(x, body); ov.appendChild(box);
  const esc = e => { if (e.key === 'Escape') close(); };
  function close() { ov.remove(); document.removeEventListener('keydown', esc); if (cur && cur.ov === ov) cur = null; }
  x.addEventListener('click', close); ov.addEventListener('click', e => { if (e.target === ov) close(); });
  document.addEventListener('keydown', esc); document.body.appendChild(ov);
  cur = {ov, body, close};
  return cur;
}
const btn = (label, cls, fn) => { const b = E('button', 'btn' + (cls ? ' ' + cls : ''), label); b.type = 'button'; if (fn) b.addEventListener('click', fn); return b; };
const msg = (host, txt, err) => { let m = host.querySelector('.acc-msg'); if (!m) { m = E('div', 'acc-msg'); host.appendChild(m); } m.textContent = txt; m.classList.toggle('err', !!err); };

/* simple confirmation : pour ce qui n'engage à rien (ex. aller vers les offres pour passer à Elite) */
function confirm1(title, text, run) {
  const m = modal();
  m.body.appendChild(E('h3', '', title));
  m.body.appendChild(E('p', '', text));
  const row = E('div', 'acc-row'), go = btn(t('cont'), 'primary');
  go.addEventListener('click', async () => { go.disabled = true; try { await run(); } catch (e) { go.disabled = false; msg(m.body, f('fail', {m: e.message}), true); } });
  row.append(btn(t('back'), '', m.close), go); m.body.appendChild(row);
  return m;
}
/* double confirmation : étape 1 (explication), étape 2 (dernière confirmation) */
function confirm2(title, text1, text2, yesLabel, run, opts) {
  opts = opts || {};
  const m = modal();
  const step1 = () => {
    m.body.textContent = '';
    m.body.appendChild(E('h3', '', title));
    m.body.appendChild(E('p', '', text1));
    let ta = null;
    if (opts.reason) { m.body.appendChild(E('label', 'acc-lbl', t('wdReason'))); ta = E('textarea'); ta.maxLength = 2000; ta.value = opts.reasonVal || ''; m.body.appendChild(ta); }
    const row = E('div', 'acc-row');
    row.append(btn(t('back'), '', m.close), btn(t('cont'), 'primary', () => { if (ta) opts.reasonVal = ta.value; step2(); }));
    m.body.appendChild(row);
  };
  const step2 = () => {
    m.body.textContent = '';
    m.body.appendChild(E('h3', '', t('last')));
    m.body.appendChild(E('p', '', text2));
    const row = E('div', 'acc-row');
    const yes = btn(yesLabel || t('yes'), opts.danger ? 'acc-danger' : 'primary');
    yes.addEventListener('click', async () => {
      yes.disabled = true; msg(m.body, t('loading'));
      try { await run(opts.reasonVal || ''); } catch (e) { yes.disabled = false; msg(m.body, f('fail', {m: e.message}), true); }
    });
    row.append(btn(t('no'), '', step1), yes);
    m.body.appendChild(row);
  };
  step1();
  return m;
}

/* ---------- connexion ---------- */
const GICON = '<svg viewBox="0 0 48 48" width="18" height="18"><path fill="#FFC107" d="M43.6 20.1H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.6-.4-3.9z"/><path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.1H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.6-.4-3.9z"/></svg>';
function login(ctxPlan) {
  const m = modal();
  m.body.appendChild(E('h3', '', t('loginT')));
  m.body.appendChild(E('p', '', ctxPlan === 'locked' ? t('loginLock') : ctxPlan === 'trial' ? t('loginTrial') : ctxPlan ? f('loginSub', {p: PLAN_NAME[ctxPlan] || ctxPlan}) : t('loginP')));
  const g = E('div', 'acc-g'), b = E('button', 'gbtn'); b.type = 'button'; b.innerHTML = GICON; b.appendChild(E('span', '', t('google')));
  b.addEventListener('click', () => {
    if (!window.PleromaAuth) { msg(m.body, t('loginErr'), true); return; }
    msg(m.body, t('redirect'));
    try {
      window.PleromaAuth.signIn(b);
      /* après la connexion Google : retour sur les offres si la personne voulait souscrire, sinon espace membre */
      if (ctxPlan) { sessionStorage.removeItem('pleroma-go-vip'); sessionStorage.setItem('pleroma-after', 'offres'); }
    } catch (e) { msg(m.body, t('loginErr'), true); }
  });
  g.appendChild(b); m.body.appendChild(g);
  const s = E('small', 'acc-small'); s.innerHTML = t('legal'); m.body.appendChild(s);
}
function goAfter() { try { const a = sessionStorage.getItem('pleroma-after'); if (a && token()) { sessionStorage.removeItem('pleroma-after'); if (location.hash !== '#' + a) location.hash = a; } } catch (e) {} }
goAfter();
/* contenu verrouillé de l'espace membre : pas connecté → connexion d'abord, puis les offres ; connecté → les offres directement */
document.addEventListener('click', e => {
  if (token()) return;
  const a = e.target && e.target.closest ? e.target.closest('a[href="#offres"]') : null;
  if (!a || !a.closest('#p-vip')) return;
  e.preventDefault(); e.stopPropagation(); login('locked');
}, true);

/* ---------- menu du compte ---------- */
const authBtn = document.getElementById('authBtn');
const ICO = {
  menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
  member: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3Z"/></svg>',
  sub: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10h18M7 15h4"/></svg>',
  out: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3M10 16l-4-4 4-4M6 12h10"/></svg>'
};
let mb = null, dd = null, mItems = [];
function goMember() { closeDD(); if (authBtn) authBtn.click(); else location.hash = 'vip'; }
async function doLogout() { closeDD(); if (window.PleromaAuth) await window.PleromaAuth.signOut(); syncMenu(); }
function closeDD() { if (dd) dd.classList.remove('open'); if (mb) mb.setAttribute('aria-expanded', 'false'); }
function buildMenu() {
  if (!authBtn || mb) return;
  mb = E('button', 'acc-mb'); mb.type = 'button'; mb.innerHTML = ICO.menu; mb.setAttribute('aria-haspopup', 'true'); mb.setAttribute('aria-expanded', 'false');
  authBtn.after(mb);
  dd = E('div', 'acc-dd'); dd.setAttribute('role', 'menu'); document.body.appendChild(dd);
  mb.addEventListener('click', e => {
    e.stopPropagation();
    if (dd.classList.contains('open')) { closeDD(); return; }
    drawDD(); const r = mb.getBoundingClientRect();
    dd.style.top = (window.scrollY + r.bottom + 8) + 'px'; dd.style.left = Math.max(10, window.scrollX + r.right - 240) + 'px';
    dd.classList.add('open'); mb.setAttribute('aria-expanded', 'true');
  });
  document.addEventListener('click', e => { if (dd.classList.contains('open') && !dd.contains(e.target)) closeDD(); });
  window.addEventListener('resize', closeDD); window.addEventListener('hashchange', closeDD);
  /* téléphone : les mêmes entrées dans le menu principal */
  const links = document.getElementById('links');
  if (links) [['sub', openSub], ['out', doLogout]].forEach(([k, fn]) => {
    const a = E('a', 'acc-m'); a.href = '#'; a.addEventListener('click', e => { e.preventDefault(); links.classList.remove('open'); fn(); });
    a.dataset.k = k; links.appendChild(a); mItems.push(a);
  });
}
function drawDD() {
  dd.textContent = '';
  const it = (ico, lbl, fn) => { const b = E('button'); b.type = 'button'; b.setAttribute('role', 'menuitem'); b.innerHTML = ICO[ico]; b.appendChild(E('span', '', lbl)); b.addEventListener('click', fn); dd.appendChild(b); };
  it('member', t('member'), goMember);
  it('sub', t('subscription'), () => { closeDD(); openSub(); });
  dd.appendChild(E('hr'));
  it('out', t('logout'), doLogout);
}
function syncMenu() {
  goAfter();
  buildMenu(); if (!mb) return;
  const on = !!token();
  mb.classList.toggle('on', on); mb.setAttribute('aria-label', t('menu'));
  mItems.forEach(a => { a.classList.toggle('on', on); a.textContent = a.dataset.k === 'sub' ? t('subscription') : t('logout'); });
  if (!on) closeDD();
}
if (authBtn && window.MutationObserver) new MutationObserver(syncMenu).observe(authBtn, {childList: true});
document.querySelectorAll('.lang button').forEach(b => b.addEventListener('click', () => setTimeout(syncMenu, 0)));
syncMenu();

/* ---------- panneau « Mon abonnement » ---------- */
let manageOpen = false;
async function openSub() {
  if (!token()) { login(); return; }
  const m = modal();
  m.body.appendChild(E('h3', '', t('subT')));
  msg(m.body, t('loading'));
  let a, ev, cs;
  try {
    [a, ev, cs] = await Promise.all([
      rpc('my_account'),
      api('subscription_events?select=type,created_at,detail&order=created_at.desc&limit=25').catch(() => []),
      api('consents?select=seq,kind,plan,price,created_at,hash&order=created_at.desc&limit=5').catch(() => [])
    ]);
  } catch (e) {
    m.body.textContent = ''; m.body.appendChild(E('h3', '', t('subT'))); msg(m.body, t('err'), true);
    const row = E('div', 'acc-row'); row.appendChild(btn(t('retry'), 'primary', openSub)); m.body.appendChild(row); return;
  }
  drawSub(m, a || {}, ev || [], cs || []);
}
function drawSub(m, a, ev, cs) {
  m.body.textContent = '';
  m.body.appendChild(E('h3', '', t('subT')));
  const plan = a.plan;
  const card = E('div', 'acc-card' + (plan ? ' main' : '')); m.body.appendChild(card);
  if (!plan && a.trial) {
    card.className = 'acc-card main';
    const p = E('div', 'acc-plan'); p.append(E('b', '', t('trialT')), E('span', 'acc-pill', t('trialPill'))); card.appendChild(p);
    card.appendChild(E('div', 'acc-kv', f('trialP', {d: fdt(a.trial.ends_at)})));
    const row = E('div', 'acc-row'); row.appendChild(btn(t('seeOffers'), 'primary', () => { m.close(); location.hash = 'offres'; })); m.body.appendChild(row);
  } else if (!plan) {
    card.appendChild(E('b', '', t('none'))); card.querySelector('b').style.fontSize = '17px';
    card.appendChild(E('div', 'acc-kv', t('noneP')));
    if (a.withdrawal) card.appendChild(wdLine(a.withdrawal));
    const row = E('div', 'acc-row'); row.appendChild(btn(t('seeOffers'), 'primary', () => { m.close(); location.hash = 'offres'; })); m.body.appendChild(row);
  } else if (plan === 'private') {
    const p = E('div', 'acc-plan'); p.append(E('b', '', t('priv')), E('span', 'acc-pill', t('stActive'))); card.appendChild(p);
    card.appendChild(E('div', 'acc-kv', t('privP')));
  } else {
    const st = a.cancel_at_period_end ? ['warn', t('stCancel')] : a.pending_plan ? ['warn', t('stChange')] : ['', t('stActive')];
    const p = E('div', 'acc-plan'); p.append(E('b', '', planLabel(plan, a.tools)), E('span', 'acc-pill ' + st[0], st[1])); card.appendChild(p);
    const kv = E('div', 'acc-kv');
    kv.textContent = f('perMonth', {v: money(a.price != null ? a.price : combo(plan, a.tools, a.promo_pct, a.promo_tools))}) + (a.started_at ? ' · ' + f('since', {d: fd(a.started_at)}) : '');
    card.appendChild(kv);
    if (a.stripe) card.appendChild(E('div', 'acc-kv', t('lockS')));
    if (a.pay_problem) m.body.insertBefore(E('div', 'acc-note', t('payProb')), card);
    if (a.withdrawal) card.appendChild(wdLine(a.withdrawal));
    const row = E('div', 'acc-row'); const mg = btn(manageOpen ? t('hide') : t('manage'), manageOpen ? '' : 'primary', () => { manageOpen = !manageOpen; drawSub(m, a, ev, cs); }); row.appendChild(mg); card.appendChild(row);
    if (manageOpen) {
      const box = E('div', 'acc-card'); m.body.appendChild(box);
      const info = E('div', 'acc-kv');
      if (a.cancel_at_period_end) info.textContent = f('endOn', {d: fd(a.paid_until)});
      else if (a.pending_plan) { const nt = a.pending_plan === 'elite' ? TOOLS : sortT(a.pending_tools), kp = (a.promo_tools || []).filter(k => nt.includes(k)); info.textContent = f('changeOn', {d: fd(a.paid_until), n: planLabel(a.pending_plan, nt), v: money(combo(a.pending_plan, nt, kp.length ? a.promo_pct : null, kp))}); }
      else { info.appendChild(E('strong', '', t('next') + ' : ')); info.appendChild(document.createTextNode(f('nextV', {d: fd(a.paid_until), v: money(combo(plan, plan === 'elite' ? TOOLS : a.tools, a.promo_pct, a.promo_tools))}))); }
      box.appendChild(info);
      const act = E('div', 'acc-act'); act.style.marginTop = '14px'; box.appendChild(act);
      const ab = (title, sub, cls, fn) => { const b = E('button', cls || ''); b.type = 'button'; b.appendChild(document.createTextNode(title)); if (sub) b.appendChild(E('small', '', sub)); b.addEventListener('click', fn); act.appendChild(b); };
      const after = async r => { await pay(r); const na = await rpc('my_account'); manageOpen = true; openSubWith(na); };
      if (!a.cancel_at_period_end) {
        if (!a.pending_plan && a.stripe) ab(t('chT'), t('chP'), 'up', () => changePick(a));
        if (a.pending_plan) ab(t('undoT'), '', '', async () => { try { await after('undo_change'); } catch (e) { alertMsg(e); } });
        ab(t('cancelT'), t('cancelP'), 'bad', () => confirm2(t('cancelT'), f('cancelC1', {p: planLabel(plan, a.tools), d: fd(a.paid_until)}), f('cancelC2', {p: planLabel(plan, a.tools)}), t('cancelYes'), () => after('cancel'), {danger: true}));
      } else {
        ab(t('reactT'), '', 'up', async () => { try { await after('reactivate'); } catch (e) { alertMsg(e); } });
      }
      if (a.has_billing) ab(t('billT'), t('billP'), '', async () => { try { const r = await pay('portal'); location.href = r.url; } catch (e) { alertMsg(e); } });
    }
  }
  /* bas du panneau : rétractation (pendant les 14 jours, libellé imposé par la loi) et suppression du compte */
  const foot = E('div', 'acc-foot'); m.body.appendChild(foot);
  if (a.can_withdraw && plan) { const b = E('button'); b.type = 'button'; b.appendChild(document.createTextNode(t('wdT'))); b.appendChild(E('small', '', f('wdP', {d: fdLast(a.withdraw_until)}))); b.addEventListener('click', () => wdFlow(a)); foot.appendChild(b); }
  const del = E('button', '', t('delT')); del.type = 'button'; del.addEventListener('click', () => delFlow(a)); foot.appendChild(del);
}
function wdLine(w) {
  const d = E('div', 'acc-kv', f('wdSent', {r: w.ref, d: fd(w.requested_at)}) + ' : ' + (t('wdSt')[w.status] || w.status));
  if (w.note) d.appendChild(E('div', '', f('wdNote', {m: w.note})));
  return d;
}
/* rétractation : nom, contrat concerné, adresse de l'accusé, motif facultatif, puis « Confirmer la rétractation » */
function wdFlow(a) {
  const m = modal(), tk = token(), md = (tk && tk.user && tk.user.user_metadata) || {};
  let name = md.full_name || md.name || '', reason = '';
  const step1 = () => {
    m.body.textContent = '';
    m.body.appendChild(E('h3', '', t('wdT')));
    m.body.appendChild(E('p', '', t('wdC1')));
    m.body.appendChild(E('label', 'acc-lbl', t('wdName'))); const ni = E('input', 'acc-in'); ni.value = name; ni.maxLength = 120; ni.autocomplete = 'name'; m.body.appendChild(ni);
    m.body.appendChild(E('p', '', f('wdContract', {p: planLabel(a.plan, a.tools), d: fd(a.started_at)}) + ' ' + f('wdAck', {e: a.email || ''})));
    m.body.appendChild(E('label', 'acc-lbl', t('wdReason'))); const ta = E('textarea'); ta.maxLength = 2000; ta.value = reason; m.body.appendChild(ta);
    const row = E('div', 'acc-row');
    row.append(btn(t('back'), '', m.close), btn(t('cont'), 'primary', () => { name = ni.value.trim(); reason = ta.value.trim(); if (!name) { ni.focus(); return; } step2(); }));
    m.body.appendChild(row);
  };
  const step2 = () => {
    m.body.textContent = '';
    m.body.appendChild(E('h3', '', t('last')));
    m.body.appendChild(E('p', '', f('wdC2', {p: planLabel(a.plan, a.tools)})));
    const row = E('div', 'acc-row'), yes = btn(t('wdYes'), 'acc-danger');
    yes.addEventListener('click', async () => {
      yes.disabled = true; msg(m.body, t('loading'));
      try {
        const r = await rpc('request_withdrawal', {p_reason: 'Nom : ' + name + (reason ? '\nMotif : ' + reason : '')});
        m.body.textContent = ''; m.body.appendChild(E('h3', '', t('wdT'))); m.body.appendChild(E('p', '', f('wdDone', {r: r.ref})));
        const r2 = E('div', 'acc-row'); r2.appendChild(btn(t('close'), 'primary', () => { m.close(); openSub(); })); m.body.appendChild(r2);
      } catch (e) { yes.disabled = false; msg(m.body, f('fail', {m: e.message}), true); }
    });
    row.append(btn(t('no'), '', step1), yes); m.body.appendChild(row);
  };
  step1();
}
/* suppression du compte : refusée tant qu'un abonnement payé est en cours */
function delFlow(a) {
  if (a.plan && a.plan !== 'private') {
    const m = modal(); m.body.appendChild(E('h3', '', t('delT'))); m.body.appendChild(E('p', '', f('delBlocked', {p: planLabel(a.plan, a.tools), d: fd(a.paid_until)})));
    const row = E('div', 'acc-row'); row.appendChild(btn(t('close'), 'primary', m.close)); m.body.appendChild(row); return;
  }
  confirm2(t('delT'), t('delC1') + (a.plan === 'private' ? t('delPriv') : ''), t('delC2'), t('delYes'), async () => {
    await rpc('delete_my_account');
    try { if (window.PleromaAuth) await window.PleromaAuth.signOut(); } catch (e) {}
    try { localStorage.removeItem(TOKEN_KEY); } catch (e) {}
    const mm = modal(); mm.body.appendChild(E('h3', '', t('delT'))); mm.body.appendChild(E('p', '', t('delDone')));
    const row = E('div', 'acc-row'); row.appendChild(btn(t('close'), 'primary', () => { mm.close(); location.hash = ''; location.reload(); })); mm.body.appendChild(row);
  }, {danger: true});
}
function alertMsg(e) { if (cur) msg(cur.body, f('fail', {m: e.message}), true); }
async function openSubWith(a) {
  const m = modal(); let ev = [], cs = [];
  try { [ev, cs] = await Promise.all([api('subscription_events?select=type,created_at,detail&order=created_at.desc&limit=25'), api('consents?select=seq,kind,plan,price,created_at,hash&order=created_at.desc&limit=5')]); } catch (e) {}
  drawSub(m, a, ev, cs);
}

/* ---------- souscription depuis la page Offres ---------- */
/* sel : {tools: [...], promo: 'CODE', pct: 20, promoTools: [...]} (offre Custom) */
async function subscribe(planId, sel) {
  const key = String(planId || '').toLowerCase();
  if (!['custom', 'elite'].includes(key)) return;
  sel = sel || {};
  const tools = key === 'elite' ? TOOLS : sortT(sel.tools);
  if (key === 'custom' && !tools.length) return;
  if (!token()) { login(key); return; }
  let a = null; try { a = await rpc('my_account'); } catch (e) {}
  const plan = a && a.plan;
  const info = (txt, withManage) => { const m = modal(); m.body.appendChild(E('h3', '', planLabel(key, tools))); m.body.appendChild(E('p', '', txt)); const row = E('div', 'acc-row'); row.appendChild(btn(t('close'), '', m.close)); if (withManage) row.appendChild(btn(t('manageBtn'), 'primary', () => { manageOpen = true; openSub(); })); m.body.appendChild(row); };
  if (plan === 'private') return info(t('alreadyPriv'));
  if (plan && a.active) {
    const cur = plan === 'elite' ? TOOLS : sortT(a.tools);
    if (plan === key && cur.join() === tools.join()) return info(f('already', {p: planLabel(key, tools)}), true);
    /* déjà abonné : le changement s'applique à la prochaine échéance (sans code promo) */
    if (!a.stripe) return info(t('already').replace('{p}', planLabel(plan, a.tools)), true);
    return changeTo(key, a, tools).catch(e => info(f('fail', {m: e.message})));
  }
  consentFlow(key, 'subscription', a, {tools, promo: sel.promo || null, pct: sel.pct || null, promoTools: sortT(sel.promoTools).filter(k => tools.includes(k)).slice(0, 3)});
}
/* ajout d'outil ou passage à Elite : immédiat, différence au prorata (montant demandé à Stripe avant l'acceptation) */
/* vrai s'il y a quelque chose à AJOUTER (outil en plus ou Elite) : cette partie est immédiate ; un retrait éventuel attend l'échéance */
const isUp = (a, plan, tl) => a.plan !== 'elite' && (plan === 'elite' || tl.some(k => !sortT(a.tools).includes(k)));
const pvCache = {};
function previewFor(plan, tl) {
  const k = plan + ':' + tl.join(','), c = pvCache[k];
  if (c && Date.now() - c.at < 10 * 60 * 1000) return c.p;
  const p = pay('preview', {plan, tools: tl}).catch(e => { delete pvCache[k]; throw e; });
  pvCache[k] = {at: Date.now(), p}; return p;
}
async function changeTo(key, a, tl) {
  if (!isUp(a, key, tl)) return consentFlow(key, 'change', a, {tools: tl});
  const pv = await previewFor(key, tl);
  consentFlow(key, 'change', a, {tools: tl, pv: pv && pv.upgrade ? pv : null});
}
/* changement de formule depuis « Abonnement » : Elite ou Custom, outils à cocher */
function changePick(a) {
  const m = modal(), n = TOOL_N[L() === 'en' ? 'en' : 'fr'];
  let plan = a.plan === 'elite' ? 'elite' : 'custom', sel = new Set(a.plan === 'elite' ? [] : sortT(a.tools));
  const draw = () => {
    m.body.textContent = '';
    m.body.appendChild(E('h3', '', t('chT')));
    m.body.appendChild(E('p', '', f('chPick', {d: fd(a.paid_until)})));
    const opt = (k, txt) => { const l = E('label', 'acc-chk'), c = E('input'); c.type = 'radio'; c.name = 'chp'; c.checked = plan === k; c.addEventListener('change', () => { plan = k; draw(); }); l.append(c, E('span', '', txt)); m.body.appendChild(l); };
    opt('elite', t('chElite') + ' · ' + f('perMonth', {v: ELITE_P}));
    opt('custom', t('chCustom'));
    if (plan === 'custom') TOOLS.forEach(k => { const l = E('label', 'acc-chk'), c = E('input'); c.type = 'checkbox'; c.checked = sel.has(k); l.style.marginLeft = '26px';
      c.addEventListener('change', () => { c.checked ? sel.add(k) : sel.delete(k); draw(); }); l.append(c, E('span', '', n[k] + ' · ' + f('perMonth', {v: TOOL_P[k]}))); m.body.appendChild(l); });
    const tl = plan === 'elite' ? TOOLS : sortT([...sel]), kp = plan === 'custom' ? (a.promo_tools || []).filter(k => tl.includes(k)) : [];
    if (plan === 'custom' && a.promo_pct && (a.promo_tools || []).length) m.body.appendChild(E('div', 'acc-kv', f('chKeep', {p: a.promo_pct})));
    const same = plan === a.plan && (plan === 'elite' || sortT(a.tools).join() === tl.join());
    const rc = E('div', 'acc-recap'); rc.appendChild(E('b', '', t('chNew') + ' : ' + (tl.length ? f('perMonth', {v: money(combo(plan, tl, kp.length ? a.promo_pct : null, kp))}) : '—'))); m.body.appendChild(rc);
    if (tl.length && !same) {
      const up = isUp(a, plan, tl), nv = money(combo(plan, tl, kp.length ? a.promo_pct : null, kp)), ln = E('div', 'acc-kv', up ? t('chCalc') : f('chLater', {d: fd(a.paid_until)})); m.body.appendChild(ln);
      if (up) { const me = draw.n = (draw.n || 0) + 1; previewFor(plan, tl).then(pv => { if (draw.n === me && pv && pv.upgrade) ln.textContent = f(pv.later ? 'chMixP' : 'chNowP', {x: money(pv.now), d: fd(pv.until), v: nv}); }).catch(e => { if (draw.n === me) ln.textContent = f('fail', {m: e.message}); }); }
    }
    const go = btn(t('cont'), 'primary', async () => { if (!tl.length) return msg(m.body, t('chNone'), true); if (same) return msg(m.body, t('chSame'), true);
      go.disabled = true; try { const pv = isUp(a, plan, tl) ? await previewFor(plan, tl) : null; m.close(); consentFlow(plan, 'change', a, {tools: tl, pv: pv && pv.upgrade ? pv : null}); } catch (e) { go.disabled = false; msg(m.body, f('fail', {m: e.message}), true); } });
    const row = E('div', 'acc-row'); row.append(btn(t('back'), '', m.close), go); m.body.appendChild(row);
  };
  draw();
}
/* texte des CGV, repris de la page cgv.html (même texte que la version enregistrée) */
let cgvP = null;
function loadCgv() {
  cgvP = cgvP || fetch('cgv.html', {cache: 'no-cache'}).then(r => { if (!r.ok) throw 0; return r.text(); }).then(h => {
    const d = new DOMParser().parseFromString(h, 'text/html'), root = d.getElementById('cgv');
    if (!root) throw 0;
    root.querySelectorAll('script,style,iframe').forEach(x => x.remove());
    root.querySelectorAll('[style]').forEach(x => x.removeAttribute('style'));
    return root;
  }).catch(e => { cgvP = null; throw e; });
  return cgvP.then(root => Array.from(root.cloneNode(true).childNodes).map(n => document.importNode(n, true)));
}
function consentFlow(key, kind, a, sel) {
  sel = sel || {};
  const m = modal();
  const tools = key === 'elite' ? TOOLS : sortT(sel.tools), n = TOOL_N[L() === 'en' ? 'en' : 'fr'];
  /* réduction : code saisi à la souscription, ou réduction déjà obtenue conservée sur les outils gardés */
  const pt = kind === 'change' ? (key === 'custom' ? (a && a.promo_tools || []).filter(k => tools.includes(k)) : []) : (sel.pct ? sortT(sel.promoTools) : []);
  const pct = pt.length ? (kind === 'change' ? a.promo_pct : sel.pct) : null;
  const vNum = combo(key, tools, pct, pt), v = money(vNum), name = planLabel(key, tools);
  const r0 = pct ? f('promoR', {x: pct, t: pt.map(k => n[k]).join(', ')}) : '';
  const pv = sel.pv || null;   /* changement immédiat : montant au prorata prélevé aujourd'hui */
  const recap = f(kind === 'change' ? (pv ? (pv.later ? 'recapMix' : 'recapUp') : 'recapCh') : 'recap', {p: name, v, r: r0, d: pv ? fd(pv.until) : a && a.paid_until ? fd(a.paid_until) : '…', x: pv ? money(pv.now) : ''});
  const items = [['cgv', f('c_cgv', {v: CGV_VERSION})], ['risk', t('c_risk')], ['exec', t('c_exec')], ['perso', t('c_perso')], ['mark', t('c_mark')]];
  const state = {cgv: false, risk: false, exec: false, perso: false, mark: false, read: false};
  const stepA = () => {
    m.body.textContent = '';
    m.body.appendChild(E('h3', '', kind === 'change' ? t('chT') : f('subT2', {p: name})));
    const rc = E('div', 'acc-recap'); rc.append(E('b', '', name + ' · ' + f('perMonth', {v})), document.createTextNode(recap)); m.body.appendChild(rc);
    /* les CGV dans un cadre : la case des CGV ne se débloque qu'une fois le texte lu jusqu'en bas */
    const box = E('div', 'acc-cgv', t('cgvLoad')); box.tabIndex = 0; m.body.appendChild(box);
    const hint = E('div', 'acc-cgvh', t('cgvScroll')); m.body.appendChild(hint);
    const go = btn(t('cont'), 'primary');
    const upd = () => { go.disabled = !(state.cgv && state.risk && state.exec && state.perso && state.mark); };
    let cgvBox = null;
    const setRead = () => { state.read = true; hint.textContent = t('cgvRead'); hint.classList.add('ok'); if (cgvBox) { cgvBox.disabled = false; cgvBox.parentNode.classList.remove('off'); } };
    const check = () => { if (!state.read && box.dataset.ok && box.scrollTop + box.clientHeight >= box.scrollHeight - 12) setRead(); };
    box.addEventListener('scroll', check, {passive: true});
    loadCgv().then(nodes => { box.textContent = ''; nodes.forEach(n => box.appendChild(n)); box.dataset.ok = '1'; if (state.read) { setRead(); } else check(); })
      .catch(() => { box.textContent = t('cgvErr'); });
    items.forEach(([k, txt]) => {
      const l = E('label', 'acc-chk'), c = E('input'); c.type = 'checkbox'; c.checked = state[k];
      if (k === 'cgv') { cgvBox = c; if (!state.read) { c.disabled = true; l.classList.add('off'); } }
      c.addEventListener('change', () => { state[k] = c.checked; upd(); });
      l.append(c, E('span', '', txt)); m.body.appendChild(l);
    });
    const row = E('div', 'acc-row'); row.append(btn(t('back'), '', m.close), go); m.body.appendChild(row);
    go.addEventListener('click', () => { if (go.disabled) { msg(m.body, t('checkAll'), true); return; } stepB(); });
    upd();
  };
  const stepB = () => {
    m.body.textContent = '';
    m.body.appendChild(E('h3', '', t('verify')));
    const rc = E('div', 'acc-recap'); rc.append(E('b', '', name + ' · ' + f('perMonth', {v})), document.createTextNode(recap)); m.body.appendChild(rc);
    items.forEach(([, txt]) => m.body.appendChild(E('p', '', '✓ ' + txt)));
    const order = btn(kind === 'change' ? (pv && pv.now >= 0.5 ? f('chPay', {x: money(pv.now)}) : t('chOrder')) : t('order'), 'primary');
    const row = E('div', 'acc-row'); row.append(btn(t('edit'), '', stepA), order); m.body.appendChild(row);
    order.addEventListener('click', async () => {
      order.disabled = true; msg(m.body, t('loading'));
      try {
        /* preuve : textes exacts affichés, cases cochées, récapitulatif ; le serveur ajoute date, heure, IP, navigateur et l'empreinte */
        const r = await rpc('record_consent2', {p_kind: kind, p_plan: key, p_tools: key === 'custom' ? tools : null, p_promo: kind === 'subscription' && pct ? sel.promo : null, p_promo_tools: kind === 'subscription' && pct ? pt : null,
          p_items: items.map(([k, txt]) => (k === 'cgv' ? {key: k, label: txt, checked: true, read_to_end: true, shown_in: 'cadre défilant sur la page'} : {key: k, label: txt, checked: true})), p_summary: recap + ' [' + L() + ']'});
        /* le prix est recalculé par la base : s'il diffère de l'affichage, on ne va pas plus loin */
        if (Math.abs(Number(r.price) - vNum) > 0.011) { order.disabled = false; return msg(m.body, f('priceChanged', {v: money(r.price)}), true); }
        if (kind === 'change') {
          const u = await pay('change', pv ? {consent_id: r.id, pd: pv.pd, expect: pv.now} : {consent_id: r.id});
          /* ajout : le client paie lui-même la différence sur la page Stripe, puis revient ici */
          if (u && u.url) { try { sessionStorage.setItem('pleroma-up', JSON.stringify({plan: key === 'elite' ? 'elite' : 'custom', tools: key === 'elite' ? [] : sortT([...new Set([...(a.plan === 'custom' ? a.tools || [] : []), ...tools])]), later: !!pv.later})); } catch (e) {} msg(m.body, t('loading')); location.href = u.url; return; }
          const na = await rpc('my_account').catch(() => null);
          return stepC(r, u, na);
        }
        msg(m.body, f('toPay', {n: r.seq}));
        const c = await pay('checkout', {consent_id: r.id});
        location.href = c.url;
      } catch (e) { order.disabled = false; msg(m.body, f('fail', {m: e.message}), true); }
    });
  };
  /* changement enregistré : il s'appliquera à la prochaine échéance */
  const stepC = (r, u, na) => {
    m.body.textContent = '';
    m.body.appendChild(E('h3', '', t('chT')));
    m.body.appendChild(E('p', '', u && u.now ? f(u.later ? 'chDoneMix' : 'chDoneNow', {n: name, x: money(u.paid), v: money(u.next_price), d: fd(u.until)}) : f('chDone', {d: fd(u && u.from || (a && a.paid_until)), n: name, v: money(u && u.next_price != null ? u.next_price : vNum)})));
    m.body.appendChild(E('div', 'acc-hash', f('proof', {h: r.hash})));
    const row = E('div', 'acc-row'); row.appendChild(btn(t('close'), 'primary', () => { m.close(); if (na) { manageOpen = true; openSubWith(na); } })); m.body.appendChild(row);
  };
  stepA();
}
window.openNotify = subscribe;

/* lien vers les CGV dans le pied de page */
document.querySelectorAll('footer .flinks').forEach(fl => {
  if (!fl.querySelector('a[href="cgv.html"]')) { const a = E('a', '', 'CGV'); a.href = 'cgv.html'; fl.appendChild(a); }
  if (!fl.querySelector('a[href="mentions-legales.html"]')) { const a = E('a', '', L() === 'en' ? 'Legal notice' : 'Mentions légales'); a.href = 'mentions-legales.html'; fl.appendChild(a); }
});
document.querySelectorAll('.lang button').forEach(b => b.addEventListener('click', () => setTimeout(() => {
  document.querySelectorAll('footer .flinks a[href="mentions-legales.html"]').forEach(x => { x.textContent = L() === 'en' ? 'Legal notice' : 'Mentions légales'; });
  placeInline(true);
}, 0)));

/* ---------- « Mon abonnement » aussi dans l'espace membre, sous les 4 espaces ---------- */
let inl = {data: null, at: 0, uid: null, busy: false};
async function fetchInline() {
  if (inl.busy) return; inl.busy = true;
  try {
    const [a, ev, cs] = await Promise.all([
      rpc('my_account'),
      api('subscription_events?select=type,created_at,detail&order=created_at.desc&limit=25').catch(() => []),
      api('consents?select=seq,kind,plan,price,created_at,hash&order=created_at.desc&limit=5').catch(() => [])
    ]);
    const tk = token(); inl = {data: [a || {}, ev || [], cs || []], at: Date.now(), uid: tk && tk.user ? tk.user.id : null, busy: false};
  } catch (e) { inl.busy = false; inl.fail = Date.now(); const b = document.getElementById('mSub'); if (b) msg(b, t('err'), true); return; }
  placeInline(true);
}
function placeInline(redraw) {
  const hub = document.getElementById('mHub'); if (!hub) return;
  let box = document.getElementById('mSub');
  const tk = token();
  if (!tk) { if (box) box.remove(); return; }
  const uid = tk.user ? tk.user.id : null;
  if (inl.uid !== uid) inl.data = null;
  if (!box) { box = E('div', 'acc-box acc-inline'); box.id = 'mSub'; hub.appendChild(box); redraw = true; }
  if (!inl.data) { if (!box.childNodes.length) { box.appendChild(E('h3', '', t('subT'))); msg(box, t('loading')); } if (!inl.fail || Date.now() - inl.fail > 30000) fetchInline(); else msg(box, t('err'), true); return; }
  if (redraw) drawSub({body: box, close: () => {}, ov: null}, inl.data[0], inl.data[1], inl.data[2]);
  if (Date.now() - inl.at > 60000) fetchInline();
}
{
  const hub = document.getElementById('mHub');
  if (hub && window.MutationObserver) new MutationObserver(() => { if (!document.getElementById('mSub')) placeInline(true); }).observe(hub, {childList: true});
  window.addEventListener('pleroma-account-changed', () => { inl.at = 0; inl.data && fetchInline(); });
  if (authBtn && window.MutationObserver) new MutationObserver(() => { inl.at = 0; placeInline(false); }).observe(authBtn, {childList: true});
  placeInline(true);
}

/* ---------- retour de la page de paiement Stripe : ?paid=ok ou ?paid=cancel ---------- */
{
  const q = new URLSearchParams(location.search), st = q.get('paid');
  if (st) {
    try { history.replaceState(null, '', location.pathname + location.hash); } catch (e) {}
    const m = modal();
    if (st === 'upgrade' || (st === 'cancel' && location.hash === '#vip' && sessionStorage.getItem('pleroma-up'))) {
      let want = null; try { want = JSON.parse(sessionStorage.getItem('pleroma-up') || 'null'); sessionStorage.removeItem('pleroma-up'); } catch (e) {}
      if (st === 'cancel') { m.body.appendChild(E('h3', '', t('chT'))); m.body.appendChild(E('p', '', t('payUpCan'))); const row = E('div', 'acc-row'); row.appendChild(btn(t('close'), 'primary', m.close)); m.body.appendChild(row); }
      else {
        m.body.appendChild(E('h3', '', t('payUpT'))); msg(m.body, t('payUp'));
        let n = 0;
        const poll = async () => {
          let a = null; try { a = await rpc('my_account'); } catch (e) {}
          const ok = a && want && (want.plan === 'elite' ? a.plan === 'elite' : a.plan === 'custom' && want.tools.every(k => (a.tools || []).includes(k)));
          if (ok) {
            try { window.dispatchEvent(new Event('pleroma-account-changed')); } catch (e) {}
            m.body.textContent = ''; m.body.appendChild(E('h3', '', t('payUpT'))); m.body.appendChild(E('p', '', f('payUpDone', {p: planLabel(a.plan, a.tools)})));
            if (want.later) m.body.appendChild(E('p', '', t('payUpLater')));
            const row = E('div', 'acc-row'); row.append(btn(t('subscription'), '', () => { manageOpen = false; openSubWith(a); }), btn(t('member'), 'primary', () => { m.close(); location.hash = 'vip'; })); m.body.appendChild(row);
            return;
          }
          if (++n < 12) setTimeout(poll, 2500);
          else { msg(m.body, t('payUpWait')); const row = E('div', 'acc-row'); row.appendChild(btn(t('close'), 'primary', m.close)); m.body.appendChild(row); }
        };
        setTimeout(poll, 1200);
      }
    } else if (st === 'ok' && token()) {
      m.body.appendChild(E('h3', '', t('payOkT'))); msg(m.body, t('payOk'));
      let n = 0;
      const poll = async () => {
        let a = null; try { a = await rpc('my_account'); } catch (e) {}
        if (a && a.stripe && ['essential', 'elite', 'custom'].includes(a.plan)) {
          try { window.dispatchEvent(new Event('pleroma-account-changed')); } catch (e) {}
          m.body.textContent = ''; m.body.appendChild(E('h3', '', t('payOkT'))); m.body.appendChild(E('p', '', f('payDone', {p: planLabel(a.plan, a.tools)})));
          const row = E('div', 'acc-row'); row.append(btn(t('subscription'), '', () => { manageOpen = false; openSubWith(a); }), btn(t('member'), 'primary', () => { m.close(); location.hash = 'vip'; })); m.body.appendChild(row);
          return;
        }
        if (++n < 12) setTimeout(poll, 2500);
        else { msg(m.body, t('payWait')); const row = E('div', 'acc-row'); row.appendChild(btn(t('close'), 'primary', m.close)); m.body.appendChild(row); }
      };
      setTimeout(poll, 1200);
    } else {
      const ok = st === 'ok';
      m.body.appendChild(E('h3', '', t(ok ? 'payOkT' : 'payCanT'))); m.body.appendChild(E('p', '', t(ok ? 'payWait' : 'payCan')));
      const row = E('div', 'acc-row'); row.appendChild(btn(t('close'), 'primary', m.close)); m.body.appendChild(row);
    }
  }
}

window.PleromaAccount = {login: c => login(c), openSub, subscribe, loadCgv, cgvVersion: CGV_VERSION};
}
