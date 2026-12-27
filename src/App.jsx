import { useEffect, useReducer, useRef, useState } from 'react';
import { reduce, load, persist, KEY, me, isWorker, isEmployer, job, findWorkers } from './store.js';
import { LANGS, HTML_LANG, isRtl } from './i18n.js';
import { Ctx, Brand, Ic, useApp } from './ui.jsx';
import { JobsPage, blank } from './Jobs.jsx';
import { WorkersPage, PostPage, MyPage, Footer } from './Pages.jsx';
import { ModalFor } from './Modals.jsx';
import Admin from './Admin.jsx';

const step = (s, a) => (a.type === '@sync' ? a.state : reduce(s, a));

export default function App() {
  const [s, act] = useReducer(step, null, load);
  const [tab, setTab] = useState('jobs');
  const [f, setF] = useState(blank);
  const [stack, setStack] = useState([]);
  const [msg, setMsg] = useState('');
  const [installer, setInstaller] = useState(null);
  const timer = useRef(), depth = useRef(0), closing = useRef(false);
  const [visit, setVisit] = useState(0);

  useEffect(() => { persist(s); }, [s]);
  useEffect(() => { document.documentElement.lang = HTML_LANG[s.lang]; document.documentElement.dir = isRtl(s.lang) ? 'rtl' : 'ltr'; }, [s.lang]);
  useEffect(() => {
    const sync = (e) => { if (e.key === KEY && e.newValue) act({ type: '@sync', state: load() }); };
    const pop = () => { closing.current = false; depth.current = Math.max(0, depth.current - 1); setStack((x) => x.slice(0, -1)); };
    const inst = (e) => { e.preventDefault(); setInstaller(e); };
    addEventListener('storage', sync); addEventListener('popstate', pop); addEventListener('beforeinstallprompt', inst);
    return () => { removeEventListener('storage', sync); removeEventListener('popstate', pop); removeEventListener('beforeinstallprompt', inst); };
  }, []);

  // Each open pop-up is one history entry, so the phone's back button closes it instead of leaving the site.
  const open = (v) => {
    setStack((x) => [...x, v]);
    try { history.pushState({ modal: true }, ''); depth.current++; } catch { /* sandboxed preview */ }
  };
  // A second tap while the first is still closing must not go back twice and leave the site.
  const close = () => { if (closing.current) return; if (depth.current > 0) { closing.current = true; history.back(); } else setStack((x) => x.slice(0, -1)); };
  const swap = (v) => setStack((x) => [...x.slice(0, -1), v]);
  const toast = (m) => { clearTimeout(timer.current); setMsg(m); timer.current = setTimeout(() => setMsg(''), 2500); };
  const go = (k) => { setTab(k); setVisit((n) => n + 1); scrollTo(0, 0); };
  // Show the job list with these filters only.
  const show = (p = {}) => { setF({ ...blank, ...p }); setTab('jobs'); requestAnimationFrame(() => document.getElementById('feed')?.scrollIntoView({ block: 'start' })); };

  const found = me(s);
  const u = found && !found.suspended ? found : null;
  const ctx = { s, act, u, open, close, swap, toast, installer, tab, visit, go, f, setF, show };
  const top = stack.at(-1);
  return (
    <Ctx.Provider value={ctx}>
      {u?.role === 'admin' ? <Admin /> : <Portal />}
      {top && <ModalFor key={stack.length + top.k + (top.id || '')} v={top} />}
      <div className="toast" role="status" popover="manual" ref={(el) => { try { if (el) { el.hidePopover(); if (msg) el.showPopover(); } } catch { /* old browser: shown by CSS */ } }} data-on={!!msg}>{msg}</div>
    </Ctx.Provider>
  );
}

function Portal() {
  const { s, act, u, t, tab, visit, go, f, setF, show, open, toast } = useApp();
  const urgent = tab === 'jobs' && f.urgent;
  const newApps = u ? s.apps.filter((a) => a.status === 'applied' && job(s, a.job)?.by === u.id).length : 0;
  const alerts = !u ? 0 : isWorker(u)
    ? newApps + s.apps.filter((a) => a.worker === u.id && a.status === 'invited').length + s.contacts.filter((c) => c.to === u.id && c.status === 'pending').length
    : newApps;
  const admin = () => open({ k: 'auth', tab: 'admin' });
  const count = findWorkers(s).length;
  return (
    <>
      <header className="top"><div className="box">
        <div className="left">
          <Brand size={42} onClick={() => { setF(blank); go('jobs'); }} />
          <span className="divider" />
          <nav>
            <button type="button" aria-current={tab === 'jobs' && !urgent ? 'page' : undefined} onClick={() => { setF(blank); go('jobs'); }}>{t('navJobs')}</button>
            <button type="button" aria-current={tab === 'workers' ? 'page' : undefined} onClick={() => go('workers')}>{t('navWorkers')}<i>{count}</i></button>
            <button type="button" aria-current={urgent ? 'page' : undefined} onClick={() => show({ urgent: true })}><Ic n="Zap" /> {t('todaysUrgent')}</button>
          </nav>
        </div>
        <div className="right">
          <label className="lang"><span aria-hidden="true"><Ic n="Globe" /> </span>
            <select value={s.lang} aria-label={t('language')} onChange={(e) => { const l = LANGS.find((x) => x.code === e.target.value); act({ type: 'lang', lang: l.code }); toast(`${l.label} ✓`); }}>
              {LANGS.map((l) => <option key={l.code} value={l.code} lang={l.code}>{l.label}</option>)}
            </select></label>
          <button type="button" className="pill admin-link" onClick={admin} aria-label={t('admin')}><Ic n="Settings" /> <span>{t('admin')}</span></button>
          {u ? <>
            <button type="button" className="pill me" onClick={() => open({ k: 'profile' })}>{isWorker(u) ? <Ic n="UserRound" /> : <Ic n="Factory" />} <span>{u.name}</span>{alerts > 0 && <i className="dot">{alerts}</i>}</button>
            <button type="button" className="pill out" onClick={() => { act({ type: 'logout' }); go('jobs'); toast(t('signOut')); }}>{t('signOut')}</button>
          </> : <>
            <button type="button" className="pill login" onClick={() => open({ k: 'auth', tab: 'worker' })}>{t('signIn')}</button>
            <button type="button" className="pill reg" onClick={() => open({ k: 'auth', tab: 'register' })}>{t('register')}</button>
          </>}
          <button type="button" className="pill post" onClick={() => go('post')}><Ic n="Plus" /> {t('navPostJob')}</button>
        </div>
      </div></header>

      <main>
      {tab === 'jobs' && <JobsPage />}
      {tab === 'workers' && <WorkersPage />}
      {tab === 'post' && <PostPage key={visit} />}
      {tab === 'me' && (u ? <MyPage /> : <JobsPage />)}
      </main>
      <Footer admin={admin} />

      <nav className="bottom">
        {[['jobs', <Ic n="BriefcaseBusiness" />, t('navJobs')], ['workers', <Ic n="Users" />, t('karigar')], ['post', <Ic n="Plus" />, t('navPostJob')]].map(([k, i, l]) => <button key={k} type="button" aria-current={tab === k ? 'page' : undefined} onClick={() => { if (k === 'jobs') setF(blank); go(k); }}><span>{i}</span>{l}</button>)}
        <button type="button" onClick={admin}><span><Ic n="Settings" /> </span>{t('admin')}</button>
      </nav>
    </>
  );
}
