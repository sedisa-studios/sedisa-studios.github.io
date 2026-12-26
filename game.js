// The film at the top. It asks as little of a PC as it can: a lighter copy for a small one, the lighter copy too when pictures are
// dropped, and in the end a still picture; and it stands still while it is out of sight.
(() => {
  const film = document.querySelector('.battle video'), calm = matchMedia('(prefers-reduced-motion: reduce)').matches, net = navigator.connection || {};
  const COPIES = matchMedia('(max-width: 820px)').matches ? ['film-phone'] : ['film', 'film-light'];
  let at = net.saveData || (navigator.hardwareConcurrency || 8) <= 4 || (navigator.deviceMemory || 8) <= 4 ? COPIES.length - 1 : 0, seen = true, still = calm, last = null, bad = 0;
  const go = () => { if (seen && !still && !document.hidden) film.play().catch(() => {}); else film.pause(); };
  const load = () => { film.src = 'media/' + COPIES[at] + '.mp4'; last = null; bad = 0; go(); };
  new IntersectionObserver(e => { seen = e[0].isIntersecting; last = null; go(); }, { threshold: 0.1 }).observe(film);
  document.addEventListener('visibilitychange', () => { last = null; go(); });
  setInterval(() => {
    if (film.paused || !film.getVideoPlaybackQuality) return;
    const q = film.getVideoPlaybackQuality(), now = { all: q.totalVideoFrames, lost: q.droppedVideoFrames };
    if (last && now.all > last.all) { bad = (now.lost - last.lost) / (now.all - last.all) > 0.12 ? bad + 1 : 0;
      if (bad >= 2) { if (at < COPIES.length - 1) { at++; load(); return; } still = true; film.removeAttribute('src'); film.load(); } }   // (the poster stays)
    last = now;
  }, 1000);
  window.__film = { get copy() { return still ? 'still' : COPIES[at]; } };
  if (!still) load();
})();

// The videos: a picture until someone presses play; only then does the page talk to YouTube.
(() => {
  const PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3.5v17L21 12z"/></svg>', V = window.VIDEOS, rest = [];   // (rest: puts a player back to its picture, so that only one plays)
  const wire = (box, picks, list) => {
    const screen = box.querySelector('.screen'), title = box.querySelector('.title'); let now;
    rest.push(by => { if (by !== box && screen.querySelector('iframe')) show(now); });
    const show = (v, play) => {
      title.textContent = v.title; screen.textContent = '';
      for (const b of picks.children) b.setAttribute('aria-pressed', b.dataset.id === v.id);
      if (play) { rest.forEach(f => f(box)); window.goatcounter?.count?.({ path: 'Video: ' + v.title, title: 'Video: ' + v.title, event: true }); } now = v;
      if (play && location.protocol !== 'file:') { const f = document.createElement('iframe'); f.src = `https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0&playsinline=1`; f.allow = 'autoplay; encrypted-media; fullscreen; picture-in-picture'; f.allowFullscreen = true; f.referrerPolicy = 'strict-origin-when-cross-origin'; f.title = v.title; screen.append(f); return; }
      if (play) open('https://www.youtube.com/watch?v=' + v.id, '_blank');   // (YouTube refuses to play inside a page opened from disk)
      const b = document.createElement('button'), i = document.createElement('img'); b.setAttribute('aria-label', 'Play: ' + v.title); i.src = `media/videos/${v.id}.jpg`; i.alt = ''; b.append(i); b.insertAdjacentHTML('beforeend', PLAY); b.onclick = () => show(v, true); screen.append(b);
    };
    for (const v of list) { const b = document.createElement('button'), i = document.createElement('img'); b.dataset.id = v.id; b.title = v.title; b.setAttribute('aria-label', v.title); i.src = `media/videos/${v.id}.jpg`; i.alt = ''; i.loading = 'lazy'; b.append(i); b.onclick = () => show(v); picks.append(b); }
    show(list[0]);
  };
  const long = document.querySelector('.long'); wire(long, long.querySelector('.picks'), V.long); wire(document.querySelector('.short'), document.querySelector('.picks.shorts'), V.short);
})();

// The seven peoples
(() => {
  const all = [...document.querySelectorAll('.one')], said = document.querySelector('.said');
  const open = one => { for (const o of all) { o.classList.toggle('on', o === one); o.querySelector('button').setAttribute('aria-expanded', o === one); } said.innerHTML = one.querySelector('.say').innerHTML; for (const a of said.querySelectorAll('[data-goatcounter-bound]')) a.removeAttribute('data-goatcounter-bound'); window.goatcounter?.bind_events?.(); }   // (a copy is counted as its own button);
  for (const o of all) o.querySelector('button').onclick = () => open(o);
  open(all[0]);
})();
