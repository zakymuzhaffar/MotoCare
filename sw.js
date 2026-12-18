/* Service worker pembersih untuk alamat lama MotoCare.
   Menggantikan service worker lama: menghapus semua cache, lalu melepas dirinya sendiri,
   sehingga alamat lama selalu memuat halaman pindahan ke https://motopit.github.io/. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.map((k) => caches.delete(k)));
    await self.registration.unregister();
    const list = await self.clients.matchAll({ type: 'window' });
    list.forEach((c) => c.navigate(c.url));
  })());
});
