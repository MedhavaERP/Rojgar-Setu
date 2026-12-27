import { useState } from 'react';
import { useApp, Ic, Mono, Mark, Btn, Tag, Chip, Stars, Verified, Wage, Empty, Field, Group, PlaceSelect, StateSelect, WorkOptions, WageInput, waLink, onEnter } from './ui.jsx';
import { findWorkers, findJobs, sectors, sector, user, job, isLive, isWorker, isEmployer, canPost, MAX } from './store.js';
import { LEVELS, TYPES, SHIFTS, PERKS, AREAS, GROUPS } from './data.js';
import { nameIn } from './i18n.js';
import Swatch from './Swatch.jsx';
import { JobCard, Status, liveHubs } from './Jobs.jsx';

export function WorkerCard({ w, children }) {
  const { s, t, open, secName, where, speaks, skill } = useApp();
  return (
    <article className="job-card worker">
      <div className="head"><Mono u={w} />
        <div><button type="button" className="hit" onClick={() => open({ k: 'worker', id: w.id })}><h3>{w.name}</h3></button><p className="co">{secName(w.sector)}, {w.exp} {t('years')} <Verified u={w} /> <Stars id={w.id} /></p></div></div>
      <div className="facts"><span><Ic n="Wallet" /> <Wage x={w} /></span><span><Ic n="MapPin" /> {where(w)}</span>{w.langs.length > 0 && <span><Ic n="Languages" /> {speaks(w)}</span>}</div>
      <div className="chips small"><Tag tone={w.available ? 'good' : 'hot'}><i className="blob" />{t(w.available ? 'freeNow' : 'busy')}</Tag>{w.travel && <Tag tone="blue">{t('travel')}</Tag>}{w.skills.map((x) => <Tag key={x}>{skill(x)}</Tag>)}</div>
      <div className="foot">{children || <><span /><Btn kind="primary" onClick={() => open({ k: 'worker', id: w.id })}>{t('viewDetails')}</Btn></>}</div>
    </article>
  );
}

export function WorkersPage() {
  const { s, t, secName } = useApp();
  const [f, setF] = useState({ q: '', sector: '', state: '', free: false, travel: false });
  const list = findWorkers(s, f), all = findWorkers(s);
  return (
    <div className="box page">
      <h1>{t('navWorkers')} <small>({list.length})</small></h1>
      <div className="tools"><input id="wq" type="search" value={f.q} onChange={(e) => setF({ ...f, q: e.target.value })} placeholder={t('searchW')} aria-label={t('searchW')} />
        <select id="wsec" value={f.sector} aria-label={t('work')} onChange={(e) => setF({ ...f, sector: e.target.value })}><option value="">{t('all')}</option><WorkOptions only={(x) => all.some((w) => w.sector === x.id)} /></select>
        <StateSelect any id="wstate" value={f.state} onChange={(state) => setF({ ...f, state })} />
        <Chip on={f.free} onClick={() => setF({ ...f, free: !f.free })}>{t('freeNow')}</Chip><Chip on={f.travel} onClick={() => setF({ ...f, travel: !f.travel })}>{t('travel')}</Chip></div>
      {list.length ? <div className="cards">{list.map((w) => <WorkerCard key={w.id} w={w} />)}</div> : <Empty action={<Btn kind="primary" onClick={() => setF({ q: '', sector: '', state: '', free: false, travel: false })}>{t('clearAll')}</Btn>}>{t('noResults')}</Empty>}
    </div>
  );
}

/* ── Posting: work → type → details → done. Also used to edit a job. ── */
const digits = (x) => Math.max(0, Number(x) || 0);
export function JobForm({ start, onDone, button }) {
  const { s, t, lang, toast } = useApp();
  const [f, setF] = useState(start);
  const [err, setErr] = useState({});
  const set = (k) => (v) => setF((x) => ({ ...x, [k]: v }));
  const flip = (k, v) => set(k)(f[k].includes(v) ? f[k].filter((x) => x !== v) : [...f[k], v]);
  const save = () => {
    const bad = {}; if (!(digits(f.wage) > 0)) bad.wage = t('required'); else if (digits(f.wage) > MAX.wage) bad.wage = t('tooBig');
    if (!(digits(f.n) >= 1)) bad.n = t('required'); else if (digits(f.n) > MAX.n) bad.n = t('tooBig');
    if (!f.city.trim()) bad.city = t('required');
    if (digits(f.exp) > MAX.exp) bad.exp = t('tooBig');
    setErr(bad);
    if (Object.keys(bad).length) return toast(`${[bad.wage && t('salaryWage'), bad.city && t('city'), bad.n && t('workersNeeded'), bad.exp && t('experience')].filter(Boolean).join(', ')}`);
    onDone({ ...f, wage: digits(f.wage), n: Math.floor(digits(f.n)), exp: digits(f.exp), city: f.city.trim(), area: f.area.trim(), note: f.note.trim() });
  };
  return (
    <div className="formgrid" onKeyDown={onEnter(save)}>
      {!sector(s, f.sector).g && <Group label={t('level')}>{LEVELS.map((x) => <Chip key={x} on={f.level === x} onClick={() => set('level')(x)}>{t(x)}</Chip>)}</Group>}
      <div className="two">
        <Field label={`${t('salaryWage')} (₹)`} error={err.wage}><WageInput id="job-wage" f={f} set={set} /></Field>
        <Field label={t('workersNeeded')} error={err.n}><input id="job-n" type="number" min="1" inputMode="numeric" value={f.n} onChange={(e) => set('n')(e.target.value)} /></Field>
        <PlaceSelect f={f} setF={setF} error={err.city} />
        <Field label={t('area')}><input id="job-area" list="areas" maxLength={50} value={f.area} onChange={(e) => set('area')(e.target.value)} /><datalist id="areas">{(AREAS[f.city] || []).map((a) => <option key={a} value={a}>{nameIn(lang, a)}</option>)}</datalist></Field>
      </div>
      <Group label={t('urgent')}><Chip on={f.urgent} onClick={() => set('urgent')(!f.urgent)}><Ic n="Zap" /> {t('urgent')}</Chip></Group>
      {sector(s, f.sector).skills.length > 0 && <Group label={t('requiredSkills')}>{sector(s, f.sector).skills.map((x) => <Chip key={x} on={f.skills.includes(x)} onClick={() => flip('skills', x)}>{nameIn(lang, x)}</Chip>)}</Group>}
      <Group label={t('shiftTiming')}>{SHIFTS.map((x) => <Chip key={x} on={f.shifts.includes(x)} onClick={() => flip('shifts', x)}>{t(x)}</Chip>)}</Group>
      <Group label={t('offers')}>{PERKS.map((x) => <Chip key={x} on={f.perks.includes(x)} onClick={() => flip('perks', x)}>{t(x)}</Chip>)}</Group>
      <Field label={`${t('experience')} (${t('years')})`} error={err.exp}><input id="job-exp" type="number" min="0" inputMode="numeric" value={f.exp} onChange={(e) => set('exp')(e.target.value)} /></Field>
      <Field label={t('note')}><textarea id="job-note" rows={3} maxLength={400} value={f.note} onChange={(e) => set('note')(e.target.value)} /></Field>
      {button(save)}
    </div>
  );
}

function Tiles({ list, onPick }) {
  const { secName } = useApp();
  return <div className="tiles">{list.map((x) => <button key={x.id} type="button" onClick={() => onPick(x.id)}><Swatch sector={x} />{secName(x.id)}</button>)}</div>;
}

export function PostPage() {
  const { s, u, t, act, open, go, show, secName } = useApp();
  const [step, setStep] = useState(0);
  const [d, setD] = useState({});
  if (!canPost(u)) return <div className="box page"><div className="panel"><Empty action={<div className="row"><Btn kind="primary" onClick={() => open({ k: 'auth', tab: 'worker' })}>{t('signIn')}</Btn><Btn onClick={() => open({ k: 'auth', tab: 'register', role: 'company' })}>{t('register')}</Btn></div>}><b>{t('navPostJob')}</b><br />{t('needMill')}</Empty></div></div>;
  const pickWork = (id) => { setD({ sector: id }); setStep(1); scrollTo(0, 0); };
  const start = { sector: d.sector, type: d.type, level: 'operator', wage: '', per: d.type === 'contract' ? 'piece' : d.type === 'daily' ? 'day' : 'month', n: 2, exp: 0, city: u.city || '', state: u.state || '', area: u.area || '', shifts: ['morning'], perks: [], skills: [], urgent: false, note: '' };
  return (
    <div className="box page"><div className="panel wizard">
      <div className="whead"><div><h1>{t('navPostJob')}</h1><p className="hint">{t('localOnly')}</p></div>
        <ol>{['department', 'workMode', 'stepDetails', 'stepDone'].map((k, i) => <li key={k} aria-current={i === step ? 'step' : undefined}>{i + 1}. {t(k)}</li>)}</ol></div>
      {step === 0 && <><h2>{t('g_tex')}</h2><Tiles list={sectors(s).filter((x) => !x.g)} onPick={pickWork} />
        {GROUPS.map((g) => [g, sectors(s).filter((x) => x.g === g)]).filter(([, l]) => l.length).map(([g, l]) => <details key={g} className="group big-group"><summary>{t('g_' + g)}<i>{l.length}</i></summary><Tiles list={l} onPick={pickWork} /></details>)}</>}
      {step === 1 && <><div className="tiles">{TYPES.map(([k, i]) => <button key={k} type="button" onClick={() => { setD({ ...d, type: k }); setStep(2); }}><Ic n={i} size={30} />{t(k)}</button>)}</div><Btn onClick={() => setStep(0)}><Ic n="ArrowLeft" /> {t('back')}</Btn></>}
      {step === 2 && <JobForm start={start} onDone={(j) => { act({ type: 'postJob', job: j }); setStep(3); scrollTo(0, 0); }} button={(save) => <div className="row spread"><Btn onClick={() => setStep(1)}><Ic n="ArrowLeft" /> {t('back')}</Btn><Btn kind="primary" onClick={save}>{t('navPostJob')} </Btn></div>} />}
      {step === 3 && <Empty action={<div className="row"><Btn kind="primary" onClick={() => show({ by: u.id })}>{t('viewFeed')} <Ic n="ArrowRight" /></Btn><Btn onClick={() => go('me')}>{t('myPosts')}</Btn><Btn onClick={() => go('post')}>+ {t('postMore')}</Btn></div>}><span className="big"><Ic n="CircleCheck" /> </span><br /><b>{t('posted')}</b><br />{t('localOnly')}</Empty>}
    </div></div>
  );
}

/* ── My applications (karigar) or my posts (mill) ── */
export function ReviewLine({ app }) {
  const { s, u, t, open } = useApp();
  const mine = s.reviews.find((r) => r.app === app.id && r.from === u.id);
  return mine ? <Tag>{t('reviewed')}: <b className="gold">{mine.stars}/5</b></Tag> : <Btn onClick={() => open({ k: 'review', id: app.id })}><Ic n="Pencil" /> {t('writeReview')}</Btn>;
}

function MyJobs({ list }) {
  const { s, t, act, open } = useApp();
  return <div className="cards">{list.map((j) => {
    const apps = s.apps.filter((a) => a.job === j.id && a.status !== 'withdrawn');
    return <JobCard key={j.id} j={j}><div className="row"><Btn kind={apps.some((a) => a.status === 'applied') ? 'primary' : 'outline'} onClick={() => open({ k: 'applicants', id: j.id })}>{t('applicants')} ({apps.length})</Btn><Btn onClick={() => open({ k: 'edit-job', id: j.id })}>{t('edit')}</Btn><Btn kind="plain" onClick={() => act({ type: 'closeJob', id: j.id, closed: !j.closed })}>{t(j.closed ? 'reopen' : 'closeJob')}</Btn></div></JobCard>;
  })}</div>;
}

// A karigar sees applications first, then anything they posted. A company only posts.
export function MyPage() {
  const { s, u, t, act, go } = useApp();
  const posts = s.jobs.filter((j) => j.by === u.id);
  const order = { invited: 0, hired: 1, shortlisted: 2, applied: 3 };
  const list = s.apps.filter((a) => a.worker === u.id && job(s, a.job)).sort((a, b) => (order[a.status] ?? 9) - (order[b.status] ?? 9) || b.at - a.at);
  const set = (a, status) => act({ type: 'appStatus', id: a.id, status });
  return (
    <div className="box page">
      {s.contacts.filter((c) => c.to === u.id && c.status === 'pending').map((c) => <div key={c.id} className="notice"><b>{t('wantsNumber', { x: user(s, c.from)?.name })}</b><div className="row"><Btn kind="primary" onClick={() => act({ type: 'answerContact', id: c.id, status: 'accepted' })}>{t('accept')}</Btn><Btn onClick={() => act({ type: 'answerContact', id: c.id, status: 'declined' })}>{t('reject')}</Btn></div></div>)}
      {isWorker(u) && <><h1>{t('myApps')}</h1>
        {list.length ? <div className="cards">{list.map((a) => {
          const j = job(s, a.job);
          return <JobCard key={a.id} j={j}><div className="row"><Status of={a.status} />
            {a.status === 'invited' && <>{isLive(s, j) && <Btn kind="primary" onClick={() => set(a, 'hired')}>{t('accept')}</Btn>}<Btn onClick={() => set(a, 'declined')}>{t('reject')}</Btn></>}
            {['applied', 'shortlisted'].includes(a.status) && <Btn kind="plain" onClick={() => set(a, 'withdrawn')}>{t('withdraw')}</Btn>}
            {a.status === 'hired' && <ReviewLine app={a} />}</div></JobCard>;
        })}</div> : <Empty action={<Btn kind="primary" onClick={() => go('jobs')}>{t('searchBtn')}</Btn>}>{t('noWork')}</Empty>}</>}
      {(isEmployer(u) || posts.length > 0) && <><h1 className={isWorker(u) ? 'second' : ''}>{t('myPosts')}</h1>
        {posts.length ? <MyJobs list={posts} /> : <Empty action={<Btn kind="primary" onClick={() => go('post')}>+ {t('navPostJob')}</Btn>}>{t('noPosts')}</Empty>}</>}
    </div>
  );
}

export function Footer({ admin }) {
  const { s, u, t, open, go, show, lang, secName, installer } = useApp();
  const live = findJobs(s);
  const hubs = liveHubs(live).slice(0, 8);
  const L = ({ red, ...p }) => <button type="button" className={red ? 'red' : ''} {...p} />;
  const site = location.protocol.startsWith('http') ? location.origin + location.pathname : '';
  return (
    <footer className="site"><div className="box">
      <p className="sample"><Ic n="Info" /> {t('sampleNote')}</p>
      <div className="frow"><span className="fbrand"><Mark size={52} /><span><b lang="hi">रोज़गार <i>सेतु</i></b>{t('tagline')}</span></span>{!u && <Btn kind="primary" onClick={() => open({ k: 'auth', tab: 'register' })}>{t('regFree')} <Ic n="ArrowRight" /></Btn>}</div>
      <div className="cols">
        <div><h2><Ic n="BriefcaseBusiness" /> {t('byWork')}</h2>{sectors(s).filter((x) => live.some((j) => j.sector === x.id)).slice(0, 8).map((x) => <L key={x.id} onClick={() => show({ sector: x.id })}>{secName(x.id)}</L>)}</div>
        <div><h2><Ic n="MapPin" /> {t('suratLocations')}</h2>{hubs.map((h) => <L key={h} onClick={() => show({ place: nameIn(lang, h) })}>{nameIn(lang, h)}</L>)}</div>
        <div><h2><Ic n="Factory" /> {t('forEmployers')}</h2><L onClick={() => go('post')}>{t('navPostJob')}</L><L onClick={() => go('workers')}>{t('findWorkers')}</L>{!u && <L onClick={() => open({ k: 'auth', tab: 'employer' })}>{t('company')}: {t('signIn')}</L>}<L onClick={admin}>{t('admin')}</L></div>
        <div><h2><Ic n="ShieldCheck" /> {t('safetyT')}</h2><L red onClick={() => open({ k: 'fraud' })}><Ic n="TriangleAlert" /> {t('fraud')}</L><L onClick={() => open({ k: 'fraud' })}>{t('badgeT')}</L><L onClick={() => open({ k: 'fraud' })}>{t('payT')}</L></div>
        <div><h2><Ic n="Smartphone" /> {t('appT')}</h2>{installer && <L onClick={() => installer.prompt()}>{t('install')}</L>}<a href={waLink(`${t('appName')}: ${t('heroTitle')} ${site}`)} target="_blank" rel="noreferrer">{t('tellFriends')}</a></div>
      </div>
      <p className="copy">© 2026 रोज़गार सेतु (Rojgar Setu)</p>
    </div></footer>
  );
}
