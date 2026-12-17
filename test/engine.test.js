import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as E from '../js/engine.js';
import { SCENARIOS } from '../js/scenarios.js';
import { EVENTS } from '../js/events.js';
import { insights } from '../js/insights.js';
import { t, setLang, hasKey } from '../js/i18n.js';

function play(state, months, decide = () => {}) {
  for (let i = 0; i < months && state.status !== 'bankrupt'; i++) {
    decide(state);
    E.step(state);
    if (state.pendingEvent) E.resolveEvent(state, 0);
  }
  return state;
}

test('same seed and same decisions give identical worlds', () => {
  const a = play(E.newGame('saas', 42), 24);
  const b = play(E.newGame('saas', 42), 24);
  assert.deepEqual(a.history, b.history);
});

test('state is JSON-serialisable (undo/save)', () => {
  const s = play(E.newGame('consumer', 7), 6);
  assert.deepEqual(JSON.parse(JSON.stringify(s)), s);
});

test('doing nothing in SaaS eventually goes bankrupt', () => {
  const s = play(E.newGame('saas', 1), 60);
  assert.equal(s.status, 'bankrupt');
});

test('higher price lowers new-customer conversion', () => {
  const lo = E.newGame('saas', 3);
  const hi = E.newGame('saas', 3);
  hi.policy.price = 400;
  E.step(lo, { noEvents: true });
  E.step(hi, { noEvents: true });
  assert.ok(lo.history[1].newUsers > hi.history[1].newUsers);
});

test('paying down debt reduces tech debt vs shipping features', () => {
  const f = E.newGame('saas', 5);
  const d = E.newGame('saas', 5);
  f.policy.featureFocus = 100;
  d.policy.featureFocus = 0;
  for (let i = 0; i < 6; i++) {
    E.step(f, { noEvents: true });
    E.step(d, { noEvents: true });
  }
  assert.ok(d.techDebt < f.techDebt);
  assert.ok(f.quality > d.quality);
});

test('hiring costs a recruiting fee and raises payroll', () => {
  const s = E.newGame('saas', 9);
  const before = E.monthlyPayroll(s);
  E.hire(s, 'eng');
  assert.equal(s.team.eng, 2);
  assert.ok(E.monthlyPayroll(s) > before);
  assert.ok(s.pendingCosts.some((c) => c.key === 'recruiting'));
});

test('successful fundraising dilutes the founder and adds cash', () => {
  for (let seed = 0; seed < 50; seed++) {
    const s = E.newGame('saas', seed);
    const cash = s.cash;
    const res = E.fundraise(s, 0.2);
    if (res.ok) {
      assert.ok(Math.abs(s.founderShare - 0.8) < 1e-9);
      assert.ok(s.cash > cash);
      assert.equal(s.fundraiseCooldown, 3);
      return;
    }
  }
  assert.fail('no fundraise succeeded in 50 seeds');
});

test('bootstrap scenario cannot fundraise', () => {
  const s = E.newGame('bootstrap', 1);
  assert.equal(E.fundraise(s, 0.2).ok, false);
});

test('loans are capped by MRR', () => {
  const s = E.newGame('saas', 1);
  assert.equal(E.maxLoan(s), Math.round(E.mrr(s) * 6));
  E.takeLoan(s, 1e9);
  assert.equal(E.maxLoan(s), 0);
});

test('forecast does not mutate the real state', () => {
  const s = E.newGame('saas', 11);
  const snap = JSON.stringify(s);
  const fc = E.forecast(s, 12);
  assert.equal(fc.length, 12);
  assert.equal(JSON.stringify(s), snap);
});

test('every event choice applies without throwing and has text', () => {
  for (const lang of ['en', 'ja']) {
    setLang(lang);
    for (const ev of EVENTS) {
      assert.ok(hasKey(`event.${ev.id}.title`), ev.id);
      assert.ok(hasKey(`event.${ev.id}.body`), ev.id);
      ev.choices.forEach((_, i) => {
        assert.ok(hasKey(`event.${ev.id}.choice${i}`), `${ev.id} choice ${i}`);
        assert.ok(hasKey(`event.${ev.id}.choice${i}.result`), `${ev.id} result ${i}`);
        const s = play(E.newGame('saas', 2), 3);
        s.pendingEvent = { id: ev.id };
        E.resolveEvent(s, i);
        assert.equal(s.pendingEvent, null);
        E.step(s, { noEvents: true });
      });
    }
  }
  setLang('en');
});

test('advisor insight keys all exist', () => {
  for (const sc of Object.keys(SCENARIOS)) {
    for (let seed = 0; seed < 5; seed++) {
      const s = E.newGame(sc, seed);
      play(s, 40, (st) => {
        if (st.month % 5 === 0) E.hire(st, 'eng');
      });
      for (const i of insights(s)) assert.ok(hasKey(i.key), i.key);
      for (const l of s.log) assert.ok(hasKey(l.key), l.key);
      assert.ok(!t('scenario.' + sc + '.name').startsWith('scenario.'));
    }
  }
});

test('metrics stay finite over long games', () => {
  for (const sc of Object.keys(SCENARIOS)) {
    const s = play(E.newGame(sc, 99), 60, (st) => {
      st.policy.marketing = SCENARIOS[sc].marketingRange[1];
    });
    for (const h of s.history) for (const [k, v] of Object.entries(h)) if (typeof v === 'number') assert.ok(Number.isFinite(v), `${sc} ${k}`);
  }
});

test('physical AI: new sites cost robot hardware upfront', () => {
  const s = E.newGame('physicalai', 4);
  E.step(s, { noEvents: true });
  const h = s.history[1];
  assert.equal(h.hardware, h.newUsers * SCENARIOS.physicalai.hardwarePerUser);
});

test('physical AI: higher autonomy lowers teleoperation cost', () => {
  const lo = E.newGame('physicalai', 8);
  const hi = E.newGame('physicalai', 8);
  lo.users = hi.users = 50;
  hi.quality = 90;
  E.step(lo, { noEvents: true });
  E.step(hi, { noEvents: true });
  assert.ok(hi.history[1].infra < lo.history[1].infra);
});

test('scenario-specific text overrides exist for physical AI', async () => {
  const { setContext } = await import('../js/i18n.js');
  setContext('physicalai');
  assert.notEqual(t('role.support'), 'Support');
  setContext(null);
  assert.equal(t('role.support'), 'Support');
});

test('autonomous driving: city expansion needs autonomy and grows the market', () => {
  const s = E.newGame('autonomous', 3);
  const m0 = E.marketSize(s);
  assert.equal(E.canExpandCity(s).reason, 'autonomy');
  s.quality = 99;
  assert.ok(E.expandCity(s));
  assert.equal(s.cities, 2);
  assert.equal(E.marketSize(s), m0 * 2);
  assert.ok(E.cityRequirement(s) > SCENARIOS.autonomous.cityAutonomyBase);
});

test('autonomous driving: safety drivers make rides costlier below the driverless threshold', () => {
  const s = E.newGame('autonomous', 3);
  s.quality = SCENARIOS.autonomous.driverlessAt - 1;
  const withDriver = E.teleopFactor(s);
  s.quality = SCENARIOS.autonomous.driverlessAt;
  assert.ok(E.teleopFactor(s) < withDriver * 0.7);
});

test('drones: hubs cap customers and building one raises capacity', () => {
  const s = E.newGame('drone', 5);
  const cap = E.capacity(s);
  s.users = cap;
  s.policy.marketing = 200000;
  E.step(s, { noEvents: true });
  assert.ok(s.users <= cap);
  assert.ok(s.history[1].waitlist > 0);
  E.buildHub(s);
  assert.equal(E.capacity(s), cap * 2);
  s.bvlos = true;
  assert.equal(E.capacity(s), cap * 4);
});

test('drones: bad-weather months cause refunds', () => {
  const s = E.newGame('drone', 6); // month 1 = January, worst weather
  E.step(s, { noEvents: true });
  assert.ok(s.history[1].refunds > 0);
  assert.ok(E.availability(s, 4) > E.availability(s, -1)); // May better than January
});
