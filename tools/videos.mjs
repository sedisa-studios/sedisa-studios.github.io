// The channel's public videos, for the page's video band: node tools/videos.mjs   (in website-drafts/, later in the site's own folder)
// Writes videos.js and one picture a video in media/videos/, so that nothing is asked of YouTube until a visitor presses play.
// Long videos and Shorts come from the channel's two tabs, newest first; the names from YouTube itself.
import fs from 'node:fs';
const CH = 'https://www.youtube.com/@SedIsaStudios', DIR = 'media/videos', H = { 'Accept-Language': 'en', Cookie: 'SOCS=CAI' };
fs.mkdirSync(DIR, { recursive: true });
const clean = t => t.replace(/\s*\|\s*Imperium Invictum Devlog #\d+\s*$/, '').replace(/#[\p{L}\d_]+/gu, '').replace(/\p{Extended_Pictographic}\uFE0F?/gu, '').replace(/\s*\|\s*Imperium Invictum( Devlog #\d+)?\s*$/, '').replace(/^Imperium Invictum\s*[-–|]\s*/, '').replace(/\s*Imperium Invictum\s*$/, '').replace(/\s+/g, ' ').trim();
const get = async u => { const r = await fetch(u, { headers: H }); return r.ok ? r : null; };
async function list(tab, max) {
  const t = await (await get(`${CH}/${tab}`)).text(), re = tab === 'shorts' ? /"reelWatchEndpoint":\{"videoId":"([\w-]{11})"/g : /"videoId":"([\w-]{11})"/g;
  const ids = [...new Set([...t.matchAll(re)].map(m => m[1]))].slice(0, max), out = [];
  for (const id of ids) {
    const o = await get(`https://www.youtube.com/oembed?format=json&url=https://www.youtube.com/watch?v=${id}`); if (!o) continue;   // (not public: left out)
    const full = (await o.json()).title, file = `${DIR}/${id}.jpg`;
    if (!fs.existsSync(file)) for (const n of tab === 'shorts' ? ['oardefault', 'maxresdefault', 'hqdefault'] : ['maxresdefault', 'hqdefault']) { const p = await get(`https://i.ytimg.com/vi/${id}/${n}.jpg`); if (p) { fs.writeFileSync(file, Buffer.from(await p.arrayBuffer())); break; } }
    out.push({ id, title: clean(full) || full });
  }
  return out;
}
const long = await list('videos', 6), short = await list('shorts', 12);
if (!long.length || !short.length) throw new Error('YouTube gave no list: videos.js left as it was');
fs.writeFileSync('videos.js', '// made by tools/videos.mjs\nwindow.VIDEOS = ' + JSON.stringify({ long, short }, null, 1) + ';\n');
console.log(long, short);
