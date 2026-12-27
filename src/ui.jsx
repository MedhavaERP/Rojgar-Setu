import { createContext, useContext, useEffect, useRef, useState } from 'react';
import { t as tr, money, LOCALE, pick, ago, nameIn, spoken, isRtl } from './i18n.js';
import { sector, sectors, monthly, rating, user, places } from './store.js';
import { PLACES, HUBS, CITIES, GROUPS, SECTORS, stateOf } from './data.js';
import { dye } from './Swatch.jsx';
import { Users, Store, Factory, Inbox, Flag, BadgeCheck, Layers, Upload, Zap, Globe, Settings, UserRound, BriefcaseBusiness, Plus, Wallet, MapPin, Clock, Search, ShieldCheck, MessageCircle, HandCoins, Scale, Pencil, Phone, Lock, Languages, TriangleAlert, CircleCheck, Info, Smartphone, Square, Volume2, Mic as MicIcon, X, Bookmark, Check, Star, ArrowLeft, ArrowRight, House, CalendarDays, Timer, FileText, SlidersHorizontal, LogOut } from 'lucide-react';

export const Ctx = createContext(null);
export function useApp() {
  const x = useContext(Ctx);
  const { lang } = x.s;
  const t = (k, v) => tr(lang, k, v);
  const secName = (id) => pick(sector(x.s, id).n, lang);
  return {
    ...x, lang, t, secName,
    title: (j, l = lang) => sector(x.s, j.sector).g ? pick(sector(x.s, j.sector).n, l) : `${j.sector === 'cad' && j.level === 'designer' ? 'CAD' : pick(sector(x.s, j.sector).n, l)} ${tr(l, j.level)}`, // not "CAD design designer"
    speaks: (w) => w.langs.map((n) => spoken(lang, n)).join(', '),
    where: (o) => [nameIn(lang, o.area), nameIn(lang, o.city), o.area ? '' : nameIn(lang, stateOf(o))].filter((v, i, a) => v && a.indexOf(v) === i).join(', '),
    skill: (x_) => nameIn(lang, x_),
    when: (ts) => ago(lang, ts),
    needs: (j) => (j.exp ? `${j.exp}+ ${t('years')}` : t('fresher')),
  };
}

const ICONS = { Users, Store, Factory, Inbox, Flag, BadgeCheck, Layers, Upload, Zap, Globe, Settings, UserRound, BriefcaseBusiness, Plus, Wallet, MapPin, Clock, Search, ShieldCheck, MessageCircle, HandCoins, Scale, Pencil, Phone, Lock, Languages, TriangleAlert, CircleCheck, Info, Smartphone, Square, Volume2, Mic: MicIcon, X, Bookmark, Check, Star, ArrowLeft, ArrowRight, House, CalendarDays, Timer, FileText, SlidersHorizontal, LogOut };
export const Ic = ({ n, fill, size }) => { const I = ICONS[n]; return <I className="ic" size={size || '1.15em'} strokeWidth={2} fill={fill ? 'currentColor' : 'none'} aria-hidden="true" />; };

/* The mark: two needles stand as the towers of a bridge, and one thread runs through their eyes as its cable. */
export const Mark = ({ size = 40 }) => (
  <svg className="mark" width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
    <rect width="64" height="64" rx="15" fill="#1F63E9" />
    <path fillRule="evenodd" fill="#FFB648" d="M20 7c2.900 0 4.200 2.700 4.200 6.500C24.200 27 22.400 46 20 58c-2.400-12-4.200-31-4.200-44.500C15.800 9.700 17.100 7 20 7zm0 4c-1 0-1.500 1.500-1.500 3.500s.5 3.500 1.500 3.500 1.500-1.500 1.500-3.500S21 11 20 11zM44 7c2.900 0 4.200 2.700 4.200 6.500C48.200 27 46.400 46 44 58c-2.400-12-4.200-31-4.200-44.500C39.800 9.700 41.100 7 44 7zm0 4c-1 0-1.500 1.500-1.500 3.500s.5 3.500 1.500 3.500 1.500-1.500 1.500-3.500S45 11 44 11z" />
    <path d="M5 34C12 30 17 24 20 14.500 25 35 39 35 44 14.500 47 24 52 30 59 34" fill="none" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M5 44h54" stroke="#fff" strokeWidth="4.4" strokeLinecap="round" />
  </svg>
);
export const Brand = ({ size, onClick }) => (
  <button type="button" className="brand" onClick={onClick} lang="hi"><Mark size={size} /><span><b>रोज़गार <i>सेतु</i></b><small>जॉब सर्च व करियर पोर्टल</small></span></button>
);
export const Mono = ({ u }) => <span className="mono" style={{ background: dye(SECTORS.find((x) => x.id === u.sector)?.g || u.sector) }} aria-hidden="true">{u.name.replace(/^(Md\.|Shree)\s+/, '').split(/\s+/).slice(0, 2).map((w) => [...w][0]).join('')}</span>;

export const Btn = ({ kind = 'outline', ...p }) => <button type="button" className={`btn ${kind}`} {...p} />;
export const Tag = ({ tone = '', children }) => <span className={`tag ${tone}`}>{children}</span>;
export const Chip = ({ on, ...p }) => <button type="button" className="chip" aria-pressed={!!on} {...p} />;

export function Stars({ id }) {
  const { s, t } = useApp();
  const r = rating(s, id);
  return r ? <span className="rating"><Ic n="Star" fill /> {r.avg} ({r.count})</span> : <span className="tag">{t('newHere')}</span>;
}
export const Verified = ({ u }) => { const { t } = useApp(); return u?.verified ? <span className="ok"><Ic n="BadgeCheck" /> {t('verified')}</span> : null; };

export function Wage({ x }) {
  const { t, lang } = useApp();
  if (!x.wage) return null;
  const month = isRtl(lang) ? `\u2066${money(monthly(x))}\u2069` : money(monthly(x)); // keeps ₹ in front in right-to-left text
  return <span className="wage"><b>{money(x.wage)}</b> / {t(x.per)}{x.per === 'day' && <small> ({t('perMonthEst', { x: month })})</small>}</span>;
}

/* Every pop-up. Esc, the backdrop and the phone's back button all close it. */
export function Modal({ title, children, foot, onClose, wide }) {
  const { t } = useApp();
  const ref = useRef();
  useEffect(() => { const d = ref.current; d.showModal(); return () => d.close(); }, []);
  return (
    <dialog ref={ref} className={`modal ${wide ? 'wide' : ''}`} aria-label={title} onCancel={(e) => { e.preventDefault(); onClose(); }} onClose={onClose} onClick={(e) => e.target === ref.current && onClose()}>
      <div className="modal-in">
        <header><h2>{title}</h2><button type="button" className="x" onClick={onClose} aria-label={t('close')}><Ic n="X" /></button></header>
        <div className="modal-body">{children}</div>
        {foot && <footer>{foot}</footer>}
      </div>
    </dialog>
  );
}

export const Field = ({ label, error, children }) => <label className="field"><span>{label}</span>{children}{error && <em role="alert">{error}</em>}</label>;
export const Group = ({ label, error, children }) => <fieldset className="field"><legend>{label}</legend><div className="chips">{children}</div>{error && <em role="alert">{error}</em>}</fieldset>;
export const onEnter = (fn) => (e) => { if (e.key === 'Enter' && e.target.tagName === 'INPUT') { e.preventDefault(); fn(); } };

/* A place: textile hubs first, then every state, then a box for a village or PIN code that is not listed. */
export function PlaceSelect({ f, setF, error }) {
  const { t, lang } = useApp();
  const [typing, setTyping] = useState(!!f.city && !CITIES.includes(f.city));
  const list = (cs) => cs.map((c) => <option key={c} value={c}>{nameIn(lang, c)}</option>);
  const change = (v) => { setTyping(v === '?'); setF((x) => ({ ...x, city: v === '?' ? '' : v, state: '', area: '' })); };
  return <>
    <Field label={t('city')} error={error}><select id="city" value={typing ? '?' : f.city} onChange={(e) => change(e.target.value)}>
      <option value="">{t('choosePlace')}</option><option value="?">{t('otherPlace')}</option>
      <optgroup label={`★ ${t('suratLocations')}`}>{list(HUBS)}</optgroup>
      {Object.entries(PLACES).map(([st, cs]) => <optgroup key={st} label={nameIn(lang, st)}>{list(cs.filter((c) => !HUBS.includes(c)))}</optgroup>).filter((g) => g.props.children.length)}
    </select></Field>
    {typing && <><Field label={t('placeName')}><input id="city-name" maxLength={50} value={f.city} onChange={(e) => setF((x) => ({ ...x, city: e.target.value }))} /></Field>
      <Field label={t('state')}><StateSelect id="state" value={f.state || ''} onChange={(state) => setF((x) => ({ ...x, state }))} /></Field></>}
  </>;
}
export function StateSelect({ value, onChange, any, id, count }) {
  const { t, lang } = useApp();
  return <select id={id} value={value} onChange={(e) => onChange(e.target.value)} aria-label={t('state')}><option value="">{any ? t('allIndia') : '—'}</option>{Object.keys(PLACES).map((st) => <option key={st} value={st}>{nameIn(lang, st)}{count ? ` (${count(st)})` : ''}</option>)}</select>;
}
// Every kind of work, textile first.
export function WorkOptions({ only }) {
  const { s, t, secName } = useApp();
  const all = sectors(s).filter((x) => !only || only(x));
  return [undefined, ...GROUPS].map((g) => [g, all.filter((x) => x.g === g)]).filter(([, l]) => l.length).map(([g, l]) => <optgroup key={g || 'tex'} label={t('g_' + (g || 'tex'))}>{l.map((x) => <option key={x.id} value={x.id}>{secName(x.id)}</option>)}</optgroup>);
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
  return <Btn onClick={go}>{on ? <Ic n="Square" /> : <Ic n="Volume2" />} {t(on ? 'stop' : 'listen')}</Btn>;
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
  return <button type="button" className={`mic ${on ? 'hot' : ''}`} onClick={talk} aria-label={t(on ? 'listening' : 'speakSearch')} title={t('speakSearch')}><Ic n="Mic" /> </button>;
}

export function useJobText() {
  const { s, t, title, where, needs } = useApp();
  return (j) => [title(j), user(s, j.by)?.name, where(j), `${money(j.wage)} / ${t(j.per)}`, t(j.type),
    j.shifts.length ? `${t('shiftTiming')}: ${j.shifts.map((x) => t(x)).join(', ')}` : '', t('left', { x: places(s, j) }),
    `${t('experience')}: ${needs(j)}`, j.perks.length ? `${t('offers')}: ${j.perks.map((x) => t(x)).join(', ')}` : ''].filter(Boolean);
}
export const waLink = (text, phone = '') => `https://wa.me/${phone && '91' + phone}?text=${encodeURIComponent(text)}`;
