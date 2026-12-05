// Screens and input. Logic never reads on-screen text; everything goes through t(key).
import { t, getLang, setLang } from './i18n.js';
import { TOTAL_TURNS, DEBUT_DEADLINE, RENEWAL_TURN, HARD_UNLOCK, STATS, STAT_CAP, ORIGINS, RANKS, DEBUT_RANK, RIVALS } from './data/core.js';
import { ACTIONS, ACTION_GROUPS } from './data/actions.js';
import { EVENTS, ENDINGS } from './data/events.js';
import { newGame, doAction, endTurn, chooseEvent, dismiss, blocked, choiceOpen, AP_PER_TURN } from './engine.js';
import * as store from './store.js';
import { music } from './audio.js';

const app = document.getElementById('app');
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const nl = s => esc(s).replace(/\n/g, '<br>');
// Art from assets/img (made by tools/art). A missing file just hides itself.
const art = (id, cls = 'art') => `<img class="${cls}" src="assets/img/${id.replace(/_/g, '')}.jpg" alt="" onerror="this.remove()">`;

const prefs = store.loadPrefs();
setLang(prefs.lang);
if (prefs.music === undefined) prefs.music = true;
music.setOn(prefs.music);
let G = store.loadGame();
const ui = { screen: 'title', setup: { name: '', origin: 'legacy', hard: false }, newEnding: false, chg: {} };
const SEASON_ICON = ['🌸', '☀️', '🍂', '❄️'];
const snap = s => ({ ...s.stats, money: s.money });
// Small +n / -n badge next to a value that the last move changed.
const chg = k => { const v = ui.chg[k]; return v ? `<em class="chg ${(k === 'heat' ? v > 0 : v < 0) ? 'bad' : 'good'}">${signed(v)}</em>` : ''; };

// ---- text helpers (template functions for numbers and names) ----
const signed = n => (n > 0 ? '+' : '') + n;
function reqText(req) {
  return Object.entries(req).map(([k, v]) =>
    k === 'flag' ? t('ui.reqFlag.' + v) : `${t('stat.' + k)} ${v}+`).join(' · ');
}
function deltaList(d) {
  const out = [];
  for (const [k, v] of Object.entries(d)) {
    if (k === 'flag' || k === 'ending') continue;
    let label;
    if (k.startsWith('host_')) label = t('stat.host', { who: '@rival.' + k.slice(5) + '.name' });
    else label = t('stat.' + k);
    if (!v) continue;
    const bad = k === 'heat' || k.startsWith('host') ? v > 0 : v < 0;
    out.push(`<span class="delta ${bad ? 'bad' : 'good'}">${esc(label)} ${signed(v)}</span>`);
  }
  return out.join('');
}
const turnInfo = s => t('ui.turnInfo', {
  y: Math.floor((s.turn - 1) / 4) + 1, season: '@season.' + ((s.turn - 1) % 4), t: s.turn, max: TOTAL_TURNS });

// ---- screens ----
function langBtn() {
  return `<button class="chip" data-act="music" title="${esc(t('ui.music'))}" aria-label="${esc(t('ui.music'))}" aria-pressed="${prefs.music}">${prefs.music ? '🔊' : '🔇'}</button><button class="chip" data-act="lang">🌐 ${getLang() === 'en' ? 'ไทย' : 'EN'}</button>`;
}

function titleScreen() {
  const book = store.loadBook();
  return `<main class="title">
    ${art('title', 'hero')}
    <div class="topright">${langBtn()}</div>
    <div class="logo">✦</div>
    <h1>${esc(t('ui.title'))}</h1>
    <p class="sub">${esc(t('ui.subtitle'))}</p>
    <div class="menu">
      ${G && !G.ending ? `<button class="btn primary" data-act="continue">${esc(t('ui.continue'))}<small>${esc(G.name)} · ${esc(turnInfo(G))}</small></button>` : ''}
      <button class="btn ${G && !G.ending ? '' : 'primary'}" data-act="setup">${esc(t('ui.start'))}</button>
      <button class="btn" data-act="book">${esc(t('ui.book'))}<small>${esc(t('ui.bookCount', { n: book.length, max: ENDINGS.length }))}</small></button>
    </div>
    <p class="foot">${esc(t('ui.footer'))}</p>
  </main>`;
}

function setupScreen() {
  const n = store.loadBook().length;
  const hardOpen = n >= HARD_UNLOCK;
  const st = ui.setup;
  const origins = [...Object.keys(ORIGINS), 'random'].map(id => {
    const o = ORIGINS[id];
    return `<button class="pick ${st.origin === id ? 'on' : ''}" data-act="origin" data-id="${id}">
      <b>${o ? o.icon : '🎲'} ${esc(t('origin.' + id + '.name'))}</b>
      <span>${esc(t('origin.' + id + '.desc'))}${o ? ' · ' + esc(t('ui.originMoney', { a: o.money[0], b: o.money[1] })) : ''}</span>
      ${o ? `<em>${esc(t('origin.' + id + '.perk'))}</em>` : ''}
    </button>`;
  }).join('');
  return `<main class="setup card">
    <div class="setup-head">${art('me', 'avatar big')}<h2>${esc(t('ui.setupTitle'))}</h2></div>
    <label>${esc(t('ui.name'))}</label>
    <input id="name" maxlength="16" value="${esc(st.name || t('ui.defaultName'))}">
    <label>${esc(t('ui.origin'))}</label>
    <div class="picks origins">${origins}</div>
    <label>${esc(t('ui.difficulty'))}</label>
    <div class="picks two">
      <button class="pick ${!st.hard ? 'on' : ''}" data-act="diff" data-id="0"><b>${esc(t('ui.normal'))}</b><span>${esc(t('ui.normalD'))}</span></button>
      <button class="pick ${st.hard ? 'on' : ''}" data-act="diff" data-id="1" ${hardOpen ? '' : 'disabled'}><b>${esc(t('ui.hard'))}</b>
        <span>${esc(hardOpen ? t('ui.hardD') : t('ui.hardLocked', { need: HARD_UNLOCK, n }))}</span></button>
    </div>
    <button class="btn primary" data-act="begin">${esc(t('ui.enter'))}</button>
    <button class="btn ghost" data-act="title">${esc(t('ui.back'))}</button>
  </main>`;
}

function bookScreen() {
  const book = store.loadBook();
  const cards = ENDINGS.map(id => book.includes(id)
    ? `<div class="end got">${art('end-' + id)}<b>${esc(t('end.' + id + '.title'))}</b><span>${esc(t('end.' + id + '.body', { name: t('ui.defaultName') }))}</span></div>`
    : `<div class="end"><b>${esc(t('ui.locked'))}</b><span>${esc(t('ui.lockedHint'))}</span></div>`).join('');
  return `<main class="book card">
    <h2>${esc(t('ui.book'))}</h2>
    <p class="sub">${esc(t('ui.bookCount', { n: book.length, max: ENDINGS.length }))}</p>
    <div class="ends">${cards}</div>
    <button class="btn ghost" data-act="title">${esc(t('ui.back'))}</button>
  </main>`;
}

function statBars(s) {
  return STATS.map(k => {
    const max = STAT_CAP[k] || 100;
    const v = s.stats[k];
    const danger = (k === 'health' && v < 30) || (k === 'heat' && v >= 70) || (k === 'trust' && v < 12);
    return `<div class="stat s-${k} ${danger ? 'danger' : ''}"><div class="row"><span>${esc(t('stat.' + k))}</span><b>${chg(k)}${v}</b></div>
      <div class="bar"><i style="width:${Math.min(100, s.stats[k] / max * 100)}%"></i></div></div>`;
  }).join('');
}

function gameScreen() {
  const s = G;
  const nx = RANKS[s.rank + 1];
  const ladder = RANKS.map((_, i) => `<span class="${i === s.rank ? 'on' : i < s.rank ? 'done' : ''}">${esc(t('rank.' + i))}</span>`).join('');
  const actBtn = a => {
    const b = blocked(s, a);
    const why = b && b[0] !== 'need.ap' && b[0] !== 'need.wait' ? t(b[0], b[1]) : '';
    return `<button class="act" data-act="do" data-id="${a.id}" ${b ? 'disabled' : ''}>
      <span class="ico">${a.icon}</span>
      <span class="txt"><b>${esc(t('act.' + a.id + '.name'))}</b><small class="${why ? 'why' : ''}">${esc(why || t('act.' + a.id + '.hint', a.h))}</small></span>
      ${a.cost ? `<em class="cost">💰 ${a.cost}</em>` : ''}
    </button>`;
  };
  const grouped = new Set(Object.values(ACTION_GROUPS).flat());
  const acts = Object.entries(ACTION_GROUPS).map(([g, ids], i, all) => {
    const list = ACTIONS.filter(a => ids.includes(a.id) || (i === all.length - 1 && !grouped.has(a.id)));
    return `<h4 class="group g-${g}">${esc(t('ui.group.' + g))}</h4><div class="acts">${list.map(actBtn).join('')}</div>`;
  }).join('');
  const have = k => k === 'money' ? s.money : s.stats[k];
  const reqs = !nx ? '' : Object.entries(nx).map(([k, v]) => {
    if (k === 'flag') return `<span class="req ${s.flags[v] ? 'ok' : ''}">${s.flags[v] ? '✓' : '○'} ${esc(t('ui.reqFlag.' + v))}</span>`;
    const ok = have(k) >= v;
    return `<span class="req ${ok ? 'ok' : ''}">${ok ? '✓' : '○'} ${esc(t('stat.' + k))} <b>${have(k)}/${v}</b><i style="width:${Math.min(100, have(k) / v * 100)}%"></i></span>`;
  }).join('');
  const mark = (turn, key) => `<u style="left:${(turn - 1) / (TOTAL_TURNS - 1) * 100}%" title="${esc(t(key))}"></u>`;
  const rivals = RIVALS.filter(R => !R.fromRank || s.rank >= R.fromRank || s.rivals[R.id].host > 0).map(R => {
    const r = s.rivals[R.id];
    const state = r.out ? t('ui.out') : `${t('ui.hostility', { n: r.host })} · ${t(r.host >= 50 ? 'ui.hostile' : 'ui.calm')}`;
    return `<div class="rival ${r.out ? 'out' : r.host >= 50 ? 'hot' : ''}">${art(R.id, 'avatar')}<div class="row"><b>${R.icon} ${esc(t('rival.' + R.id + '.name'))}</b><small>${esc(state)}</small></div>
      <span>${esc(t('rival.' + R.id + '.role'))}</span>
      ${r.out ? '' : `<div class="bar"><i style="width:${r.host}%"></i></div>`}</div>`;
  }).join('');
  const rq = s.rivals.ace.out ? 35 : 40 + RENEWAL_TURN - 1;
  const song = !s.song ? `<p class="muted">${esc(t('ui.songNone'))}</p>`
    : `<div class="stat s-song"><div class="row"><span>${esc(t('ui.songQ', { q: s.song.q }))}</span></div><div class="bar"><i style="width:${s.song.q}%"></i></div></div>
       <p class="muted">${esc(s.flags.titleTrack ? t('ui.songWon') : s.turn < RENEWAL_TURN ? t('ui.songContest', { rq }) : t('modal.contest.lose', { q: s.song.q, rq }).split('\n\n')[1])}</p>`;
  const log = s.log.slice(0, 30).map(e => `<li><small>${Math.floor((e.t - 1) / 4) + 1}.${(e.t - 1) % 4 + 1}</small> ${esc(t(e.k, e.p))}</li>`).join('');
  return `<header class="bar-top">
      <div class="hud">${art('me', 'avatar sm')}<div><b>${esc(t('rank.' + s.rank))} ${esc(s.name)}</b><small>${SEASON_ICON[(s.turn - 1) % 4]} ${esc(turnInfo(s))}</small></div></div>
      <div class="right"><span class="chip money">💰 ${s.money}${chg('money')}</span>${langBtn()}<button class="chip" data-act="title">☰</button></div>
      <div class="timeline"><i style="width:${(s.turn - 1) / (TOTAL_TURNS - 1) * 100}%"></i>${s.rank < DEBUT_RANK ? mark(DEBUT_DEADLINE, 'ui.mark.debut') : ''}${s.turn < RENEWAL_TURN ? mark(RENEWAL_TURN, 'ui.mark.renew') : ''}</div>
    </header>
    <main class="game">
      <section class="card profile">
        <div class="me">${art('me', 'avatar big')}<div><b>${esc(s.name)}</b><small>${esc(t('rank.' + s.rank))} · ${esc(t('origin.' + s.origin + '.name'))}</small></div></div>
        <div class="row big"><span>💰 ${esc(t('ui.money'))}</span><b>${chg('money')}${s.money}</b></div>
        ${s.shield ? `<p class="tag">🛡️ ${esc(t('ui.shield', { n: s.shield }))}</p>` : ''}
        ${s.evidence ? `<p class="tag">🔍 ${esc(t('ui.evidence', { n: s.evidence }))}</p>` : ''}
        <div class="stats">${statBars(s)}</div>
        <div class="ladder">${ladder}</div>
        ${nx ? `<div class="next"><small>${esc(t('ui.nextRankTitle', { rank: '@rank.' + (s.rank + 1) }))}</small><div class="reqs">${reqs}</div></div>` : `<p class="muted">${esc(t('ui.maxRank'))}</p>`}
        ${s.rank < DEBUT_RANK ? `<p class="tag warn">⏳ ${esc(t('ui.debutWarn', { t: DEBUT_DEADLINE }))}</p>` : ''}
      </section>
      <section class="card">
        <div class="row"><h3>${esc(t('ui.actions'))}</h3><span class="ap"><span class="dots">${'<i class="on"></i>'.repeat(s.ap)}${'<i></i>'.repeat(AP_PER_TURN - s.ap)}</span> ${esc(t('ui.ap', { n: s.ap }))}</span></div>
        ${acts}
        ${s.log[0] ? `<p class="latest">${esc(t(s.log[0].k, s.log[0].p))}</p>` : ''}
        <div class="endbar ${s.ap === 0 ? 'stick' : ''}"><button class="btn primary ${s.ap === 0 ? 'pulse' : ''}" data-act="end">${esc(t('ui.endTurn'))} ▸</button></div>
      </section>
      <section class="card"><h3>${esc(t('ui.rivals'))}</h3>${rivals}</section>
      <section class="card"><h3>${esc(t('ui.song'))}</h3>${song}</section>
      <section class="card"><h3>${esc(t('ui.log'))}</h3><ul class="log">${log}</ul></section>
    </main>${modal()}`;
}

function talkCard(h) {
  const name = h.who === 'me' ? G.name : t(RIVALS.some(r => r.id === h.who) ? 'rival.' + h.who + '.name' : 'npc.' + h.who);
  const pic = h.who === 'me' || RIVALS.some(r => r.id === h.who) ? h.who : 'npc-' + h.who;
  return `<div class="overlay talk" data-act="dismiss"><div class="talkcard ${h.bad ? 'bad' : ''} ${h.great ? 'great' : ''}">
    ${art(pic, 'talkpic')}
    <div class="talkbody">
      <span class="who">${esc(name)}</span>${h.great ? `<span class="tag gold">★ ${esc(t('ui.great'))}</span>` : ''}
      <p class="quote">“${esc(t(h.k))}”</p>
      ${h.sub ? `<p class="sub">${esc(t(h.sub, h.p))}</p>` : ''}
      <div class="deltas">${deltaList(h.d)}</div>
      ${h.note ? `<p class="note">⚠ ${esc(t(h.note))}</p>` : ''}
      <button class="btn next" data-act="dismiss">${esc(t('ui.next'))} ▸</button>
    </div></div></div>`;
}

function modal() {
  const h = G.pending[0];
  if (!h) return '';
  if (h.type === 'talk') return talkCard(h);
  let title = '', body = '', btns = '', tag = '', pic = '', extra = '', top = '';
  const name = G.name;
  if (h.type === 'intro') {
    pic = 'intro'; title = t('modal.intro.title'); body = nl(t('modal.intro.body', { name }));
    btns = `<button class="btn primary" data-act="dismiss">${esc(t('modal.intro.btn'))}</button>`;
  } else if (h.type === 'rank') {
    top = `<div class="emblem"><span>★</span><b>${h.rank + 1}</b></div>`;
    tag = t('ui.rankUp'); title = t('rank.' + h.rank); body = nl(t('modal.rank.body', { name, rank: '@rank.' + h.rank }));
    btns = `<button class="btn primary" data-act="dismiss">${esc(t('ui.ok'))}</button>`;
  } else if (h.type === 'contest') {
    title = t('modal.contest.title'); body = nl(t(h.win ? 'modal.contest.win' : 'modal.contest.lose', h));
    btns = `<button class="btn primary" data-act="dismiss">${esc(t('ui.ok'))}</button>`;
  } else if (h.type === 'event') {
    const ev = EVENTS.find(e => e.id === h.id);
    pic = 'ev-' + h.id; title = t('ev.' + h.id + '.title'); body = nl(t('ev.' + h.id + '.body'));
    btns = ev.choices.map((c, i) => {
      const open = choiceOpen(G, c);
      let odds = '';
      if (open && c.check) {
        const [k, min] = c.check;
        const have = k === 'money' ? G.money : G.stats[k];
        const p = k === 'money' ? +(have >= min) : Math.max(0, Math.min(17, 9 - (min - have))) / 17;
        const tier = p >= 1 ? 'sure' : p >= 0.65 ? 'high' : p >= 0.35 ? 'mid' : p > 0 ? 'low' : 'none';
        odds = `<small class="odds o-${tier}">🎲 ${esc(t('ui.checks', { stat: '@stat.' + k, have, min }))} · ${esc(t('ui.odds.' + tier))}</small>`;
      }
      return `<button class="btn choice" data-act="choose" data-id="${i}" ${open ? '' : 'disabled'}><span class="letter">${'ABCD'[i]}</span><span class="ctext">${esc(t('ev.' + h.id + '.c' + i))}
        ${open ? odds : `<small>🔒 ${esc(t('ui.need', { req: reqText(c.req) }))}</small>`}</span></button>`;
    }).join('');
  } else if (h.type === 'result') {
    const ev = EVENTS.find(e => e.id === h.k.split('.')[1]);
    const ch = ev && ev.choices[+(h.k.match(/\.c(\d)\./) || [])[1]];
    const failed = h.k.endsWith('.fail');
    if (ch && ch.check) { tag = t(failed ? 'ui.result.fail' : 'ui.result.ok'); extra = failed ? 'fail' : 'win'; }
    pic = 'ev-' + h.k.split('.')[1]; title = t(h.k.replace(/\.c\d\.(ok|fail)$/, '.title')); body = nl(t(h.k)) + `<div class="deltas">${deltaList(h.d)}</div>`;
    btns = `<button class="btn primary" data-act="dismiss">${esc(t('ui.ok'))}</button>`;
  } else if (h.type === 'ending') {
    tag = ui.newEnding ? t('ui.endingNew') : t('ui.book');
    pic = 'end-' + h.id; title = t('end.' + h.id + '.title');
    body = nl(t('end.' + h.id + '.body', { name })) + `<p class="muted">${esc(t('rank.' + G.rank))} · ${esc(turnInfo(G))}</p>`;
    btns = `<button class="btn primary" data-act="setup">${esc(t('ui.newGame'))}</button><button class="btn ghost" data-act="title">${esc(t('ui.toTitle'))}</button>`;
  }
  return `<div class="overlay"><div class="modal m-${h.type} ${extra}">${pic ? art(pic) : ''}${top}${tag ? `<span class="tag">${esc(tag)}</span>` : ''}<h2>${esc(title)}</h2><div class="body">${body}</div><div class="btns">${btns}</div></div></div>`;
}

// Music follows the screen: calm on menus and endings, tense when a stat is about to end the run.
function tune() {
  const st = G && G.stats;
  const danger = st && (st.health < 30 || st.heat >= 70 || st.trust < 12);
  music.setMood(ui.screen !== 'game' || !G || G.ending ? 'title' : danger ? 'tense' : 'game');
}

function render() {
  document.documentElement.lang = getLang();
  tune();
  app.innerHTML = ui.screen === 'game' && G ? gameScreen()
    : ui.screen === 'setup' ? setupScreen()
    : ui.screen === 'book' ? bookScreen() : titleScreen();
}

function afterChange() {
  if (G.ending && !G.recorded) { ui.newEnding = store.addEnding(G.ending); G.recorded = true; }
  store.saveGame(G);
  render();
}

app.addEventListener('click', e => {
  const b = e.target.closest('[data-act]');
  if (!b || b.disabled) return;
  const id = b.dataset.id;
  const nameEl = document.getElementById('name');
  if (nameEl) ui.setup.name = nameEl.value;
  music.unlock();
  switch (b.dataset.act) {
    case 'music': prefs.music = !prefs.music; music.setOn(prefs.music); store.savePrefs(prefs); break;
    case 'lang': prefs.lang = getLang() === 'en' ? 'th' : 'en'; setLang(prefs.lang); store.savePrefs(prefs); break;
    case 'title': ui.screen = 'title'; break;
    case 'setup': ui.screen = 'setup'; break;
    case 'book': ui.screen = 'book'; break;
    case 'continue': ui.screen = 'game'; break;
    case 'origin': ui.setup.origin = id; break;
    case 'diff': ui.setup.hard = id === '1'; break;
    case 'begin':
      G = newGame({ name: ui.setup.name.trim() || t('ui.defaultName'), origin: ui.setup.origin, hard: ui.setup.hard });
      ui.screen = 'game'; ui.setup.name = ''; ui.chg = {}; return afterChange();
    case 'do': case 'end': case 'choose': {
      const before = snap(G);
      if (b.dataset.act === 'do') doAction(G, id);
      else if (b.dataset.act === 'end') { endTurn(G); window.scrollTo(0, 0); }
      else chooseEvent(G, +id);
      const after = snap(G);
      ui.chg = {};
      for (const k in after) if (after[k] !== before[k]) ui.chg[k] = after[k] - before[k];
      return afterChange();
    }
    case 'dismiss': dismiss(G); return afterChange();
  }
  render();
});

// Enter or Space presses the main button of an open card.
document.addEventListener('keydown', e => {
  music.unlock();
  if (e.key !== 'Enter' && e.key !== ' ') return;
  if (e.target.tagName === 'INPUT') return;
  const b = document.querySelector('.overlay [data-act="dismiss"].btn');
  if (b) { e.preventDefault(); b.click(); }
});

render();
