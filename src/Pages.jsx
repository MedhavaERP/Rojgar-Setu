import { useState } from 'react';
import { useApp, SearchBox, Chip, Tag, Stars, Wage, Icon, Btn, Empty, CitySelect } from './ui.jsx';
import { findJobs, findWorkers, sectors, sector, user, job, places, jobState, isWorker, isEmployer, isLive } from './store.js';
import { TYPES } from './data.js';
import Swatch from './Swatch.jsx';

/* ── Shared pieces ── */
function SectorBar({ value, onChange }) {
  const { s, t, secName } = useApp();
  return (
    <div className="sectors">
      <button type="button" aria-pressed={!value} onClick={() => onChange('')}><span className="swatch all" /><span>{t('all')}</span></button>
      {sectors(s).map((x) => <button key={x.id} type="button" aria-pressed={value === x.id} onClick={() => onChange(value === x.id ? '' : x.id)}><Swatch sector={x} /><span>{secName(x.id)}</span></button>)}
    </div>
  );
}

export function JobCard({ j, children }) {
  const { s, u, t, act, open, title, where, when } = useApp();
  const saved = s.saved[u.id]?.includes(j.id);
  const app = s.apps.find((a) => a.job === j.id && a.worker === u.id);
  const state = jobState(s, j);
  return (
    <article className="card">
      <Swatch sector={sector(s, j.sector)} className="edge" />
      <div className="card-in">
        <button type="button" className="hit" onClick={() => open({ k: 'job', id: j.id })}><h3>{title(j)}</h3></button>
        <p className="sub">{user(s, j.by)?.name}<br />{where(j)}</p>
        <Wage x={j} />
        <div className="tags">
          {j.urgent && <Tag tone="hot">{t('urgent')}</Tag>}
          <Tag>{t(j.type)}</Tag>
          {app ? <Tag tone="good">{t(app.status)}</Tag> : state !== 'open' ? <Tag>{t(state)}</Tag> : <Tag>{t('left', { x: places(s, j) })}</Tag>}
          <span className="when">{when(j.at)}</span>
        </div>
        {children}
      </div>
      {isWorker(u) && <button type="button" className={`round mark ${saved ? 'on' : ''}`} aria-pressed={!!saved} aria-label={t('save')} onClick={() => act({ type: 'save', id: j.id })}><Icon n="mark" fill={saved} /></button>}
    </article>
  );
}

export function WorkerCard({ w, children }) {
  const { s, t, open, secName, where } = useApp();
  return (
    <article className="card">
      <Swatch sector={sector(s, w.sector)} className="edge" />
      <div className="card-in">
        <button type="button" className="hit" onClick={() => open({ k: 'worker', id: w.id })}><h3>{w.name}</h3></button>
        <p className="sub">{secName(w.sector)}, {w.exp} {t('years')}<br />{where(w)}</p>
        <Wage x={w} />
        <div className="tags">
          <Tag tone={w.available ? 'good' : ''}>{t(w.available ? 'freeNow' : 'busy')}</Tag>
          {w.verified && <Tag tone="blue">✓ {t('verified')}</Tag>}
          <Stars id={w.id} />
        </div>
        {children}
      </div>
    </article>
  );
}

/* ── Worker pages ── */
export function JobFeed() {
  const { s, u, t } = useApp();
  const [f, setF] = useState({ q: '', sector: '', type: '', urgent: false, bestPay: false, city: '' });
  const set = (p) => setF((x) => ({ ...x, ...p }));
  const list = findJobs(s, f);
  // Same city first, unless the worker asked for best pay.
  if (!f.bestPay && !f.city) list.sort((a, b) => (b.city === u.city) - (a.city === u.city));
  return (
    <>
      <SearchBox value={f.q} onChange={(q) => set({ q })} label={t('search')} />
      <SectorBar value={f.sector} onChange={(x) => set({ sector: x })} />
      <div className="chips filters">
        <CitySelect any value={f.city} onChange={(city) => set({ city })} />
        <Chip on={f.urgent} onClick={() => set({ urgent: !f.urgent })}>{t('urgent')}</Chip>
        <Chip on={f.bestPay} onClick={() => set({ bestPay: !f.bestPay })}>{t('bestPay')}</Chip>
        {TYPES.map((x) => <Chip key={x} on={f.type === x} onClick={() => set({ type: f.type === x ? '' : x })}>{t(x)}</Chip>)}
      </div>
      {list.length ? <div className="grid">{list.map((j) => <JobCard key={j.id} j={j} />)}</div>
        : <Empty action={<Btn kind="soft" onClick={() => setF({ q: '', sector: '', type: '', urgent: false, bestPay: false, city: '' })}>{t('clear')}</Btn>}>{t('noResults')}</Empty>}
      <AskType />
    </>
  );
}
function AskType() {
  const { t, open } = useApp();
  return <button type="button" className="ask" onClick={() => open({ k: 'askType' })}><Icon n="tag" /><span><b>{t('newType')}</b>{t('newTypeSub')}</span></button>;
}

export function SavedJobs() {
  const { s, u, t } = useApp();
  const list = (s.saved[u.id] || []).map((id) => job(s, id)).filter(Boolean);
  return <><h1>{t('saved')}</h1>{list.length ? <div className="grid">{list.map((j) => <JobCard key={j.id} j={j} />)}</div> : <Empty>{t('noSaved')}</Empty>}</>;
}

export function ReviewLine({ app }) {
  const { s, u, t, open } = useApp();
  const mine = s.reviews.find((r) => r.app === app.id && r.from === u.id);
  return mine ? <p className="sub">{t('reviewed')}: <b className="gold">{'★'.repeat(mine.stars)}</b></p>
    : <Btn kind="soft" onClick={() => open({ k: 'review', app: app.id })}>{t('review')}</Btn>;
}

export function MyWork({ go }) {
  const { s, u, t, act } = useApp();
  const asks = s.contacts.filter((c) => c.to === u.id && c.status === 'pending');
  const order = { invited: 0, hired: 1, shortlisted: 2, applied: 3 };
  const list = s.apps.filter((a) => a.worker === u.id).sort((a, b) => (order[a.status] ?? 9) - (order[b.status] ?? 9) || b.at - a.at);
  return (
    <>
      <h1>{t('myWork')}</h1>
      {asks.map((c) => (
        <div key={c.id} className="alert"><p>{t('wantsNumber', { x: user(s, c.from)?.name })}</p>
          <div className="row"><Btn kind="main" onClick={() => act({ type: 'answerContact', id: c.id, status: 'accepted' })}>{t('accept')}</Btn>
            <Btn kind="soft" onClick={() => act({ type: 'answerContact', id: c.id, status: 'declined' })}>{t('reject')}</Btn></div></div>
      ))}
      {list.length ? <div className="grid">{list.map((a) => {
        const j = job(s, a.job); if (!j) return null;
        return (
          <JobCard key={a.id} j={j}>
            {a.status === 'invited' && <div className="row">{isLive(s, j) && <Btn kind="main" onClick={() => act({ type: 'appStatus', id: a.id, status: 'hired' })}>{t('accept')}</Btn>}
              <Btn kind="soft" onClick={() => act({ type: 'appStatus', id: a.id, status: 'declined' })}>{t('reject')}</Btn></div>}
            {['applied', 'shortlisted'].includes(a.status) && <div className="row"><Btn kind="soft" onClick={() => act({ type: 'appStatus', id: a.id, status: 'withdrawn' })}>{t('withdraw')}</Btn></div>}
            {a.status === 'hired' && <div className="row"><ReviewLine app={a} /></div>}
          </JobCard>
        );
      })}</div> : <Empty action={<Btn kind="main" onClick={() => go('jobs')}>{t('jobs')}</Btn>}>{t('noWork')}</Empty>}
    </>
  );
}

/* ── Employer pages ── */
export function WorkerFeed() {
  const { s, t } = useApp();
  const blank = { q: '', sector: '', city: '', free: false };
  const [f, setF] = useState(blank);
  const set = (p) => setF((x) => ({ ...x, ...p }));
  const list = findWorkers(s, f);
  return (
    <>
      <SearchBox value={f.q} onChange={(q) => set({ q })} label={t('searchW')} />
      <SectorBar value={f.sector} onChange={(x) => set({ sector: x })} />
      <div className="chips filters"><CitySelect any value={f.city} onChange={(city) => set({ city })} /><Chip on={f.free} onClick={() => set({ free: !f.free })}>{t('freeNow')}</Chip></div>
      {list.length ? <div className="grid">{list.map((w) => <WorkerCard key={w.id} w={w} />)}</div>
        : <Empty action={<Btn kind="soft" onClick={() => setF(blank)}>{t('clear')}</Btn>}>{t('noResults')}</Empty>}
    </>
  );
}

export function MyPosts() {
  const { s, u, t, act, open } = useApp();
  const list = s.jobs.filter((j) => j.by === u.id);
  return (
    <>
      <div className="row spread"><h1>{t('myPosts')}</h1></div>
      {list.length ? <div className="grid">{list.map((j) => {
        const apps = s.apps.filter((a) => a.job === j.id && a.status !== 'withdrawn');
        const fresh = apps.filter((a) => a.status === 'applied').length;
        return (
          <JobCard key={j.id} j={j}>
            <div className="row">
              <Btn kind={fresh ? 'main' : 'soft'} onClick={() => open({ k: 'applicants', id: j.id })}>{t('applicants')} ({apps.length})</Btn>
              <Btn kind="soft" onClick={() => open({ k: 'post', id: j.id })}>{t('edit')}</Btn>
              <Btn kind="quiet" onClick={() => act({ type: 'closeJob', id: j.id, closed: !j.closed })}>{t(j.closed ? 'reopen' : 'closeJob')}</Btn>
            </div>
          </JobCard>
        );
      })}</div> : <Empty action={<Btn kind="main" icon="plus" onClick={() => open({ k: 'post' })}>{t('postJob')}</Btn>}>{t('noPosts')}</Empty>}
    </>
  );
}

/* ── Profile ── */
export function Reviews({ id }) {
  const { s, t, when } = useApp();
  const list = s.reviews.filter((r) => r.to === id).sort((a, b) => b.at - a.at);
  if (!list.length) return null;
  return <section><h2>{t('reviews')}</h2>{list.map((r) => <blockquote key={r.id}><b className="gold">{'★'.repeat(r.stars)}</b>{r.text && <p>{r.text}</p>}<footer>{user(s, r.from)?.name}, {when(r.at)}</footer></blockquote>)}</section>;
}
export const Toggle = ({ label, sub, on, onChange }) => (
  <label className="toggle"><span><b>{label}</b>{sub}</span><input type="checkbox" role="switch" checked={on} onChange={(e) => onChange(e.target.checked)} /></label>
);

export function Profile() {
  const { s, u, t, act, open, secName, where, installer } = useApp();
  const w = isWorker(u);
  return (
    <div className="narrow">
      <div className="who">
        <Swatch sector={sector(s, u.sector)} />
        <div><h1>{u.name}</h1><p className="sub">{t(u.role)}, {secName(u.sector)}<br />{where(u)}{u.phone && <><br />+91 {u.phone}</>}</p>
          <div className="tags">{u.verified && <Tag tone="blue">✓ {t('verified')}</Tag>}<Stars id={u.id} /></div></div>
      </div>
      {w && <Wage x={u} big />}
      {w && u.skills.length > 0 && <div className="tags">{u.skills.map((x) => <Tag key={x}>{x}</Tag>)}</div>}
      <Btn kind="soft wide" onClick={() => open({ k: 'edit' })}>{t('edit')}</Btn>
      <div className="list">
        {w && <Toggle label={t('freeNow')} on={u.available} onChange={(available) => act({ type: 'profile', p: { available } })} />}
        {w && <Toggle label={t('hideNumber')} sub={t('hideNumberSub')} on={u.private} onChange={(v) => act({ type: 'profile', p: { private: v } })} />}
        <Toggle label={t('dark')} on={s.theme === 'dark'} onChange={(v) => act({ type: 'theme', theme: v ? 'dark' : 'light' })} />
      </div>
      <Reviews id={u.id} />
      {isEmployer(u) && <AskType />}
      {installer && <Btn kind="soft wide" onClick={() => installer.prompt()}>{t('install')}</Btn>}
      <Btn kind="quiet wide" icon="out" onClick={() => act({ type: 'logout' })}>{t('signOut')}</Btn>
    </div>
  );
}
