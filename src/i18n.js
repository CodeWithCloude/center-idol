// Language tables + template lookup. Param values starting with "@" are looked up as keys.
import en from './lang/en.js';
import th from './lang/th.js';

export const LANGS = { en, th };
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
