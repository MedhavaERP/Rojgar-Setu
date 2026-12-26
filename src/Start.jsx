import { useState } from 'react';
import { LANGS } from './i18n.js';
import { SECTORS } from './data.js';
import { validPhone, sectors, isWorker } from './store.js';
import { useApp, Btn, Icon, Field, Group, Chip, CitySelect } from './ui.jsx';
import { Brand, LangButton } from './App.jsx';
import Swatch from './Swatch.jsx';

const Cloth = () => <div className="cloth" aria-hidden="true">{SECTORS.map((s) => <Swatch key={s.id} sector={s} />)}</div>;

export function Welcome() {
  const { act } = useApp();
  return (
    <div className="start">
      <Cloth />
      <main>
        <h1>रोज़गार सेतु<small lang="en">Rojgar Setu</small></h1>
        <p className="lede">अपनी भाषा चुनें <span lang="en">Choose your language</span></p>
        <div className="langs">
          {LANGS.map((l) => <button key={l.code} type="button" lang={l.code} onClick={() => act({ type: 'lang', lang: l.code })}><b>{l.label}</b><span lang="en">{l.name}</span></button>)}
        </div>
      </main>
    </div>
  );
}

export function SignIn() {
  const { s, act, t, toast } = useApp();
  const [step, setStep] = useState('phone');
  const [phone, setPhone] = useState('');
  const [code, setCode] = useState('');
  const [err, setErr] = useState('');
  const submit = (e) => {
    e.preventDefault(); setErr('');
    if (step === 'phone') { if (!validPhone(phone)) return setErr(t('badPhone')); return setStep('code'); }
    if (code !== '1234') return setErr(t('badCode'));
    const known = s.users.find((u) => u.phone === phone);
    if (known?.suspended) return setErr(t('isSuspended'));
    if (known) act({ type: 'login', id: known.id }); else setStep('setup');
  };
  const demo = (id) => { if (s.users.find((u) => u.id === id)?.suspended) return toast(t('isSuspended')); act({ type: 'login', id }); };
  return (
    <div className="start">
      <Cloth />
      <main>
        <div className="row spread"><Brand /><LangButton /></div>
        {step === 'setup' ? <Setup phone={phone} /> : <>
          <h1>{t('tagline')}</h1>
          <form onSubmit={submit} noValidate>
            {step === 'phone'
              ? <Field label={t('mobile')} error={err}><div className="phone"><span>+91</span><input id="phone" inputMode="numeric" autoComplete="tel-national" maxLength={10} value={phone} onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))} /></div></Field>
              : <><p className="note">{t('codeDemo')}</p><Field label={t('code')} error={err}><input id="otp" className="otp" inputMode="numeric" autoComplete="one-time-code" maxLength={4} autoFocus value={code} onChange={(e) => setCode(e.target.value.replace(/\D/g, ''))} /></Field></>}
            <button className="btn main" type="submit"><span>{t(step === 'phone' ? 'sendCode' : 'signIn')}</span></button>
            {step === 'code' && <Btn kind="quiet" icon="back" onClick={() => { setStep('phone'); setCode(''); setErr(''); }}>{t('back')}</Btn>}
          </form>
          <section className="demo">
            <h2>{t('tryDemo')}</h2>
            <div>{[['w1', 'karigar', 'user'], ['e2', 'company', 'people'], ['admin', 'admin', 'chart']].map(([id, k, i]) => <Btn key={id} kind="soft" icon={i} onClick={() => demo(id)}>{t(k)}</Btn>)}</div>
          </section>
        </>}
      </main>
    </div>
  );
}

function Setup({ phone }) {
  const { s, act, t, secName } = useApp();
  const [f, setF] = useState({ role: '', name: '', city: 'Surat', sector: '', exp: 1, wage: 500, per: 'day' });
  const [err, setErr] = useState({});
  const set = (k) => (v) => setF((x) => ({ ...x, [k]: v }));
  if (!f.role) return (
    <>
      <h1>{t('whoAreYou')}</h1>
      <div className="roles">
        {[['karigar', 'user'], ['staff', 'list'], ['vendor', 'tag'], ['company', 'people']].map(([r, i]) => (
          <button key={r} type="button" onClick={() => set('role')(r)}><Icon n={i} size={26} /><span><b>{t(r)}</b>{t(r + 'Sub')}</span></button>
        ))}
      </div>
    </>
  );
  const done = (e) => {
    e.preventDefault();
    const bad = {}; if (!f.name.trim()) bad.name = t('required'); if (!f.sector) bad.sector = t('required');
    setErr(bad);
    if (!Object.keys(bad).length) act({ type: 'register', user: { ...f, name: f.name.trim(), phone, exp: Number(f.exp) || 0, wage: Number(f.wage) || 0 } });
  };
  return (
    <form onSubmit={done} noValidate>
      <Btn kind="quiet" icon="back" onClick={() => set('role')('')}>{t(f.role)}</Btn>
      <Field label={t('name')} error={err.name}><input id="name" autoComplete="name" maxLength={60} value={f.name} onChange={(e) => set('name')(e.target.value)} /></Field>
      <Field label={t('city')}><CitySelect value={f.city} onChange={set('city')} /></Field>
      <Group label={t('work')} error={err.sector}>{sectors(s).map((x) => <Chip key={x.id} on={f.sector === x.id} onClick={() => set('sector')(x.id)}><Swatch sector={x} className="mini" />{secName(x.id)}</Chip>)}</Group>
      {isWorker(f) && <WorkFields f={f} set={set} />}
      <button className="btn main" type="submit"><span>{t('next')}</span></button>
    </form>
  );
}

export function WorkFields({ f, set }) {
  const { t } = useApp();
  return (
    <div className="two">
      <Field label={`${t('experience')} (${t('years')})`}><input id="exp" type="number" min="0" max="60" inputMode="numeric" value={f.exp} onChange={(e) => set('exp')(e.target.value)} /></Field>
      <Field label={`${t('wage')} (₹)`}><div className="phone"><input id="wage" type="number" min="0" inputMode="numeric" value={f.wage} onChange={(e) => set('wage')(e.target.value)} /><PerSelect value={f.per} onChange={set('per')} /></div></Field>
    </div>
  );
}
export function PerSelect({ value, onChange }) {
  const { t } = useApp();
  return <select value={value} onChange={(e) => onChange(e.target.value)} aria-label={t('wage')}>{['day', 'month', 'piece'].map((p) => <option key={p} value={p}>/ {t(p)}</option>)}</select>;
}
