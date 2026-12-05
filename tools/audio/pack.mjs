// Shrink the Gemini tracks in assets/raw/music/<id>/ to assets/audio/<id>.mp3 (re-encode and trim silence only).
// usage: node tools/audio/pack.mjs      (needs ffmpeg on PATH)
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const raw = path.join(root, 'assets/raw/music');
const out = path.join(root, 'assets/audio');
fs.mkdirSync(out, { recursive: true });
const trim = 'silenceremove=start_periods=1:start_threshold=-50dB';
for (const id of fs.readdirSync(raw)) {
  const src = fs.readdirSync(path.join(raw, id)).find(f => /\.(mp3|wav|m4a)$/i.test(f));
  if (!src) continue;
  const dst = path.join(out, id + '.mp3');
  // trim silence at both ends (reverse, trim, reverse back) so the loop has no gap
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', path.join(raw, id, src), '-af', `${trim},areverse,${trim},areverse`,
    '-map_metadata', '-1', '-ac', '2', '-b:a', '112k', dst]);
  console.log(id, '<-', src, Math.round(fs.statSync(dst).size / 1024) + 'KB');
}
