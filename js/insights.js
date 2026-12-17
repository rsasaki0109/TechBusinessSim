// The Advisor: turns the latest metrics into explanations linked to concepts.
import { SCENARIOS } from './scenarios.js';
import { runway, perceivedValue, growthRate, marketSize, teleopFactor, canExpandCity, cityRequirement, cityCost, capacity, availability } from './engine.js';

const RANK = { bad: 0, warn: 1, good: 2, info: 3 };

export function insights(state) {
  const sc = SCENARIOS[state.scenario];
  const h = state.history;
  const last = h[h.length - 1];
  if (!last || last.month === 0) return [];
  const out = [];
  const add = (tone, key, params, concept) => out.push({ tone, key, params, concept });

  const rw = runway(state);
  if (rw !== Infinity && rw < 6) add('bad', 'adv.runwayCritical', { n: rw.toFixed(1) }, 'runway');
  else if (rw !== Infinity && rw < 12) add('warn', 'adv.runwayLow', { n: rw.toFixed(1) }, 'runway');
  else if (rw === Infinity && last.revenue > 0) add('good', 'adv.profitable', {}, 'defaultAlive');

  if (last.outage) add('bad', 'adv.outage', {}, sc.safetyRisk ? 'safety' : 'techDebt');

  // Hardware businesses: unit payback on the robots themselves.
  if (sc.hardwarePerUser) {
    const opCost = sc.infraPerUser * teleopFactor(state) * (1 + state.techDebt / 100) * (state.infraFactor || 1);
    const gp = state.policy.price - opCost;
    if (gp <= 0) add('bad', 'adv.hwPaybackNever', { gp }, 'teleop');
    else {
      const n = sc.hardwarePerUser / gp;
      if (n > 12 || state.month % 6 === 1) add(n > 24 ? 'bad' : n > 12 ? 'warn' : 'info', 'adv.hwPayback', { hw: sc.hardwarePerUser, gp, n: n.toFixed(1) }, 'raas');
    }
    if (last.hardware > Math.max(last.revenue, 1) && last.profit < 0) add('warn', 'adv.capexCrunch', { amount: last.hardware }, 'raas');
  }

  if (last.cac && last.newUsers >= 3) {
    const r = last.ltv / last.cac;
    if (r < 1) add('bad', 'adv.ltvCacBad', { r: r.toFixed(2) }, 'ltvCac');
    else if (r < 3) add('warn', 'adv.ltvCacWarn', { r: r.toFixed(2) }, 'ltvCac');
    else add('good', 'adv.ltvCacGood', { r: r.toFixed(1) }, 'ltvCac');
    const gp = last.price * (last.grossMargin || 0.8);
    const payback = gp > 0 ? last.cac / gp : Infinity;
    if (payback > 18) add('warn', 'adv.payback', { n: isFinite(payback) ? payback.toFixed(0) : '∞' }, 'payback');
  }

  if (last.churnRate > Math.max(sc.baseChurn * 1.6, 0.04) && state.users > 10)
    add('bad', 'adv.churnHigh', { c: last.churnRate }, 'churn');

  const ratio = state.policy.price / perceivedValue(state);
  if (ratio < 0.5) add('warn', 'adv.underpriced', { ratio: ratio.toFixed(2) }, 'elasticity');
  else if (ratio > 1.15) add('warn', 'adv.overpriced', { ratio: ratio.toFixed(2) }, 'elasticity');

  const cap = state.team.support * sc.supportCapacity + sc.founderSupport;
  if (state.users > cap * 1.1) add('warn', 'adv.supportOverload', { load: `${state.users}/${cap}` }, 'churn');

  if (state.techDebt > 60) add('bad', 'adv.debtHigh', { d: Math.round(state.techDebt) }, 'techDebt');
  if (state.morale < 45) add('warn', 'adv.moraleLow', { m: Math.round(state.morale) }, 'retention');
  if (last.revenue > 10000 && last.grossMargin < 0.6) add('warn', 'adv.grossMargin', { g: last.grossMargin }, 'grossMargin');
  if (state.quality < 40 && state.month > 3) add('warn', 'adv.lowQuality', { q: Math.round(state.quality) }, 'pmf');
  if (last.leads < 15 && state.scenario !== 'consumer') add('warn', 'adv.noLeads', { n: last.leads }, 'channels');

  // Burn multiple (3-month window)
  if (h.length > 4) {
    const a = h[h.length - 4];
    const netNewArr = (last.mrr - a.mrr) * 12;
    const burn = -h.slice(-3).reduce((s, x) => s + x.profit, 0);
    if (burn > 0 && netNewArr > 0) {
      const bm = burn / netNewArr;
      if (bm > 3) add('warn', 'adv.burnMultipleBad', { b: bm.toFixed(1) }, 'burnMultiple');
      else if (bm < 1) add('good', 'adv.burnMultipleGood', { b: bm.toFixed(2) }, 'burnMultiple');
    }
  }

  const g = growthRate(state, 3);
  if (g > 0.08 && state.month > 3) add('good', 'adv.growthGood', { g }, 'valuation');
  if (h.length > 12 && last.revenue > 0) {
    const yr = h[h.length - 13];
    const growth = yr.mrr > 0 ? (last.mrr / yr.mrr - 1) * 100 : 0;
    const margin = (last.profit / last.revenue) * 100;
    if (state.month % 6 === 0) add('info', 'adv.ruleOf40', { s: Math.round(growth + margin) }, 'ruleOf40');
  }
  if (sc.driverlessAt && state.quality < sc.driverlessAt)
    add('warn', 'adv.safetyDrivers', { q: Math.round(state.quality), need: sc.driverlessAt }, 'safetyDrivers');
  if (sc.cityLaunchCost && state.users / marketSize(state) > 0.25) {
    if (canExpandCity(state).ok) add('info', 'adv.expandReady', { amount: cityCost(state) }, 'odd');
    else if (state.quality < cityRequirement(state)) add('info', 'adv.expandBlocked', { need: cityRequirement(state) }, 'odd');
  }
  if (sc.hubCapacity) {
    const cap = capacity(state);
    const u = state.users / cap;
    if (last.waitlist > 20) add('warn', 'adv.capacityFull', { n: last.waitlist }, 'utilization');
    else if (u < 0.45 && state.hubs > 1) add('warn', 'adv.lowUtilization', { u }, 'density');
    const next = availability(state, 0);
    if (next < 0.8) add('warn', 'adv.weatherAhead', { a: next }, 'seasonality');
    else if (last.refunds > 0.15 * Math.max(1, last.revenue + last.refunds)) add('info', 'adv.weatherHit', { amount: last.refunds }, 'seasonality');
  }
  const engs = state.team.eng + 1;
  if (engs >= 12 && state.month % 4 === 0) add('info', 'adv.brooks', { n: engs }, 'brooks');
  const sat = state.users / marketSize(state);
  if (sat > 0.3) add('info', 'adv.saturation', { p: sat }, 'channels');

  return out.sort((a, b) => RANK[a.tone] - RANK[b.tone]);
}
