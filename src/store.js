// Browser storage: prefs (language, music on/off), current run, ending book.
const K = { prefs: 'center.prefs', save: 'center.save', book: 'center.endings' };
const read = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* storage full or blocked */ } };

export const loadPrefs = () => read(K.prefs, { lang: 'en' });
export const savePrefs = p => write(K.prefs, p);
export const loadGame = () => { const g = read(K.save, null); return g && g.v === 2 ? g : null; };
export const saveGame = g => write(K.save, g);
export const clearGame = () => { try { localStorage.removeItem(K.save); } catch { /* ignore */ } };
export const loadBook = () => read(K.book, []);
export function addEnding(id) {
  const b = loadBook();
  if (b.includes(id)) return false;
  b.push(id); write(K.book, b);
  return true;
}
