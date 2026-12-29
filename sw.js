// Cherry Daydream: lets the app be installed and open offline.
// The app itself: network first, so updates show up straight away, and the
// last copy is kept for when there is no internet. It always asks GitHub
// for the newest copy (no 10-minute browser cache).
// Fonts and the PDF tools: kept on the phone after the first use.
const C='cherry-v4';
const EXTRA=['cdn.jsdelivr.net','fonts.googleapis.com','fonts.gstatic.com'];
const CORE=["./", "index.html", "manifest.json", "vendor/supabase.js", "vendor/591.supabase.js", "vendor/html-to-image.js", "vendor/jspdf.umd.min.js", "icons/icon-192-v2.png", "icons/icon-512-v2.png", "icons/maskable-512-v2.png", "icons/apple-touch-icon-v2.png", "art/album.png", "art/basket.png", "art/books.png", "art/calendar.png", "art/carafe-fill.png", "art/carafe-line.png", "art/carafe.png", "art/cup.png", "art/diary.png", "art/f-album.png", "art/f-book.png", "art/f-cal.png", "art/f-check.png", "art/f-cup.png", "art/f-flake.png", "art/f-groc.png", "art/f-meals.png", "art/f-moves.png", "art/f-spaces.png", "art/f-study.png", "art/f-langs.png", "art/f-boards.png", "art/f-cald.png", "art/f-stats.png", "art/f-wish.png", "art/f-gifts.png", "art/f-people.png", "art/folder.png", "art/ic-boards.png", "art/ic-books.png", "art/ic-cald.png", "art/ic-check.png", "art/ic-gifts.png", "art/ic-groc.png", "art/ic-hobbies.png", "art/ic-langs.png", "art/ic-meals.png", "art/ic-moves.png", "art/ic-people.png", "art/ic-recipes.png", "art/ic-spaces.png", "art/ic-stats.png", "art/ic-study.png", "art/ic-today.png", "art/ic-water.png", "art/ic-wishlist.png", "art/logo-line.png", "art/recipe.png", "art/shoes.png", "art/timer.png"];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(k=>Promise.all(CORE.map(u=>k.add(u).catch(()=>{})))))});
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k!==C&&k!=='cherry-photos')await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const u=new URL(e.request.url);
  if(u.origin===location.origin){
    e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok){const c=r.clone();caches.open(C).then(k=>k.put(e.request,c))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('./'))));
    return;
  }
  if(EXTRA.includes(u.hostname)){
    e.respondWith(caches.open(C).then(async k=>{const hit=await k.match(e.request);const net=fetch(e.request).then(r=>{if(r.ok||r.type==='opaque')k.put(e.request,r.clone());return r}).catch(()=>hit);return hit||net}));
  }
});
