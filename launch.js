/* Application installée sur l'écran d'accueil : à chaque nouvelle ouverture, on arrive sur l'accueil.
   Retour dans l'application sans l'avoir fermée : on reste où l'on était. Ouverture depuis une notification : sa page. */
(function () {
  try {
    var app = window.navigator.standalone === true || (window.matchMedia && matchMedia('(display-mode: standalone)').matches);
    if (!app || sessionStorage.getItem('pleroma-launched')) return;
    sessionStorage.setItem('pleroma-launched', '1');
    var q = new URLSearchParams(location.search);
    if (q.has('ouvrir') || q.has('code') || q.has('error')) return;
    if (location.hash && location.hash !== '#accueil') history.replaceState(null, '', location.pathname + location.search);
  } catch (e) {}
})();
