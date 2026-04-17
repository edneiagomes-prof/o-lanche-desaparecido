const CACHE_NAME = 'escape-room-profissional-v1';
const URLS_TO_CACHE = [
  "./assets/cenas/turma.png",
  "./assets/fundos/abertura.png",
  "./assets/fundos/certo.png",
  "./assets/fundos/narrativa.png",
  "./assets/fundos/pista.png",
  "./assets/fundos/preto.png",
  "./assets/fundos/questao.png",
  "./assets/icons/apple-touch-icon.png",
  "./assets/icons/icon-192.png",
  "./assets/icons/icon-512.png",
  "./assets/narrativas/narrativa5.png",
  "./assets/narrativas/narrativa7.png",
  "./assets/narrativas/narrativa8.png",
  "./assets/narrativas/narrativa9.png",
  "./assets/personagens/julia-chorando-na-carteira.png",
  "./assets/personagens/julia-lanchando.png",
  "./assets/personagens/julia-triste-em-pe.png",
  "./assets/personagens/julia-vitoria-time.png",
  "./assets/suspeitos/patricia.png",
  "./assets/suspeitos/pedro.png",
  "./assets/suspeitos/thales.png",
  "./assets/suspeitos/vera.png",
  "./audio/cronometro.mp3",
  "./audio/resposta-certa.mp3",
  "./audio/resposta-errada.mp3",
  "./audio/tema.mp3",
  "./audio/tempo-esgotado.mp3",
  "index.html",
  "manifest.json",
  "script.js",
  "style.css"
];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(URLS_TO_CACHE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  event.respondWith(caches.match(event.request).then(resp => resp || fetch(event.request).then(network => {
    const copy = network.clone();
    caches.open(CACHE_NAME).then(cache => cache.put(event.request, copy)).catch(() => {});
    return network;
  }).catch(() => caches.match('index.html'))));
});
