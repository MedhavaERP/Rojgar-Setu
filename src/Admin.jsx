import { useState } from 'react';
import { useApp, Ic, Mono, Btn, Tag, Brand, Stars, Empty, Modal } from './ui.jsx';
import { user, sectors, sector, isWorker, isLive, places, flagged, checkImport, exportCSV, csvTemplate } from './store.js';
import { t as tr } from './i18n.js';
import Swatch from './Swatch.jsx';

const en = (k) => tr('en', k);
const TABS = [['workforce', <Ic n="Users" />, 'Karigars'], ['vendors', <Ic n="Store" />, 'Vendors'], ['companies', <Ic n="Factory" />, 'Mills & units'], ['requests', <Ic n="Inbox" />, 'Requests'], ['flagged', <Ic n="Flag" />, 'Flagged']];
const ROLE = { workforce: 'karigar', vendors: 'vendor', companies: 'company' };

export default function Admin() {
  const { s, act, toast } = useApp();
  const [tab, setTab] = useState('workforce');
  const [q, setQ] = useState('');
  const [upload, setUpload] = useState(false);
  const flags = flagged(s);
  const verify = s.users.filter((u) => u.verifyAsked && !u.verified), types = s.typeRequests.filter((x) => x.status === 'pending');
  const of = (r) => s.users.filter((u) => u.role === r);
  const count = { workforce: of('karigar').length, vendors: of('vendor').length, companies: of('company').length, requests: verify.length + types.length, flagged: flags.length };
  const role = ROLE[tab];
  const rows = role ? of(role).filter((u) => [u.name, u.phone, u.city, u.area, sector(s, u.sector).n[0], ...u.skills].join(' ').toLowerCase().includes(q.toLowerCase())) : [];
  const leave = () => act({ type: 'logout' });
  return (
    <div className="admin" lang="en">
      <header className="top"><div className="box"><div className="left"><Brand size={42} onClick={leave} /></div><div className="right"><span className="pill sample-pill">Sample admin</span><button type="button" className="pill login" onClick={leave}><Ic n="ArrowLeft" /> Back to job portal</button></div></div></header>
      <main className="box page">
        <h1>Admin console</h1>
        <div className="kpis">{[[<Ic n="Users" />, count.workforce, 'Karigars'], [<Ic n="Store" />, count.vendors, 'Raw material vendors'], [<Ic n="Factory" />, count.companies, 'Mills and units'], [<Ic n="Inbox" />, count.requests, 'Waiting for approval']].map(([i, n, l]) => <p key={l} className="panel"><span>{i}</span><b>{n}</b>{l}</p>)}</div>
        <Shortage />
        <div className="tabs admin-tabs">{TABS.map(([k, i, l]) => <button key={k} type="button" aria-pressed={tab === k} onClick={() => { setTab(k); setQ(''); }}>{i} {l} <i className={k === 'flagged' && count[k] ? 'red' : ''}>{count[k]}</i></button>)}</div>
        <div className="panel">
          {role && <>
            <div className="tools"><input id="aq" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search name, phone, place, skill" aria-label="Search" /><Btn kind="primary" onClick={() => setUpload(true)}><Ic n="Upload" /> Bulk CSV upload</Btn>
              <Btn onClick={async () => { try { await navigator.clipboard.writeText(exportCSV(s, role)); toast('Copied. Paste it into a spreadsheet.'); } catch { toast('Copy is blocked in this browser'); } }}>Copy as CSV</Btn></div>
            {!rows.length && <Empty>Nobody matches this search.</Empty>}
            <div className="rows">{rows.map((u) => <div key={u.id}>
              <Mono u={u} />
              <span className="grow"><b>{u.name}</b>{sector(s, u.sector).n[0]}, {[u.area, u.city].filter(Boolean).join(', ')}{isWorker(u) && `, ${u.exp} years, ₹${u.wage}/${u.per}`}{u.phone && `, +91 ${u.phone}`}{u.gst && `, GST ${u.gst}`}</span>
              {role !== 'vendor' && <Stars id={u.id} />}{u.suspended && <Tag tone="hot">Suspended</Tag>}
              <Btn kind={u.verified ? 'plain' : 'outline'} onClick={() => act({ type: 'verify', id: u.id, on: !u.verified })}>{u.verified ? <><Ic n="Check" /> Verified</> : 'Verify'}</Btn>
              <Btn kind="plain" onClick={() => act({ type: 'suspend', id: u.id, on: !u.suspended })}>{u.suspended ? 'Restore' : 'Suspend'}</Btn></div>)}</div></>}
          {tab === 'requests' && <>{!count.requests && <Empty>Nothing is waiting for approval.</Empty>}<div className="rows">
            {verify.map((u) => <div key={u.id}><span className="ava"><Ic n="BadgeCheck" /> </span><span className="grow"><b>{u.name} asks for the ✓ badge</b>{en(u.role)}, {sector(s, u.sector).n[0]}, {u.city}{u.gst ? `, GST ${u.gst}. Check it on the GST portal first.` : ''}</span><Btn kind="primary" onClick={() => { act({ type: 'verify', id: u.id, on: true }); toast(`${u.name} verified`); }}>Approve</Btn><Btn kind="plain" onClick={() => act({ type: 'verify', id: u.id, on: false })}>Reject</Btn></div>)}
            {types.map((x) => <div key={x.id}><span className="ava"><Ic n="Layers" /> </span><span className="grow"><b>New type of work: {x.text}</b>Asked by {user(s, x.from)?.name}</span><Btn kind="primary" onClick={() => { act({ type: 'answerType', id: x.id, ok: true }); toast(`${x.text} added`); }}>Approve</Btn><Btn kind="plain" onClick={() => act({ type: 'answerType', id: x.id, ok: false })}>Reject</Btn></div>)}</div></>}
          {tab === 'flagged' && <>{!flags.length && <Empty>No accounts need review.</Empty>}<div className="rows">{flags.map(({ user: u, reports, low }) => <div key={u.id}><span className="ava"><Ic n="Flag" /> </span>
            <span className="grow"><b>{u.name}</b>{[low && 'Rating below 2', ...reports.map((r) => `${en(r.reason)} (reported by ${user(s, r.from)?.name})`)].filter(Boolean).join('. ')}</span><Stars id={u.id} />
            <Btn kind="danger" onClick={() => { act({ type: 'suspend', id: u.id, on: true }); toast(`${u.name} suspended`); }}>Suspend</Btn><Btn kind="plain" onClick={() => { act({ type: 'clearFlag', id: u.id }); toast('Cleared'); }}>Clear</Btn></div>)}</div></>}
        </div>
        <Reset />
      </main>
      {upload && <Upload role={role} onClose={() => setUpload(false)} />}
    </div>
  );
}

function Shortage() {
  const { s } = useApp();
  const live = s.jobs.filter((j) => isLive(s, j)), free = s.users.filter((u) => isWorker(u) && u.available && !u.suspended);
  const rows = sectors(s).map((x) => ({ x, need: live.filter((j) => j.sector === x.id).reduce((n, j) => n + places(s, j), 0), have: free.filter((u) => u.sector === x.id).length })).filter((r) => r.need > r.have).sort((a, b) => (b.need - b.have) - (a.need - a.have)).slice(0, 5);
  if (!rows.length) return null;
  const max = Math.max(...rows.map((r) => r.need));
  return <section className="panel short"><h2>Where karigars are short</h2><p className="hint"><i className="need" /> Places open <i className="have" /> Karigars free</p>{rows.map(({ x, need, have }) => <div key={x.id}><span><Swatch sector={x} className="mini" /> {x.n[0]}</span><div><p><i className="need" style={{ width: `${(need / max) * 88}%` }} />{need}</p><p><i className="have" style={{ width: `${(have / max) * 88}%` }} />{have}</p></div></div>)}</section>;
}

function Upload({ role, onClose }) {
  const { s, act, toast } = useApp();
  const [text, setText] = useState('');
  const { good, bad } = text.trim() ? checkImport(s, text, role) : { good: [], bad: [] };
  return <Modal wide title="Bulk CSV upload" onClose={onClose} foot={<Btn kind="primary" disabled={!good.length} onClick={() => { act({ type: 'import', rows: good }); toast(`${good.length} added`); onClose(); }}>{`Add ${good.length} ${good.length === 1 ? 'record' : 'records'}`}</Btn>}>
    <div className="row"><label className="btn outline"><Ic n="Upload" /> Choose CSV file<input id="csv-file" type="file" accept=".csv,text/csv" hidden onChange={async (e) => { const f = e.target.files[0]; if (f) setText(await f.text()); e.target.value = ''; }} /></label><Btn onClick={() => setText(csvTemplate(role))}>Fill in an example</Btn></div>
    <label className="field"><span>Or paste it here</span><textarea id="csv" className="code" rows={8} spellCheck={false} value={text} placeholder={csvTemplate(role)} onChange={(e) => setText(e.target.value)} /></label>
    {bad.length > 0 && <div className="notice bad"><b>These rows will be skipped:</b><ul>{bad.slice(0, 20).map((b) => <li key={b.line}>Line {b.line}: {b.why}</li>)}</ul></div>}
  </Modal>;
}

function Reset() {
  const { act, toast } = useApp();
  const [sure, setSure] = useState(false);
  return <section className="reset"><p className="hint">Restore the starting sample data. This deletes everything added on this device.</p>{sure ? <div className="row"><Btn kind="danger" onClick={() => { act({ type: 'reset' }); toast('Sample data restored'); }}>Yes, delete and restore</Btn><Btn onClick={() => setSure(false)}>Keep my data</Btn></div> : <Btn onClick={() => setSure(true)}>Restore sample data</Btn>}</section>;
}
