import { de } from './de';
import { en } from './en';

export type Lang = 'de' | 'en';
const DICTS: Record<Lang, Record<string, string>> = { de, en };
let lang: Lang = 'de';

/** German for de-* devices, English for every other language. */
export function detectLang(): Lang {
  const nav = typeof navigator !== 'undefined' ? (navigator.languages?.[0] ?? navigator.language ?? 'de') : 'de';
  return nav.toLowerCase().startsWith('de') ? 'de' : 'en';
}
export function setLang(l: Lang): void {
  lang = l;
  if (typeof document !== 'undefined') document.documentElement.lang = l;
}
export const getLang = (): Lang => lang;

/** Text by key with {placeholders}. Missing English shows German, a missing key shows itself. */
export function t(key: string, p?: Record<string, string | number>): string {
  let s = DICTS[lang][key] ?? DICTS.de[key] ?? key;
  if (p) for (const k in p) s = s.split(`{${k}}`).join(String(p[k]));
  return s;
}
export const allKeys = (l: Lang): string[] => Object.keys(DICTS[l]);

/** Seconds as m:ss */
export const clock = (sec: number): string => `${Math.floor(sec / 60)}:${String(Math.floor(sec % 60)).padStart(2, '0')}`;
