// Make background music with Gemini's "สร้างเพลง" tool through the bridge in the sibling repo
// (Gemini Bridge.exe must be open, mode "อัตโนมัติ"). One new chat per track, one job at a time.
// usage: node tools/audio/gen.mjs [<id>...]     (no ids = every track not yet in assets/raw/music)
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const tools = path.resolve(root, '../star-of-seoul-the-next-generation/tools/gemini-mcp');
const g = await import(pathToFileURL(path.join(tools, 'gemini.mjs')));
const out = path.join(root, 'assets/raw/music');
const sleep = ms => new Promise(r => setTimeout(r, ms));
const run = (script, ...a) => execFileSync('node', [path.join(tools, script), ...a], { encoding: 'utf8', timeout: 240000 });

const BASE = 'Create an original instrumental music track with no vocals and no lyrics, for the background of a game about a K-pop idol trainee. It will be played on repeat, so keep one steady mood from start to end with no long intro and no fade-out. ';
export const TRACKS = [
  { id: 'title', prompt: BASE + 'Mood: dreamy and hopeful, a trainee looking up at a huge empty stage at night. Soft piano, warm synth pads, light sparkling bells, gentle slow beat around 76 BPM. Emotional, a little nostalgic.' },
  { id: 'game', prompt: BASE + 'Mood: bright, cute and motivating K-pop dance-pop, a busy practice day. Bouncy synth bass, claps, catchy plucked synth melody, around 104 BPM. Light and easy to hear for a long time, not too loud or busy.' },
  { id: 'tense', prompt: BASE + 'Mood: tense and dark, a scandal about to break or a body about to give out. Minor key, pulsing bass, ticking hi-hats, cold synths, around 112 BPM. Urgent but not noisy.' },
];

const want = process.argv.slice(2);
const jobs = TRACKS.filter(t => want.length ? want.includes(t.id) : !fs.existsSync(path.join(out, t.id)));
for (const j of jobs) {
  try {
    await g.openChat('new');
    let st;
    for (let i = 0; i < 20; i++) { st = await g.status(); if (st.ready && st.mode) break; await sleep(1000); }
    if (!/อัตโนมัติ|Auto/i.test(st.mode || '')) throw new Error('mode is not Auto: ' + st.mode);
    await sleep(1500);
    console.log(j.id, run('pick-tool.mjs', 'สร้างเพลง').trim().split('\n').pop());
    const res = await g.send({ prompt: j.prompt, timeoutSec: 420, maxChars: 300 });
    console.log(j.id, 'answer:', JSON.stringify(res.text || '').slice(0, 200));
    // Gemini often fails the first try ("Something went wrong"): press its retry button once.
    if (/went wrong|try again|ลองอีกครั้ง|ข้อผิดพลาด/i.test(res.text || '')) {
      await sleep(2000);
      console.log(j.id, 'retry:', run('regenerate.mjs').trim().slice(0, 200));
    }
    await sleep(3000);
    const dir = path.join(out, j.id);
    fs.rmSync(dir, { recursive: true, force: true });
    console.log(j.id, run('download-track.mjs', dir).trim());
  } catch (e) { console.log(j.id, 'FAILED:', (e.stdout || '') + e.message); }
}
console.log('done');
process.exit(0);
