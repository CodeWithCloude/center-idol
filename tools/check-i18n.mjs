// Coverage check: both languages have the same keys, and every key the data needs exists.
import { LANGS } from '../src/i18n.js';
const { en, th } = LANGS;
import { ORIGINS, RANKS, RIVALS, STATS, SCHEMES } from '../src/data/core.js';
import { ACTIONS } from '../src/data/actions.js';
import { EVENTS, ENDINGS } from '../src/data/events.js';
import { SPEAKER } from '../src/data/talk.js';

const need = new Set();
for (const id of [...Object.keys(ORIGINS), 'random']) { need.add(`origin.${id}.name`); need.add(`origin.${id}.desc`); if (id !== 'random') need.add(`origin.${id}.perk`); }
RANKS.forEach((_, i) => need.add('rank.' + i));
for (const r of RIVALS) { need.add(`rival.${r.id}.name`); need.add(`rival.${r.id}.role`); }
for (const s of [...STATS, 'money', 'songQ', 'evidence', 'host']) need.add('stat.' + s);
for (const k of Object.keys(SCHEMES)) need.add('scheme.' + k);
for (const a of ACTIONS) { need.add(`act.${a.id}.name`); need.add(`act.${a.id}.hint`); }
for (const e of EVENTS) {
  need.add(`ev.${e.id}.title`); need.add(`ev.${e.id}.body`);
  e.choices.forEach((c, i) => { need.add(`ev.${e.id}.c${i}`); need.add(`ev.${e.id}.c${i}.ok`); if (c.fail) need.add(`ev.${e.id}.c${i}.fail`); });
}
for (const id of Object.values(SPEAKER)) if (id !== 'me' && !RIVALS.some(r => r.id === id)) need.add('npc.' + id);
for (const id of ENDINGS) { need.add(`end.${id}.title`); need.add(`end.${id}.body`); }

let bad = 0;
const report = (msg, list) => { if (list.length) { bad += list.length; console.log(msg + '\n  ' + list.join('\n  ')); } };
const ek = Object.keys(en), tk = Object.keys(th);
report('Missing in th:', ek.filter(k => !(k in th)));
report('Missing in en:', tk.filter(k => !(k in en)));
report('Needed by data but missing:', [...need].filter(k => !(k in en)));
const ph = s => (s.match(/\{\w+\}/g) || []).sort().join();
report('Placeholder mismatch:', ek.filter(k => k in th && ph(en[k]) !== ph(th[k])));
console.log(bad ? `FAIL: ${bad} problem(s)` : `OK: ${ek.length} keys in both languages`);
process.exit(bad ? 1 : 0);
