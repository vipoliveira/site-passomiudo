const CACHE = 'passo-miudo-8af549a56301'
const FILES = ["./","assets/instrument-sans-latin-ext-wght-normal-B5bTHO_g.woff2","assets/instrument-sans-latin-wght-normal-BbzFLZTg.woff2","assets/index-B9gpQTTS.css","assets/index-CxfkVYop.js","manifest.webmanifest","icon.svg","icon-192.png","icon-512.png"]

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(FILES)).then(() => self.skipWaiting()))
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('passo-miudo-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  )
})

// `ignoreVary`: há servidor que responde `Vary: Origin`, e aí o cache não casaria com o pedido do script.
const fromCache = (request) => caches.match(request, { ignoreVary: true })

// Só arquivos do próprio app. Página: rede primeiro, cache se estiver offline.
self.addEventListener('fetch', (event) => {
  const { request } = event
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return
  if (request.mode === 'navigate') {
    event.respondWith(fetch(request).catch(() => fromCache('./')))
    return
  }
  event.respondWith(fromCache(request).then((hit) => hit ?? fetch(request)))
})
