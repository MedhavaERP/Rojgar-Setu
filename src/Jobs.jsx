import { useState } from 'react';
import { useApp, Ic, Btn, Tag, Chip, Stars, Verified, Wage, Empty, Mic, StateSelect, WorkOptions, useJobText, waLink, onEnter } from './ui.jsx';
import { findJobs, findWorkers, payBySector, topMills, sectors, sector, user, job, places, jobState, isLive, isWorker, isEmployer, monthly } from './store.js';
import { TYPES, HUBS, GROUPS, stateOf } from './data.js';
import Swatch from './Swatch.jsx';
import Bridge from './Bridge.jsx';
import { money, nameIn, nameAll } from './i18n.js';

export const blank = { q: '', exp: '', place: '', state: '', sector: '', type: '', urgent: false, by: '', sort: 'relevance', view: 'all' };

export const Status = ({ of }) => { const { t } = useApp(); const no = ['rejected', 'declined', 'withdrawn'].includes(of); return <Tag tone={no ? '' : 'good'}>{no ? '' : <Ic n="Check" />}{t(of)}</Tag>; };

export function JobCard({ j, children }) {
  const { s, u, t, act, open, toast, title, where, when, needs, lang, skill } = useApp();
  const boss = user(s, j.by), state = jobState(s, j);
  const saved = u && s.saved[u.id]?.includes(j.id);
  const app = u && s.apps.find((a) => a.job === j.id && a.worker === u.id);
  const apply = () => { if (!u) return open({ k: 'auth', tab: 'worker', then: { type: 'apply', id: j.id } }); act({ type: 'apply', id: j.id }); toast(`${t('applied')}: ${boss.name}`); };
  return (
    <article className="job-card">
      <div className="head">
        <Swatch sector={sector(s, j.sector)} className="tile" />
        <div className="who-job">
          <button type="button" className="hit" onClick={() => open({ k: 'job', id: j.id })}><h3>{title(j)}{lang === 'en' && <> / <i lang="hi">{title(j, 'hi')}</i></>}</h3></button>
          <p className="co"><b>{boss.name}</b> <Verified u={boss} /> <Stars id={boss.id} /></p>
        </div>
        {j.urgent && <Tag tone="hot"><Ic n="Zap" /> {t('urgent')}</Tag>}
        {!isEmployer(u) && j.by !== u?.id && <button type="button" className={`star ${saved ? 'on' : ''}`} aria-pressed={!!saved} aria-label={t('saveJob')} title={t('saveJob')} onClick={() => { if (!u) return open({ k: 'auth', tab: 'worker', then: { type: 'save', id: j.id } }); act({ type: 'save', id: j.id }); toast(t(saved ? 'unsaved' : 'saved')); }}><Ic n="Bookmark" fill={saved} /></button>}
      </div>
      <div className="facts"><Wage x={j} /><span><Ic n="BriefcaseBusiness" /> {needs(j)}</span><span><Ic n="MapPin" /> {where(j)}</span></div>
      <div className="chips small"><Tag tone="blue">{t(j.type)}</Tag>{j.perks.slice(0, 3).map((p) => <Tag key={p} tone="good">{t(p)}</Tag>)}{(j.skills || []).map((x) => <Tag key={x}>{skill(x)}</Tag>)}</div>
      <div className="foot">
        <span><Ic n="Clock" /> {when(j.at)} • <Ic n="Users" /> {state === 'open' ? t('left', { x: places(s, j) }) : t(state)}</span>
        {children || (isEmployer(u) || j.by === u?.id ? <Btn onClick={() => open({ k: 'job', id: j.id })}>{t('viewDetails')}</Btn>
          : app && app.status !== 'withdrawn' ? <Status of={app.status} />
          : isLive(s, j) ? <Btn kind="primary" onClick={apply}>{t('applyNow')}</Btn> : null)}
      </div>
    </article>
  );
}

function Hero({ n }) {
  const { s, t, f, setF, title, show, lang } = useApp();
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const goFeed = () => document.getElementById('feed')?.scrollIntoView({ block: 'start' });
  // Popular searches come from jobs that are really open, so none of them leads to an empty page.
  const pop = [...new Map(findJobs(s).map((j) => [title(j), j])).keys()].slice(0, 5);
  return (
    <section className="hero"><Bridge /><div className="box">
            <h1>{t('heroTitle')}</h1>
      <p className="lead">{t('heroSub', { x: n })}</p>
      <div className="searchbar" onKeyDown={onEnter(goFeed)}>
        <label><span><Ic n="Search" /> </span><input id="q" type="search" value={f.q} onChange={set('q')} placeholder={t('searchSkillPlaceholder')} aria-label={t('searchSkillPlaceholder')} /><Mic onText={(q) => setF({ ...f, q })} /></label>
        <label className="exp"><span><Ic n="BriefcaseBusiness" /> </span><select id="exp" value={f.exp} onChange={set('exp')} aria-label={t('searchExpPlaceholder')}><option value="">{t('searchExpPlaceholder')}</option><option value="0">{t('fresher')}</option><option value="1">1 - 3 {t('years')}</option><option value="3">3 - 5 {t('years')}</option><option value="5">5+ {t('years')}</option></select></label>
        <label className="loc"><span><Ic n="MapPin" /> </span><input id="place" type="search" value={f.place} onChange={set('place')} placeholder={t('searchLocPlaceholder')} aria-label={t('searchLocPlaceholder')} /></label>
        <Btn kind="primary" onClick={goFeed}>{t('searchBtn')}</Btn>
      </div>
      <p className="pop" key={lang}><span>{t('trending')}</span>{pop.map((x) => <button key={x} type="button" onClick={() => show({ q: x })}>{x}</button>)}</p>
    </div></section>
  );
}

// Textile hubs that have open jobs right now.
export const liveHubs = (live) => HUBS.filter((h) => live.some((j) => j.city === h));

function Filters() {
  const { s, u, t, f, setF, secName, lang } = useApp();
  const live = findJobs(s);
  const set = (p) => setF({ ...f, ...p });
  const flip = (k, v) => set({ [k]: f[k] === v ? '' : v });
  const hubs = liveHubs(live);
  const row = (x) => <label key={x.id} className="check"><input type="checkbox" checked={f.sector === x.id} onChange={() => flip('sector', x.id)} /><Swatch sector={x} className="mini" /> {secName(x.id)}<i>{live.filter((j) => j.sector === x.id).length}</i></label>;
  const mine = u ? { saved: s.saved[u.id] || [], applied: s.apps.filter((a) => a.worker === u.id && a.status !== 'withdrawn').map((a) => a.job) } : { saved: [], applied: [] };
  return (
    <>
      <div className="views">{[['all', t('all'), live.length], ['saved', t('saved'), mine.saved.length], ['applied', t('applied'), mine.applied.length]].map(([k, l, c]) => <button key={k} type="button" aria-pressed={f.view === k} onClick={() => set({ view: k })}>{l} ({c})</button>)}</div>
      <label className="urgent-box"><span><b><Ic n="Zap" /> {t('todaysUrgent')}</b>{t('urgentSub')}</span><input type="checkbox" role="switch" checked={f.urgent} onChange={(e) => set({ urgent: e.target.checked })} /></label>
      <h3>{t('state')}</h3>
      <StateSelect any id="f-state" value={f.state} onChange={(state) => set({ state })} count={(st) => live.filter((j) => stateOf(j) === st).length} />
      <h3>{t('workMode')}</h3>
      {TYPES.map(([k]) => <label key={k} className="check"><input type="checkbox" checked={f.type === k} onChange={() => flip('type', k)} />{t(k)}<i>{live.filter((j) => j.type === k).length}</i></label>)}
      <h3>{t('department')}</h3>
      {sectors(s).filter((x) => !x.g).map(row)}
      {GROUPS.map((g) => [g, sectors(s).filter((x) => x.g === g)]).filter(([, l]) => l.length).map(([g, l]) => <details key={g} className="group" open={l.some((x) => x.id === f.sector) || undefined}><summary>{t('g_' + g)}<i>{live.filter((j) => l.some((x) => x.id === j.sector)).length}</i></summary>{l.map(row)}</details>)}
      <h3>{t('suratLocations')}</h3>
      <div className="chips small">{hubs.map((h) => <Chip key={h} on={nameAll(h).includes(f.place) || f.place === nameIn(lang, h)} onClick={() => flip('place', nameIn(lang, h))}>{nameIn(lang, h)}</Chip>)}</div>
      <Btn onClick={() => setF(blank)}>{t('clearAll')}</Btn>
    </>
  );
}

export function JobsPage() {
  const { s, u, t, f, setF, show, open, title, where, secName } = useApp();
  const live = findJobs(s);
  const only = f.view === 'saved' ? (u && s.saved[u.id]) || [] : f.view === 'applied' ? s.apps.filter((a) => a.worker === u?.id && a.status !== 'withdrawn').map((a) => a.job) : null;
  const list = findJobs(s, { ...f, only });
  const mills = topMills(s), pay = payBySector(s);
  const all = pay.flatMap((p) => [p.min, p.max]);
  const k = (n) => '₹' + Math.round(n / 1000) + 'k';
  const stats = [[<Ic n="BriefcaseBusiness" />, live.length, 'navJobs'], [<Ic n="Factory" />, s.users.filter((x) => !x.suspended && (isEmployer(x) || s.jobs.some((j) => j.by === x.id))).length, 'statMills'], [<Ic n="Users" />, findWorkers(s).length, 'statWorkers'], [<Ic n="Wallet" />, all.length ? `${k(Math.min(...all))} - ${k(Math.max(...all))}` : '-', 'statPay']];
  const [wa, setWa] = useState('');
  const text = useJobText();
  const waJobs = findJobs(s, { sector: wa }).slice(0, 8);
  const waText = `*${t('appName')}*\n\n` + waJobs.map((j) => `*${title(j)}*\n${text(j).slice(1, 4).join('\n')}`).join('\n\n');
  const said = s.reviews.filter((r) => r.stars >= 4 && r.text).slice(-3).reverse();
  return (
    <>
      <Hero n={live.length} />
      <section className="stats"><div className="box">{stats.map(([i, n, l]) => <p key={l}><span>{i}</span><b>{n}</b>{t(l)}</p>)}</div></section>
      <div className="box">
        {mills.length > 0 && <section className="block"><h2>{t('topMills')}</h2>
          <div className="mills">{mills.slice(0, 6).map(({ u: m, open: n }) => <button key={m.id} type="button" onClick={() => show({ by: m.id })}><Swatch sector={sector(s, m.sector)} className="band" /><Stars id={m.id} /><b>{m.name}</b><small><Ic n="MapPin" /> {where(m)}</small><i>{t('left', { x: n })} <Ic n="ArrowRight" /></i></button>)}</div></section>}
        <section className="byrole"><b>{t('byWork')}</b>{sectors(s).filter((x) => live.some((j) => j.sector === x.id)).map((x) => <button key={x.id} type="button" onClick={() => show({ sector: x.id })}><Swatch sector={x} className="mini" /> {secName(x.id)} <i>{live.filter((j) => j.sector === x.id).length}</i></button>)}</section>

        <div className="naukri-grid" id="feed">
          <aside className="panel filters" aria-label={t('allFilters')}><h2>{t('allFilters')}</h2><Filters /></aside>
          <div className="feed">
            <details className="panel filters-m"><summary><Ic n="SlidersHorizontal" /> {t('allFilters')}</summary><Filters /></details>
            <div className="feed-head"><h2 aria-live="polite">{t('jobsInSurat')} ({list.length})</h2>
              <label>{t('sortBy')} <select id="sort" value={f.sort} onChange={(e) => setF({ ...f, sort: e.target.value })}><option value="relevance">{t('relevance')}</option><option value="highest">{t('highestWage')}</option><option value="latest">{t('latest')}</option></select></label></div>
            {f.by && <p><Chip on onClick={() => setF({ ...f, by: '' })}><Ic n="Factory" /> {user(s, f.by)?.name} <Ic n="X" /></Chip></p>}
            {list.length ? list.map((j) => <JobCard key={j.id} j={j} />) : <div className="panel"><Empty action={<Btn kind="primary" onClick={() => setF(blank)}>{t('clearAll')}</Btn>}>{t('noResults')}</Empty></div>}
            <button type="button" className="ask" onClick={() => open(u ? { k: 'askType' } : { k: 'auth', tab: 'worker', next: { k: 'askType' } })}><b>{t('newType')}</b> {t('newTypeSub')}</button>
          </div>
          <aside className="right-side" aria-label={t('salaryInsights')}>
            <div className="panel"><h2><Ic n="Wallet" /> {t('salaryInsights')}</h2><p className="hint">{t('wageBasis')}</p>{pay.slice(0, 9).map((p) => <p key={p.id} className="pay"><span>{secName(p.id)}</span><b>{p.min === p.max ? money(p.min) : `${money(p.min)} - ${money(p.max)}`}</b><small>/ {t('month')}</small></p>)}</div>
            <div className="panel ff"><h2><Ic n="Zap" /> {t('fastforwardTitle')}</h2><p>{t('waTitle')}</p><Btn kind="primary" onClick={() => document.getElementById('wa')?.scrollIntoView({ block: 'center' })}>WhatsApp</Btn></div>
            <div className="panel safe"><span><Ic n="ShieldCheck" /> </span><h2>{t('free')}</h2><p>{t('safety')}</p></div>
          </aside>
        </div>
      </div>

      <section className="strip" id="wa"><div className="box">
        <div><p className="badge"><Ic n="Zap" /> {t('fastforwardTitle')}</p><h2>{t('waTitle')}</h2><p>{t('waSub')}</p></div>
        <div className="panel"><label className="field"><span>{t('work')}</span><select id="wa-work" value={wa} onChange={(e) => setWa(e.target.value)}><option value="">{t('all')} ({live.length})</option><WorkOptions only={(x) => live.some((j) => j.sector === x.id)} /></select></label>
          <a className="btn wa" href={waLink(waText)} target="_blank" rel="noreferrer"><Ic n="MessageCircle" /> {t('waBtn')}</a></div>
      </div></section>

      <div className="box">
        <section className="block trust"><h2><Ic n="ShieldCheck" /> {t('safetyT')}</h2><div>{[[<Ic n="HandCoins" />, 'free', 'freeD'], [<Ic n="BadgeCheck" />, 'badgeT', 'badgeD'], [<Ic n="Scale" />, 'payT', 'payD']].map(([i, a, b]) => <article key={a} className="panel"><span>{i}</span><h3>{t(a)}</h3><p>{t(b)}</p></article>)}</div></section>
        {said.length > 0 && <section className="block trust"><h2>{t('stories')}</h2><div>{said.map((r) => { const w = user(s, r.from); return <article key={r.id} className="panel"><p className="gold">{[...Array(r.stars)].map((_, i) => <Ic key={i} n="Star" fill />)}</p><p className="quote">“{r.text}”</p><p className="by"><i>{w.name[0]}</i><span><b>{w.name}</b>{t(w.role)}, {secName(w.sector)}<br />{user(s, r.to)?.name}</span></p></article>; })}</div></section>}
      </div>
    </>
  );
}
