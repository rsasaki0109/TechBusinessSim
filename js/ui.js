import * as E from './engine.js';
import { SCENARIOS } from './scenarios.js';
import { EVENTS } from './events.js';
import { insights } from './insights.js';
import { renderChart } from './charts.js';
import { t, getLang, setLang, setContext, fmtMoney, fmtPct, fmtNum, concept, CONCEPTS } from './i18n.js';

const SAVE_KEY = 'tbs.save.v1';
const $ = (sel, el = document) => el.querySelector(sel);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

let state = null;
let undoStack = [];
let forecastData = null;
let chartTab = 'money';
let showTable = false;

// ---------- Persistence ----------
function save() {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify({ state, undo: undoStack.slice(-12) }));
  } catch {}
}
function load() {
  try {
    const d = JSON.parse(localStorage.getItem(SAVE_KEY));
    if (d?.state?.version === 1) return d;
  } catch {}
  return null;
}

// ---------- Static text ----------
function applyStaticText() {
  document.documentElement.lang = getLang();
  document.querySelectorAll('[data-t]').forEach((el) => (el.textContent = t(el.dataset.t)));
}

// ---------- Start screen ----------
function renderStart() {
  setContext(null);
  $('#btn-new').hidden = true;
  $('#hdr-status').textContent = '';
  const saved = load();
  const seed = Math.floor(Math.random() * 1e6);
  $('#app').innerHTML = `
    <section class="start">
      <p class="tagline">${t('app.tagline')}</p>
      ${saved && saved.state.status !== 'bankrupt' ? `<p><button class="btn primary" id="btn-continue">${t('start.continue')} — ${t('scenario.' + saved.state.scenario + '.name')}, ${t('hdr.month', { n: saved.state.month, max: SCENARIOS[saved.state.scenario].months })}</button></p>` : ''}
      <h2>${t('start.choose')}</h2>
      <div class="scenarios">
        ${Object.values(SCENARIOS)
          .map(
            (sc) => `
          <button class="scenario" data-sc="${sc.id}">
            <span class="sc-icon">${sc.icon}</span>
            <strong>${t('scenario.' + sc.id + '.name')}</strong>
            <span>${t('scenario.' + sc.id + '.desc')}</span>
            <span class="sc-meta">🎯 ${t('scenario.' + sc.id + '.goal')}</span>
            <span class="sc-meta">💰 ${t('scenario.startCash')}: ${fmtMoney(sc.startCash)} · ⏱ ${t('scenario.months', { n: sc.months })}</span>
          </button>`,
          )
          .join('')}
      </div>
      <label class="seed">${t('start.seed')} <input id="seed" value="${seed}" maxlength="24"></label>
      <h2>${t('start.howto')}</h2>
      <ol class="howto">
        ${[1, 2, 3, 4, 5].map((i) => `<li>${t('start.how' + i)}</li>`).join('')}
      </ol>
    </section>`;
  document.querySelectorAll('.scenario').forEach((b) =>
    b.addEventListener('click', () => {
      state = E.newGame(b.dataset.sc, $('#seed').value.trim() || seed);
      state.log.push({ month: 0, key: 'log.start', params: {}, tone: 'good' });
      undoStack = [];
      forecastData = null;
      save();
      renderGame();
    }),
  );
  $('#btn-continue')?.addEventListener('click', () => {
    state = saved.state;
    undoStack = saved.undo || [];
    renderGame();
  });
}

// ---------- Game screen ----------
function renderGame() {
  setContext(state.scenario);
  $('#btn-new').hidden = false;
  $('#app').innerHTML = `
    <section class="kpis" id="kpis"></section>
    <section class="game">
      <aside class="panel decisions" id="decisions"></aside>
      <div class="center">
        <div class="panel">
          <div class="tabs" role="tablist" id="chart-tabs"></div>
          <div class="chart" id="chart"></div>
          <p class="note" id="chart-note"></p>
          <div id="chart-table"></div>
        </div>
        <div class="panel" id="report"></div>
      </div>
      <aside class="side">
        <div class="panel" id="advisor"></div>
        <div class="panel" id="log"></div>
      </aside>
    </section>
    <div class="actionbar">
      <button class="btn" id="btn-undo">${t('act.undo')}</button>
      <button class="btn" id="btn-forecast"></button>
      <button class="btn primary big" id="btn-next">${t('act.next')}</button>
    </div>`;
  $('#btn-undo').addEventListener('click', undo);
  $('#btn-forecast').addEventListener('click', toggleForecast);
  $('#btn-next').addEventListener('click', nextMonth);
  refresh();
  if (state.pendingEvent) showEvent();
}

function refresh() {
  if (forecastData) forecastData = E.forecast(state, 12);
  renderHeader();
  renderKpis();
  renderDecisions();
  renderCharts();
  renderReport();
  renderAdvisor();
  renderLog();
  $('#btn-undo').disabled = undoStack.length === 0;
  $('#btn-forecast').textContent = forecastData ? t('act.clearForecast') : t('act.forecast');
  $('#btn-next').disabled = state.status === 'bankrupt' || state.status === 'ended';
}

function renderHeader() {
  const sc = SCENARIOS[state.scenario];
  $('#hdr-status').innerHTML = `${sc.icon} ${t('scenario.' + sc.id + '.name')} · <b>${t('hdr.month', { n: state.month, max: sc.months })}</b>`;
}

function delta(cur, prev, money = true, invert = false) {
  if (prev == null || prev === cur) return '';
  const up = cur > prev;
  const good = invert ? !up : up;
  const d = cur - prev;
  const txt = money ? fmtMoney(Math.abs(d)) : fmtNum(Math.abs(d));
  return `<span class="delta ${good ? 'pos' : 'neg'}" title="${t('kpi.vsLast')}">${up ? '▲' : '▼'} ${txt}</span>`;
}

function renderKpis() {
  const h = state.history;
  const last = h[h.length - 1];
  const prev = h[h.length - 2];
  const rw = E.runway(state);
  const tile = (label, value, sub = '', conceptId = '', cls = '') =>
    `<div class="kpi ${cls}">${conceptId ? `<button class="kpi-l link" data-concept="${conceptId}">${label}</button>` : `<span class="kpi-l">${label}</span>`}<span class="kpi-v">${value}</span>${sub}</div>`;
  const bar = (v, invert) => `<span class="meter"><span style="width:${v}%" class="${(invert ? v > 60 : v < 40) ? 'lo' : v > (invert ? 30 : 65) ? (invert ? 'mid' : 'hi') : 'mid'}"></span></span>`;
  const ltvCac = last.cac ? (last.ltv / last.cac).toFixed(1) : '—';
  $('#kpis').innerHTML = [
    tile(t('kpi.cash'), fmtMoney(state.cash), delta(last.cash, prev?.cash), 'burn', state.cash < 0 ? 'bad' : ''),
    tile(t('kpi.mrr'), fmtMoney(E.mrr(state)), delta(last.mrr, prev?.mrr) + `<span class="sub">ARR ${fmtMoney(E.mrr(state) * 12)}</span>`, 'mrr'),
    tile(t('kpi.users'), fmtNum(state.users), delta(last.users, prev?.users, false), 'churn'),
    tile(t('kpi.profit'), fmtMoney(last.profit), '', 'burn', last.profit < 0 ? 'bad' : last.month ? 'good' : ''),
    tile(t('kpi.runway'), rw === Infinity ? t('kpi.runwayInf') : t('kpi.months', { n: rw.toFixed(1) }), '', 'runway', rw < 6 ? 'bad' : rw < 12 ? 'warn' : ''),
    tile(t('kpi.ltvCac'), ltvCac, `<span class="sub">${t('kpi.churn')} ${fmtPct(last.churnRate)}</span>`, 'ltvCac'),
    tile(t('kpi.valuation'), fmtMoney(E.valuation(state)), `<span class="sub">${t('kpi.stake')} ${fmtPct(state.founderShare)} = ${fmtMoney(E.valuation(state) * state.founderShare)}</span>`, 'valuation'),
    tile(t('kpi.quality'), Math.round(state.quality), bar(state.quality), 'pmf'),
    tile(t('kpi.techDebt'), Math.round(state.techDebt), bar(state.techDebt, true), 'techDebt'),
    tile(t('kpi.morale'), Math.round(state.morale), bar(state.morale), 'retention'),
  ].join('');
  bindConceptLinks($('#kpis'));
}

// ---------- Decisions panel ----------
function renderDecisions() {
  const sc = SCENARIOS[state.scenario];
  const p = state.policy;
  const locked = state.status === 'bankrupt' || state.status === 'ended';
  const [pmin, pmax, pstep] = sc.priceRange;
  const [mmin, mmax, mstep] = sc.marketingRange;
  const support = state.team.support * sc.supportCapacity + sc.founderSupport;
  const el = $('#decisions');
  el.innerHTML = `
    <h2>${t('dec.title')}</h2>
    <fieldset ${locked ? 'disabled' : ''}>
    <h3>${t('dec.product')}</h3>
    <label class="ctl">
      <span class="ctl-h"><span>${t('dec.price')}</span><output id="o-price"></output></span>
      <input type="range" id="r-price" min="${pmin}" max="${pmax}" step="${pstep}" value="${p.price}">
      <small id="h-price"></small>
      <button class="link small" data-concept="elasticity">${t('adv.learn')}</button>
    </label>
    <label class="ctl">
      <span class="ctl-h"><span>${t('dec.marketing')}</span><output id="o-mkt"></output></span>
      <input type="range" id="r-mkt" min="${mmin}" max="${mmax}" step="${mstep}" value="${p.marketing}">
      <small>${t('dec.marketingHint')}</small>
    </label>
    <label class="ctl">
      <span class="ctl-h"><span>${t('dec.focus')}</span></span>
      <input type="range" id="r-focus" min="0" max="100" step="5" value="${p.featureFocus}">
      <small id="h-focus"></small>
      <button class="link small" data-concept="techDebt">${t('adv.learn')}</button>
    </label>
    <label class="ctl">
      <span class="ctl-h"><span>${t('dec.salary')}</span><output id="o-sal"></output></span>
      <input type="range" id="r-sal" min="0.7" max="1.5" step="0.05" value="${p.salaryLevel}">
      <small>${t('dec.salaryHint')}</small>
    </label>

    <h3>${t('dec.team')} <span class="muted">(${E.headcount(state)})</span></h3>
    <p class="small muted">${t('dec.founder')}</p>
    <div class="team">
      ${E.ROLES.map(
        (r) => `
        <div class="role">
          <div><strong>${t('role.' + r)}</strong><small>${t('role.' + r + '.desc')} · ${fmtMoney(sc.salaries[r] * p.salaryLevel)}/mo</small></div>
          <div class="stepper">
            <button class="btn sm" data-fire="${r}" ${state.team[r] ? '' : 'disabled'} aria-label="−">−</button>
            <span class="count">${state.team[r]}</span>
            <button class="btn sm" data-hire="${r}" aria-label="+">+</button>
          </div>
        </div>`,
      ).join('')}
    </div>
    <p class="small muted">${t('role.support.load', { users: fmtNum(state.users), cap: fmtNum(support) })}<br>
    ${t('dec.payroll', { amount: E.monthlyPayroll(state) })}<br>${t('dec.hireCost', { fee: sc.salaries.eng * 0.25 * p.salaryLevel, salary: sc.salaries.eng * p.salaryLevel })}</p>

    ${renderCities()}
    ${renderHubs()}
    <h3>${t('dec.finance')}</h3>
    ${renderFinance()}
    </fieldset>`;

  const upd = () => {
    const v = E.perceivedValue(state);
    $('#o-price').textContent = fmtMoney(p.price);
    $('#h-price').textContent = t('dec.priceHint', { value: v, ratio: (p.price / v).toFixed(2) });
    $('#o-mkt').textContent = fmtMoney(p.marketing);
    $('#h-focus').textContent = t('dec.focusHint', { f: p.featureFocus, d: 100 - p.featureFocus });
    $('#o-sal').textContent = `${Math.round(p.salaryLevel * 100)}%`;
  };
  upd();
  const bind = (id, key) =>
    $(id).addEventListener('input', (e) => {
      E.setPolicy(state, key, +e.target.value);
      upd();
      softRefresh();
    });
  bind('#r-price', 'price');
  bind('#r-mkt', 'marketing');
  bind('#r-focus', 'featureFocus');
  bind('#r-sal', 'salaryLevel');
  ['#r-price', '#r-mkt', '#r-focus', '#r-sal'].forEach((id) => $(id).addEventListener('change', () => (save(), renderDecisions())));

  el.querySelectorAll('[data-hire]').forEach((b) => b.addEventListener('click', () => (E.hire(state, b.dataset.hire), save(), refresh())));
  el.querySelectorAll('[data-fire]').forEach((b) => b.addEventListener('click', () => (E.fire(state, b.dataset.fire), save(), refresh())));
  el.querySelectorAll('[data-dil]').forEach((b) =>
    b.addEventListener('click', () => {
      const res = E.fundraise(state, +b.dataset.dil);
      save();
      refresh();
      flash(res.ok ? 'good' : 'bad', state.log[state.log.length - 1]);
    }),
  );
  $('#btn-hub')?.addEventListener('click', () => {
    E.buildHub(state);
    save();
    refresh();
    flash('good', state.log[state.log.length - 1]);
  });
  $('#btn-city')?.addEventListener('click', () => {
    E.expandCity(state);
    save();
    refresh();
    flash('good', state.log[state.log.length - 1]);
  });
  $('#btn-loan')?.addEventListener('click', () => {
    E.takeLoan(state, E.maxLoan(state));
    save();
    refresh();
  });
  bindConceptLinks(el);
}

let softTimer = null;
function softRefresh() {
  clearTimeout(softTimer);
  softTimer = setTimeout(() => {
    if (forecastData) forecastData = E.forecast(state, 12);
    renderCharts();
    renderKpis();
  }, 120);
}

function renderHubs() {
  const sc = SCENARIOS[state.scenario];
  if (!sc.hubCapacity) return '';
  const cap = E.capacity(state);
  const u = Math.min(1, state.users / cap);
  const months = t('month.short').split(',');
  const weather = Array.from({ length: 12 }, (_, i) => {
    const a = E.availability(state, i);
    const m = E.monthOfYear(state, i);
    return `<span title="${months[m]}: ${fmtPct(a, 0)}" class="${a < 0.75 ? 'bad' : a < 0.9 ? 'mid' : 'ok'}"><i style="height:${Math.round(a * 100)}%"></i><b>${months[m]}</b></span>`;
  }).join('');
  return `<h3>${t('dec.hubs')}</h3>
    <div class="finance-box">
      <strong>🛰️ ${t('dec.hubsNow', { n: state.hubs, cap: fmtNum(cap) })}</strong>
      <div class="util"><span style="width:${u * 100}%" class="${u > 0.9 ? 'hot' : u < 0.45 ? 'cold' : ''}"></span></div>
      <p class="small">${t('dec.utilization', { u })} · ${fmtNum(state.users)} / ${fmtNum(cap)}</p>
      <button class="btn sm primary" id="btn-hub">${t('dec.buildHub', { n: state.hubs + 1, amount: E.hubCost(state), opex: sc.hubOpex })}</button>
      <p class="small ${state.bvlos ? '' : 'muted'}">${state.bvlos ? '✅ ' + t('dec.bvlosOn') : '👀 ' + t('dec.bvlosOff')}</p>
      <p class="small muted">${t('dec.weather')}</p>
      <div class="weather">${weather}</div>
      <button class="link small" data-concept="utilization">${concept('utilization').name} →</button><br>
      <button class="link small" data-concept="seasonality">${concept('seasonality').name} →</button><br>
      <button class="link small" data-concept="bvlos">${concept('bvlos').name} →</button>
    </div>`;
}

function renderCities() {
  const sc = SCENARIOS[state.scenario];
  if (!sc.cityLaunchCost) return '';
  const can = E.canExpandCity(state);
  const n = state.cities || 1;
  let body = '';
  if (can.ok) body = `<button class="btn sm primary" id="btn-city">${t('dec.cityLaunch', { n: n + 1, amount: E.cityCost(state) })}</button>`;
  else if (can.reason === 'autonomy') body = `<p class="small">${t('dec.cityNeed', { need: E.cityRequirement(state), q: Math.round(state.quality) })}</p>`;
  else if (can.reason === 'frozen') body = `<p class="small">${t('dec.cityFrozen', { n: state.permitFreeze })}</p>`;
  else if (can.reason === 'max') body = `<p class="small muted">${t('dec.cityMax')}</p>`;
  const driverless = state.quality >= sc.driverlessAt;
  return `<h3>${t('dec.cities')}</h3>
    <div class="finance-box">
      <strong>🏙️ ${t('dec.citiesNow', { n, riders: fmtNum(E.marketSize(state)) })}</strong>
      <div class="citydots">${Array.from({ length: sc.maxCities }, (_, i) => `<span class="${i < n ? 'on' : ''}"></span>`).join('')}</div>
      ${body}
      <p class="small ${driverless ? '' : 'muted'}">${driverless ? '✅' : '🧑‍✈️'} ${t('dec.driverless', { need: sc.driverlessAt })}</p>
      <button class="link small" data-concept="odd">${t('adv.learn')}</button>
      <button class="link small" data-concept="safetyDrivers">${concept('safetyDrivers').name} →</button>
    </div>`;
}

function renderFinance() {
  const sc = SCENARIOS[state.scenario];
  let html = '';
  if (!sc.fundraising) html += `<p class="small muted">${t('dec.noRaise')}</p>`;
  else {
    const round = E.roundName(state);
    const odds = E.fundraiseOdds(state);
    html += `<div class="finance-box"><strong>${t('dec.raise', { round })}</strong>
      <p class="small">${t('dec.odds', { odds })}</p>`;
    if (state.fundraiseCooldown > 0) html += `<p class="small muted">${t('dec.cooldown', { n: state.fundraiseCooldown })}</p>`;
    else
      html += `<div class="dil">${[0.1, 0.15, 0.2, 0.25]
        .map((d) => {
          const o = E.fundraiseOffer(state, d);
          return `<button class="btn sm" data-dil="${d}" title="${esc(t('dec.raiseDesc', { dilution: d, pre: o.pre, amount: o.amount }))}">${fmtPct(d, 0)} → ${fmtMoney(o.amount)}</button>`;
        })
        .join('')}</div><p class="small muted">${t('dec.raiseDesc', { dilution: 0.2, pre: E.valuation(state), amount: E.fundraiseOffer(state, 0.2).amount })}</p>`;
    html += `<button class="link small" data-concept="dilution">${t('adv.learn')}</button></div>`;
  }
  const ml = E.maxLoan(state);
  html += `<div class="finance-box"><strong>${t('dec.loan')}</strong><p class="small">${t('dec.loanDesc')}</p>
    ${ml >= 1000 ? `<button class="btn sm" id="btn-loan">${t('dec.loanBtn', { amount: ml })}</button>` : `<p class="small muted">${t('dec.loanNone')}</p>`}
    <button class="link small" data-concept="debtVsEquity">${t('adv.learn')}</button></div>`;
  // cap table
  const rows = [[t('dec.you'), state.founderShare], ...state.investors.map((i) => [t('round.' + i.round), i.share])];
  html += `<div class="captable"><strong>${t('dec.capTable')}</strong>
    <div class="capbar">${rows.map(([, s], i) => `<span style="width:${s * 100}%;background:var(--series-${(i % 8) + 1})"></span>`).join('')}</div>
    <ul>${rows.map(([n, s], i) => `<li><i style="background:var(--series-${(i % 8) + 1})"></i>${n}<b>${fmtPct(s)}</b></li>`).join('')}</ul></div>`;
  return html;
}

// ---------- Charts ----------
const CHARTS = {
  money: { series: [['cash', 1], ['mrr', 2], ['costs', 3]], fmt: 'money', concept: 'burn' },
  customers: { series: [['users', 1], ['newUsers', 3], ['churned', 2]], fmt: 'num', concept: 'churn' },
  health: { series: [['quality', 1], ['techDebt', 2], ['morale', 3], ['brand', 4]], fmt: 'num', fixed: [0, 100], concept: 'techDebt' },
  unit: { series: [['ltv', 1], ['cac', 2]], fmt: 'money', concept: 'ltvCac' },
};

function renderCharts() {
  const tabs = $('#chart-tabs');
  tabs.innerHTML = Object.keys(CHARTS)
    .map((k) => `<button role="tab" aria-selected="${k === chartTab}" class="tab ${k === chartTab ? 'on' : ''}" data-tab="${k}">${t('chart.' + k)}</button>`)
    .join('') + `<button class="link small" data-concept="${CHARTS[chartTab].concept}">${t('adv.learn')}</button><button class="link small right" id="btn-table">${showTable ? t('chart.hideTable') : t('chart.table')}</button>`;
  tabs.querySelectorAll('[data-tab]').forEach((b) => b.addEventListener('click', () => ((chartTab = b.dataset.tab), renderCharts())));
  $('#btn-table').addEventListener('click', () => ((showTable = !showTable), renderCharts()));
  bindConceptLinks(tabs);

  const c = CHARTS[chartTab];
  const fmt = c.fmt === 'money' ? (v) => fmtMoney(v) : (v) => fmtNum(v);
  const pts = (arr, key) => arr.map((h) => ({ x: h.month, y: h[key] }));
  const series = c.series.map(([key, slot]) => ({
    name: t('s.' + key),
    color: `var(--series-${slot})`,
    values: pts(state.history, key),
    forecast: forecastData ? pts(forecastData, key) : null,
  }));
  // canvas can't resolve CSS vars: resolve now
  const cs = getComputedStyle(document.documentElement);
  series.forEach((s) => (s.color = cs.getPropertyValue(s.color.slice(4, -1)).trim()));
  renderChart($('#chart'), { series, format: fmt, fixed: c.fixed, xLabel: t('chart.month'), forecastLabel: t('act.forecast') });
  $('#chart-note').textContent = forecastData ? t('chart.forecastNote') : '';

  const tbl = $('#chart-table');
  if (!showTable) {
    tbl.innerHTML = '';
    return;
  }
  const rows = [...state.history, ...(forecastData || [])].slice(-24);
  tbl.innerHTML = `<div class="tablewrap"><table><thead><tr><th>${t('chart.month')}</th>${c.series.map(([k]) => `<th>${t('s.' + k)}</th>`).join('')}</tr></thead><tbody>
    ${rows.map((h, i) => `<tr class="${forecastData && i >= rows.length - forecastData.length ? 'fc' : ''}"><td>${h.month}</td>${c.series.map(([k]) => `<td>${fmt(h[k])}</td>`).join('')}</tr>`).join('')}
  </tbody></table></div>`;
}

function toggleForecast() {
  forecastData = forecastData ? null : E.forecast(state, 12);
  refresh();
}

// ---------- P&L report ----------
function renderReport() {
  const h = state.history[state.history.length - 1];
  const el = $('#report');
  if (h.month === 0) {
    el.innerHTML = `<h2>${t('rep.title')}</h2><p class="muted">${t('rep.none')}</p>`;
    return;
  }
  const line = (k, v, cls = '') => `<tr class="${cls}"><td>${t('rep.' + k)}</td><td class="num">${fmtMoney(v)}</td></tr>`;
  el.innerHTML = `<h2>${t('rep.title')} <span class="muted">(${t('log.month', { n: h.month })})</span></h2>
    <table class="pnl">
      ${line('revenue', h.revenue, 'rev')}
      ${line('payroll', -h.payroll)}
      ${line('infra', -h.infra)}
      ${line('overhead', -h.overhead)}
      ${h.refunds ? line('refunds', -h.refunds) : ''}
      ${h.hardware ? line('hardware', -h.hardware) : ''}
      ${line('marketing', -h.marketing)}
      ${h.oneTime ? line('oneTime', -h.oneTime) : ''}
      ${h.loanCost ? line('loanCost', -h.loanCost) : ''}
      ${line('profit', h.profit, 'total ' + (h.profit >= 0 ? 'pos' : 'neg'))}
    </table>
    <p class="small">${t('rep.funnel', { leads: fmtNum(h.leads), newUsers: fmtNum(h.newUsers), churned: fmtNum(h.churned) })}
    · ${t('rep.grossMargin')}: ${fmtPct(h.grossMargin)}</p>`;
}

// ---------- Advisor ----------
function renderAdvisor() {
  const list = insights(state).slice(0, 6);
  const icon = { bad: '⛔', warn: '⚠️', good: '✅', info: '💡' };
  $('#advisor').innerHTML = `<h2>🧑‍🏫 ${t('adv.title')}</h2>${
    list.length
      ? `<ul class="insights">${list
          .map(
            (i) => `<li class="${i.tone}"><span class="ico" aria-hidden="true">${icon[i.tone]}</span><span>${t(i.key, i.params)} <button class="link small" data-concept="${i.concept}">${t('adv.learn')}</button></span></li>`,
          )
          .join('')}</ul>`
      : `<p class="muted">${t('adv.empty')}</p>`
  }`;
  bindConceptLinks($('#advisor'));
}

function renderLog() {
  const items = state.log.slice(-30).reverse();
  $('#log').innerHTML = `<h2>📜 ${t('log.title')}</h2><ul class="log">${items
    .map((l) => `<li class="${l.tone}"><span class="m">${t('log.month', { n: l.month })}</span> ${esc(t(l.key, l.params))}</li>`)
    .join('')}</ul>`;
}

// ---------- Turn flow ----------
function nextMonth() {
  if (state.pendingEvent) return showEvent();
  undoStack.push(JSON.stringify(state));
  if (undoStack.length > 24) undoStack.shift();
  E.step(state);
  save();
  refresh();
  const el = $('#kpis');
  el.classList.remove('pulse');
  void el.offsetWidth;
  el.classList.add('pulse');
  if (state.status === 'bankrupt' || state.status === 'ended' || (state.status === 'won' && state.goalReachedMonth === state.month)) showEnd();
  else if (state.pendingEvent) showEvent();
}

function undo() {
  if (!undoStack.length) return;
  state = JSON.parse(undoStack.pop());
  closeModal();
  save();
  refresh();
  if (state.pendingEvent) showEvent();
}

// ---------- Modals ----------
function openModal(html, dismissable = true) {
  $('#modal-body').innerHTML = html;
  const m = $('#modal');
  m.hidden = false;
  m.dataset.dismissable = dismissable ? '1' : '';
  bindConceptLinks($('#modal-body'));
  $('#modal-body').querySelector('button')?.focus();
}
function closeModal() {
  $('#modal').hidden = true;
}

function showEvent() {
  const ev = EVENTS.find((e) => e.id === state.pendingEvent.id);
  const c = concept(ev.concept);
  openModal(
    `<p class="eyebrow">${t('event.label')} · ${t('log.month', { n: state.month })}</p>
     <h2 id="modal-title">${t('event.' + ev.id + '.title')}</h2>
     <p>${t('event.' + ev.id + '.body')}</p>
     <div class="choices">${ev.choices.map((_, i) => `<button class="btn choice" data-choice="${i}">${t('event.' + ev.id + '.choice' + i)}</button>`).join('')}</div>
     ${c ? `<details class="concept-inline"><summary>📖 ${c.name}</summary><p>${c.body}</p></details>` : ''}`,
    false,
  );
  document.querySelectorAll('[data-choice]').forEach((b) =>
    b.addEventListener('click', () => {
      E.resolveEvent(state, +b.dataset.choice);
      closeModal();
      save();
      refresh();
    }),
  );
}

function showEnd() {
  const sc = SCENARIOS[state.scenario];
  const val = E.valuation(state);
  const stake = val * state.founderShare;
  const stats = t('end.stats', { mrr: E.mrr(state), users: fmtNum(state.users), val, share: fmtPct(state.founderShare) });
  let title, body, buttons;
  if (state.status === 'bankrupt') {
    title = t('end.bankrupt.title');
    body = t('end.bankrupt.body', { n: state.month });
    buttons = `<button class="btn primary" id="end-undo">${t('act.undoBankrupt')}</button><button class="btn" id="end-new">${t('act.restart')}</button>`;
  } else if (state.status === 'ended') {
    title = t('end.ended.title');
    body = t('end.ended.body', { stake, goal: state.goalReachedMonth ? t('end.yes') : t('end.no') });
    buttons = `<button class="btn primary" id="end-new">${t('act.restart')}</button><button class="btn" id="end-close">${t('act.close')}</button>`;
  } else {
    title = t('end.won.title');
    body = t('end.won.body', { n: state.month, stake });
    buttons = `<button class="btn primary" id="end-close">${t('act.continue')}</button><button class="btn" id="end-new">${t('act.restart')}</button>`;
  }
  openModal(`<h2 id="modal-title">${title}</h2><p>${body}</p><p class="small">${stats}</p><p class="small muted">🎯 ${t('scenario.' + sc.id + '.goal')}</p><div class="choices row">${buttons}</div>`);
  $('#end-undo')?.addEventListener('click', undo);
  $('#end-new')?.addEventListener('click', () => (closeModal(), localStorage.removeItem(SAVE_KEY), renderStart()));
  $('#end-close')?.addEventListener('click', () => (closeModal(), state.pendingEvent && showEvent()));
}

function showGlossary(focusId) {
  const now = state ? currentValues() : {};
  const entries = Object.keys(CONCEPTS).map((id) => concept(id));
  openModal(`
    <div class="gloss-head"><h2 id="modal-title">${t('gloss.title')}</h2><button class="btn sm" id="gl-close">${t('act.close')}</button></div>
    <input type="search" id="gl-search" placeholder="${t('gloss.search')}">
    <div class="glossary">${entries
      .map(
        (c) => `<article id="c-${c.id}" class="${c.id === focusId ? 'focus' : ''}" data-text="${esc((c.name + ' ' + c.body).toLowerCase())}">
          <h3>${c.name}</h3><p>${c.body}</p>
          ${c.formula !== '—' ? `<p class="formula"><span>${t('gloss.formula')}:</span> <code>${esc(c.formula)}</code></p>` : ''}
          ${now[c.id] ? `<p class="now"><span>${t('gloss.now')}:</span> ${now[c.id]}</p>` : ''}
        </article>`,
      )
      .join('')}</div>`);
  $('#gl-close').addEventListener('click', closeModal);
  $('#gl-search').addEventListener('input', (e) => {
    const q = e.target.value.toLowerCase();
    document.querySelectorAll('.glossary article').forEach((a) => (a.hidden = q && !a.dataset.text.includes(q)));
  });
  if (focusId) document.getElementById('c-' + focusId)?.scrollIntoView({ block: 'start' });
}

function currentValues() {
  const h = state.history[state.history.length - 1];
  const rw = E.runway(state);
  const v = {
    mrr: `MRR ${fmtMoney(E.mrr(state))} · ARR ${fmtMoney(E.mrr(state) * 12)}`,
    churn: fmtPct(h.churnRate),
    ltv: fmtMoney(h.ltv),
    cac: h.cac ? fmtMoney(h.cac) : '—',
    ltvCac: h.cac ? (h.ltv / h.cac).toFixed(2) : '—',
    payback: h.cac ? `${(h.cac / (h.price * (h.grossMargin || 0.8))).toFixed(1)} mo` : '—',
    burn: fmtMoney(-h.profit),
    runway: rw === Infinity ? '∞' : `${rw.toFixed(1)} mo`,
    grossMargin: fmtPct(h.grossMargin),
    elasticity: `price ratio ${(state.policy.price / E.perceivedValue(state)).toFixed(2)}`,
    techDebt: Math.round(state.techDebt) + ' / 100',
    dilution: fmtPct(state.founderShare),
    valuation: fmtMoney(E.valuation(state)),
    brooks: `${state.team.eng + 1} engineers`,
    ...(SCENARIOS[state.scenario].hardwarePerUser
      ? {
          raas: `${fmtMoney(SCENARIOS[state.scenario].hardwarePerUser)} / site, fee ${fmtMoney(state.policy.price)}/mo`,
          dataFlywheel: `${fmtNum(state.users)} sites → autonomy ${Math.round(state.quality)}`,
          teleop: `autonomy ${Math.round(state.quality)} → ×${E.teleopFactor(state).toFixed(2)}`,
          safetyDrivers: `autonomy ${Math.round(state.quality)} → cost ×${E.teleopFactor(state).toFixed(2)}`,
          odd: `${state.cities || 1} cities, next needs autonomy ${E.cityRequirement(state)}`,
          utilization: Number.isFinite(E.capacity(state)) ? `${fmtPct(state.users / E.capacity(state))} (${fmtNum(state.users)} / ${fmtNum(E.capacity(state))})` : '',
          seasonality: SCENARIOS[state.scenario].weather ? `next month ${fmtPct(E.availability(state, 0), 0)}` : '',
          bvlos: state.bvlos ? 'approved' : 'not approved',
        }
      : {}),
  };
  return v;
}

function bindConceptLinks(root) {
  root.querySelectorAll('[data-concept]').forEach((b) =>
    b.addEventListener('click', (e) => {
      e.preventDefault();
      showGlossary(b.dataset.concept);
    }),
  );
}

function flash(tone, logEntry) {
  if (!logEntry) return;
  const div = document.createElement('div');
  div.className = 'toast ' + tone;
  div.textContent = t(logEntry.key, logEntry.params);
  document.body.appendChild(div);
  setTimeout(() => div.remove(), 4500);
}

// ---------- Global wiring ----------
$('#btn-glossary').addEventListener('click', () => showGlossary());
$('#btn-lang').addEventListener('click', () => {
  setLang(getLang() === 'ja' ? 'en' : 'ja');
  applyStaticText();
  const modalOpen = !$('#modal').hidden;
  closeModal();
  if (state) {
    renderGame();
    if (modalOpen && !state.pendingEvent) showGlossary();
  } else renderStart();
});
$('#btn-new').addEventListener('click', () => {
  closeModal();
  renderStart();
});
$('#modal').addEventListener('click', (e) => {
  if (e.target.id === 'modal' && $('#modal').dataset.dismissable) closeModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && $('#modal').dataset.dismissable) closeModal();
  if (e.key === 'Enter' && e.target === document.body && state && $('#modal').hidden && !$('#btn-next')?.disabled) nextMonth();
});

applyStaticText();
renderStart();
