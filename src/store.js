import { SECTORS, HUBS, seed, stateOf } from './data.js';
import { STR, nameAll } from './i18n.js';

export const KEY = 'rojgar-setu';
export const DAYS = 26; // working days used for the monthly estimate
export const isEmployer = (u) => u?.role === 'company';
// Anyone with an account may post a job and hire for it.
export const canPost = (u) => isEmployer(u) || isWorker(u);
export const isWorker = (u) => u?.role === 'karigar';
const byId = (list, id) => list.find((x) => x.id === id);
export const user = (s, id) => byId(s.users, id);
export const job = (s, id) => byId(s.jobs, id);
export const me = (s) => user(s, s.me);

/* ── Selectors ── */
export const sectors = (s) => [...SECTORS, ...s.types];
export const sector = (s, id) => byId(sectors(s), id) || { id, g: 'other', n: [id || '—'], skills: [] };
export const monthly = (x) => (x.per === 'month' ? x.wage : x.per === 'day' ? x.wage * DAYS : null);
export const hiredCount = (s, jobId) => s.apps.filter((a) => a.job === jobId && a.status === 'hired').length;
export const places = (s, j) => Math.max(0, j.n - hiredCount(s, j.id));
export const jobState = (s, j) => (j.closed ? 'closed' : places(s, j) === 0 ? 'filled' : 'open');
export const isLive = (s, j) => jobState(s, j) === 'open' && !user(s, j.by)?.suspended;

export function rating(s, id) {
  const base = user(s, id)?.baseRating;
  const own = s.reviews.filter((r) => r.to === id);
  const count = (base?.[1] || 0) + own.length;
  if (!count) return null;
  const sum = (base ? base[0] * base[1] : 0) + own.reduce((n, r) => n + r.stars, 0);
  return { avg: Math.round((sum / count) * 10) / 10, count };
}

// Who may see a phone number. A hidden number needs an accepted request or a hire between the two.
export function canSeePhone(s, viewerId, ownerId) {
  const o = user(s, ownerId);
  if (!o) return false;
  if (!o.private || viewerId === ownerId || user(s, viewerId)?.role === 'admin') return true;
  return s.contacts.some((c) => c.from === viewerId && c.to === ownerId && c.status === 'accepted')
    || s.apps.some((a) => a.status === 'hired' && a.worker === ownerId && job(s, a.job)?.by === viewerId);
}

// Assamese and Bengali write ra with different letters; search treats them as one.
const norm = (x) => x.toLowerCase().normalize('NFC').replaceAll('ৰ', 'র');
const hit = (q, words) => {
  const text = norm(words.filter(Boolean).join(' '));
  return norm(q).split(/\s+/).filter(Boolean).every((w) => text.includes(w));
};

const placeWords = (o) => [...nameAll(o.area), ...nameAll(o.city), ...nameAll(stateOf(o))];
// Own city first, then own state, then textile hubs, then the rest of India.
const near = (o, u) => (u?.city && o.city === u.city ? 3 : u && stateOf(o) && stateOf(o) === stateOf(u) ? 2 : HUBS.includes(o.city) ? 1 : 0);
const EXP = { 0: (e) => e < 1, 1: (e) => e >= 1 && e < 3, 3: (e) => e >= 3 && e < 5, 5: (e) => e >= 5 };

export function findJobs(s, f = {}) {
  const list = s.jobs.filter((j) => {
    if (f.only) { if (!f.only.includes(j.id)) return false; } // saved and applied lists also show filled jobs
    else if (!isLive(s, j)) return false;
    if (f.by && j.by !== f.by) return false;
    if (f.state && stateOf(j) !== f.state) return false;
    if (f.sector && j.sector !== f.sector) return false;
    if (f.type && j.type !== f.type) return false;
    if (f.urgent && !j.urgent) return false;
    if (f.exp && !EXP[f.exp](j.exp)) return false;
    if (f.place && !hit(f.place, placeWords(j))) return false;
    return !f.q || hit(f.q, [user(s, j.by)?.name, ...sector(s, j.sector).n, ...(sector(s, j.sector).g ? [] : STR[j.level] || []), ...(j.skills || []).flatMap(nameAll), ...placeWords(j)]);
  });
  if (f.sort === 'highest') return list.sort((a, b) => (monthly(b) ?? -1) - (monthly(a) ?? -1));
  if (f.sort === 'latest') return list.sort((a, b) => b.at - a.at);
  const u = me(s);
  return list.sort((a, b) => near(b, u) - near(a, u) || b.urgent - a.urgent || b.at - a.at);
}

// Pay range per kind of work, from the jobs that are open right now.
export function payBySector(s) {
  const out = {};
  for (const j of findJobs(s)) { const m = monthly(j); if (m) (out[j.sector] ||= []).push(m); }
  return Object.entries(out).map(([id, xs]) => ({ id, min: Math.min(...xs), max: Math.max(...xs) })).sort((a, b) => b.max - a.max);
}
export const topMills = (s) => s.users.filter(canPost).map((u) => ({ u, open: findJobs(s, { by: u.id }).reduce((n, j) => n + places(s, j), 0) })).filter((x) => x.open).sort((a, b) => b.open - a.open);

export function findWorkers(s, f = {}) {
  return s.users.filter((u) => {
    if (!isWorker(u) || u.suspended) return false;
    if (f.city && u.city !== f.city) return false;
    if (f.sector && u.sector !== f.sector) return false;
    if (f.free && !u.available) return false;
    if (f.state && stateOf(u) !== f.state) return false;
    if (f.travel && !u.travel) return false;
    return !f.q || hit(f.q, [u.name, ...u.skills.flatMap(nameAll), ...sector(s, u.sector).n, ...placeWords(u)]);
  }).sort((a, b) => b.available - a.available || (rating(s, b.id)?.avg || 0) - (rating(s, a.id)?.avg || 0));
}

export function flagged(s) {
  return s.users.filter((u) => u.role !== 'admin' && !u.suspended).map((u) => {
    const reports = s.reports.filter((r) => r.about === u.id && r.status === 'open');
    const r = rating(s, u.id);
    const low = !!r && r.avg < 2 && u.clearedAt === undefined;
    return { user: u, reports, low };
  }).filter((f) => f.low || f.reports.length);
}

export const validPhone = (p) => /^[6-9]\d{9}$/.test(p);
export const validGst = (g) => /^\d{2}[A-Z]{5}\d{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/.test(g);

export const MAX = { wage: 1000000, n: 1000, exp: 60 };
const okJob = (j) => j.wage > 0 && j.wage <= MAX.wage && j.n >= 1 && j.n <= MAX.n && !!j.city && j.exp >= 0 && j.exp <= MAX.exp;

/* ── Reducer: every change to the app goes through here ── */
const patch = (list, id, p) => list.map((x) => (x.id === id ? { ...x, ...p } : x));

export function reduce(s, a, now = Date.now()) {
  const id = () => 'n' + (s.seq + 1);
  const next = (o) => ({ ...s, seq: s.seq + 1, ...o });
  const found = me(s), who = found?.suspended ? undefined : found; // a suspended account cannot do anything
  switch (a.type) {
    case 'lang': return { ...s, lang: a.lang };
    case 'login': return user(s, a.id) && !user(s, a.id).suspended ? { ...s, me: a.id } : s;
    case 'logout': return { ...s, me: null };
    case 'reset': return { ...seed(now), lang: s.lang };
    case 'register': {
      if (!validPhone(a.user.phone) || s.users.some((u) => u.phone === a.user.phone)) return s;
      if (!['karigar', 'company'].includes(a.user.role)) return s;
      const u = { langs: [], skills: [], area: '', exp: 0, available: true, private: false, ...a.user,
        id: id(), verified: false, suspended: false, baseRating: null, joined: now };
      return next({ users: [...s.users, u], me: u.id });
    }
    case 'profile': {
      const { name, city, state, travel, area, sector: sec, exp, skills, wage, per, available, private: priv } = { ...who, ...a.p };
      return who ? { ...s, users: patch(s.users, who.id, { name, city, state, travel, area, sector: sec, exp, skills, wage, per, available, private: priv }) } : s;
    }
    case 'postJob': {
      if (!canPost(who) || !okJob(a.job)) return s;
      return next({ jobs: [{ note: '', ...a.job, id: id(), by: who.id, closed: false, at: now }, ...s.jobs] });
    }
    case 'editJob': {
      const j = job(s, a.id);
      return who && j?.by === who.id && okJob(a.job) ? { ...s, jobs: patch(s.jobs, a.id, { ...a.job, id: j.id, by: j.by, at: j.at }) } : s;
    }
    case 'closeJob': return who && job(s, a.id)?.by === who.id ? { ...s, jobs: patch(s.jobs, a.id, { closed: a.closed }) } : s;
    case 'save': {
      if (!who) return s;
      const mine = s.saved[s.me] || [];
      return { ...s, saved: { ...s.saved, [s.me]: mine.includes(a.id) ? mine.filter((x) => x !== a.id) : [...mine, a.id] } };
    }
    case 'apply': {
      const j = job(s, a.id);
      if (!isWorker(who) || !j || j.by === who.id || !isLive(s, j)) return s;
      const old = s.apps.find((x) => x.job === a.id && x.worker === who.id);
      if (old) return old.status === 'withdrawn' ? { ...s, apps: patch(s.apps, old.id, { status: 'applied', at: now }) } : s;
      return next({ apps: [...s.apps, { id: id(), job: a.id, worker: who.id, status: 'applied', at: now }] });
    }
    case 'invite': {
      const j = job(s, a.job);
      if (!who || j?.by !== who.id || a.worker === who.id || !isWorker(user(s, a.worker)) || !isLive(s, j) || s.apps.some((x) => x.job === a.job && x.worker === a.worker)) return s;
      return next({ apps: [...s.apps, { id: id(), job: a.job, worker: a.worker, status: 'invited', at: now }] });
    }
    case 'appStatus': {
      const x = byId(s.apps, a.id);
      if (!x || !who) return s;
      const j = job(s, x.job);
      const boss = j?.by === who?.id, mine = x.worker === who?.id;
      const ok = (boss && ['applied', 'shortlisted'].includes(x.status) && ['shortlisted', 'hired', 'rejected'].includes(a.status))
        || (mine && x.status === 'invited' && ['hired', 'declined'].includes(a.status))
        || (mine && ['applied', 'shortlisted'].includes(x.status) && a.status === 'withdrawn');
      if (!ok || (a.status === 'hired' && jobState(s, j) !== 'open')) return s;
      return { ...s, apps: patch(s.apps, a.id, { status: a.status, at: now }) };
    }
    case 'review': {
      const x = byId(s.apps, a.app);
      if (x?.status !== 'hired' || !(a.stars >= 1 && a.stars <= 5)) return s;
      const boss = job(s, x.job)?.by;
      const to = who?.id === boss ? x.worker : who?.id === x.worker ? boss : null;
      if (!to || s.reviews.some((r) => r.app === a.app && r.from === who.id)) return s;
      return next({ reviews: [...s.reviews, { id: id(), app: a.app, from: who.id, to, stars: a.stars, text: (a.text || '').trim(), at: now }] });
    }
    case 'askContact':
      if (!canPost(who) || a.id === who.id || s.contacts.some((c) => c.from === who.id && c.to === a.id)) return s;
      return next({ contacts: [...s.contacts, { id: id(), from: who.id, to: a.id, status: 'pending', at: now }] });
    case 'answerContact': return who && byId(s.contacts, a.id)?.to === who.id && ['accepted', 'declined'].includes(a.status) ? { ...s, contacts: patch(s.contacts, a.id, { status: a.status }) } : s;
    case 'report':
      if (!who || s.reports.some((r) => r.from === who.id && r.about === a.about && r.status === 'open')) return s;
      return next({ reports: [...s.reports, { id: id(), from: who.id, about: a.about, reason: a.reason, status: 'open', at: now }] });
    case 'askVerify': return who && !who.verified ? { ...s, users: patch(s.users, who.id, { verifyAsked: true }) } : s;
    case 'askType':
      if (!who || !a.text.trim()) return s;
      return next({ typeRequests: [...s.typeRequests, { id: id(), from: who.id, text: a.text.trim().slice(0, 60), status: 'pending', at: now }] });
  }
  if (who?.role !== 'admin') return s;
  switch (a.type) {
    case 'answerType': {
      const q = byId(s.typeRequests, a.id);
      if (q?.status !== 'pending') return s;
      const dupe = sectors(s).some((x) => x.n.some((n) => n && norm(n) === norm(q.text)));
      const types = a.ok && !dupe ? [...s.types, { id: 't-' + q.id, g: 'other', n: [q.text], skills: [] }] : s.types;
      return { ...s, types, typeRequests: patch(s.typeRequests, a.id, { status: a.ok ? 'approved' : 'rejected' }) };
    }
    case 'suspend': return a.id === 'admin' ? s : { ...s, users: patch(s.users, a.id, { suspended: a.on }), reports: a.on ? closeReports(s, a.id) : s.reports };
    case 'clearFlag': return { ...s, users: patch(s.users, a.id, { clearedAt: now }), reports: closeReports(s, a.id) };
    case 'verify': return { ...s, users: patch(s.users, a.id, { verified: a.on, verifyAsked: false }) };
    case 'import': {
      let seq = s.seq;
      const add = a.rows.map((r) => ({ langs: [], skills: [], available: true, private: false, per: 'day', ...r,
        id: 'n' + ++seq, verified: false, suspended: false, baseRating: null, joined: now }));
      return { ...s, seq, users: [...s.users, ...add] };
    }
  }
  return s;
}
const closeReports = (s, id) => s.reports.map((r) => (r.about === id && r.status === 'open' ? { ...r, status: 'closed' } : r));

/* ── CSV ── */
export function parseCSV(text) {
  const rows = [[]]; let cell = '', quoted = false;
  const src = text.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n');
  for (let i = 0; i < src.length; i++) {
    const c = src[i];
    if (quoted) { if (c === '"') { if (src[i + 1] === '"') { cell += '"'; i++; } else quoted = false; } else cell += c; }
    else if (c === '"') quoted = true;
    else if (c === ',') { rows.at(-1).push(cell.trim()); cell = ''; }
    else if (c === '\n') { rows.at(-1).push(cell.trim()); cell = ''; rows.push([]); }
    else cell += c;
  }
  rows.at(-1).push(cell.trim());
  return rows.filter((r) => r.some(Boolean));
}

export const CSV = {
  karigar: { cols: ['name', 'phone', 'sector', 'city', 'area', 'experience', 'wage', 'per', 'skills', 'languages'], row: 'Asha Kumari,,embroidery,Surat,Katargam,3,600,day,Zari;Sequence,Hindi;Bengali' },
  vendor: { cols: ['name', 'phone', 'sector', 'city', 'area'], row: 'Sample Yarn Store,,yarn,Surat,Udhna' },
  company: { cols: ['name', 'phone', 'sector', 'city', 'area'], row: 'Sample Weaving Unit,,weaving,Surat,Sachin GIDC' },
};
export const csvTemplate = (role) => `${CSV[role].cols.join(',')}\n${CSV[role].row}`;

export function checkImport(s, text, role) {
  const [head = [], ...rows] = parseCSV(text);
  const col = Object.fromEntries(head.map((h, i) => [h.toLowerCase(), i]));
  const missing = ['name', 'sector', 'city'].filter((c) => !(c in col));
  if (missing.length) return { good: [], bad: [{ line: 1, why: `Missing column: ${missing.join(', ')}` }] };
  const phones = new Set(s.users.map((u) => u.phone).filter(Boolean));
  const good = [], bad = [];
  const split = (x) => x.split(';').map((y) => y.trim()).filter(Boolean);
  rows.forEach((r, i) => {
    const get = (c) => (c in col ? r[col[c]] || '' : '');
    const sec = sectors(s).find((x) => x.id === get('sector').toLowerCase() || norm(x.n[0]) === norm(get('sector')));
    const phone = get('phone').replace(/\D/g, '').slice(-10);
    const wage = Number(get('wage').replace(/[₹,\s]/g, '')) || 0, exp = Number(get('experience')) || 0;
    const why = !get('name') ? 'Name is empty'
      : !sec ? `Unknown sector "${get('sector')}"`
      : !get('city') ? 'City is empty'
      : get('phone') && !validPhone(phone) ? `Bad phone number "${get('phone')}"`
      : phone && phones.has(phone) ? 'Phone number already registered'
      : wage < 0 || wage > MAX.wage || exp < 0 || exp > MAX.exp ? 'Wage or experience is out of range' : '';
    if (why) return bad.push({ line: i + 2, why });
    if (phone) phones.add(phone);
    good.push({ name: get('name'), role, phone, sector: sec.id, city: get('city'), area: get('area'), exp, wage,
      per: ['day', 'month', 'piece'].includes(get('per')) ? get('per') : 'day', skills: split(get('skills')), langs: split(get('languages')) });
  });
  return { good, bad };
}

export function exportCSV(s, role) {
  // A leading = + - @ would run as a formula when opened in Excel.
  const cell = (v) => { let x = String(v ?? ''); if (/^[=+\-@\t]/.test(x)) x = "'" + x; return /[",\n]/.test(x) ? `"${x.replace(/"/g, '""')}"` : x; };
  const get = { experience: (u) => u.exp, skills: (u) => u.skills.join(';'), languages: (u) => u.langs.join(';') };
  const { cols } = CSV[role];
  return [cols.join(','), ...s.users.filter((u) => u.role === role).map((u) => cols.map((c) => cell(get[c] ? get[c](u) : u[c])).join(','))].join('\n');
}

/* ── Storage ── */
const LISTS = ['users', 'jobs', 'apps', 'reviews', 'contacts', 'reports', 'types', 'typeRequests'];
export function load() {
  try {
    const s = JSON.parse(localStorage.getItem(KEY));
    const whole = LISTS.every((k) => Array.isArray(s?.[k])) && s.saved && s.users.some((u) => u.role === 'admin');
    if (whole && s.v === 3) return s;
    // Version 2 had fewer sample jobs. Keep everything the person saved and add the new samples.
    if (whole && s.v === 2) {
      const fresh = seed(), add = (k) => [...s[k], ...fresh[k].filter((x) => !s[k].some((y) => y.id === x.id))];
      return { ...s, v: 3, users: add('users'), jobs: add('jobs') };
    }
  } catch { /* blocked or damaged: start fresh */ }
  return seed();
}
export function persist(s) { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch { /* private mode: keep working in memory */ } }
