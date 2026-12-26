import { useState } from 'react';
import { useApp, Sheet, Btn, Field, Group, Chip, Tag, Stars, Wage, Icon, Empty, Listen, CitySelect, useJobText } from './ui.jsx';
import { user, job, sector, sectors, places, jobState, isLive, isWorker, isEmployer, canSeePhone } from './store.js';
import { LEVELS, TYPES, SHIFTS, PERKS, REASONS, AREAS, place } from './data.js';
import { WorkerCard, Reviews, ReviewLine } from './Pages.jsx';
import { WorkFields, PerSelect } from './Start.jsx';
import Swatch from './Swatch.jsx';

export function SheetFor({ v }) {
  const S = { job: JobSheet, worker: WorkerSheet, post: PostSheet, applicants: ApplicantsSheet, review: ReviewSheet, report: ReportSheet, offer: OfferSheet, askType: AskTypeSheet, edit: EditSheet }[v.k];
  return <S {...v} />;
}

const wa = (text, phone = '') => `https://wa.me/${phone && '91' + phone}?text=${encodeURIComponent(text)}`;

/* Call and WhatsApp open the real apps. Sample listings have no number, so they say so. */
function Contact({ owner, message }) {
  const { s, u, t, act, toast } = useApp();
  if (!canSeePhone(s, u.id, owner.id)) {
    const asked = s.contacts.some((c) => c.from === u.id && c.to === owner.id && c.status === 'pending');
    return <Btn kind="soft" icon="lock" disabled={asked || !isEmployer(u)} onClick={() => { act({ type: 'askContact', id: owner.id }); toast(t('sent')); }}>{t(asked ? 'asked' : 'askNumber')}</Btn>;
  }
  if (!owner.phone) return <Btn kind="soft" icon="phone" onClick={() => toast(t('sampleNoPhone'))}>{t('call')}</Btn>;
  return <>
    <a className="btn soft" href={`tel:+91${owner.phone}`}><Icon n="phone" size={20} /><span>{t('call')}</span></a>
    <a className="btn soft" href={wa(message, owner.phone)} target="_blank" rel="noreferrer"><Icon n="send" size={20} /><span>WhatsApp</span></a>
  </>;
}

const Facts = ({ rows }) => <dl className="facts">{rows.filter((r) => r[1]).map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>;

function JobSheet({ id }) {
  const { s, u, t, act, open, close, toast, title, where, when } = useApp();
  const text = useJobText();
  const j = job(s, id), boss = user(s, j.by), state = jobState(s, j);
  const app = s.apps.find((a) => a.job === id && a.worker === u.id);
  const canApply = isWorker(u) && isLive(s, j) && (!app || app.status === 'withdrawn');
  return (
    <Sheet title={title(j)} onClose={close} foot={isWorker(u) && <>
      {canApply && <Btn kind="main" onClick={() => { act({ type: 'apply', id }); toast(t('applied')); }}>{t('apply')}</Btn>}
      {app?.status === 'invited' && isLive(s, j) && <Btn kind="main" onClick={() => { act({ type: 'appStatus', id: app.id, status: 'hired' }); toast(t('hired')); }}>{t('accept')}</Btn>}
      {app && !['invited', 'withdrawn'].includes(app.status) && <p className="state">✓ {t(app.status)}</p>}
      {!app && !canApply && <p className="state off">{t(state)}</p>}
      <Contact owner={boss} message={`${t('appName')}: ${title(j)}, ${where(j)}`} />
    </>}>
      <Swatch sector={sector(s, j.sector)} className="banner" />
      <Wage x={j} big />
      {j.per === 'day' && <p className="hint">{t('estNote')}</p>}
      <div className="row">
        <Listen text={text(j).join('. ')} />
        <a className="btn soft" href={wa(`*${title(j)}*\n${text(j).slice(1).join('\n')}\n\n${t('appName')}`)} target="_blank" rel="noreferrer"><Icon n="send" size={20} /><span>{t('share')}</span></a>
      </div>
      <div className="tags">{j.urgent && <Tag tone="hot">{t('urgent')}</Tag>}<Tag>{t(j.type)}</Tag><span className="when">{when(j.at)}</span></div>
      <Facts rows={[[t('area'), where(j)], [t('openings'), t('left', { x: places(s, j) })], [t('experience'), j.exp ? `${j.exp}+ ${t('years')}` : t('fresher')], [t('shift'), j.shifts.map((x) => t(x)).join(', ')]]} />
      {j.perks.length > 0 && <section><h2>{t('offers')}</h2><ul className="ticks">{j.perks.map((p) => <li key={p}><Icon n="check" size={18} />{t(p)}</li>)}</ul></section>}
      {j.note && <p>{j.note}</p>}
      <section className="boss"><h2>{boss.name}</h2><div className="tags">{boss.verified && <Tag tone="blue">✓ {t('verified')}</Tag>}<Stars id={boss.id} /></div></section>
      <Reviews id={boss.id} />
      {isWorker(u) && <><p className="safety"><Icon n="lock" size={18} />{t('safety')}</p><Btn kind="quiet" icon="flag" onClick={() => open({ k: 'report', about: boss.id })}>{t('report')}</Btn></>}
    </Sheet>
  );
}

function WorkerSheet({ id }) {
  const { s, u, t, open, close, secName, where } = useApp();
  const w = user(s, id);
  return (
    <Sheet title={w.name} onClose={close} foot={isEmployer(u) && <><Btn kind="main" onClick={() => open({ k: 'offer', worker: id })}>{t('offerJob')}</Btn><Contact owner={w} message={`${t('appName')}: ${w.name}, ${u.name}`} /></>}>
      <Swatch sector={sector(s, w.sector)} className="banner" />
      <Wage x={w} big />
      <div className="tags"><Tag tone={w.available ? 'good' : ''}>{t(w.available ? 'freeNow' : 'busy')}</Tag>{w.verified && <Tag tone="blue">✓ {t('verified')}</Tag>}<Stars id={id} /></div>
      <Facts rows={[[t('work'), secName(w.sector)], [t('experience'), `${w.exp} ${t('years')}`], [t('area'), where(w)], [t('speaks'), w.langs.join(', ')], [t('skills'), w.skills.join(', ')], [t('mobile'), canSeePhone(s, u.id, id) && w.phone ? '+91 ' + w.phone : '']]} />
      <Reviews id={id} />
      {isEmployer(u) && <Btn kind="quiet" icon="flag" onClick={() => open({ k: 'report', about: id })}>{t('report')}</Btn>}
    </Sheet>
  );
}

function OfferSheet({ worker }) {
  const { s, u, t, act, close, open, toast, title, where } = useApp();
  const list = s.jobs.filter((j) => j.by === u.id && isLive(s, j));
  return (
    <Sheet title={t('whichJob')} onClose={close}>
      {!list.length && <Empty action={<Btn kind="main" icon="plus" onClick={() => open({ k: 'post' })}>{t('postJob')}</Btn>}>{t('postFirst')}</Empty>}
      <div className="list">{list.map((j) => {
        const a = s.apps.find((x) => x.job === j.id && x.worker === worker);
        return <button key={j.id} type="button" className="pick" disabled={!!a} onClick={() => { act({ type: 'invite', job: j.id, worker }); toast(t('sent')); close(); }}><Swatch sector={sector(s, j.sector)} className="mini" /><span><b>{title(j)}</b>{a ? t(a.status) : where(j)}</span></button>;
      })}</div>
    </Sheet>
  );
}

function ApplicantsSheet({ id }) {
  const { s, t, act, close, title } = useApp();
  const j = job(s, id), open = jobState(s, j) === 'open';
  const order = ['applied', 'shortlisted', 'invited', 'hired', 'rejected', 'declined'];
  const list = s.apps.filter((a) => a.job === id && a.status !== 'withdrawn').sort((a, b) => order.indexOf(a.status) - order.indexOf(b.status));
  const set = (a, status) => act({ type: 'appStatus', id: a.id, status });
  return (
    <Sheet title={`${title(j)}: ${t('applicants')}`} onClose={close}>
      <p className="hint">{open ? t('left', { x: places(s, j) }) : t(jobState(s, j))}</p>
      {!list.length && <Empty>{t('noApplicants')}</Empty>}
      <div className="stack">{list.map((a) => (
        <WorkerCard key={a.id} w={user(s, a.worker)}>
          <p className="sub"><b>{t(a.status)}</b></p>
          {['applied', 'shortlisted'].includes(a.status) && <div className="row">
            {open && <Btn kind="main" onClick={() => set(a, 'hired')}>{t('hire')}</Btn>}
            {a.status === 'applied' && <Btn kind="soft" onClick={() => set(a, 'shortlisted')}>{t('shortlist')}</Btn>}
            <Btn kind="quiet" onClick={() => set(a, 'rejected')}>{t('reject')}</Btn></div>}
          {a.status === 'hired' && <div className="row"><ReviewLine app={a} /></div>}
        </WorkerCard>
      ))}</div>
    </Sheet>
  );
}

function PostSheet({ id }) {
  const { s, u, t, lang, act, close, toast, secName } = useApp();
  const old = id && job(s, id);
  const [f, setF] = useState(old || { sector: u.sector || '', level: 'operator', n: 2, exp: 0, wage: '', per: 'day', type: 'daily', city: u.city, area: u.area || '', shifts: ['morning'], perks: [], urgent: false, note: '' });
  const [err, setErr] = useState({});
  const set = (k) => (v) => setF((x) => ({ ...x, [k]: v }));
  const flip = (k, v) => set(k)(f[k].includes(v) ? f[k].filter((x) => x !== v) : [...f[k], v]);
  const done = () => {
    const bad = {};
    if (!f.sector) bad.sector = t('required'); if (!(Number(f.wage) > 0)) bad.wage = t('required'); if (!(Number(f.n) >= 1)) bad.n = t('required');
    setErr(bad);
    if (Object.keys(bad).length) return toast(t('required'));
    const data = { ...f, wage: Number(f.wage), n: Math.floor(Number(f.n)), exp: Math.max(0, Number(f.exp) || 0), area: f.area.trim(), note: f.note.trim() };
    act(old ? { type: 'editJob', id, job: data } : { type: 'postJob', job: data });
    if (!old) toast(t('posted')); close();
  };
  return (
    <Sheet title={t(old ? 'edit' : 'postJob')} onClose={close} foot={<Btn kind="main" onClick={done}>{t(old ? 'update' : 'postJob')}</Btn>}>
      <Group label={t('work')} error={err.sector}>{sectors(s).map((x) => <Chip key={x.id} on={f.sector === x.id} onClick={() => set('sector')(x.id)}><Swatch sector={x} className="mini" />{secName(x.id)}</Chip>)}</Group>
      <Group label={t('level')}>{LEVELS.map((x) => <Chip key={x} on={f.level === x} onClick={() => set('level')(x)}>{t(x)}</Chip>)}</Group>
      <div className="two">
        <Field label={`${t('wage')} (₹)`} error={err.wage}><div className="phone"><input id="job-wage" type="number" min="1" inputMode="numeric" value={f.wage} onChange={(e) => set('wage')(e.target.value)} /><PerSelect value={f.per} onChange={set('per')} /></div></Field>
        <Field label={t('openings')} error={err.n}><input id="job-n" type="number" min="1" inputMode="numeric" value={f.n} onChange={(e) => set('n')(e.target.value)} /></Field>
        <Field label={t('city')}><CitySelect value={f.city} onChange={(c) => setF((x) => ({ ...x, city: c, area: '' }))} /></Field>
        <Field label={t('area')}><input id="job-area" list="areas" maxLength={50} value={f.area} onChange={(e) => set('area')(e.target.value)} /><datalist id="areas">{(AREAS[f.city] || []).map((a) => <option key={a} value={a}>{place(lang, a)}</option>)}</datalist></Field>
      </div>
      <Group label={t('urgent')}><Chip on={f.urgent} onClick={() => set('urgent')(!f.urgent)}>{t('urgent')}</Chip></Group>
      <Group label={t('jobs')}>{TYPES.map((x) => <Chip key={x} on={f.type === x} onClick={() => set('type')(x)}>{t(x)}</Chip>)}</Group>
      <Group label={t('shift')}>{SHIFTS.map((x) => <Chip key={x} on={f.shifts.includes(x)} onClick={() => flip('shifts', x)}>{t(x)}</Chip>)}</Group>
      <Group label={t('offers')}>{PERKS.map((x) => <Chip key={x} on={f.perks.includes(x)} onClick={() => flip('perks', x)}>{t(x)}</Chip>)}</Group>
      <Field label={`${t('experience')} (${t('years')})`}><input id="job-exp" type="number" min="0" inputMode="numeric" value={f.exp} onChange={(e) => set('exp')(e.target.value)} /></Field>
      <Field label={t('note')}><textarea id="job-note" rows={3} maxLength={400} value={f.note} onChange={(e) => set('note')(e.target.value)} /></Field>
    </Sheet>
  );
}

function ReviewSheet({ app }) {
  const { s, u, t, act, close, toast } = useApp();
  const [stars, setStars] = useState(0);
  const [text, setText] = useState('');
  const a = s.apps.find((x) => x.id === app);
  const other = user(s, a.worker === u.id ? job(s, a.job).by : a.worker);
  return (
    <Sheet title={other.name} onClose={close} foot={<Btn kind="main" disabled={!stars} onClick={() => { act({ type: 'review', app, stars, text }); toast(t('sent')); close(); }}>{t('submit')}</Btn>}>
      <div className="rate" role="radiogroup" aria-label={t('review')}>{[1, 2, 3, 4, 5].map((n) => <button key={n} type="button" role="radio" aria-checked={stars === n} aria-label={`${n}`} className={n <= stars ? 'on' : ''} onClick={() => setStars(n)}>★</button>)}</div>
      <Field label={t('yourWords')}><textarea id="review" rows={4} maxLength={300} value={text} onChange={(e) => setText(e.target.value)} /></Field>
    </Sheet>
  );
}

function ReportSheet({ about }) {
  const { s, t, act, close, toast } = useApp();
  return <Sheet title={`${t('report')}: ${user(s, about).name}`} onClose={close}><div className="list">{REASONS.map((r) => <button key={r} type="button" className="pick" onClick={() => { act({ type: 'report', about, reason: r }); toast(t('reportSent')); close(); }}><Icon n="flag" /><span><b>{t(r)}</b></span></button>)}</div></Sheet>;
}

function AskTypeSheet() {
  const { t, act, close, toast } = useApp();
  const [text, setText] = useState('');
  return <Sheet title={t('newType')} onClose={close} foot={<Btn kind="main" disabled={!text.trim()} onClick={() => { act({ type: 'askType', text }); toast(t('sent')); close(); }}>{t('submit')}</Btn>}>
    <Field label={t('work')}><input id="new-type" maxLength={60} value={text} onChange={(e) => setText(e.target.value)} /></Field><p className="hint">{t('newTypeSub')}</p></Sheet>;
}

function EditSheet() {
  const { s, u, t, act, close, toast, secName } = useApp();
  const [f, setF] = useState({ ...u, skills: u.skills.join(', ') });
  const set = (k) => (v) => setF((x) => ({ ...x, [k]: v }));
  const done = () => {
    if (!f.name.trim()) return toast(t('required'));
    act({ type: 'profile', p: { ...f, name: f.name.trim(), exp: Math.max(0, Number(f.exp) || 0), wage: Math.max(0, Number(f.wage) || 0), skills: f.skills.split(',').map((x) => x.trim()).filter(Boolean) } }); close();
  };
  return (
    <Sheet title={t('profile')} onClose={close} foot={<Btn kind="main" onClick={done}>{t('update')}</Btn>}>
      <Field label={t('name')}><input id="edit-name" maxLength={60} value={f.name} onChange={(e) => set('name')(e.target.value)} /></Field>
      <Group label={t('work')}>{sectors(s).map((x) => <Chip key={x.id} on={f.sector === x.id} onClick={() => set('sector')(x.id)}><Swatch sector={x} className="mini" />{secName(x.id)}</Chip>)}</Group>
      <div className="two"><Field label={t('city')}><CitySelect value={f.city} onChange={set('city')} /></Field><Field label={t('area')}><input id="edit-area" maxLength={50} value={f.area} onChange={(e) => set('area')(e.target.value)} /></Field></div>
      {isWorker(u) && <><WorkFields f={f} set={set} /><Field label={t('skills')}><input id="edit-skills" maxLength={200} value={f.skills} onChange={(e) => set('skills')(e.target.value)} /></Field></>}
    </Sheet>
  );
}
