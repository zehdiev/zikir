/* Зикирь – service worker (v3).
   Всяка отворена страница се пази веднага; пълното изтегляне за офлайн тръгва от всяка страница
   (и в браузъра, и в инсталираното приложение) и продължава при всяко отваряне, докато не завърши.
   При обновяване: тегли се само променените файлове; старото офлайн копие се пази и използва,
   докато новото не стане пълно. Файлът се генерира автоматично. Версия: 8c49d6f60f */
const VERSION = 'zikir-8c49d6f60f';
const FILES = [
[
"./",
"c00345b57bb6"
],
[
"index.html",
"c00345b57bb6"
],
[
"abdest.html",
"461e87d48dbf"
],
[
"dalailalkhayrat.html",
"4fa31ba27f11"
],
[
"djevshen.html",
"274f605e4f78"
],
[
"dua_kumail.html",
"eca9dc7e1aab"
],
[
"duaibadet.html",
"15200246aa9b"
],
[
"duazikr.html",
"d771c3d43fd1"
],
[
"gradinite.html",
"3c19b067cfc0"
],
[
"hizb.html",
"711f8b444b0a"
],
[
"hizb_new.html",
"786ad8b535cd"
],
[
"irshad.html",
"1bbde68a0c32"
],
[
"istigfar.html",
"72af96a9330e"
],
[
"istigfar_group.html",
"43a31e589a74"
],
[
"lekarstva.html",
"a2f7914b50ff"
],
[
"mechsreshtumagiite.html",
"d4a166a8eb30"
],
[
"mevlid.html",
"48f596467703"
],
[
"mevlid_osm.html",
"e0ee259da63f"
],
[
"mevlid_tr.html",
"93fe66bf3cb8"
],
[
"ramazanskadua.html",
"32e29d97a37d"
],
[
"sahifa.html",
"77c83245a8b8"
],
[
"salatsalam.html",
"808d8c3e71a5"
],
[
"salevati.html",
"9af6ff72b64c"
],
[
"tainite.html",
"572116ccb041"
],
[
"fonts/files/alegreya-cyrillic-400-italic.woff2",
"f178c0c314c4"
],
[
"fonts/files/alegreya-cyrillic-400-normal.woff2",
"5bf014034414"
],
[
"fonts/files/alegreya-cyrillic-500-normal.woff2",
"84605e6123df"
],
[
"fonts/files/alegreya-cyrillic-700-normal.woff2",
"8c64bc27fede"
],
[
"fonts/files/alegreya-cyrillic-ext-400-italic.woff2",
"9027a3647042"
],
[
"fonts/files/alegreya-cyrillic-ext-400-normal.woff2",
"4b31aa121f12"
],
[
"fonts/files/alegreya-cyrillic-ext-500-normal.woff2",
"18e090a13d3b"
],
[
"fonts/files/alegreya-cyrillic-ext-700-normal.woff2",
"bf3c9aefc8aa"
],
[
"fonts/files/alegreya-latin-400-italic.woff2",
"0a668ce5fd47"
],
[
"fonts/files/alegreya-latin-400-normal.woff2",
"b6cf5bee7ec5"
],
[
"fonts/files/alegreya-latin-500-normal.woff2",
"9bbf45c59ce1"
],
[
"fonts/files/alegreya-latin-700-normal.woff2",
"e82409207504"
],
[
"fonts/files/alegreya-latin-ext-400-italic.woff2",
"10a4deeb0be7"
],
[
"fonts/files/alegreya-latin-ext-400-normal.woff2",
"f3d87ba82bd9"
],
[
"fonts/files/alegreya-latin-ext-500-normal.woff2",
"97a78b9694c6"
],
[
"fonts/files/alegreya-latin-ext-700-normal.woff2",
"0346ae0a1306"
],
[
"fonts/files/alegreya-sans-cyrillic-400-normal.woff2",
"5470920321ec"
],
[
"fonts/files/alegreya-sans-cyrillic-500-normal.woff2",
"9a5709aa9ddc"
],
[
"fonts/files/alegreya-sans-cyrillic-700-normal.woff2",
"e4babb0d302f"
],
[
"fonts/files/alegreya-sans-cyrillic-ext-400-normal.woff2",
"9624fc1c7e53"
],
[
"fonts/files/alegreya-sans-cyrillic-ext-500-normal.woff2",
"5335c5b27f68"
],
[
"fonts/files/alegreya-sans-cyrillic-ext-700-normal.woff2",
"a149c4fcdc6a"
],
[
"fonts/files/alegreya-sans-latin-400-normal.woff2",
"123cd4a1e139"
],
[
"fonts/files/alegreya-sans-latin-500-normal.woff2",
"005c64e2da1b"
],
[
"fonts/files/alegreya-sans-latin-700-normal.woff2",
"403b09118b4c"
],
[
"fonts/files/alegreya-sans-latin-ext-400-normal.woff2",
"0b02ba71b0c5"
],
[
"fonts/files/alegreya-sans-latin-ext-500-normal.woff2",
"bdb8ca23655c"
],
[
"fonts/files/alegreya-sans-latin-ext-700-normal.woff2",
"1d21b0dc841b"
],
[
"fonts/files/alegreya-sans-vietnamese-400-normal.woff2",
"786bdba4aabb"
],
[
"fonts/files/alegreya-sans-vietnamese-500-normal.woff2",
"116bf967ee16"
],
[
"fonts/files/alegreya-sans-vietnamese-700-normal.woff2",
"469f07b24f4b"
],
[
"fonts/files/alegreya-vietnamese-400-italic.woff2",
"db232ba9f052"
],
[
"fonts/files/alegreya-vietnamese-400-normal.woff2",
"38fa8c46fb0c"
],
[
"fonts/files/alegreya-vietnamese-500-normal.woff2",
"1dd7daf5a73b"
],
[
"fonts/files/alegreya-vietnamese-700-normal.woff2",
"6a2146579363"
],
[
"fonts/files/amiri-arabic-400-normal.woff2",
"2dfffa914688"
],
[
"fonts/files/amiri-arabic-700-normal.woff2",
"d4fcd1fe15ba"
],
[
"fonts/files/amiri-latin-400-normal.woff2",
"40bf01157d3e"
],
[
"fonts/files/amiri-latin-700-normal.woff2",
"a73a7c3b018c"
],
[
"fonts/files/amiri-latin-ext-400-normal.woff2",
"b53ce82485a1"
],
[
"fonts/files/amiri-latin-ext-700-normal.woff2",
"4fde6b58bbe5"
],
[
"fonts/files/aref-ruqaa-arabic-400-normal.woff2",
"3c5b344de7b9"
],
[
"fonts/files/golos-text-cyrillic-400-normal.woff2",
"9b9f7a46e4ee"
],
[
"fonts/files/golos-text-cyrillic-500-normal.woff2",
"094fc731c956"
],
[
"fonts/files/golos-text-cyrillic-600-normal.woff2",
"fe5bdb2a603d"
],
[
"fonts/files/golos-text-cyrillic-ext-400-normal.woff2",
"de267e441fa6"
],
[
"fonts/files/golos-text-cyrillic-ext-500-normal.woff2",
"832bb850bd12"
],
[
"fonts/files/golos-text-cyrillic-ext-600-normal.woff2",
"4f4a476735ed"
],
[
"fonts/files/golos-text-latin-400-normal.woff2",
"ed950a118b7c"
],
[
"fonts/files/golos-text-latin-500-normal.woff2",
"d259e6bfb345"
],
[
"fonts/files/golos-text-latin-600-normal.woff2",
"b94ff04d3f53"
],
[
"fonts/files/golos-text-latin-ext-400-normal.woff2",
"643360eef514"
],
[
"fonts/files/golos-text-latin-ext-500-normal.woff2",
"22006bf1131f"
],
[
"fonts/files/golos-text-latin-ext-600-normal.woff2",
"57bd4b348d62"
],
[
"fonts/files/literata-cyrillic-ext-opsz-italic.woff2",
"80d28ad07030"
],
[
"fonts/files/literata-cyrillic-ext-opsz-normal.woff2",
"3a5409635b55"
],
[
"fonts/files/literata-cyrillic-opsz-italic.woff2",
"bd814e05ced6"
],
[
"fonts/files/literata-cyrillic-opsz-normal.woff2",
"6fcebb598197"
],
[
"fonts/files/literata-latin-ext-opsz-italic.woff2",
"2cb7ee5aaf39"
],
[
"fonts/files/literata-latin-ext-opsz-normal.woff2",
"73bca12f92e5"
],
[
"fonts/files/literata-latin-opsz-italic.woff2",
"1f89072a63f1"
],
[
"fonts/files/literata-latin-opsz-normal.woff2",
"41df91de6947"
],
[
"fonts/files/literata-vietnamese-opsz-italic.woff2",
"13ab97ca2cb9"
],
[
"fonts/files/literata-vietnamese-opsz-normal.woff2",
"f77572849ef8"
],
[
"fonts/files/noto-serif-cyrillic-400-italic.woff2",
"bcd02199ddd4"
],
[
"fonts/files/noto-serif-cyrillic-400-normal.woff2",
"803624a42e2b"
],
[
"fonts/files/noto-serif-cyrillic-ext-400-italic.woff2",
"416c61709533"
],
[
"fonts/files/noto-serif-cyrillic-ext-400-normal.woff2",
"e4139c280be4"
],
[
"fonts/files/noto-serif-latin-400-italic.woff2",
"8684cd170b16"
],
[
"fonts/files/noto-serif-latin-400-normal.woff2",
"541afd780812"
],
[
"fonts/files/noto-serif-latin-ext-400-italic.woff2",
"4573d7f9e524"
],
[
"fonts/files/noto-serif-latin-ext-400-normal.woff2",
"320de1a017a4"
],
[
"fonts/files/noto-serif-vietnamese-400-italic.woff2",
"6957fee33450"
],
[
"fonts/files/noto-serif-vietnamese-400-normal.woff2",
"bcf1f0a80d6e"
],
[
"fonts/fonts.css",
"e3314f07a14c"
],
[
"icons/apple-touch-icon.png",
"54c3992cd0f2"
],
[
"icons/icon-192.png",
"91fb283c0954"
],
[
"icons/icon-512.png",
"35ad059a32fa"
],
[
"manifest.webmanifest",
"c4de94ca16fd"
],
[
"search.json",
"645d39fea19e"
]
];          // [path, content-hash]
const MANIFEST = '__manifest__'; // {path: hash} of what this cache holds
const MARK = '__offline_ready__';
const MO = { ignoreSearch: true, ignoreVary: true };
const HASH = Object.fromEntries(FILES);
let running = null;

const allZikir = async () => (await caches.keys()).filter(k => k.startsWith('zikir-'));
const others = async () => (await allZikir()).filter(k => k !== VERSION);
async function readMan(cache) { const r = await cache.match(MANIFEST); try { return r ? await r.json() : {}; } catch (e) { return {}; } }
async function writeMan(cache, m) { await cache.put(MANIFEST, new Response(JSON.stringify(m), { headers: { 'Content-Type': 'application/json' } })); }

/* copy files whose content did not change from older caches (local, fast – no network) */
async function reuse() {
  const cache = await caches.open(VERSION); const man = await readMan(cache);
  for (const k of await others()) {
    const oc = await caches.open(k); const om = await readMan(oc);
    for (const [f, h] of FILES) {
      if (man[f] === h) continue;
      if (om[f] === h) { const r = await oc.match(f); if (r) { await cache.put(f, r); man[f] = h; } }
    }
  }
  await writeMan(cache, man);
  return { cache, man };
}

async function download() {
  const { cache, man } = await reuse();
  const todo = FILES.filter(([f, h]) => man[f] !== h);
  let saving = Promise.resolve();
  const save = () => (saving = saving.then(() => writeMan(cache, man)));
  async function one([f, h]) {
    for (let i = 0; i < 3; i++) {
      try {
        const res = await fetch(new Request(f, { cache: 'no-cache' }));
        if (res.ok && !res.redirected) { await cache.put(f, res); man[f] = h; await save(); return; }
        if (res.status === 404) { man[f] = 'missing'; await save(); return; }   // not on the server: do not block the rest
      } catch (e) { /* offline or dropped: try again, then leave it for later */ }
      await new Promise(r => setTimeout(r, 800));
    }
  }
  const workers = Array.from({ length: 4 }, async () => { while (todo.length) await one(todo.shift()); });
  await Promise.all(workers);
  await save();
  const done = FILES.every(([f, h]) => man[f] === h || man[f] === 'missing');
  if (done) {
    await cache.put(MARK, new Response('1'));
    for (const k of await others()) await caches.delete(k);   // only now the old copy can go
  }
  return done;
}
function start() { if (!running) running = download().finally(() => { running = null; }); return running; }

/* an unfinished update continues whenever a page is opened (only for apps that had an offline copy) */
async function resume() {
  if (running) return running;
  if (await (await caches.open(VERSION)).match(MARK)) return;
  return start();
}

self.addEventListener('install', e => {
  e.waitUntil((async () => { await reuse(); await self.skipWaiting(); })());
});
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    await self.clients.claim();
    // keep the offline copy up to date (only changed files are downloaded)
    start();
  })());
});
self.addEventListener('message', e => {
  const d = e.data || {};
  if (d.type === 'download') e.waitUntil(start());
  else if (d.type === 'status') {
    e.waitUntil((async () => {
      const cache = await caches.open(VERSION); const man = await readMan(cache);
      const done = FILES.filter(([f, h]) => man[f] === h || man[f] === 'missing').length;
      let older = false;
      for (const k of await others()) if (await (await caches.open(k)).match(MARK)) { older = true; break; }
      const full = !!(await cache.match(MARK));
      e.ports[0] && e.ports[0].postMessage({ done, total: FILES.length, full, older, busy: !!running });
    })());
  }
});

async function fromCaches(req) {
  const cur = await caches.open(VERSION);
  let hit = await cur.match(req, MO);
  if (hit) return hit;
  for (const k of await others()) { hit = await (await caches.open(k)).match(req, MO); if (hit) return hit; }
  return null;
}
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;
  if (req.mode === 'navigate') e.waitUntil(resume());
  e.respondWith((async () => {
    const hit = await fromCaches(req);
    if (hit) return hit;                       // offline copy (current or previous version) first
    try {
      const res = await fetch(req);
      // whatever was opened once stays available offline, even before the full download has finished
      if (res.ok && !res.redirected && res.type === 'basic') {
        const copy = res.clone();
        e.waitUntil(caches.open(VERSION).then(c => c.put(req.mode === 'navigate' ? new Request(url.pathname) : req, copy)).catch(() => {}));
      }
      return res;
    }
    catch (err) {
      if (req.mode === 'navigate') {
        const home = (await fromCaches(new Request('index.html'))) || (await fromCaches(new Request('./')));
        if (home) return home;
      }
      return new Response('Няма връзка с интернет.', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
    }
  })());
});
