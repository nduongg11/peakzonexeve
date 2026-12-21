self.addEventListener('push', event => {
  let data = {};
  try { data = event.data ? event.data.json() : {}; } catch (_) {}
  const title = data.title || 'Pickleball Vân Trì';
  const options = {
    body: data.body || 'Sân đang có thông báo mới. Mời anh chị em vào PeakZone xem nhé!',
    icon: '/icons/icon-192.png',
    badge: '/icons/icon-192.png',
    data: { url: data.url || '/' },
    tag: 'peakzone-venue-notice',
    renotify: true
  };
  event.waitUntil(self.registration.showNotification(title, options));
});
self.addEventListener('notificationclick', event => {
  event.notification.close();
  const target = new URL((event.notification.data && event.notification.data.url) || '/', self.location.origin).href;
  event.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    for (const client of list) { if (client.url === target && 'focus' in client) return client.focus(); }
    return clients.openWindow ? clients.openWindow(target) : undefined;
  }));
});
