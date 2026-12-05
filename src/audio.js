// Background music: looping tracks made with Gemini (tools/audio), cross-faded when the mood changes.
// Moods: 'title' (menus, endings) · 'game' (main loop) · 'tense' (a stat is about to end the run).
const FILES = { title: 'assets/audio/title.mp3', game: 'assets/audio/game.mp3', tense: 'assets/audio/tense.mp3' };
const VOL = 0.45;

const els = {};
let on = false, unlocked = false, mood = 'title', timer;

function el(name) {
  if (!els[name]) {
    const a = new Audio(FILES[name]);
    a.loop = true; a.volume = 0; a.preload = 'auto';
    els[name] = a;
  }
  return els[name];
}

// Start the wanted track and slide every track's volume toward its goal.
function sync() {
  if (!unlocked) return;
  const target = on && !document.hidden ? mood : null;
  if (target) { const a = el(target); if (a.paused) a.play().catch(() => { /* blocked until a click */ }); }
  clearInterval(timer);
  timer = setInterval(() => {
    let moving = false;
    for (const [name, a] of Object.entries(els)) {
      const goal = name === target ? VOL : 0;
      const d = goal - a.volume;
      if (Math.abs(d) > 0.03) { a.volume = Math.min(1, Math.max(0, a.volume + Math.sign(d) * 0.03)); moving = true; }
      else { a.volume = goal; if (!goal && !a.paused) a.pause(); }
    }
    if (!moving) clearInterval(timer);
  }, 50);
}

export const music = {
  // Call from a click or key press: browsers only allow sound after one.
  unlock() { unlocked = true; if (on && el(mood).paused) sync(); },
  setOn(v) { on = v; sync(); },
  setMood(name) { if (FILES[name] && name !== mood) { mood = name; sync(); } },
};

document.addEventListener('visibilitychange', sync);
