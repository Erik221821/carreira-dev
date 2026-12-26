// Guarda o jogo no aparelho, para abrir rápido e sem internet.
// Com internet busca sempre a versão nova; se a rede demora ou falta, usa a guardada.
const CAIXA = 'carreira-dev-v3'; const PESADOS = 'carreira-dev-linguagens-v1'; // mude o v1 se trocar algo em vendor/
const LINGUAGENS = ['vendor/python/pyodide.mjs', 'vendor/python/pyodide.asm.mjs', 'vendor/python/pyodide.asm.wasm', 'vendor/python/python_stdlib.zip', 'vendor/python/pyodide-lock.json', 'vendor/sql/sql-wasm.js', 'vendor/sql/sql-wasm.wasm'];

self.addEventListener('install', (e) => e.waitUntil((async () => {
  // a lista de arquivos sai do próprio index.html, então arquivo novo entra sozinho
  const html = await (await fetch('index.html', { cache: 'no-cache' })).text();
  const arquivos = [...html.matchAll(/(?:src|href)="((?:js|css|img)\/[^"]+|manifest\.webmanifest)"/g)].map((m) => m[1]);
  const css = await (await fetch('css/estilo.css', { cache: 'no-cache' })).text();
  const fontes = [...css.matchAll(/url\(\.\.\/(fontes\/[^)]+)\)/g)].map((m) => m[1]);
  const c = await caches.open(CAIXA);
  await c.addAll([...new Set(['./', 'index.html', 'js/motores/python.js', 'js/motores/sql.js', ...arquivos, ...fontes])].map((u) => new Request(u, { cache: 'no-cache' })));
  self.skipWaiting();
})()));
self.addEventListener('activate', (e) => e.waitUntil((async () => {
  // só mexe nas caixas deste jogo: o endereço é dividido com outros jogos
  for (const k of await caches.keys()) if (k.startsWith('carreira-dev-') && k !== CAIXA && k !== PESADOS) await caches.delete(k);
  await self.clients.claim();
})()));
self.addEventListener('message', (e) => { if (e.data === 'guardar-linguagens') e.waitUntil((async () => { const c = await caches.open(PESADOS); for (const u of LINGUAGENS) if (!(await c.match(u))) await c.add(u); })()); });

self.addEventListener('fetch', (e) => {
  const r = e.request; const u = new URL(r.url);
  if (r.method !== 'GET' || !u.href.startsWith(self.registration.scope)) return;
  if (u.pathname.includes('/vendor/')) {
    e.respondWith((async () => { const c = await caches.open(PESADOS); const g = await c.match(r); if (g) return g; const res = await fetch(r); if (res.ok) await c.put(r, res.clone()); return res; })());
    return;
  }
  e.respondWith((async () => {
    const c = await caches.open(CAIXA); const g = await c.match(r, { ignoreSearch: true });
    const rede = fetch(r.url, { cache: 'no-cache' }).then(async (res) => { if (res.ok) await c.put(r, res.clone()); return res; });
    if (!g) return rede;
    rede.catch(() => {}); e.waitUntil(rede.catch(() => {}));
    return Promise.race([rede.then((res) => (res.ok ? res : g)).catch(() => g), new Promise((ok) => setTimeout(() => ok(g), 3000))]);
  })());
});
