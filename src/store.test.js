import { describe, it, expect } from 'vitest';
import { STR, LANGS, ago, pick, t, nameIn, nameAll, spoken } from './i18n.js';
import { SECTORS, seed, PLACES, CITIES, AREAS, HUBS, GROUPS, stateOf } from './data.js';
import { reduce, findJobs, findWorkers, rating, canSeePhone, job, jobState, flagged, checkImport, exportCSV, parseCSV, monthly, sectors, sector, me, validGst, payBySector, topMills, load, KEY } from './store.js';

const run = (s, ...acts) => acts.reduce((x, a) => reduce(x, a), s);
const as = (id, s = seed()) => run(s, { type: 'login', id });
const J = { sector: 'yarn', level: 'helper', skills: [], wage: 600, per: 'day', type: 'daily', n: 1, exp: 0, city: 'Surat', area: 'Udhna', shifts: [], perks: [], urgent: false };

describe('translations', () => {
  it('has every string in every language, with the same placeholders', () => {
    for (const [k, row] of [...Object.entries(STR), ...SECTORS.map((s) => [s.id, s.n])]) {
      expect(row.length, k).toBe(LANGS.length);
      row.forEach((x, i) => {
        if (x === null) return expect(i, k).toBe(17); // only Santali may be waiting for a translation
        expect(x.trim(), k).not.toBe(''); expect(x.includes('{x}'), k).toBe(row[0].includes('{x}'));
      });
    }
  });
  it('formats time in each language', () => LANGS.forEach((l) => expect(ago(l.code, 0, 7200e3)).toMatch(/2/)));
});

describe('names', () => {
  const own = { gu: /[\u0A80-\u0AFF]/, bn: /[\u0980-\u09FF]/, as: /[\u0980-\u09FF]/, or: /[\u0B00-\u0B7F]/, te: /[\u0C00-\u0C7F]/, ta: /[\u0B80-\u0BFF]/, kn: /[\u0C80-\u0CFF]/, ml: /[\u0D00-\u0D7F]/, pa: /[\u0A00-\u0A7F]/, ur: /[\u0600-\u06FF]/, hi: /[\u0900-\u097F]/, bh: /[\u0900-\u097F]/, mr: /[\u0900-\u097F]/, en: /[A-Za-z]/, mai: /[\u0900-\u097F]/, raj: /[\u0900-\u097F]/, kok: /[\u0900-\u097F]/, sat: /[\u1C50-\u1C7F]/ };
  it('every city, state, area, machine and spoken language is in the script of its language', () => {
    const all = [...Object.keys(PLACES), ...CITIES, ...Object.values(AREAS).flat(), ...SECTORS.flatMap((s) => s.skills)];
    for (const x of all) expect(nameAll(x).length, x).toBe(LANGS.length);
    const indic = /[\u0600-\u06FF\u0900-\u0D7F\u1C50-\u1C7F]/g;
    for (const { code } of LANGS) for (const x of all) {
      expect(nameIn(code, x), code + x).toMatch(own[code]);
      if (code !== 'en') for (const ch of nameIn(code, x).match(indic)) expect(own[code].test(ch), `${code} ${x} ${ch}`).toBe(true);
    }
    for (const c of ['or', 'as', 'pa', 'sat']) for (const l of ['Hindi', 'Bengali', 'Urdu']) expect(spoken(c, l)).toMatch(own[c]);
  });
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
    const closed = run(as('e4'), { type: 'closeJob', id: 'j6', closed: true }, { type: 'login', id: 'w1' }, acc);
    expect(closed.apps.find((a) => a.id === 'a4').status).toBe('invited');
  });
});

describe('search', () => {
  it('finds the same job by its Hindi, Bengali and English name', () => {
    const s = seed();
    for (const q of ['कढ़ाई', 'এমব্রয়ডারি', 'embroidery', 'कतारगाम']) expect(findJobs(s, { q }).map((j) => j.id), q).toContain('j2');
  });
  it('compares daily and monthly wages fairly', () => {
    const pay = findJobs(seed(), { sort: 'highest' }).map(monthly);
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

describe('portal numbers', () => {
  it('every filter gives matching jobs, and saved lists keep filled ones', () => {
    const s = seed();
    for (const exp of ['0', '1', '3', '5']) expect(findJobs(s, { exp }).length, exp).toBeGreaterThan(0);
    expect(findJobs(s, { exp: '5' }).every((j) => j.exp >= 5)).toBe(true);
    expect(findJobs(s, { place: 'सूरत' }).every((j) => j.city === 'Surat')).toBe(true);
    const closed = { ...s, jobs: s.jobs.map((j) => ({ ...j, closed: true })) };
    expect(findJobs(closed)).toHaveLength(0);
    expect(findJobs(closed, { only: ['j1'] })).toHaveLength(1);
  });
  it('mills listed as hiring really have open jobs', () => {
    const s = seed();
    for (const { u, open } of topMills(s)) { expect(open).toBeGreaterThan(0); expect(findJobs(s, { by: u.id }).length).toBeGreaterThan(0); }
    expect(payBySector(s).find((p) => p.id === 'mill')).toEqual({ id: 'mill', min: 13000, max: 22000 });
  });
  it('logged-out visitors cannot change anything', () => {
    const s = seed();
    for (const a of [{ type: 'save', id: 'j1' }, { type: 'apply', id: 'j1' }, { type: 'postJob', job: J }, { type: 'report', about: 'e1' }, { type: 'askVerify' }, { type: 'suspend', id: 'e1', on: true }]) expect(run(s, a), a.type).toBe(s);
  });
  it('checks the shape of a GST number', () => { expect(validGst('24ABCDE1234F1Z5')).toBe(true); expect(validGst('24ABC')).toBe(false); });
});

describe('found in the audit', () => {
  it('every place and job title can be searched in every language', () => {
    const s = seed();
    for (const { code } of LANGS) for (const j of findJobs(s)) {
      expect(findJobs(s, { place: nameIn(code, j.city) }), code + j.id).toContain(j);
      expect(findJobs(s, { q: pick(sector(s, j.sector).n, code) + (sector(s, j.sector).g ? '' : ` ${t(code, j.level)}`) }), code + j.id).toContain(j);
    }
  });
  it('a suspended account that is still logged in can do nothing', () => {
    const s = { ...run(as('admin'), { type: 'suspend', id: 'w1', on: true }), me: 'w1' };
    expect(run(s, { type: 'apply', id: 'j2' })).toBe(s);
  });
  it('refuses impossible wages and repeat number requests', () => {
    const s = as('e1');
    expect(run(s, { type: 'postJob', job: { ...J, wage: 1e20 } })).toBe(s);
    let x = run(s, { type: 'askContact', id: 'w2' }, { type: 'login', id: 'w2' });
    x = run(x, { type: 'answerContact', id: x.contacts.at(-1).id, status: 'declined' }, { type: 'login', id: 'e1' });
    expect(run(x, { type: 'askContact', id: 'w2' })).toBe(x);
  });
});

describe('all of India, every kind of work', () => {
  it('covers every state and union territory, with hubs that exist', () => {
    expect(Object.keys(PLACES)).toHaveLength(36);
    expect(new Set(CITIES).size).toBe(CITIES.length);
    for (const h of HUBS) expect(CITIES, h).toContain(h);
    expect(stateOf({ city: 'Ludhiana' })).toBe('Punjab');
    expect(stateOf({ city: '843302', state: 'Bihar' })).toBe('Bihar');
    for (const x of SECTORS) if (x.g) expect(GROUPS, x.id).toContain(x.g);
    expect(new Set(SECTORS.map((x) => x.id)).size).toBe(SECTORS.length);
  });
  it('finds work by state, in any language, and for a village that is not listed', () => {
    expect(findJobs(seed(), { place: 'पंजाब' }).map((j) => j.id)).toEqual(['j11']);
    const s = run(as('e1'), { type: 'postJob', job: { ...J, sector: 'plumber', city: 'Jhanjharpur', state: 'Bihar', area: '' } });
    expect(findJobs(s, { state: 'Bihar' }).map((j) => j.city)).toEqual(['Jhanjharpur']);
    expect(run(s, { type: 'postJob', job: { ...J, city: '' } })).toBe(s);
  });
  it('shows own city first, then own state, then textile hubs, then the rest', () => {
    const rank = findJobs(as('w8')).map((j) => j.city);
    expect(rank[0]).toBe('Ludhiana');
    expect(HUBS).toContain(rank[1]);
    expect(HUBS).not.toContain(rank.at(-1));
  });
  it('lets a karigar post and hire, but not apply to or hire themself', () => {
    let s = run(as('w1'), { type: 'postJob', job: J });
    const id = s.jobs[0].id;
    expect(s.jobs[0].by).toBe('w1');
    expect(run(s, { type: 'apply', id })).toBe(s);
    expect(run(s, { type: 'invite', job: id, worker: 'w1' })).toBe(s);
    expect(run(s, { type: 'askContact', id: 'w1' })).toBe(s);
    s = run(s, { type: 'login', id: 'w7' }, { type: 'apply', id }, { type: 'login', id: 'w1' });
    s = run(s, { type: 'appStatus', id: s.apps.at(-1).id, status: 'hired' });
    expect(jobState(s, job(s, id))).toBe('filled');
    expect(run(s, { type: 'login', id: 'w7' }, { type: 'review', app: s.apps.at(-1).id, stars: 5 }).reviews.at(-1).to).toBe('w1');
  });
  it('keeps what people saved in the earlier version', () => {
    const old = { ...seed(), v: 2 };
    old.jobs = [{ ...J, id: 'n1001', by: 'e1', at: 1 }, ...old.jobs.filter((j) => +j.id.slice(1) <= 10)];
    globalThis.localStorage = { getItem: (k) => (k === KEY ? JSON.stringify(old) : null) };
    const s = load();
    delete globalThis.localStorage;
    expect(s.v).toBe(3);
    expect(s.jobs.map((j) => j.id)).toEqual(expect.arrayContaining(['n1001', 'j1', 'j20']));
  });
});

describe('csv', () => {
  it('imports good rows and explains bad ones', () => {
    const { good, bad } = checkImport(seed(), 'name,phone,sector,city,wage\n"Rao, Anil",9000000001,embroidery,Surat,"1,200"\nX,,rockets,Surat,1\nY,123,mill,Surat,1\nZ,9000000001,mill,Surat,1', 'karigar');
    expect(good).toMatchObject([{ name: 'Rao, Anil', wage: 1200, role: 'karigar' }]);
    expect(bad.map((b) => b.line)).toEqual([3, 4, 5]);
  });
  it('round-trips and defuses spreadsheet formulas', () => {
    const s = run(as('admin'), { type: 'import', rows: [{ name: '=1+1', role: 'karigar', sector: 'mill', city: 'Surat' }] });
    expect(exportCSV(s, 'karigar')).toContain("'=1+1");
    expect(parseCSV(exportCSV(s, 'karigar'))).toHaveLength(13);
  });
});
