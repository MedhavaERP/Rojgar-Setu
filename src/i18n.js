import { STR } from './text.js';
import { NAMES } from './names.js';
export { STR };

export const LANGS = [
  { code: 'hi', label: 'हिन्दी' }, { code: 'gu', label: 'ગુજરાતી' }, { code: 'bn', label: 'বাংলা' }, { code: 'en', label: 'English' },
  { code: 'mr', label: 'मराठी' }, { code: 'te', label: 'తెలుగు' }, { code: 'ta', label: 'தமிழ்' }, { code: 'kn', label: 'ಕನ್ನಡ' }, { code: 'ml', label: 'മലയാളം' },
  { code: 'pa', label: 'ਪੰਜਾਬੀ' }, { code: 'or', label: 'ଓଡ଼ିଆ' }, { code: 'as', label: 'অসমীয়া' }, { code: 'bh', label: 'भोजपुरी' }, { code: 'ur', label: 'اردو' },
  { code: 'mai', label: 'मैथिली' }, { code: 'raj', label: 'राजस्थानी' }, { code: 'kok', label: 'कोंकणी' }, { code: 'sat', label: 'ᱥᱟᱱᱛᱟᱲᱤ (beta)' },
];
const ORDER = ['en', 'hi', 'gu', 'bn', 'or', 'bh', 'as', 'mr', 'te', 'ta', 'kn', 'ml', 'pa', 'ur', 'mai', 'raj', 'kok', 'sat'];

// Speech and date locales. Bhojpuri, Maithili and Rajasthani have no voice of their own, so a Hindi voice reads them; Marathi reads Konkani.
export const LOCALE = { hi: 'hi-IN', gu: 'gu-IN', bn: 'bn-IN', en: 'en-IN', bh: 'hi-IN', as: 'as-IN', or: 'or-IN', mr: 'mr-IN', te: 'te-IN', ta: 'ta-IN', kn: 'kn-IN', ml: 'ml-IN', pa: 'pa-IN', ur: 'ur-IN', mai: 'hi-IN', raj: 'hi-IN', kok: 'mr-IN', sat: 'sat-IN' };
export const isRtl = (lang) => lang === 'ur';
export const HTML_LANG = { ...LOCALE, bh: 'bho', mai: 'mai', raj: 'raj', kok: 'kok', sat: 'sat' };

// Places and machine names in the chosen language; anything a person typed stays as typed.
export const nameAll = (x) => NAMES[x] || [x];
export const nameIn = (lang, x) => (x ? pick(nameAll(x), lang) : '');

// Languages a karigar speaks. Browsers know most of these, but not always in Punjabi, Odia or Assamese.
const SPOKEN = { Hindi: 'hi', Bengali: 'bn', Bhojpuri: 'bho', Assamese: 'as', Odia: 'or', Gujarati: 'gu', Marathi: 'mr', Telugu: 'te', Tamil: 'ta', Kannada: 'kn', Malayalam: 'ml', Punjabi: 'pa', Urdu: 'ur' };
const SPOKEN_IN = {
  sat: { Hindi: 'ᱦᱤᱱᱫᱤ', Bengali: 'ᱵᱟᱝᱜᱽᱞᱟ', Bhojpuri: 'ᱵᱷᱳᱡᱽᱯᱩᱨᱤ', Assamese: 'ᱚᱥᱚᱢᱤᱭᱟ', Odia: 'ᱳᱲᱤᱭᱟ', Gujarati: 'ᱜᱩᱡᱽᱨᱟᱛᱤ', Marathi: 'ᱢᱚᱨᱟᱴᱷᱤ', Telugu: 'ᱛᱮᱞᱩᱜᱩ', Tamil: 'ᱛᱚᱢᱤᱞ', Kannada: 'ᱠᱚᱱᱱᱚᱲ', Malayalam: 'ᱢᱚᱞᱭᱟᱞᱚᱢ', Punjabi: 'ᱯᱚᱱᱡᱟᱵᱤ', Urdu: 'ᱩᱨᱫᱩ' },
  pa: { Hindi: 'ਹਿੰਦੀ', Bengali: 'ਬੰਗਾਲੀ', Bhojpuri: 'ਭੋਜਪੁਰੀ', Assamese: 'ਅਸਾਮੀ', Odia: 'ਉੜੀਆ', Gujarati: 'ਗੁਜਰਾਤੀ', Marathi: 'ਮਰਾਠੀ', Telugu: 'ਤੇਲਗੂ', Tamil: 'ਤਾਮਿਲ', Kannada: 'ਕੰਨੜ', Malayalam: 'ਮਲਿਆਲਮ', Punjabi: 'ਪੰਜਾਬੀ', Urdu: 'ਉਰਦੂ' },
  or: { Hindi: 'ହିନ୍ଦୀ', Bengali: 'ବଙ୍ଗଳା', Bhojpuri: 'ଭୋଜପୁରୀ', Assamese: 'ଅସମୀୟା', Odia: 'ଓଡ଼ିଆ', Gujarati: 'ଗୁଜରାଟୀ', Marathi: 'ମରାଠୀ', Telugu: 'ତେଲୁଗୁ', Tamil: 'ତାମିଲ', Kannada: 'କନ୍ନଡ', Malayalam: 'ମାଲାୟାଲମ', Punjabi: 'ପଞ୍ଜାବୀ', Urdu: 'ଉର୍ଦ୍ଦୁ' },
  as: { Hindi: 'হিন্দী', Bengali: 'বাংলা', Bhojpuri: 'ভোজপুৰী', Assamese: 'অসমীয়া', Odia: 'ওড়িয়া', Gujarati: 'গুজৰাটী', Marathi: 'মাৰাঠী', Telugu: 'তেলুগু', Tamil: 'তামিল', Kannada: 'কন্নড়', Malayalam: 'মালায়ালম', Punjabi: 'পাঞ্জাবী', Urdu: 'উৰ্দু' },
};
export function spoken(lang, name) {
  if (SPOKEN_IN[lang]?.[name]) return SPOKEN_IN[lang][name];
  try { return (SPOKEN[name] && new Intl.DisplayNames([LOCALE[lang]], { type: 'language', fallback: 'none' }).of(SPOKEN[name])) || name; } catch { return name; }
}

export const pick = (arr, lang) => arr[ORDER.indexOf(lang)] || arr[1] || arr[0];
export const t = (lang, key, vars) => {
  let s = STR[key] ? pick(STR[key], lang) : key;
  if (vars) for (const k in vars) s = s.replace(`{${k}}`, vars[k]);
  return s;
};
export const money = (n) => '₹' + Number(n).toLocaleString('en-IN');

// Browsers often lack dates in these languages and would silently switch to English.
const AGO = { or: ['ଏବେ', 'ମିନିଟ୍ ଆଗରୁ', 'ଘଣ୍ଟା ଆଗରୁ', 'ଦିନ ଆଗରୁ'], as: ['এতিয়া', 'মিনিট আগতে', 'ঘণ্টা আগতে', 'দিন আগতে'], bh: ['अबहीं', 'मिनट पहिले', 'घंटा पहिले', 'दिन पहिले'],
  te: ['ఇప్పుడే', 'నిమిషాల క్రితం', 'గంటల క్రితం', 'రోజుల క్రితం'], ta: ['இப்போது', 'நிமிடம் முன்', 'மணி நேரம் முன்', 'நாள் முன்'], kn: ['ಈಗ', 'ನಿಮಿಷದ ಹಿಂದೆ', 'ಗಂಟೆ ಹಿಂದೆ', 'ದಿನದ ಹಿಂದೆ'],
  ml: ['ഇപ്പോൾ', 'മിനിറ്റ് മുമ്പ്', 'മണിക്കൂർ മുമ്പ്', 'ദിവസം മുമ്പ്'], pa: ['ਹੁਣੇ', 'ਮਿੰਟ ਪਹਿਲਾਂ', 'ਘੰਟੇ ਪਹਿਲਾਂ', 'ਦਿਨ ਪਹਿਲਾਂ'], ur: ['ابھی', 'منٹ پہلے', 'گھنٹے پہلے', 'دن پہلے'],
  mai: ['एखन', 'मिनट पहिने', 'घंटा पहिने', 'दिन पहिने'], raj: ['अबार', 'मिनट पैली', 'घंटा पैली', 'दिन पैली'], kok: ['आतां', 'मिन्टां आदीं', 'वरां आदीं', 'दीस आदीं'], sat: ['ᱱᱤᱛᱚᱜ', 'ᱴᱤᱯᱤᱡ ᱞᱟᱦᱟ', 'ᱴᱟᱲᱟᱝ ᱞᱟᱦᱟ', 'ᱢᱟᱦᱟᱸ ᱞᱟᱦᱟ'] };
export const ago = (lang, ts, now = Date.now()) => {
  const m = Math.max(0, Math.round((now - ts) / 60000)), h = Math.round(m / 60), d = Math.round(m / 1440);
  const own = AGO[lang];
  if (own) return m < 1 ? own[0] : m < 60 ? `${m} ${own[1]}` : m < 1440 ? `${h} ${own[2]}` : `${d} ${own[3]}`;
  const f = new Intl.RelativeTimeFormat(`${LOCALE[lang]}-u-nu-latn`, { numeric: 'auto' });
  return m < 60 ? f.format(-m, 'minute') : m < 1440 ? f.format(-h, 'hour') : f.format(-d, 'day');
};
