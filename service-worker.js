const CACHE_NAME = "abs-boutique-v2";

const PRECACHE = [
  "./",
  "./index.html",
  "./manifest.json",
  "./abs-config.js",
  "./abs-lang.js",
  "./icon-192.png",
  "./icon-512.png"
];

const OFFLINE_HTML =
  '<!doctype html><html><head><meta charset="utf-8">' +
  '<meta name="viewport" content="width=device-width,initial-scale=1">' +
  '<title>ABS</title></head>' +
  '<body style="margin:0;min-height:100vh;display:flex;align-items:center;' +
  'justify-content:center;background:#0b0b0d;color:#fff;font-family:Arial,sans-serif;' +
  'text-align:center;padding:24px">' +
  '<div><div style="font-size:44px;font-weight:900;color:#d4af37;letter-spacing:8px">ABS</div>' +
  '<h2 id="t"></h2><p id="p" style="color:#b9b9bf;line-height:1.6"></p>' +
  '<button onclick="location.reload()" id="b" style="background:#d4af37;color:#111;' +
  'border:0;border-radius:10px;padding:14px 22px;font-weight:bold;font-size:16px"></button>' +
  '<p><a href="index.html" id="h" style="color:#d4af37"></a></p></div>' +
  '<script>var en=(navigator.language||"fr").toLowerCase().indexOf("en")===0;' +
  'var s=localStorage.getItem("absChatLanguage");if(s==="en")en=true;if(s==="fr")en=false;' +
  'document.getElementById("t").textContent=en?"You are offline":"Vous êtes hors ligne";' +
  'document.getElementById("p").textContent=en?"This page needs an internet connection. Check your connection and try again.":"Cette page nécessite une connexion internet. Vérifiez votre connexion et réessayez.";' +
  'document.getElementById("b").textContent=en?"Try again":"Réessayer";' +
  'document.getElementById("h").textContent=en?"Back to the shop":"Retour à la boutique";' +
  '</script></body></html>';

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      Promise.all(
        PRECACHE.map((url) => cache.add(url).catch(() => {}))
      )
    )
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;
  if (request.headers.has("range")) return;

  const url = new URL(request.url);
  const sameOrigin = url.origin === self.location.origin;
  const allowedOutside =
    url.hostname === "www.gstatic.com" ||
    url.hostname === "res.cloudinary.com";

  if (!sameOrigin && !allowedOutside) return;

  event.respondWith(
    fetch(request)
      .then((response) => {
        if (response && (response.ok || response.type === "opaque")) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
        }
        return response;
      })
      .catch(async () => {
        let cached = await caches.match(request);
        if (!cached && request.mode === "navigate") {
          cached = await caches.match(request, { ignoreSearch: true });
        }
        if (cached) return cached;
        if (request.mode === "navigate") {
          return new Response(OFFLINE_HTML, {
            status: 200,
            headers: { "Content-Type": "text/html; charset=utf-8" }
          });
        }
        return Response.error();
      })
  );
});