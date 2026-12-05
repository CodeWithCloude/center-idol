// Language tables + template lookup. Param values starting with "@" are looked up as keys.
import en from './lang/en.js';
import th from './lang/th.js';
import enMore from './lang/en-more.js';
import thMore from './lang/th-more.js';
import { PACK_TEXT } from './data/events.js';
import { TALK_TEXT } from './data/talk.js';

export const LANGS = { en: { ...en, ...enMore, ...PACK_TEXT.en, ...TALK_TEXT.en }, th: { ...th, ...thMore, ...PACK_TEXT.th, ...TALK_TEXT.th } };
let cur = 'en';
export const getLang = () => cur;
export const setLang = l => { cur = LANGS[l] ? l : 'en'; };

export function t(k, p) {
  let s = LANGS[cur][k] ?? LANGS.en[k] ?? k;
  if (p) s = s.replace(/\{(\w+)\}/g, (m, n) => {
    let v = p[n];
    if (typeof v === 'string' && v[0] === '@') v = t(v.slice(1));
    return v ?? m;
  });
  return s;
}
