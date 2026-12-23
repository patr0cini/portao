self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("push", e => {
  let d = {};
  try { d = e.data.json(); } catch {}
  e.waitUntil(self.registration.showNotification(d.titulo || "Portão", { body: d.texto || "", icon: "icone-portao.png" }));
});
self.addEventListener("notificationclick", e => {
  e.notification.close();
  e.waitUntil((async () => {
    const js = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    const j = js.find(c => c.url.includes("/portao/admin.html"));
    return j ? j.focus() : self.clients.openWindow("admin.html");
  })());
});
