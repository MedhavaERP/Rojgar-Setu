import { createContext, useContext, useEffect, useRef, useState } from 'react';
import { t as tr, money, HTML_LANG, pick, ago } from './i18n.js';
import { sector, monthly, rating, user, places } from './store.js';
import { place, PLACES } from './data.js';

export const Ctx = createContext(null);
export function useApp() {
  const x = useContext(Ctx);
  const lang = x.s.lang || 'hi';
  const t = (k, v) => tr(lang, k, v);
  const secName = (id) => pick(sector(x.s, id).n, lang);
  return {
    ...x, lang, t, secName,
    title: (j) => `${secName(j.sector)} ${t(j.level)}`,
    where: (o) => [place(lang, o.area), place(lang, o.city)].filter(Boolean).join(', '),
    when: (ts) => ago(lang, ts),
  };
}

const P = {
  jobs: 'M4 8h16v12H4zM9 8V4h6v4M4 13h16', search: 'M11 4a7 7 0 100 14 7 7 0 000-14zM16 16l5 5', user: 'M12 3a4.5 4.5 0 100 9 4.5 4.5 0 000-9zM4 21c0-5 4-7 8-7s8 2 8 7',
  people: 'M9 4a4 4 0 100 8 4 4 0 000-8zM2 20c0-4 3-6 7-6s7 2 7 6M16 4.500a4 4 0 010 7M18 14c2.500.5 4 2.500 4 6', mark: 'M6 3h12v18l-6-5-6 5z', plus: 'M12 5v14M5 12h14',
  list: 'M5 4h14v17H5zM9 9h6M9 13h6M9 17h3', phone: 'M6 3h4l2 5-3 2a12 12 0 005 5l2-3 5 2v4a3 3 0 01-3 3C10 21 3 14 3 6a3 3 0 013-3z', send: 'M21 3L10 14M21 3l-7 18-4-7-7-4z',
  pin: 'M12 21s7-6.500 7-12a7 7 0 10-14 0c0 5.500 7 12 7 12zM12 6.500a2.500 2.500 0 100 5 2.500 2.500 0 000-5z', back: 'M15 4l-8 8 8 8', x: 'M5 5l14 14M19 5L5 19', check: 'M4 12.500l5.500 5.500L20 7',
  speak: 'M4 9v6h4l5 4V5L8 9zM16.500 8.500a5 5 0 010 7M19 6a9 9 0 010 12', stop: 'M6 6h12v12H6z', mic: 'M12 3a3 3 0 00-3 3v5a3 3 0 006 0V6a3 3 0 00-3-3zM5 11a7 7 0 0014 0M12 18v3', out: 'M10 4H4v16h6M15 8l4 4-4 4M19 12H9',
  globe: 'M12 3a9 9 0 100 18 9 9 0 000-18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18', flag: 'M5 21V4h13l-3 4 3 4H5', lock: 'M5 11h14v10H5zM8 11V7a4 4 0 018 0v4', chart: 'M5 20V10M12 20V4M19 20v-7', up: 'M12 16V4M7 9l5-5 5 5M4 20h16', tag: 'M4 4h8l8 8-8 8-8-8zM8 8h.01',
};
export const Icon = ({ n, size = 22, fill }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={fill ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={P[n]} /></svg>
);

export const Btn = ({ kind = '', icon, children, ...p }) => (
  <button type="button" className={`btn ${kind}`} {...p}>{icon && <Icon n={icon} size={20} />}{children && <span>{children}</span>}</button>
);
export const Chip = ({ on, ...p }) => <button type="button" className="chip" aria-pressed={!!on} {...p} />;
export const Tag = ({ tone = '', children }) => <span className={`tag ${tone}`}>{children}</span>;

export function Stars({ id }) {
  const { s, t } = useApp();
  const r = rating(s, id);
  if (!r) return <span className="stars none">{t('newHere')}</span>;
  return <span className="stars" aria-label={`${r.avg} / 5`}><b>★ {r.avg}</b> ({r.count})</span>;
}

export function Wage({ x, big }) {
  const { t } = useApp();
  if (!x.wage) return null;
  const m = monthly(x);
  return (
    <span className={`wage ${big ? 'big' : ''}`}>
      <b>{money(x.wage)}</b><i> / {t(x.per)}</i>
      {x.per === 'day' && <small>{t('perMonthEst', { x: money(m) })}</small>}
    </span>
  );
}

/* ── Bottom sheet on phones, side panel on desktop. Esc and the phone's back button both close it. ── */
export function Sheet({ title, children, foot, onClose }) {
  const { t } = useApp();
  const ref = useRef();
  useEffect(() => { const d = ref.current; d.showModal(); return () => d.close(); }, []);
  return (
    <dialog ref={ref} className="sheet" aria-label={title} onCancel={(e) => { e.preventDefault(); onClose(); }} onClick={(e) => e.target === ref.current && onClose()}>
      <div className="sheet-in">
        <header><h2>{title}</h2><button type="button" className="round" onClick={onClose} aria-label={t('close')}><Icon n="x" /></button></header>
        <div className="sheet-body">{children}</div>
        {foot && <footer>{foot}</footer>}
      </div>
    </dialog>
  );
}

export function Field({ label, error, children }) {
  return <label className="field"><span>{label}</span>{children}{error && <em role="alert">{error}</em>}</label>;
}
export const Group = ({ label, error, children }) => (
  <fieldset className="field"><legend>{label}</legend><div className="chips">{children}</div>{error && <em role="alert">{error}</em>}</fieldset>
);
export function CitySelect({ value, onChange, any }) {
  const { t, lang } = useApp();
  return (
    <select value={value} onChange={(e) => onChange(e.target.value)} aria-label={t('city')}>
      {any && <option value="">{t('allCities')}</option>}
      {Object.entries(PLACES).map(([st, cs]) => <optgroup key={st} label={st}>{cs.map((c) => <option key={c} value={c}>{place(lang, c)}</option>)}</optgroup>)}
    </select>
  );
}

/* ── Reading a job aloud ── */
export function Listen({ text }) {
  const { t, lang, toast } = useApp();
  const [on, setOn] = useState(false);
  const synth = window.speechSynthesis;
  useEffect(() => () => synth?.cancel(), []);
  if (!synth) return null;
  const go = () => {
    if (on) { synth.cancel(); return setOn(false); }
    const code = HTML_LANG[lang];
    const voices = synth.getVoices();
    const voice = voices.find((v) => v.lang.replace('_', '-') === code) || voices.find((v) => v.lang.startsWith(lang));
    if (voices.length && !voice) return toast(t('noVoice'));
    synth.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = code; if (voice) u.voice = voice; u.rate = 0.9;
    u.onend = () => setOn(false);
    u.onerror = (e) => { setOn(false); if (e.error !== 'canceled' && e.error !== 'interrupted') toast(t('noVoice')); };
    setOn(true); synth.speak(u);
  };
  return <Btn kind="soft" icon={on ? 'stop' : 'speak'} onClick={go}>{t(on ? 'stop' : 'listen')}</Btn>;
}

export function useJobText() {
  const { s, t, title, where } = useApp();
  return (j) => [title(j), user(s, j.by)?.name, where(j), `${money(j.wage)} / ${t(j.per)}`, t(j.type),
    j.shifts.length ? `${t('shift')}: ${j.shifts.map((x) => t(x)).join(', ')}` : '', t('left', { x: places(s, j) }),
    j.exp ? `${t('experience')}: ${j.exp}+ ${t('years')}` : t('fresher'),
    j.perks.length ? `${t('offers')}: ${j.perks.map((x) => t(x)).join(', ')}` : ''].filter(Boolean);
}

export function SearchBox({ value, onChange, label }) {
  const { t, lang } = useApp();
  const [on, setOn] = useState(false);
  const rec = useRef();
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  // Embedded previews block the microphone, so the button would do nothing there.
  const mic = SR && document.featurePolicy?.allowsFeature?.('microphone') !== false;
  useEffect(() => () => rec.current?.abort(), []);
  const talk = () => {
    if (on) return rec.current?.stop();
    const r = (rec.current = new SR());
    r.lang = HTML_LANG[lang];
    r.onresult = (e) => onChange(e.results[0][0].transcript.replace(/[।.?!]+$/, ''));
    r.onend = r.onerror = () => setOn(false);
    try { r.start(); setOn(true); } catch { setOn(false); }
  };
  return (
    <div className="search">
      <Icon n="search" size={20} />
      <input type="search" value={value} onChange={(e) => onChange(e.target.value)} placeholder={on ? t('listening') : label} aria-label={label} />
      {mic && <button type="button" className={`round ${on ? 'hot' : ''}`} onClick={talk} aria-label={t('speakSearch')}><Icon n="mic" size={20} /></button>}
    </div>
  );
}

export const Empty = ({ children, action }) => <div className="empty"><p>{children}</p>{action}</div>;
