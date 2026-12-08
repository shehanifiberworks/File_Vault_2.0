'use strict';
const CACHE='vibex-file-vault-v2-20261209-refined4';
const ASSETS=['./','./index.html','./app.js','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS.map(url=>new Request(url,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('vibex-file-vault-v2-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const u=new URL(e.request.url),scope=new URL(self.registration.scope);if(u.origin!==scope.origin)return;const allowed=ASSETS.map(a=>new URL(a,scope).pathname);if(!allowed.includes(u.pathname))return;e.respondWith(caches.open(CACHE).then(async c=>{const key=new URL(u.pathname,u.origin).href;const cached=await c.match(key);return cached||fetch(e.request);}));});
