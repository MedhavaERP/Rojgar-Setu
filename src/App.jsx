import { useEffect, useReducer, useRef, useState } from 'react';
import { reduce, load, persist, KEY, me, isWorker, isEmployer, job } from './store.js';
import { HTML_LANG } from './i18n.js';
import { Ctx, Icon, useApp } from './ui.jsx';
import { Welcome, SignIn } from './Start.jsx';
import { JobFeed, SavedJobs, MyWork, WorkerFeed, MyPosts, Profile } from './Pages.jsx';
import { SheetFor } from './Sheets.jsx';
import Admin from './Admin.jsx';

const step = (s, a) => (a.type === '@sync' ? a.state : reduce(s, a));

export default function App() {
  const [s, act] = useReducer(step, null, load);
  const [stack, setStack] = useState([]);
  const [msg, setMsg] = useState('');
  const [installer, setInstaller] = useState(null);
  const timer = useRef();
  const depth = useRef(0);

  useEffect(() => { persist(s); }, [s]);
  useEffect(() => {
    document.documentElement.lang = HTML_LANG[s.lang || 'hi'];
    document.documentElement.dataset.theme = s.theme;
    document.querySelector('meta[name=theme-color]')?.setAttribute('content', s.theme === 'dark' ? '#0B0A14' : '#FFFFFF');
  }, [s.lang, s.theme]);
  useEffect(() => {
    const sync = (e) => { if (e.key === KEY && e.newValue) act({ type: '@sync', state: load() }); };
    const pop = () => { depth.current = Math.max(0, depth.current - 1); setStack((x) => x.slice(0, -1)); };
    const inst = (e) => { e.preventDefault(); setInstaller(e); };
    addEventListener('storage', sync); addEventListener('popstate', pop); addEventListener('beforeinstallprompt', inst);
    return () => { removeEventListener('storage', sync); removeEventListener('popstate', pop); removeEventListener('beforeinstallprompt', inst); };
  }, []);

  // Each open sheet is one history entry, so the phone's back button closes it instead of leaving the app.
  const open = (v) => {
    setStack((x) => [...x, v]);
    try { history.pushState({ sheet: true }, ''); depth.current++; } catch { /* sandboxed preview */ }
  };
  const close = () => { if (depth.current > 0) history.back(); else setStack((x) => x.slice(0, -1)); };
  const toast = (m) => { clearTimeout(timer.current); setMsg(m); timer.current = setTimeout(() => setMsg(''), 3200); };

  const u = me(s);
  const ctx = { s, act, u, open, close, toast, installer };
  return (
    <Ctx.Provider value={ctx}>
      {!s.lang ? <Welcome /> : !u || u.suspended ? <SignIn /> : u.role === 'admin' ? <Admin /> : <Shell key={u.id} />}
      {u && stack.length > 0 && <SheetFor key={stack.length + JSON.stringify(stack.at(-1))} v={stack.at(-1)} />}
      <div className="toast" role="status" popover="manual" ref={(el) => { try { if (el) { el.hidePopover(); if (msg) el.showPopover(); } } catch { /* old browser: CSS fallback */ } }} data-on={!!msg}>{msg}</div>
    </Ctx.Provider>
  );
}

export function Brand() {
  const { t } = useApp();
  return (
    <div className="brand">
      <svg viewBox="0 0 64 64" width="38" height="38" aria-hidden="true"><rect width="64" height="64" rx="14" fill="#5457E5" /><g fill="none" strokeWidth="4" strokeLinecap="round"><path d="M12 42c4-15 12-22 20-22s16 7 20 22M10 42h44" stroke="#fff" /><path d="M22 42V28M32 42V20M42 42V28" strokeDasharray="4 5" stroke="#FFC45C" /></g></svg>
      <b>{t('appName')}</b>
    </div>
  );
}

export function LangButton() {
  const { t, lang, act } = useApp();
  return (
    <label className="lang"><Icon n="globe" size={19} />
      <select value={lang} aria-label={t('language')} onChange={(e) => act({ type: 'lang', lang: e.target.value })}>
        <option value="hi">हिन्दी</option><option value="gu">ગુજરાતી</option><option value="bn">বাংলা</option><option value="or">ଓଡ଼ିଆ</option><option value="en">English</option>
      </select>
    </label>
  );
}

function Shell() {
  const { s, u, t, open } = useApp();
  const worker = isWorker(u);
  const [tab, setTab] = useState(worker ? 'jobs' : 'workers');
  const alerts = worker
    ? s.apps.filter((a) => a.worker === u.id && a.status === 'invited').length + s.contacts.filter((c) => c.to === u.id && c.status === 'pending').length
    : s.apps.filter((a) => a.status === 'applied' && job(s, a.job)?.by === u.id).length;
  const tabs = worker
    ? [['jobs', 'jobs'], ['saved', 'mark'], ['myWork', 'list', alerts], ['profile', 'user']]
    : [['workers', 'people'], ['myPosts', 'list', alerts], ['profile', 'user']];
  const Page = { jobs: JobFeed, saved: SavedJobs, myWork: MyWork, workers: WorkerFeed, myPosts: MyPosts, profile: Profile }[tab];
  const go = (k) => { setTab(k); scrollTo(0, 0); };
  return (
    <div className="shell">
      <header className="top"><Brand /><LangButton /></header>
      <nav className="nav">
        {tabs.map(([k, icon, n]) => (
          <button key={k} type="button" aria-current={tab === k ? 'page' : undefined} onClick={() => go(k)}>
            <Icon n={icon} fill={tab === k && icon === 'mark'} /><span>{t(k)}</span>{n > 0 && <i className="dot">{n}</i>}
          </button>
        ))}
        {isEmployer(u) && <button type="button" className="post" onClick={() => open({ k: 'post' })}><Icon n="plus" /><span>{t('postJob')}</span></button>}
      </nav>
      <main><Page go={go} /></main>
    </div>
  );
}
