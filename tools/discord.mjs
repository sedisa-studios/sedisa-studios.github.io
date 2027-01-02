// Posts the videos that the last commit brought in to the Discord server's videos channel: node tools/discord.mjs   (after the commit, in the site's own folder)
// A video is new when its picture is: pictures are never taken away, so an older video that comes back into videos.js is not posted again.
// The channel's webhook is a secret of the repository, DISCORD_WEBHOOK. Without it nothing is posted.
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
const HOOK = process.env.DISCORD_WEBHOOK;
if (!HOOK) { console.log('No DISCORD_WEBHOOK: nothing posted'); process.exit(0); }
const added = execFileSync('git', ['diff', '--name-only', '--diff-filter=A', 'HEAD~1', 'HEAD', '--', 'media/videos'], { encoding: 'utf8' });
const ids = new Set([...added.matchAll(/([\w-]{11})\.jpg$/gm)].map(m => m[1]));
const { long, short } = JSON.parse(fs.readFileSync('videos.js', 'utf8').match(/window\.VIDEOS = ([\s\S]*);/)[1]);
const posts = [...long.map(v => ({ ...v, text: 'New video', url: `https://www.youtube.com/watch?v=${v.id}` })), ...short.map(v => ({ ...v, text: 'New Short', url: `https://www.youtube.com/shorts/${v.id}` }))]
  .filter(v => ids.has(v.id)).reverse();                                   // (the lists are newest first)
for (const v of posts) {
  const body = JSON.stringify({ content: `${v.text}: **${v.title}**\n${v.url}`, allowed_mentions: { parse: [] } });
  for (let n = 1; ; n++) {
    const r = await fetch(HOOK, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body });
    if (r.ok) break;
    if (n === 4 || (r.status !== 429 && r.status < 500)) throw new Error(`Discord answered ${r.status} to ${v.id}`);
    await new Promise(f => setTimeout(f, 1000 * (Number(r.headers.get('retry-after')) || n)));
  }
  console.log('Posted', v.id, v.title);
}
if (!posts.length) console.log('No new videos to post');
