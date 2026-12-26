import { useState } from 'react';
import { useApp, Btn, Tag, Icon, Stars, SearchBox, Chip, Empty } from './ui.jsx';
import { user, sectors, sector, isWorker, isEmployer, isLive, places, flagged, checkImport, exportCSV, CSV_TEMPLATE } from './store.js';
import { t as tr } from './i18n.js';
import { Brand } from './App.jsx';
import Swatch from './Swatch.jsx';

const en = (k) => tr('en', k);

export default function Admin() {
  const { s, act } = useApp();
  const [tab, setTab] = useState('Overview');
  const flags = flagged(s), asks = s.typeRequests.filter((q) => q.status === 'pending');
  const tabs = [['Overview', 'chart'], ['Reports', 'flag', flags.length], ['Work types', 'tag', asks.length], ['Users', 'people'], ['Import', 'up']];
  const Page = { Overview, Reports, 'Work types': Types, Users, Import }[tab];
  return (
    <div className="shell admin" lang="en">
      <header className="top"><Brand /><Btn kind="quiet" icon="out" onClick={() => act({ type: 'logout' })}>Sign out</Btn></header>
      <nav className="nav">{tabs.map(([k, i, n]) => <button key={k} type="button" aria-current={tab === k ? 'page' : undefined} onClick={() => setTab(k)}><Icon n={i} /><span>{k}</span>{n > 0 && <i className="dot">{n}</i>}</button>)}</nav>
      <main><h1>{tab}</h1><Page go={setTab} flags={flags} asks={asks} /></main>
    </div>
  );
}

function Overview({ go, flags, asks }) {
  const { s, act, toast } = useApp();
  const [sure, setSure] = useState(false);
  const live = s.jobs.filter((j) => isLive(s, j));
  const free = s.users.filter((u) => isWorker(u) && u.available && !u.suspended);
  const nums = [[s.users.filter(isWorker).length, 'workers'], [s.users.filter(isEmployer).length, 'employers'], [live.length, 'open jobs'], [s.apps.filter((a) => a.status === 'hired').length, 'hires']];
  const rows = sectors(s).map((x) => ({ x, need: live.filter((j) => j.sector === x.id).reduce((n, j) => n + places(s, j), 0), have: free.filter((u) => u.sector === x.id).length })).filter((r) => r.need || r.have).sort((a, b) => (b.need - b.have) - (a.need - a.have));
  const max = Math.max(1, ...rows.flatMap((r) => [r.need, r.have]));
  return (
    <>
      <div className="nums">{nums.map(([n, l]) => <p key={l}><b>{n}</b>{l}</p>)}</div>
      {(flags.length > 0 || asks.length > 0) && <div className="alert"><p>Waiting for you</p><div className="row">{flags.length > 0 && <Btn kind="main" onClick={() => go('Reports')}>Accounts ({flags.length})</Btn>}{asks.length > 0 && <Btn kind="soft" onClick={() => go('Work types')}>Work types ({asks.length})</Btn>}</div></div>}
      <section><h2>Where workers are short</h2>
        <p className="hint"><span className="key need" /> Workers needed <span className="key have" /> Workers free now</p>
        <div className="bars">{rows.map(({ x, need, have }) => <div key={x.id}><span><Swatch sector={x} className="mini" />{x.n[0]}</span><div><i className="need" style={{ width: `${(need / max) * 85}%` }} /><b>{need}</b><br /><i className="have" style={{ width: `${(have / max) * 85}%` }} /><b>{have}</b></div></div>)}</div>
      </section>
      <section><h2>Sample data</h2><p className="hint">This puts back the starting sample data and deletes everything added on this device.</p>
        {sure ? <div className="row"><Btn kind="danger" onClick={() => { act({ type: 'reset' }); toast('Sample data restored'); }}>Yes, delete and restore</Btn><Btn kind="soft" onClick={() => setSure(false)}>Keep my data</Btn></div> : <Btn kind="soft" onClick={() => setSure(true)}>Restore sample data</Btn>}</section>
    </>
  );
}

function Reports({ flags }) {
  const { act, toast, s } = useApp();
  if (!flags.length) return <Empty>No accounts need review.</Empty>;
  return <div className="grid">{flags.map(({ user: u, reports, low }) => (
    <article key={u.id} className="card"><Swatch sector={sector(s, u.sector)} className="edge" /><div className="card-in">
      <h3>{u.name}</h3><div className="tags"><Tag>{en(u.role)}</Tag><Stars id={u.id} />{low && <Tag tone="hot">Low rating</Tag>}</div>
      <ul className="plain">{reports.map((r) => <li key={r.id}>{en(r.reason)}, reported by {user(s, r.from)?.name}</li>)}</ul>
      <div className="row"><Btn kind="danger" onClick={() => { act({ type: 'suspend', id: u.id, on: true }); toast(`${u.name} suspended`); }}>Suspend</Btn><Btn kind="soft" onClick={() => { act({ type: 'clearFlag', id: u.id }); toast('Cleared'); }}>Clear</Btn></div>
    </div></article>))}</div>;
}

function Types({ asks }) {
  const { s, act, toast } = useApp();
  return <>{!asks.length && <Empty>No new work types to review.</Empty>}
    <div className="list">{asks.map((q) => <div key={q.id} className="line"><span><b>{q.text}</b>Asked by {user(s, q.from)?.name}</span><Btn kind="main" onClick={() => { act({ type: 'answerType', id: q.id, ok: true }); toast(`${q.text} is now a work type`); }}>Approve</Btn><Btn kind="quiet" onClick={() => act({ type: 'answerType', id: q.id, ok: false })}>Reject</Btn></div>)}</div>
    <section><h2>In use</h2><div className="chips">{sectors(s).map((x) => <span key={x.id} className="chip"><Swatch sector={x} className="mini" />{x.n[0]}</span>)}</div></section></>;
}

function Users() {
  const { s, act } = useApp();
  const [q, setQ] = useState(''); const [f, setF] = useState('');
  const list = s.users.filter((u) => u.role !== 'admin' && (!f || (f === 'w' ? isWorker(u) : f === 'e' ? isEmployer(u) : !u.verified)) && [u.name, u.phone, u.city, u.area, sector(s, u.sector).n[0]].join(' ').toLowerCase().includes(q.toLowerCase()));
  return <>
    <SearchBox value={q} onChange={setQ} label="Search name, phone, city" />
    <div className="chips filters">{[['', 'All'], ['w', 'Workers'], ['e', 'Employers'], ['v', 'Not verified']].map(([k, l]) => <Chip key={k} on={f === k} onClick={() => setF(k)}>{l}</Chip>)}</div>
    {!list.length && <Empty>No users match.</Empty>}
    <div className="list">{list.map((u) => <div key={u.id} className="line"><Swatch sector={sector(s, u.sector)} className="mini" />
      <span><b>{u.name}</b>{en(u.role)}, {sector(s, u.sector).n[0]}, {u.city}{u.phone && `, +91 ${u.phone}`}</span>
      {u.suspended && <Tag tone="hot">Suspended</Tag>}
      <Btn kind={u.verified ? 'quiet' : 'soft'} onClick={() => act({ type: 'verify', id: u.id, on: !u.verified })}>{u.verified ? '✓ Verified' : 'Verify'}</Btn>
      <Btn kind="quiet" onClick={() => act({ type: 'suspend', id: u.id, on: !u.suspended })}>{u.suspended ? 'Restore' : 'Suspend'}</Btn></div>)}</div>
  </>;
}

function Import() {
  const { s, act, toast } = useApp();
  const [text, setText] = useState('');
  const { good, bad } = text.trim() ? checkImport(s, text) : { good: [], bad: [] };
  const copy = async (x, m) => { try { await navigator.clipboard.writeText(x); toast(m); } catch { toast('Copy is blocked in this browser'); } };
  return <div className="narrow">
    <p>Add many workers or employers at once from a spreadsheet saved as CSV.</p>
    <div className="row"><label className="btn soft"><Icon n="up" size={20} /><span>Choose CSV file</span><input id="csv-file" type="file" accept=".csv,text/csv" hidden onChange={async (e) => { const f = e.target.files[0]; if (f) setText(await f.text()); e.target.value = ''; }} /></label>
      <Btn kind="soft" onClick={() => setText(CSV_TEMPLATE)}>Fill in an example</Btn><Btn kind="quiet" onClick={() => copy(exportCSV(s), 'All users copied as CSV')}>Copy all users as CSV</Btn></div>
    <label className="field"><span>Or paste it here</span><textarea id="csv" rows={9} spellCheck={false} className="code" value={text} onChange={(e) => setText(e.target.value)} placeholder={CSV_TEMPLATE} /></label>
    {bad.length > 0 && <div className="alert bad"><p>{bad.length} {bad.length === 1 ? 'row has a problem' : 'rows have problems'} and will be skipped:</p><ul className="plain">{bad.slice(0, 20).map((b) => <li key={b.line}>Line {b.line}: {b.why}</li>)}</ul></div>}
    <Btn kind="main" disabled={!good.length} onClick={() => { act({ type: 'import', rows: good }); toast(`${good.length} added`); setText(''); }}>{`Add ${good.length} ${good.length === 1 ? 'user' : 'users'}`}</Btn>
  </div>;
}
