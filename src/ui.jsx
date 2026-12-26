import { createContext, useContext, useEffect, useRef, useState } from 'react';
import { t as tr, money, LOCALE, pick, ago } from './i18n.js';
import { sector, monthly, rating, user, places } from './store.js';
import { place, PLACES } from './data.js';

const CODES = { Hindi: 'hi', Bengali: 'bn', Bhojpuri: 'bho', Assamese: 'as', Odia: 'or', Gujarati: 'gu', Marathi: 'mr', Urdu: 'ur', Telugu: 'te', Tamil: 'ta' };
function langName(name, lang) {
  try { return (CODES[name] && new Intl.DisplayNames([LOCALE[lang]], { type: 'language', fallback: 'none' }).of(CODES[name])) || name; } catch { return name; }
}

export const Ctx = createContext(null);
export function useApp() {
  const x = useContext(Ctx);
  const { lang } = x.s;
  const t = (k, v) => tr(lang, k, v);
  const secName = (id) => pick(sector(x.s, id).n, lang);
  return {
    ...x, lang, t, secName,
    title: (j, l = lang) => `${j.sector === 'cad' && j.level === 'designer' ? 'CAD' : pick(sector(x.s, j.sector).n, l)} ${tr(l, j.level)}`, // not "CAD design designer"
    speaks: (w) => w.langs.map((n) => langName(n, lang)).join(', '),
    where: (o) => [place(lang, o.area), place(lang, o.city)].filter(Boolean).join(', '),
    when: (ts) => ago(lang, ts),
    needs: (j) => (j.exp ? `${j.exp}+ ${t('years')}` : t('fresher')),
  };
}

export const JobSearchLogo = ({ size = 38 }) => (
  <span className="logo" style={{ width: size, height: size }} aria-hidden="true">
    <svg width={size * 0.62} height={size * 0.62} viewBox="0 0 32 32" fill="none">
      <path d="M11 10V7a2.5 2.5 0 0 1 2.5-2.5h5A2.5 2.5 0 0 1 21 7v3" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" />
      <rect x="4" y="10" width="24" height="17" rx="3.5" fill="#fff" /><path d="M4 16h24" stroke="#E2E8F0" strokeWidth="1.5" />
      <circle cx="15" cy="18" r="4.2" stroke="#2563EB" strokeWidth="2.4" fill="#EFF6FF" /><path d="M18.2 21.2 22 25" stroke="#2563EB" strokeWidth="2.6" strokeLinecap="round" />
    </svg>
  </span>
);
export const Brand = ({ size, onClick }) => (
  <button type="button" className="brand" onClick={onClick} lang="hi"><JobSearchLogo size={size} /><span><b>रोज़गार <i>सेतु</i></b><small>जॉब सर्च व करियर पोर्टल</small></span></button>
);

export const Btn = ({ kind = 'outline', ...p }) => <button type="button" className={`btn ${kind}`} {...p} />;
export const Tag = ({ tone = '', children }) => <span className={`tag ${tone}`}>{children}</span>;
export const Chip = ({ on, ...p }) => <button type="button" className="chip" aria-pressed={!!on} {...p} />;

export function Stars({ id }) {
  const { s, t } = useApp();
  const r = rating(s, id);
  return r ? <span className="rating">★ {r.avg} ({r.count})</span> : <span className="tag">{t('newHere')}</span>;
}
export const Verified = ({ u }) => { const { t } = useApp(); return u?.verified ? <span className="ok">✓ {t('verified')}</span> : null; };

export function Wage({ x }) {
  const { t } = useApp();
  if (!x.wage) return null;
  return <span className="wage"><b>{money(x.wage)}</b> / {t(x.per)}{x.per === 'day' && <small> ({t('perMonthEst', { x: money(monthly(x)) })})</small>}</span>;
}

/* Every pop-up. Esc, the backdrop and the phone's back button all close it. */
export function Modal({ title, children, foot, onClose, wide }) {
  const { t } = useApp();
  const ref = useRef();
  useEffect(() => { const d = ref.current; d.showModal(); return () => d.close(); }, []);
  return (
    <dialog ref={ref} className={`modal ${wide ? 'wide' : ''}`} aria-label={title} onCancel={(e) => { e.preventDefault(); onClose(); }} onClose={onClose} onClick={(e) => e.target === ref.current && onClose()}>
      <div className="modal-in">
        <header><h2>{title}</h2><button type="button" className="x" onClick={onClose} aria-label={t('close')}>✕</button></header>
        <div className="modal-body">{children}</div>
        {foot && <footer>{foot}</footer>}
      </div>
    </dialog>
  );
}

export const Field = ({ label, error, children }) => <label className="field"><span>{label}</span>{children}{error && <em role="alert">{error}</em>}</label>;
export const Group = ({ label, error, children }) => <fieldset className="field"><legend>{label}</legend><div className="chips">{children}</div>{error && <em role="alert">{error}</em>}</fieldset>;
export const onEnter = (fn) => (e) => { if (e.key === 'Enter' && e.target.tagName === 'INPUT') { e.preventDefault(); fn(); } };

export function CitySelect({ value, onChange }) {
  const { t, lang } = useApp();
  return <select value={value} onChange={(e) => onChange(e.target.value)} aria-label={t('city')}>{Object.entries(PLACES).map(([st, cs]) => <optgroup key={st} label={st}>{cs.map((c) => <option key={c} value={c}>{place(lang, c)}</option>)}</optgroup>)}</select>;
}
export function WageInput({ f, set, id }) {
  const { t } = useApp();
  return <div className="pair"><input id={id} type="number" min="0" inputMode="numeric" value={f.wage} onChange={(e) => set('wage')(e.target.value)} />
    <select value={f.per} onChange={(e) => set('per')(e.target.value)} aria-label={t('salaryWage')}>{['day', 'month', 'piece'].map((p) => <option key={p} value={p}>/ {t(p)}</option>)}</select></div>;
}
export const Toggle = ({ label, sub, on, onChange }) => <label className="toggle"><span><b>{label}</b>{sub}</span><input type="checkbox" role="switch" checked={on} onChange={(e) => onChange(e.target.checked)} /></label>;
export const Empty = ({ children, action }) => <div className="empty"><p>{children}</p>{action}</div>;

export function Listen({ text }) {
  const { t, lang, toast } = useApp();
  const [on, setOn] = useState(false);
  const synth = window.speechSynthesis;
  useEffect(() => () => synth?.cancel(), []);
  if (!synth) return null;
  const go = () => {
    if (on) { synth.cancel(); return setOn(false); }
    const code = LOCALE[lang], voices = synth.getVoices();
    const voice = voices.find((v) => v.lang.replace('_', '-') === code) || voices.find((v) => v.lang.startsWith(code.slice(0, 2)));
    if (voices.length && !voice) return toast(t('noVoice'));
    synth.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = code; if (voice) u.voice = voice; u.rate = 0.9;
    u.onend = () => setOn(false);
    u.onerror = (e) => { setOn(false); if (e.error !== 'canceled' && e.error !== 'interrupted') toast(t('noVoice')); };
    setOn(true); synth.speak(u);
  };
  return <Btn onClick={go}>{on ? '⏹' : '🔊'} {t(on ? 'stop' : 'listen')}</Btn>;
}

export function Mic({ onText }) {
  const { t, lang } = useApp();
  const [on, setOn] = useState(false);
  const rec = useRef();
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  useEffect(() => () => rec.current?.abort(), []);
  // Embedded previews block the microphone, so the button would do nothing there.
  if (!SR || document.featurePolicy?.allowsFeature?.('microphone') === false) return null;
  const talk = () => {
    if (on) return rec.current?.stop();
    const r = (rec.current = new SR());
    r.lang = LOCALE[lang];
    r.onresult = (e) => onText(e.results[0][0].transcript.replace(/[।.?!]+$/, ''));
    r.onend = r.onerror = () => setOn(false);
    try { r.start(); setOn(true); } catch { setOn(false); }
  };
  return <button type="button" className={`mic ${on ? 'hot' : ''}`} onClick={talk} aria-label={t(on ? 'listening' : 'speakSearch')} title={t('speakSearch')}>🎤</button>;
}

export function useJobText() {
  const { s, t, title, where, needs } = useApp();
  return (j) => [title(j), user(s, j.by)?.name, where(j), `${money(j.wage)} / ${t(j.per)}`, t(j.type),
    j.shifts.length ? `${t('shiftTiming')}: ${j.shifts.map((x) => t(x)).join(', ')}` : '', t('left', { x: places(s, j) }),
    `${t('experience')}: ${needs(j)}`, j.perks.length ? `${t('offers')}: ${j.perks.map((x) => t(x)).join(', ')}` : ''].filter(Boolean);
}
export const waLink = (text, phone = '') => `https://wa.me/${phone && '91' + phone}?text=${encodeURIComponent(text)}`;
