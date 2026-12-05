// Balance check: plays many runs with a simple policy and prints the ending spread.
// usage: node tools/sim.mjs [runs] [random|smart] [hard]
import { newGame, doAction, endTurn, chooseEvent, dismiss, blocked } from '../src/engine.js';
import { ACTIONS } from '../src/data/actions.js';
import { EVENTS } from '../src/data/events.js';
import { RANKS, ORIGINS } from '../src/data/core.js';

const runs = +process.argv[2] || 2000, policy = process.argv[3] || 'smart', hard = process.argv[4] === 'hard';
const can = (s, id) => !blocked(s, ACTIONS.find(a => a.id === id));
function smart(s) {
  const st = s.stats, nx = RANKS[s.rank + 1] || {};
  const want = [];
  if (st.health < 35) want.push('rest');
  if (st.heat > 60) want.push('rest');
  if (s.rank >= 2 && st.trust < 25) want.push('ceo');
  if (s.evidence >= 100) want.push('expose');
  if (Object.values(s.rivals).some(r => !r.out && r.host >= 65)) want.push(s.money > 120 ? 'gift' : 'probe');
  if (nx.skill && st.skill < nx.skill) want.push('train');
  if (nx.image && st.image < nx.image) want.push('treat', 'ceo');
  if (s.song && !s.flags.titleTrack && s.song.q < 85) want.push('write');
  if (s.money < 40) want.push('job');
  want.push('stage', 'live');
  return want.find(id => can(s, id));
}
const tally = {}, ranks = {};
for (let i = 0; i < runs; i++) {
  const s = newGame({ name: 'x', origin: Object.keys(ORIGINS)[i % 4], hard });
  let guard = 0;
  while (!s.ending && guard++ < 2000) {
    const h = s.pending[0];
    if (h) {
      if (h.type === 'event') {
        const ev = EVENTS.find(e => e.id === h.id);
        let c = Math.random() < 0.5 ? 0 : 1;
        if (h.id === 'cafe' && policy === 'smart') c = 1;
        if (ev.choices[c].req && !Object.entries(ev.choices[c].req).every(([k, v]) => (k === 'money' ? s.money : s.stats[k]) >= v)) c = 1 - c;
        chooseEvent(s, c);
      } else dismiss(s);
      continue;
    }
    if (s.ap > 0) {
      const open = ACTIONS.filter(a => !blocked(s, a));
      const id = policy === 'smart' ? smart(s) : open[Math.floor(Math.random() * open.length)].id;
      if (id && doAction(s, id)) continue;
    }
    endTurn(s);
  }
  tally[s.ending] = (tally[s.ending] || 0) + 1;
  ranks[s.rank] = (ranks[s.rank] || 0) + 1;
}
console.log(`${runs} runs · ${policy}${hard ? ' · hard' : ''}`);
for (const [k, v] of Object.entries(tally).sort((a, b) => b[1] - a[1])) console.log(k.padEnd(12), (v / runs * 100).toFixed(1) + '%');
console.log('final rank:', ranks);
