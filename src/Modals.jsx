import { useState } from 'react';
import { useApp, Ic, Mono, Modal, Btn, Tag, Chip, Stars, Verified, Wage, Field, Group, Toggle, Empty, Listen, PlaceSelect, WorkOptions, WageInput, useJobText, waLink, onEnter } from './ui.jsx';
import { user, job, sector, sectors, places, jobState, isLive, isWorker, isEmployer, canPost, canSeePhone, validPhone, validGst, MAX } from './store.js';
import { REASONS } from './data.js';
import Swatch from './Swatch.jsx';
import { WorkerCard, ReviewLine, JobForm } from './Pages.jsx';

const clamp = (x, max) => Math.min(max, Math.max(0, Number(x) || 0));
const OPEN_TO_ALL = ['auth', 'job', 'worker', 'fraud'];

export function ModalFor({ v }) {
  const { u } = useApp();
  if (!u && !OPEN_TO_ALL.includes(v.k)) return null; // logged out in another tab
  const M = { auth: Auth, profile: ProfileModal, job: JobModal, worker: WorkerModal, applicants: Applicants, 'edit-job': EditJob, review: Review, report: Report, offer: Offer, askType: AskType, edit: EditMe, fraud: Fraud }[v.k];
  return <M {...v} />;
}

/* ── Login, register, sample admin ── */
function Auth({ tab: first, role: firstRole, then, next }) {
  const { s, act, t, close, swap, toast, secName } = useApp();
  const [tab, setTab] = useState(first);
  const [step, setStep] = useState('phone');
  const [phone, setPhone] = useState('');
  const [code, setCode] = useState('');
  const [err, setErr] = useState({});
  const [f, setF] = useState({ role: firstRole || 'karigar', name: '', city: '', state: '', travel: false, sector: '', exp: 1, wage: 500, per: 'day', gst: '' });
  const set = (k) => (v) => setF((x) => ({ ...x, [k]: v }));
  const reg = tab === 'register';
  const pick = (k) => { setTab(k); setErr({}); setStep('phone'); setCode(''); };
  const done = (who) => {
    if (then) act(then);
    if (next) swap(next); else close();
    toast(`${who.name}`);
  };
  const demo = (id) => { const d = user(s, id); if (d.suspended) return toast(t('isSuspended')); act({ type: 'login', id }); done(d); };
  const submit = () => {
    const known = s.users.find((u) => u.phone && u.phone === phone);
    if (step === 'phone') {
      const bad = {};
      if (!validPhone(phone)) bad.phone = t('badPhone'); else if (reg && known) bad.phone = t('already'); else if (!reg && !known) bad.phone = t('notFound');
      if (reg) { if (!f.name.trim()) bad.name = t('required'); if (!f.sector) bad.sector = t('required'); if (!f.city.trim()) bad.city = t('required'); if (f.role === 'company' && f.gst && !validGst(f.gst)) bad.gst = t('badGst'); }
      setErr(bad);
      if (!Object.keys(bad).length) setStep('code');
      return;
    }
    if (code !== '1234') return setErr({ code: t('badCode') });
    if (reg) {
      const { gst, ...rest } = f;
      const who = { ...rest, name: f.name.trim(), city: f.city.trim(), phone, exp: clamp(f.exp, MAX.exp), wage: f.role === 'company' ? 0 : clamp(f.wage, MAX.wage), ...(f.role === 'company' && gst ? { gst } : {}) };
      act({ type: 'register', user: who }); return done(who);
    }
    if (known.suspended) return setErr({ code: t('isSuspended') });
    act({ type: 'login', id: known.id }); done(known);
  };
  const tabs = tab === 'admin' ? [] : [['worker', <Ic n="UserRound" />, t('karigar')], ['employer', <Ic n="Factory" />, t('company')], ['register', <Ic n="Pencil" />, t('register')]];
  return (
    <Modal title={tab === 'admin' ? `${t('admin')}` : t(reg ? 'register' : 'signIn')} onClose={close}>
      {tab === 'admin' ? <><p>{t('adminNote')}</p><Btn kind="primary" onClick={() => demo('admin')}>{t('demo3')}</Btn></> : <>
        <div className="tabs">{tabs.map(([k, i, l]) => <button key={k} type="button" aria-pressed={tab === k} onClick={() => pick(k)}>{i} {l}</button>)}</div>
        {(then || next) && !reg && <p className="notice slim">{t('loginFirst')}</p>}
        {reg && <p className="notice slim">{t('localOnly')}</p>}
        <div className="formgrid" onKeyDown={onEnter(submit)}>
          {step === 'phone' ? <>
            {reg && <><Group label={t('register')}>{['karigar', 'company'].map((r) => <Chip key={r} on={f.role === r} onClick={() => set('role')(r)}>{r === 'karigar' ? <Ic n="UserRound" /> : <Ic n="Factory" />} {t(r)}</Chip>)}</Group>
              <Field label={t(f.role === 'company' ? 'millName' : 'name')} error={err.name}><input id="name" autoComplete={f.role === 'company' ? 'organization' : 'name'} maxLength={60} value={f.name} onChange={(e) => set('name')(e.target.value)} /></Field></>}
            <Field label={t('mobile')} error={err.phone}><div className="pair"><span>+91</span><input id="phone" inputMode="numeric" autoComplete="tel-national" maxLength={10} value={phone} onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))} /></div></Field>
            {reg && <><Field label={t('work')} error={err.sector}><select id="sector" value={f.sector} onChange={(e) => set('sector')(e.target.value)}><option value=""></option><WorkOptions /></select></Field>
              <PlaceSelect f={f} setF={setF} error={err.city} />
              {f.role === 'karigar' ? <div className="two"><Field label={`${t('experience')} (${t('years')})`}><input id="exp-y" type="number" min="0" inputMode="numeric" value={f.exp} onChange={(e) => set('exp')(e.target.value)} /></Field><Field label={`${t('salaryWage')} (₹)`}><WageInput id="wage" f={f} set={set} /></Field></div>
                : <Field label={t('gst')} error={err.gst}><input id="gst" maxLength={15} value={f.gst} onChange={(e) => set('gst')(e.target.value.toUpperCase().trim())} /></Field>}</>}
          </> : <><p className="notice slim">{t('codeDemo')}</p><Field label={`${t('code')} (+91 ${phone})`} error={err.code}><input id="otp" className="otp" inputMode="numeric" autoComplete="one-time-code" maxLength={4} autoFocus value={code} onChange={(e) => setCode(e.target.value.replace(/\D/g, ''))} /></Field></>}
          <Btn kind="primary" onClick={submit}>{t(step === 'phone' ? 'sendCode' : reg ? 'regFree' : 'signIn')} <Ic n="ArrowRight" /></Btn>
          {step === 'code' && <Btn kind="plain" onClick={() => { setStep('phone'); setCode(''); setErr({}); }}><Ic n="ArrowLeft" /> {t('back')}</Btn>}
          {!reg && err.phone === t('notFound') && <Btn onClick={() => { setTab('register'); setErr({}); set('role')(tab === 'employer' ? 'company' : 'karigar'); }}>{t('regFree')}</Btn>}
        </div>
        {!reg && step === 'phone' && <div className="demo"><Btn onClick={() => demo(tab === 'employer' ? 'e2' : 'w1')}><Ic n="Zap" /> {t(tab === 'employer' ? 'demo2' : 'demo1')}</Btn></div>}
      </>}
    </Modal>
  );
}

function ProfileModal() {
  const { s, u, t, act, close, open, go, toast, secName, where } = useApp();
  if (!u) return null;
  const w = isWorker(u);
  const n = (w ? s.apps.filter((a) => a.worker === u.id && a.status !== 'withdrawn').length : 0) + s.jobs.filter((j) => j.by === u.id).length;
  return (
    <Modal title={t('profile')} onClose={close} foot={<><Btn kind="primary" onClick={() => { close(); go('me'); }}>{t(w ? 'myApps' : 'myPosts')} ({n})</Btn><Btn onClick={() => { close(); act({ type: 'logout' }); go('jobs'); toast(t('signOut')); }}>{t('signOut')}</Btn></>}>
      <div className="who"><Mono u={u} /><div><h3>{u.name}</h3><p>{t(u.role)}, {secName(u.sector)}<br /><Ic n="MapPin" /> {where(u)}{u.phone && <><br /><Ic n="Phone" /> +91 {u.phone}</>}{u.gst && <><br />GST {u.gst}</>}</p><p className="co"><Verified u={u} /> <Stars id={u.id} /></p></div></div>
      {w && <Wage x={u} />}
      {w && <div className="list"><Toggle label={t('freeNow')} on={u.available} onChange={(available) => act({ type: 'profile', p: { available } })} /><Toggle label={t('travel')} on={!!u.travel} onChange={(travel) => act({ type: 'profile', p: { travel } })} /><Toggle label={t('hideNumber')} sub={t('hideNumberSub')} on={u.private} onChange={(v) => act({ type: 'profile', p: { private: v } })} /></div>}
      <div className="row"><Btn onClick={() => open({ k: 'edit' })}>{t('edit')}</Btn>{!u.verified && <Btn disabled={u.verifyAsked} onClick={() => act({ type: 'askVerify' })}>{t(u.verifyAsked ? 'verifyAsked' : 'askVerify')}</Btn>}</div>
      <Reviews id={u.id} />
    </Modal>
  );
}

/* Call and WhatsApp open the real apps. Sample listings have no number, so they say so. */
function Contact({ owner, message }) {
  const { s, u, t, act, open, toast } = useApp();
  if (!u) return <Btn onClick={() => open({ k: 'auth', tab: owner.role === 'company' ? 'worker' : 'employer' })}><Ic n="Phone" /> {t('call')}</Btn>;
  if (!canSeePhone(s, u.id, owner.id)) {
    const asked = s.contacts.find((c) => c.from === u.id && c.to === owner.id);
    return canPost(u) ? <Btn disabled={!!asked} onClick={() => { act({ type: 'askContact', id: owner.id }); toast(t('sent')); }}><Ic n="Lock" /> {t(!asked ? 'askNumber' : asked.status === 'declined' ? 'contactNo' : 'asked')}</Btn> : null;
  }
  if (!owner.phone) return <Btn onClick={() => toast(t('sampleNoPhone'))}><Ic n="Phone" /> {t('call')}</Btn>;
  return <><a className="btn outline" href={`tel:+91${owner.phone}`}><Ic n="Phone" /> {t('call')}</a><a className="btn wa" href={waLink(message, owner.phone)} target="_blank" rel="noreferrer"><Ic n="MessageCircle" /> WhatsApp</a></>;
}

function Reviews({ id }) {
  const { s, t, when } = useApp();
  const list = s.reviews.filter((r) => r.to === id).sort((a, b) => b.at - a.at);
  return list.length ? <section><h3>{t('reviews')}</h3>{list.map((r) => <blockquote key={r.id}><b className="gold">{r.stars}/5</b> {r.text}<small>{user(s, r.from)?.name}, {when(r.at)}</small></blockquote>)}</section> : null;
}
const Facts = ({ rows }) => <dl>{rows.filter((r) => r[1]).map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>;

function JobModal({ id }) {
  const { s, u, t, act, open, close, toast, title, where, when, needs, skill } = useApp();
  const text = useJobText();
  const j = job(s, id), boss = user(s, j.by), state = jobState(s, j);
  const app = u && s.apps.find((a) => a.job === id && a.worker === u.id);
  const noApply = isEmployer(u) || j.by === u?.id; // employers and the person who posted do not apply
  const can = !noApply && isLive(s, j) && (!app || app.status === 'withdrawn');
  const apply = () => { if (!u) return open({ k: 'auth', tab: 'worker', then: { type: 'apply', id } }); act({ type: 'apply', id }); toast(`${t('applied')}: ${boss.name}`); };
  return (
    <Modal wide title={title(j)} onClose={close} foot={!noApply && <>
      {can && <Btn kind="primary" onClick={apply}>{t('applyNow')}</Btn>}
      {app?.status === 'invited' && isLive(s, j) && <Btn kind="primary" onClick={() => { act({ type: 'appStatus', id: app.id, status: 'hired' }); toast(t('hired')); }}>{t('invited')}: {t('accept')}</Btn>}
      {app && !['invited', 'withdrawn'].includes(app.status) && <span className={`state ${['rejected', 'declined'].includes(app.status) ? 'off' : ''}`}>{['rejected', 'declined'].includes(app.status) ? '' : <Ic n="Check" />}{t(app.status)}</span>}
      {!app && !can && <span className="state off">{t(state)}</span>}
      <Contact owner={boss} message={`${t('appName')}: ${title(j)}, ${where(j)}`} /></>}>
      <Swatch sector={sector(s, j.sector)} className="banner" />
      <p className="co"><b>{boss.name}</b> <Verified u={boss} /> <Stars id={boss.id} /></p>
      <div className="paybox"><Wage x={j} />{j.per === 'day' && <small>{t('estNote')}</small>}</div>
      <div className="row"><Listen text={text(j).join('. ')} /><a className="btn outline" href={waLink(`*${title(j)}*\n${text(j).slice(1).join('\n')}\n\n${t('appName')}`)} target="_blank" rel="noreferrer"><Ic n="MessageCircle" /> {t('share')}</a></div>
      <Facts rows={[[t('workMode'), t(j.type)], [t('area'), where(j)], [t('experience'), needs(j)], [t('workersNeeded'), state === 'open' ? t('left', { x: places(s, j) }) : t(state)], [t('shiftTiming'), j.shifts.map((x) => t(x)).join(', ')], [t('latest'), when(j.at)]]} />
      {j.skills?.length > 0 && <section><h3>{t('requiredSkills')}</h3><div className="chips small">{j.skills.map((x) => <Tag key={x}>{skill(x)}</Tag>)}</div></section>}
      {j.perks.length > 0 && <section><h3>{t('offers')}</h3><div className="chips small">{j.perks.map((x) => <Tag key={x} tone="good"><Ic n="Check" /> {t(x)}</Tag>)}</div></section>}
      {j.note && <p>{j.note}</p>}
      <Reviews id={boss.id} />
      {!noApply && <><p className="notice slim"><Ic n="ShieldCheck" /> {t('safety')}</p><Btn kind="plain" onClick={() => open(u ? { k: 'report', id: boss.id } : { k: 'auth', tab: 'worker', next: { k: 'report', id: boss.id } })}><Ic n="Flag" /> {t('report')}</Btn></>}
    </Modal>
  );
}

function WorkerModal({ id }) {
  const { s, u, t, open, close, secName, where, speaks, skill } = useApp();
  const w = user(s, id), mill = canPost(u) && u.id !== id;
  return (
    <Modal title={w.name} onClose={close} foot={u?.id !== id && <><Btn kind="primary" onClick={() => open(mill ? { k: 'offer', id } : { k: 'auth', tab: 'worker', next: { k: 'offer', id } })}>{t('offerJob')}</Btn><Contact owner={w} message={`${t('appName')}: ${w.name}`} /></>}>
      <p className="co"><Tag tone={w.available ? 'good' : 'hot'}><i className="blob" />{t(w.available ? 'freeNow' : 'busy')}</Tag> <Verified u={w} /> <Stars id={id} /></p>
      <div className="paybox"><Wage x={w} /></div>
      <Facts rows={[[t('work'), secName(w.sector)], [t('experience'), `${w.exp} ${t('years')}`], [t('area'), where(w)], [t('speaks'), speaks(w)], [t('skills'), w.skills.map(skill).join(', ')], [t('mobile'), u && canSeePhone(s, u.id, id) && w.phone ? '+91 ' + w.phone : '']]} />
      <Reviews id={id} />
      {mill && <Btn kind="plain" onClick={() => open({ k: 'report', id })}><Ic n="Flag" /> {t('report')}</Btn>}
    </Modal>
  );
}

function Offer({ id }) {
  const { s, u, t, act, close, go, toast, title, where } = useApp();
  const list = s.jobs.filter((j) => j.by === u?.id && isLive(s, j));
  return <Modal title={t('whichJob')} onClose={close}>{!list.length ? <Empty action={<Btn kind="primary" onClick={() => { close(); go('post'); }}>+ {t('navPostJob')}</Btn>}>{t('postFirst')}</Empty>
    : <div className="list">{list.map((j) => { const a = s.apps.find((x) => x.job === j.id && x.worker === id); return <button key={j.id} type="button" disabled={!!a} onClick={() => { act({ type: 'invite', job: j.id, worker: id }); toast(t('sent')); close(); }}><Swatch sector={sector(s, j.sector)} className="mini" /><span><b>{title(j)}</b>{a ? t(a.status) : where(j)}</span></button>; })}</div>}</Modal>;
}

function Applicants({ id }) {
  const { s, t, act, close, title } = useApp();
  const j = job(s, id), can = jobState(s, j) === 'open';
  const order = ['applied', 'shortlisted', 'invited', 'hired', 'rejected', 'declined'];
  const list = s.apps.filter((a) => a.job === id && a.status !== 'withdrawn').sort((a, b) => order.indexOf(a.status) - order.indexOf(b.status));
  const set = (a, status) => act({ type: 'appStatus', id: a.id, status });
  return <Modal wide title={`${t('applicants')}: ${title(j)}`} onClose={close}><p className="hint">{can ? t('left', { x: places(s, j) }) : t(jobState(s, j))}</p>
    {!list.length && <Empty>{t('noApplicants')}</Empty>}
    {list.map((a) => <WorkerCard key={a.id} w={user(s, a.worker)}><Tag tone={a.status === 'hired' ? 'good' : 'blue'}>{t(a.status)}</Tag><div className="row">
      {['applied', 'shortlisted'].includes(a.status) && <>{can && <Btn kind="primary" onClick={() => set(a, 'hired')}>{t('hire')}</Btn>}{a.status === 'applied' && <Btn onClick={() => set(a, 'shortlisted')}>{t('shortlist')}</Btn>}<Btn kind="plain" onClick={() => set(a, 'rejected')}>{t('reject')}</Btn></>}
      {a.status === 'hired' && <ReviewLine app={a} />}</div></WorkerCard>)}</Modal>;
}

function EditJob({ id }) {
  const { s, t, act, close } = useApp();
  return <Modal wide title={t('edit')} onClose={close}><JobForm start={{ skills: [], ...job(s, id) }} onDone={(j) => { act({ type: 'editJob', id, job: j }); close(); }} button={(save) => <Btn kind="primary" onClick={save}>{t('update')}</Btn>} /></Modal>;
}

function Review({ id }) {
  const { s, u, t, act, close, toast } = useApp();
  const [stars, setStars] = useState(0);
  const [text, setText] = useState('');
  const a = s.apps.find((x) => x.id === id);
  const other = user(s, a.worker === u.id ? job(s, a.job).by : a.worker);
  return <Modal title={`${t('writeReview')}: ${other.name}`} onClose={close} foot={<Btn kind="primary" disabled={!stars} onClick={() => { act({ type: 'review', app: id, stars, text }); toast(`${t('sent')}`); close(); }}>{t('submit')}</Btn>}>
    <div className="rate" role="radiogroup" aria-label={t('writeReview')}>{[1, 2, 3, 4, 5].map((n) => <button key={n} type="button" role="radio" aria-checked={stars === n} aria-label={`${n}`} className={n <= stars ? 'on' : ''} onClick={() => setStars(n)}>★</button>)}</div>
    <Field label={t('yourWords')}><textarea id="review" rows={4} maxLength={300} value={text} onChange={(e) => setText(e.target.value)} /></Field></Modal>;
}

function Report({ id }) {
  const { s, t, act, close, toast } = useApp();
  return <Modal title={`${t('report')}: ${user(s, id).name}`} onClose={close}><div className="list">{REASONS.map((r) => <button key={r} type="button" onClick={() => { act({ type: 'report', about: id, reason: r }); toast(t('reportSent')); close(); }}><span><Ic n="Flag" /> </span><span><b>{t(r)}</b></span></button>)}</div></Modal>;
}

function AskType() {
  const { t, act, close, toast } = useApp();
  const [text, setText] = useState('');
  const send = () => { if (!text.trim()) return; act({ type: 'askType', text }); toast(t('sent')); close(); };
  return <Modal title={t('newType')} onClose={close} foot={<Btn kind="primary" disabled={!text.trim()} onClick={send}>{t('submit')}</Btn>}><div onKeyDown={onEnter(send)}><Field label={t('work')}><input id="new-type" maxLength={60} value={text} onChange={(e) => setText(e.target.value)} /></Field></div><p className="hint">{t('newTypeSub')}</p></Modal>;
}

function EditMe() {
  const { s, u, t, act, close, toast, secName } = useApp();
  const [f, setF] = useState({ ...u, skills: u.skills.join(', ') });
  const set = (k) => (v) => setF((x) => ({ ...x, [k]: v }));
  const save = () => { if (!f.name.trim() || !f.city.trim()) return toast(t('required')); act({ type: 'profile', p: { ...f, name: f.name.trim(), exp: clamp(f.exp, MAX.exp), wage: clamp(f.wage, MAX.wage), skills: f.skills.split(',').map((x) => x.trim()).filter(Boolean) } }); close(); };
  return <Modal title={t('edit')} onClose={close} foot={<Btn kind="primary" onClick={save}>{t('update')}</Btn>}>
    <Field label={t('name')}><input id="e-name" maxLength={60} value={f.name} onChange={(e) => set('name')(e.target.value)} /></Field>
    <Field label={t('work')}><select id="e-sec" value={f.sector} onChange={(e) => set('sector')(e.target.value)}><WorkOptions /></select></Field>
    <div className="two"><PlaceSelect f={f} setF={setF} /><Field label={t('area')}><input id="e-area" maxLength={50} value={f.area} onChange={(e) => set('area')(e.target.value)} /></Field></div>
    {isWorker(u) && <><div className="two"><Field label={`${t('experience')} (${t('years')})`}><input id="e-exp" type="number" min="0" value={f.exp} onChange={(e) => set('exp')(e.target.value)} /></Field><Field label={`${t('salaryWage')} (₹)`}><WageInput id="e-wage" f={f} set={set} /></Field></div>
      <Field label={t('skills')}><input id="e-skills" maxLength={200} value={f.skills} onChange={(e) => set('skills')(e.target.value)} /></Field></>}</Modal>;
}

function Fraud() {
  const { t, close } = useApp();
  return <Modal title={`${t('fraud')}`} onClose={close}><p className="notice slim"><b>{t('safety')}</b></p>{[['free', 'freeD'], ['badgeT', 'badgeD'], ['payT', 'payD']].map(([a, b]) => <section key={a}><h3>{t(a)}</h3><p>{t(b)}</p></section>)}</Modal>;
}
