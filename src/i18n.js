import { STR } from './text.js';
export { STR };

export const LANGS = [
  { code: 'hi', label: 'हिन्दी' }, { code: 'gu', label: 'ગુજરાતી' }, { code: 'bn', label: 'বাংলা' }, { code: 'en', label: 'English' },
  { code: 'bh', label: 'भोजपुरी' }, { code: 'as', label: 'অসমীয়া' }, { code: 'or', label: 'ଓଡ଼ିଆ' }, { code: 'mr', label: 'मराठी' },
];
const ORDER = ['en', 'hi', 'gu', 'bn', 'or', 'bh', 'as', 'mr'];

// Speech and date locales. Bhojpuri has no voice of its own, so it is read by a Hindi voice.
export const LOCALE = { hi: 'hi-IN', gu: 'gu-IN', bn: 'bn-IN', en: 'en-IN', bh: 'hi-IN', as: 'as-IN', or: 'or-IN', mr: 'mr-IN' };
export const HTML_LANG = { ...LOCALE, bh: 'bho' };

export const pick = (arr, lang) => arr[ORDER.indexOf(lang)] || arr[1] || arr[0];
export const t = (lang, key, vars) => {
  let s = STR[key] ? pick(STR[key], lang) : key;
  if (vars) for (const k in vars) s = s.replace(`{${k}}`, vars[k]);
  return s;
};
export const money = (n) => '₹' + Number(n).toLocaleString('en-IN');

// Browsers often lack Odia and Assamese dates and would silently switch to English.
const AGO = { or: ['ଏବେ', 'ମିନିଟ୍ ଆଗରୁ', 'ଘଣ୍ଟା ଆଗରୁ', 'ଦିନ ଆଗରୁ'], as: ['এতিয়া', 'মিনিট আগতে', 'ঘণ্টা আগতে', 'দিন আগতে'], bh: ['अबहीं', 'मिनट पहिले', 'घंटा पहिले', 'दिन पहिले'] };
export const ago = (lang, ts, now = Date.now()) => {
  const m = Math.max(0, Math.round((now - ts) / 60000)), h = Math.round(m / 60), d = Math.round(m / 1440);
  const own = AGO[lang];
  if (own) return m < 1 ? own[0] : m < 60 ? `${m} ${own[1]}` : m < 1440 ? `${h} ${own[2]}` : `${d} ${own[3]}`;
  const f = new Intl.RelativeTimeFormat(`${LOCALE[lang]}-u-nu-latn`, { numeric: 'auto' });
  return m < 60 ? f.format(-m, 'minute') : m < 1440 ? f.format(-h, 'hour') : f.format(-d, 'day');
};
