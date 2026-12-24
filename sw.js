/* Pleroma : réception des notifications (aucune mise en cache du site) */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('push', e => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (_) { d = {body: e.data ? e.data.text() : ''}; }
  e.waitUntil(self.registration.showNotification(d.title || 'Pleroma', {
    body: d.body || '', icon: '/favicon-192.png', badge: '/favicon-192.png', tag: d.tag || undefined, renotify: !!d.tag,
    data: {url: d.url || '/#vip'}
  }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const url = new URL((e.notification.data && e.notification.data.url) || '/#vip', self.location.origin).href;
  e.waitUntil(self.clients.matchAll({type: 'window', includeUncontrolled: true}).then(list => {
    /* site déjà ouvert : on lui demande d'ouvrir la bonne page (l'iPhone ne sait pas toujours le faire depuis ici), puis on l'affiche */
    for (const c of list) { if (c.url.startsWith(self.location.origin) && 'focus' in c) { try { c.postMessage({pleroma: 'open', url}); } catch (_) {} return c.navigate(url).then(w => (w || c).focus()).catch(() => c.focus().catch(() => {})); } }
    return self.clients.openWindow(url);
  }));
});
