// Generate art with Gemini through the bridge in the sibling repo (Gemini Bridge.exe must be open, mode "อัตโนมัติ").
// usage: node tools/art/gen.mjs portraits | scenes | <id> [<id>...]     (skips ids already in assets/raw unless named)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { PORTRAITS, SCENES } from './prompts.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const bridge = path.resolve(root, '../star-of-seoul-the-next-generation/tools/gemini-mcp/gemini.mjs');
const g = await import(pathToFileURL(bridge));
const raw = path.join(root, 'assets/raw');
const sleep = ms => new Promise(r => setTimeout(r, ms));
const all = [...PORTRAITS, ...SCENES];
const args = process.argv.slice(2);
const named = args.filter(a => a !== 'portraits' && a !== 'scenes');
let jobs = args.includes('portraits') ? PORTRAITS : args.includes('scenes') ? SCENES : [];
jobs = [...jobs.filter(j => !fs.existsSync(path.join(raw, j.id + '.png'))), ...all.filter(j => named.includes(j.id))];

for (const j of jobs) {
  let done = false;
  for (let attempt = 1; attempt <= 2 && !done; attempt++) {
    try {
      await g.openChat('new');
      let st;
      for (let i = 0; i < 20; i++) { st = await g.status(); if (st.ready && st.mode) break; await sleep(1000); }
      if (!/อัตโนมัติ|Auto/i.test(st.mode || '')) throw new Error('mode is not Auto: ' + st.mode);
      await sleep(1500);
      const attachments = j.ref.map(r => path.join(raw, r + '.png'));
      const res = await g.send({ prompt: 'Create one image.\n\n' + j.prompt, attachments, timeoutSec: 240, maxChars: 200 });
      if (!res.images) { console.log(j.id, 'attempt', attempt, 'no image:', JSON.stringify(res.text).slice(0, 160)); continue; }
      const tmp = path.join(raw, '_tmp');
      const s = await g.saveImages({ dir: tmp, prefix: j.id });
      const f = s.files[0];
      fs.copyFileSync(f.file, path.join(raw, j.id + '.png'));
      fs.rmSync(tmp, { recursive: true, force: true });
      console.log(j.id, 'ok', f.width + 'x' + f.height, Math.round(f.bytes / 1024) + 'KB');
      done = true;
    } catch (e) { console.log(j.id, 'attempt', attempt, 'error:', e.message); await sleep(3000); }
  }
  if (!done) console.log(j.id, 'FAILED');
}
console.log('done');
process.exit(0);
