import { describe, it, expect } from 'vitest';
import { STR, LANGS, ago } from './i18n.js';
import { SECTORS, seed } from './data.js';
import { reduce, findJobs, findWorkers, rating, canSeePhone, job, jobState, flagged, checkImport, exportCSV, parseCSV, monthly, sectors, me } from './store.js';

const run = (s, ...acts) => acts.reduce((x, a) => reduce(x, a), s);
const as = (id, s = seed()) => run(s, { type: 'login', id });
const J = { sector: 'yarn', level: 'helper', wage: 600, per: 'day', type: 'daily', n: 1, exp: 0, city: 'Surat', area: 'Udhna', shifts: [], perks: [], urgent: false };

describe('translations', () => {
  it('has every string in every language, with the same placeholders', () => {
    for (const [k, row] of [...Object.entries(STR), ...SECTORS.map((s) => [s.id, s.n])]) {
      expect(row.length, k).toBe(LANGS.length);
      for (const x of row) { expect(x.trim(), k).not.toBe(''); expect(x.includes('{x}'), k).toBe(row[0].includes('{x}')); }
    }
  });
  it('formats time in each language', () => LANGS.forEach((l) => expect(ago(l.code, 0, 7200e3)).toMatch(/2/)));
});

describe('hiring', () => {
  it('goes from post to apply to hire to review, and fills the job', () => {
    let s = run(as('e1'), { type: 'postJob', job: J });
    const id = s.jobs[0].id;
    s = run(s, { type: 'login', id: 'w7' });
    expect(findJobs(s).map((j) => j.id)).toContain(id);
    s = run(s, { type: 'apply', id }, { type: 'apply', id });
    const mine = s.apps.filter((a) => a.job === id);
    expect(mine).toHaveLength(1);
    s = run(s, { type: 'login', id: 'e1' }, { type: 'appStatus', id: mine[0].id, status: 'hired' });
    expect(jobState(s, job(s, id))).toBe('filled');
    expect(findJobs(s).map((j) => j.id)).not.toContain(id);
    expect(rating(s, 'w7')).toBe(null);
    s = run(s, { type: 'review', app: mine[0].id, stars: 4 }, { type: 'review', app: mine[0].id, stars: 1 });
    expect(rating(s, 'w7')).toEqual({ avg: 4, count: 1 });
  });
  it('does not let a worker hire themself or another employer decide', () => {
    const s = as('w4');
    expect(run(s, { type: 'appStatus', id: 'a1', status: 'hired' })).toBe(s);
    const o = as('e1');
    expect(run(o, { type: 'appStatus', id: 'a1', status: 'hired' })).toBe(o);
  });
  it('lets a worker accept an offer, but not once the job is closed', () => {
    const acc = { type: 'appStatus', id: 'a4', status: 'hired' };
    expect(run(as('w1'), acc).apps.find((a) => a.id === 'a4').status).toBe('hired');
    const closed = run(as('e6'), { type: 'closeJob', id: 'j6', closed: true }, { type: 'login', id: 'w1' }, acc);
    expect(closed.apps.find((a) => a.id === 'a4').status).toBe('invited');
  });
});

describe('search', () => {
  it('finds the same job by its Hindi, Bengali and English name', () => {
    const s = seed();
    for (const q of ['कढ़ाई', 'এমব্রয়ডারি', 'embroidery', 'कतारगाम']) expect(findJobs(s, { q }).map((j) => j.id), q).toContain('j1');
  });
  it('compares daily and monthly wages fairly', () => {
    const pay = findJobs(seed(), { bestPay: true }).map(monthly);
    expect(pay.at(-1)).toBe(null);
    expect(pay.slice(0, -1)).toEqual([...pay.slice(0, -1)].sort((a, b) => b - a));
  });
});

describe('privacy and admin', () => {
  it('hides a private number until the worker agrees', () => {
    let s = run(as('e1'), { type: 'askContact', id: 'w2' });
    expect(canSeePhone(s, 'e1', 'w2')).toBe(false);
    s = run(s, { type: 'answerContact', id: s.contacts.at(-1).id, status: 'accepted' });
    expect(canSeePhone(s, 'e1', 'w2')).toBe(false); // employer cannot accept for them
    s = run(s, { type: 'login', id: 'w2' }, { type: 'answerContact', id: s.contacts.at(-1).id, status: 'accepted' });
    expect(canSeePhone(s, 'e1', 'w2')).toBe(true);
  });
  it('keeps admin actions for admin, and admin out of registration', () => {
    const s = as('w1');
    expect(run(s, { type: 'suspend', id: 'e1', on: true })).toBe(s);
    expect(run(s, { type: 'register', user: { name: 'x', phone: '9000000000', role: 'admin' } })).toBe(s);
    expect(run(s, { type: 'profile', p: { role: 'admin', verified: true } }).users.find((u) => u.id === 'w1').role).toBe('karigar');
  });
  it('suspending hides jobs and people, and clears reports', () => {
    const s = run(as('admin'), { type: 'suspend', id: 'e7', on: true });
    expect(findJobs(s).some((j) => j.by === 'e7')).toBe(false);
    expect(flagged(s).some((f) => f.user.id === 'e7')).toBe(false);
    expect(me(run(s, { type: 'login', id: 'e7' })).id).toBe('admin');
    expect(findWorkers(run(s, { type: 'suspend', id: 'w1', on: true })).some((w) => w.id === 'w1')).toBe(false);
  });
  it('an approved work type becomes usable', () => {
    const s = run(as('admin'), { type: 'answerType', id: 'q1', ok: true });
    expect(sectors(s).at(-1).n[0]).toBe('Hand block printing');
  });
});

describe('csv', () => {
  it('imports good rows and explains bad ones', () => {
    const { good, bad } = checkImport(seed(), 'name,role,phone,sector,city,wage\n"Rao, Anil",karigar,9000000001,embroidery,Surat,"1,200"\nX,king,,mill,Surat,1\nY,staff,123,mill,Surat,1\nZ,staff,9000000001,mill,Surat,1');
    expect(good).toMatchObject([{ name: 'Rao, Anil', wage: 1200 }]);
    expect(bad.map((b) => b.line)).toEqual([3, 4, 5]);
  });
  it('round-trips and defuses spreadsheet formulas', () => {
    const s = run(as('admin'), { type: 'import', rows: [{ name: '=1+1', role: 'staff', sector: 'mill', city: 'Surat' }] });
    expect(exportCSV(s)).toContain("'=1+1");
    expect(parseCSV(exportCSV(s))).toHaveLength(s.users.length);
  });
});
