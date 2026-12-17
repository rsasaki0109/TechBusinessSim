// Core simulation engine. Pure functions over a plain JSON-serialisable state,
// so it can run in the browser and in Node tests, and be snapshotted for undo.

import { SCENARIOS } from './scenarios.js';
import { EVENTS } from './events.js';

export const ROLES = ['eng', 'sales', 'marketing', 'support'];

// ---------- Seeded RNG (mulberry32) — the RNG state lives inside the game state ----------
export function rand(state) {
  let t = (state.rng = (state.rng + 0x6d2b79f5) >>> 0);
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}
const between = (state, a, b) => a + (b - a) * rand(state);
export const clamp = (x, lo, hi) => Math.max(lo, Math.min(hi, x));

export function hashSeed(str) {
  let h = 2166136261;
  for (const c of String(str)) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return h >>> 0;
}

// ---------- New game ----------
export function newGame(scenarioId, seed = Date.now()) {
  const sc = SCENARIOS[scenarioId];
  if (!sc) throw new Error('Unknown scenario ' + scenarioId);
  const state = {
    version: 1,
    scenario: scenarioId,
    seed: String(seed),
    rng: hashSeed(seed),
    month: 0,
    cash: sc.startCash,
    users: sc.startUsers,
    quality: sc.startQuality,
    techDebt: 10,
    morale: 70,
    brand: 5,
    team: { ...sc.startTeam },
    policy: {
      price: sc.startPrice,
      marketing: sc.startMarketing,
      featureFocus: 70, // % of engineering time on features (rest pays down debt)
      salaryLevel: 1.0, // multiple of market salary
    },
    founderShare: 1,
    investors: [], // {round, amount, share}
    loans: [], // {principal, remaining, rate, monthsLeft}
    pendingCosts: [], // one-time costs this month {key, amount}
    pendingEvent: null, // {id}
    effects: [], // temporary modifiers {kind, value, months}
    log: [], // {month, key, params, tone}
    history: [],
    fundraiseCooldown: 0,
    status: 'playing', // playing | bankrupt | won | ended
    goalReachedMonth: null,
    seenEvents: {},
    cities: 1, // operating areas (autonomous driving scenario)
    hubs: sc.hubCapacity ? 1 : 0, // drone hubs
    bvlos: false, // beyond-visual-line-of-sight approval (drones)
  };
  state.history.push(snapshotMetrics(state, null));
  return state;
}

export const clone = (s) => JSON.parse(JSON.stringify(s));

// ---------- Derived helpers ----------
export function headcount(state) {
  return 1 + ROLES.reduce((a, r) => a + state.team[r], 0); // +1 founder
}

export function perceivedValue(state) {
  const sc = SCENARIOS[state.scenario];
  return sc.baseValue * (0.4 + 1.2 * state.quality / 100);
}

export function monthlyPayroll(state) {
  const sc = SCENARIOS[state.scenario];
  return ROLES.reduce((a, r) => a + state.team[r] * sc.salaries[r], 0) * state.policy.salaryLevel;
}

export function loanPayment(state) {
  return state.loans.reduce((a, l) => a + l.remaining * l.rate + l.principal / l.term, 0);
}

export function effectSum(state, kind) {
  return state.effects.filter((e) => e.kind === kind).reduce((a, e) => a + e.value, 0);
}

export function mrr(state) {
  return state.users * state.policy.price;
}

// Growth of MRR over the last n months (compound monthly rate).
export function growthRate(state, n = 3) {
  const h = state.history;
  if (h.length < 2) return 0;
  const a = h[Math.max(0, h.length - 1 - n)];
  const b = h[h.length - 1];
  const months = h.length - 1 - Math.max(0, h.length - 1 - n);
  if (a.mrr <= 0) return b.mrr > 0 ? 0.3 : 0;
  return Math.pow(Math.max(b.mrr, 1) / a.mrr, 1 / months) - 1;
}

export function valuation(state) {
  const sc = SCENARIOS[state.scenario];
  const arr = mrr(state) * 12;
  const g = growthRate(state, 3);
  const multiple = clamp(2 + 110 * g + state.quality / 25 + state.brand / 50, 1, 30);
  const floor = sc.minValuation * (0.5 + state.quality / 100);
  return Math.max(arr * multiple, floor);
}

// ---------- Player actions (applied immediately, between months) ----------
export function hire(state, role, n = 1) {
  const sc = SCENARIOS[state.scenario];
  state.team[role] += n;
  state.pendingCosts.push({ key: 'recruiting', amount: sc.salaries[role] * 0.25 * n });
  state.morale = clamp(state.morale - (headcount(state) > 15 ? 0.5 : 0), 0, 100);
}

export function fire(state, role, n = 1) {
  const sc = SCENARIOS[state.scenario];
  n = Math.min(n, state.team[role]);
  if (n <= 0) return;
  state.team[role] -= n;
  state.pendingCosts.push({ key: 'severance', amount: sc.salaries[role] * 1.0 * n });
  state.morale = clamp(state.morale - 6 * n, 0, 100);
  state.log.push({ month: state.month, key: 'log.layoff', params: { n, role }, tone: 'bad' });
}

export function setPolicy(state, key, value) {
  state.policy[key] = value;
}

// Fundraising: player chooses a dilution; investors decide based on traction.
export function fundraiseOdds(state) {
  const g = growthRate(state, 3);
  const sc = SCENARIOS[state.scenario];
  const arr = mrr(state) * 12;
  const round = state.investors.length;
  // Each subsequent round needs more traction.
  const arrBar = [0, sc.tractionBar, sc.tractionBar * 8, sc.tractionBar * 40][Math.min(round, 3)];
  const tractionScore = arrBar === 0 ? 0.3 : clamp(arr / arrBar, 0, 1.5) * 0.35;
  return clamp(0.1 + tractionScore + clamp(g, -0.1, 0.12) * 2.5 + state.quality / 300 + state.brand / 400 - state.techDebt / 500, 0.03, 0.95);
}

export function roundName(state) {
  return ['preseed', 'seed', 'seriesA', 'seriesB', 'seriesC', 'seriesD'][Math.min(state.investors.length, 5)];
}

export function fundraiseOffer(state, dilution) {
  const pre = valuation(state);
  const amount = (pre * dilution) / (1 - dilution);
  return { pre, amount, post: pre + amount };
}

export function fundraise(state, dilution) {
  const sc = SCENARIOS[state.scenario];
  if (!sc.fundraising || state.fundraiseCooldown > 0) return { ok: false, reason: 'cooldown' };
  const odds = fundraiseOdds(state);
  const offer = fundraiseOffer(state, dilution);
  state.fundraiseCooldown = 3;
  // The process distracts the founder: a one-month productivity hit.
  state.effects.push({ kind: 'productivity', value: -0.15, months: 1 });
  state.pendingCosts.push({ key: 'legal', amount: Math.min(60000, 5000 + offer.amount * 0.01) });
  const name = roundName(state);
  if (rand(state) < odds) {
    state.cash += offer.amount;
    state.founderShare *= 1 - dilution;
    state.investors.forEach((i) => (i.share *= 1 - dilution));
    state.investors.push({ round: name, amount: offer.amount, share: dilution, month: state.month });
    state.log.push({ month: state.month, key: 'log.raised', params: { round: name, amount: offer.amount, pre: offer.pre, dilution }, tone: 'good' });
    return { ok: true, offer };
  }
  state.log.push({ month: state.month, key: 'log.raiseFailed', params: { round: name, odds }, tone: 'bad' });
  return { ok: false, reason: 'rejected', odds };
}

export function maxLoan(state) {
  const outstanding = state.loans.reduce((a, l) => a + l.remaining, 0);
  return Math.max(0, Math.round(mrr(state) * 6 - outstanding));
}

// ---------- Operating areas (autonomous driving): the market is the sum of permitted cities ----------
export function marketSize(state) {
  const sc = SCENARIOS[state.scenario];
  return sc.tam * (sc.cityLaunchCost ? state.cities || 1 : 1);
}
export const cityRequirement = (state) => {
  const sc = SCENARIOS[state.scenario];
  return Math.min(95, sc.cityAutonomyBase + sc.cityAutonomyStep * ((state.cities || 1) - 1));
};
export const cityCost = (state) => Math.round(SCENARIOS[state.scenario].cityLaunchCost * (state.cityCostFactor || 1));
export function canExpandCity(state) {
  const sc = SCENARIOS[state.scenario];
  if (!sc.cityLaunchCost) return { ok: false, reason: 'na' };
  if ((state.cities || 1) >= sc.maxCities) return { ok: false, reason: 'max' };
  if (state.quality < cityRequirement(state)) return { ok: false, reason: 'autonomy' };
  if (state.permitFreeze > 0) return { ok: false, reason: 'frozen' };
  return { ok: true };
}
export function expandCity(state) {
  if (!canExpandCity(state).ok) return false;
  state.pendingCosts.push({ key: 'cityLaunch', amount: cityCost(state) });
  state.cities = (state.cities || 1) + 1;
  state.brand = clamp(state.brand + 3, 0, 100);
  state.effects.push({ kind: 'leads', value: 0.3, months: 3 }); // launch buzz
  state.log.push({ month: state.month, key: 'log.cityLaunch', params: { n: state.cities }, tone: 'good' });
  return true;
}

// Remote assistance / safety drivers: cost per customer falls as autonomy rises.
export function teleopFactor(state) {
  const sc = SCENARIOS[state.scenario];
  if (!sc.teleop) return 1;
  const drivers = sc.driverlessAt && state.quality < sc.driverlessAt ? 1.6 : 1;
  return (1.6 - state.quality / 100) * drivers;
}

// ---------- Drone hubs, capacity, weather ----------
export function capacity(state) {
  const sc = SCENARIOS[state.scenario];
  if (!sc.hubCapacity) return Infinity;
  return Math.round(state.hubs * sc.hubCapacity * (state.bvlos ? 1 : sc.preBvlosFactor) * (state.capacityBoost || 1));
}
export const hubCost = (state) => Math.round(SCENARIOS[state.scenario].hubCost * Math.max(0.5, 1 + effectSum(state, 'hwCost')));
export function buildHub(state) {
  const sc = SCENARIOS[state.scenario];
  if (!sc.hubCapacity) return false;
  state.pendingCosts.push({ key: 'hub', amount: hubCost(state) });
  state.hubs += 1;
  state.log.push({ month: state.month, key: 'log.hubBuilt', params: { n: state.hubs }, tone: 'good' });
  return true;
}
// Calendar month (0 = January) of the coming simulated month.
export const monthOfYear = (state, ahead = 0) => (state.month + ahead) % 12;
export function availability(state, ahead = 0) {
  const sc = SCENARIOS[state.scenario];
  if (!sc.weather) return 1;
  const base = sc.weather[monthOfYear(state, ahead)];
  return base + (1 - base) * (state.weatherproof || 0);
}

export function takeLoan(state, amount) {
  amount = Math.min(amount, maxLoan(state));
  if (amount <= 0) return false;
  state.cash += amount;
  state.loans.push({ principal: amount, remaining: amount, rate: 0.01, term: 24 });
  state.log.push({ month: state.month, key: 'log.loan', params: { amount }, tone: 'neutral' });
  return true;
}

export function resolveEvent(state, choiceIndex) {
  if (!state.pendingEvent) return;
  const ev = EVENTS.find((e) => e.id === state.pendingEvent.id);
  const choice = ev.choices[choiceIndex];
  choice.apply(state, { rand: () => rand(state), clamp });
  state.log.push({ month: state.month, key: `event.${ev.id}.choice${choiceIndex}.result`, params: {}, tone: choice.tone || 'neutral' });
  state.pendingEvent = null;
}

// ---------- The monthly step ----------
export function step(state, opts = {}) {
  if (state.status === 'bankrupt') return state;
  if (state.pendingEvent) {
    if (opts.autoResolve) resolveEvent(state, 0);
    else throw new Error('Resolve the pending event first');
  }
  const sc = SCENARIOS[state.scenario];
  const p = state.policy;
  state.month += 1;
  const startUsers = state.users;

  // --- Engineering ---
  const engineers = state.team.eng + 1; // founder codes too
  const moraleFactor = 0.5 + state.morale / 100;
  const debtFactor = 1 - 0.6 * (state.techDebt / 100);
  const productivity = Math.max(0.1, moraleFactor * debtFactor * (1 + effectSum(state, 'productivity')));
  const brooks = 1 / (1 + 0.025 * engineers); // communication overhead
  const engOutput = engineers * productivity * brooks;
  const featurePts = engOutput * (p.featureFocus / 100);
  const debtPts = engOutput * (1 - p.featureFocus / 100);
  // Data flywheel (physical AI): deployed fleets generate training data that improves autonomy.
  const flywheel = (sc.dataFlywheel || 0) * Math.log10(1 + startUsers);
  const qualityGain = (featurePts * 2.2 + flywheel) / (1 + state.quality / 40) / (sc.difficulty || 1);
  state.quality = clamp(state.quality + qualityGain - sc.qualityDecay, 0, 100);
  const scaleDebt = Math.max(0, state.users - startUsers) / Math.max(200, sc.tam / 200); // growth strains systems
  state.techDebt = clamp(state.techDebt + featurePts * 1.1 - debtPts * 3 + scaleDebt + 0.3, 0, 100);

  // --- Demand ---
  const value = perceivedValue(state);
  const priceRatio = p.price / value;
  const convFactor = 2 / (1 + Math.exp(4 * (priceRatio - 1))); // price elasticity curve
  const mktStaffBoost = 1 + 0.2 * Math.min(state.team.marketing, 5);
  const paidLeads = (p.marketing / sc.costPerLead) * (1 / (1 + p.marketing / sc.adSaturation)) * mktStaffBoost;
  const contentLeads = state.team.marketing * sc.contentLeads * (1 + state.brand / 100);
  const organicLeads = sc.organicLeads * (state.brand / 100) + startUsers * sc.referralRate * (state.quality / 50);
  const salesLeads = state.team.sales * sc.salesLeadsPerRep;
  const remainingMarket = Math.max(0, 1 - startUsers / marketSize(state));
  const leads = (sc.founderLeads + paidLeads + contentLeads + organicLeads + salesLeads) * remainingMarket * (1 + effectSum(state, 'leads'));
  const salesCoverage = leads > 0 ? Math.min(1, (state.team.sales * sc.salesCapacity) / leads) : 0;
  const conv = sc.baseConversion * convFactor * (1 + sc.salesImportance * salesCoverage) * (state.quality / 50) ** 0.5;
  const demand = Math.max(0, Math.round(leads * conv * between(state, 0.85, 1.15)));

  // --- Churn ---
  const supportCap = state.team.support * sc.supportCapacity + sc.founderSupport;
  const overload = Math.max(0, startUsers / supportCap - 1);
  let churnRate =
    sc.baseChurn *
    (0.55 + 0.45 * clamp(priceRatio, 0, 2.5) ** 1.3) *
    (1.6 - state.quality / 100) *
    (1 + 0.7 * Math.min(overload, 2));
  // Weather (drones): bad-weather months ground flights → cancelled deliveries, refunds and churn.
  const avail = availability(state, -1); // the month just simulated
  churnRate += (1 - avail) * (sc.weatherChurn || 0);
  churnRate = clamp(churnRate + effectSum(state, 'churn'), 0.002, 0.6);

  // Outages: tech debt and scale make them likelier.
  // In the physical world, immature autonomy also causes incidents (collisions, dropped loads).
  const outageP = 0.015 + (state.techDebt / 100) ** 2 * 0.35 + (sc.safetyRisk || 0) * (1 - state.quality / 100);
  let outage = false;
  if (rand(state) < outageP) {
    outage = true;
    churnRate += 0.015 + state.techDebt / 2000;
    state.brand = clamp(state.brand - 4, 0, 100);
    state.morale = clamp(state.morale - 3, 0, 100);
    state.log.push({ month: state.month, key: 'log.outage', params: { debt: Math.round(state.techDebt) }, tone: 'bad' });
  }
  const churned = Math.min(startUsers, Math.round(startUsers * churnRate * between(state, 0.9, 1.1)));
  // Capacity (drones): customers beyond what your hubs can serve join a waitlist instead.
  const cap = capacity(state);
  const newUsers = Math.min(demand, Math.max(0, cap - (startUsers - churned)));
  const waitlist = demand - newUsers;
  state.users = Math.max(0, startUsers + newUsers - churned);

  // --- Brand ---
  state.brand = clamp(
    state.brand + p.marketing / sc.brandCost + state.team.marketing * 0.6 + (state.quality > 70 ? 0.5 : 0) - state.brand * 0.04,
    0,
    100,
  );

  // --- P&L ---
  const refunds = state.users * p.price * (1 - avail) * 0.6;
  const revenue = state.users * p.price - refunds;
  const payroll = monthlyPayroll(state);
  // Teleoperation: remote operators cover for the robots' gaps, so per-site cost falls as autonomy rises.
  const autonomyFactor = teleopFactor(state);
  const varInfra = state.users * sc.infraPerUser * autonomyFactor * (1 + state.techDebt / 100) * (state.infraFactor || 1);
  const infra = (sc.infraBase + (state.hubs || 0) * (sc.hubOpex || 0)) * (state.infraFactor || 1) + varInfra;
  const hardware = newUsers * (sc.hardwarePerUser || 0) * Math.max(0.5, 1 + effectSum(state, 'hwCost'));
  const overhead = headcount(state) * sc.overheadPerHead;
  const marketing = p.marketing;
  const oneTime = state.pendingCosts.reduce((a, c) => a + c.amount, 0);
  const loanCost = loanPayment(state);
  const costs = payroll + infra + hardware + overhead + marketing + oneTime + loanCost;
  const profit = revenue - costs;
  state.cash += profit;
  state.pendingCosts = [];
  state.loans.forEach((l) => {
    const pay = Math.min(l.remaining, l.principal / l.term);
    l.remaining -= pay;
  });
  state.loans = state.loans.filter((l) => l.remaining > 1);

  // --- Morale & attrition ---
  const prevMrr = state.history[state.history.length - 1].mrr;
  const growing = revenue > prevMrr * 1.05;
  let target = 55 + (p.salaryLevel - 1) * 90 + (growing ? 10 : 0) - Math.min(overload, 2) * 10 - Math.max(0, state.techDebt - 55) * 0.5;
  if (state.cash < costs * 3 && profit < 0) target -= 10; // low runway anxiety
  state.morale = clamp(state.morale + (target - state.morale) * 0.25 + effectSum(state, 'morale'), 0, 100);
  const quitP = Math.max(0, (45 - state.morale) / 300);
  for (const r of ROLES) {
    let quits = 0;
    for (let i = 0; i < state.team[r]; i++) if (rand(state) < quitP) quits++;
    if (quits) {
      state.team[r] -= quits;
      state.log.push({ month: state.month, key: 'log.quit', params: { n: quits, role: r }, tone: 'bad' });
    }
  }

  // --- Tick effects & cooldowns ---
  state.effects.forEach((e) => (e.months -= 1));
  state.effects = state.effects.filter((e) => e.months > 0);
  if (state.fundraiseCooldown > 0) state.fundraiseCooldown -= 1;
  if (state.permitFreeze > 0) state.permitFreeze -= 1;

  const metrics = {
    revenue, varInfra, refunds, waitlist, avail, payroll, infra, hardware, overhead, marketing, oneTime, loanCost, costs, profit,
    newUsers, churned, churnRate: startUsers > 0 ? churned / startUsers : 0, leads, conv, priceRatio, outage,
    // In RaaS the robots you deploy are part of what it costs to win a customer.
    salesMarketingCost: hardware + marketing + state.team.sales * sc.salaries.sales * p.salaryLevel + state.team.marketing * sc.salaries.marketing * p.salaryLevel,
  };
  state.history.push(snapshotMetrics(state, metrics));

  // --- End conditions ---
  if (state.cash < 0) {
    state.status = 'bankrupt';
    state.log.push({ month: state.month, key: 'log.bankrupt', params: {}, tone: 'bad' });
    return state;
  }
  if (!state.goalReachedMonth && sc.goal.check(state)) {
    state.goalReachedMonth = state.month;
    state.status = 'won';
    state.log.push({ month: state.month, key: 'log.goal', params: {}, tone: 'good' });
  } else if (state.status === 'won') {
    state.status = 'playing'; // keep playing after the victory screen
  }
  if (state.month >= sc.months && state.status === 'playing') state.status = 'ended';

  // --- Random event ---
  if (!opts.noEvents) maybeTriggerEvent(state);
  return state;
}

function maybeTriggerEvent(state) {
  if (rand(state) > 0.38) return;
  const eligible = EVENTS.filter(
    (e) => e.when(state) && (!e.once || !state.seenEvents[e.id]) && (state.seenEvents[e.id] ?? -99) < state.month - 6,
  );
  if (!eligible.length) return;
  const total = eligible.reduce((a, e) => a + (e.weight || 1), 0);
  let r = rand(state) * total;
  const ev = eligible.find((e) => (r -= e.weight || 1) < 0) || eligible[0];
  state.seenEvents[ev.id] = state.month;
  state.pendingEvent = { id: ev.id };
}

export function snapshotMetrics(state, m) {
  const sc = SCENARIOS[state.scenario];
  const cur = mrr(state);
  const gm = m && m.revenue > 0 ? (m.revenue - m.infra) / m.revenue : 0;
  const churn = m ? Math.max(m.churnRate, 0.003) : sc.baseChurn;
  const cac = m && m.newUsers > 0 ? m.salesMarketingCost / m.newUsers : null;
  const arpu = state.policy.price;
  // LTV uses contribution margin (variable costs only): fixed costs don't scale with one more customer.
  const cm = m && m.revenue > 0 ? Math.max(0, (m.revenue - m.varInfra) / m.revenue) : 0.8;
  const ltv = (arpu * cm) / churn;
  return {
    month: state.month,
    cash: Math.round(state.cash),
    mrr: Math.round(cur),
    users: state.users,
    quality: +state.quality.toFixed(1),
    techDebt: +state.techDebt.toFixed(1),
    morale: +state.morale.toFixed(1),
    brand: +state.brand.toFixed(1),
    headcount: headcount(state),
    price: state.policy.price,
    revenue: m ? Math.round(m.revenue) : 0,
    costs: m ? Math.round(m.costs) : 0,
    profit: m ? Math.round(m.profit) : 0,
    payroll: m ? Math.round(m.payroll) : 0,
    infra: m ? Math.round(m.infra) : 0,
    overhead: m ? Math.round(m.overhead) : 0,
    marketing: m ? Math.round(m.marketing) : 0,
    oneTime: m ? Math.round(m.oneTime) : 0,
    hardware: m ? Math.round(m.hardware) : 0,
    refunds: m ? Math.round(m.refunds) : 0,
    waitlist: m ? m.waitlist : 0,
    capacity: Number.isFinite(capacity(state)) ? capacity(state) : null,
    hubs: state.hubs || 0,
    loanCost: m ? Math.round(m.loanCost) : 0,
    newUsers: m ? m.newUsers : 0,
    churned: m ? m.churned : 0,
    churnRate: m ? m.churnRate : 0,
    leads: m ? Math.round(m.leads) : 0,
    grossMargin: gm,
    cac,
    ltv: Math.round(ltv),
    founderShare: state.founderShare,
    valuation: Math.round(valuation(state)),
    outage: m ? m.outage : false,
    priceRatio: m ? +m.priceRatio.toFixed(3) : 0,
    baseChurn: sc.baseChurn,
  };
}

// ---------- Forecast: run the current policy forward without committing ----------
export function forecast(state, months = 12) {
  const s = clone(state);
  s.pendingEvent = null;
  s.log = [];
  const out = [];
  for (let i = 0; i < months; i++) {
    step(s, { noEvents: true, autoResolve: true });
    out.push(s.history[s.history.length - 1]);
    if (s.status === 'bankrupt') break;
  }
  return out;
}

// Runway in months at the last month's burn. Infinity if profitable.
export function runway(state) {
  const last = state.history[state.history.length - 1];
  if (!last || last.month === 0) {
    const burn = monthlyPayroll(state) + state.policy.marketing + SCENARIOS[state.scenario].infraBase + headcount(state) * SCENARIOS[state.scenario].overheadPerHead - mrr(state);
    return burn <= 0 ? Infinity : state.cash / burn;
  }
  return last.profit >= 0 ? Infinity : state.cash / -last.profit;
}
