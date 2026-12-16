// Minimal canvas line chart: one y-axis, multiple series, dashed forecast tail,
// crosshair + tooltip on hover, legend rendered as HTML (identity never color-only).

const css = (name) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();

function niceTicks(min, max, count = 4) {
  if (min === max) max = min + 1;
  const span = max - min;
  const step0 = Math.pow(10, Math.floor(Math.log10(span / count)));
  const err = (count * step0) / span;
  const step = step0 * (err <= 0.15 ? 10 : err <= 0.35 ? 5 : err <= 0.75 ? 2 : 1);
  const lo = Math.floor(min / step) * step;
  const hi = Math.ceil(max / step) * step;
  const ticks = [];
  for (let v = lo; v <= hi + step / 2; v += step) ticks.push(+v.toFixed(10));
  return { lo, hi, ticks };
}

export function renderChart(root, cfg) {
  root.__cfg = cfg;
  let canvas = root.querySelector('canvas');
  if (!canvas) {
    root.innerHTML = '<div class="legend"></div><div class="plot"><canvas></canvas><div class="tip" hidden></div></div>';
    canvas = root.querySelector('canvas');
    const plot = root.querySelector('.plot');
    plot.addEventListener('mousemove', (e) => hover(root, e));
    plot.addEventListener('mouseleave', () => {
      root.__hoverX = null;
      draw(root);
    });
    plot.addEventListener('touchstart', (e) => hover(root, e.touches[0]), { passive: true });
    new ResizeObserver(() => draw(root)).observe(plot);
  }
  root.querySelector('.legend').innerHTML = cfg.series
    .map((s) => `<span class="lg"><i style="background:${s.color}"></i>${s.name}</span>`)
    .join('');
  draw(root);
}

function layout(root) {
  const cfg = root.__cfg;
  const canvas = root.querySelector('canvas');
  const plot = root.querySelector('.plot');
  const W = plot.clientWidth;
  const H = plot.clientHeight;
  const pad = { l: 58, r: 12, t: 10, b: 24 };
  const all = cfg.series.flatMap((s) => [...s.values, ...(s.forecast || [])]);
  const xs = all.map((p) => p.x);
  const ys = all.map((p) => p.y).filter((y) => y != null && isFinite(y));
  const xMin = Math.min(...xs, 0);
  const xMax = Math.max(...xs, 1);
  let yMin = Math.min(...ys, 0);
  let yMax = Math.max(...ys, 1);
  if (cfg.fixed) [yMin, yMax] = cfg.fixed;
  const { lo, hi, ticks } = niceTicks(yMin, yMax);
  const X = (x) => pad.l + ((x - xMin) / Math.max(1, xMax - xMin)) * (W - pad.l - pad.r);
  const Y = (y) => pad.t + (1 - (y - lo) / (hi - lo || 1)) * (H - pad.t - pad.b);
  return { cfg, canvas, W, H, pad, xMin, xMax, lo, hi, ticks, X, Y };
}

function draw(root) {
  const L = layout(root);
  const { cfg, canvas, W, H, pad, xMin, xMax, ticks, X, Y } = L;
  if (!W || !H) return;
  const dpr = window.devicePixelRatio || 1;
  canvas.width = W * dpr;
  canvas.height = H * dpr;
  canvas.style.width = W + 'px';
  canvas.style.height = H + 'px';
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, W, H);

  const grid = css('--grid');
  const muted = css('--text-secondary');
  ctx.font = '11px system-ui, sans-serif';
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'right';
  for (const v of ticks) {
    const y = Y(v);
    ctx.strokeStyle = v === 0 ? muted : grid;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(pad.l, Math.round(y) + 0.5);
    ctx.lineTo(W - pad.r, Math.round(y) + 0.5);
    ctx.stroke();
    ctx.fillStyle = muted;
    ctx.fillText(cfg.format(v, true), pad.l - 6, y);
  }
  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';
  const xStep = Math.max(1, Math.ceil((xMax - xMin) / 8 / 6) * 6);
  for (let x = Math.ceil(xMin / xStep) * xStep; x <= xMax; x += xStep) ctx.fillText(String(x), X(x), H - pad.b + 6);

  // forecast region shading
  const fStart = Math.min(...cfg.series.flatMap((s) => (s.forecast || []).map((p) => p.x)), Infinity);
  if (isFinite(fStart)) {
    ctx.fillStyle = css('--forecast-bg');
    ctx.fillRect(X(fStart - 1), pad.t, W - pad.r - X(fStart - 1), H - pad.t - pad.b);
  }

  for (const s of cfg.series) {
    ctx.strokeStyle = s.color;
    ctx.lineWidth = 2;
    ctx.lineJoin = 'round';
    ctx.setLineDash([]);
    line(ctx, s.values, X, Y);
    if (s.forecast?.length) {
      ctx.setLineDash([5, 4]);
      line(ctx, [s.values[s.values.length - 1], ...s.forecast].filter(Boolean), X, Y);
      ctx.setLineDash([]);
    }
  }

  // crosshair
  const hx = root.__hoverX;
  const tip = root.querySelector('.tip');
  if (hx != null) {
    ctx.strokeStyle = muted;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(X(hx) + 0.5, pad.t);
    ctx.lineTo(X(hx) + 0.5, H - pad.b);
    ctx.stroke();
    const rows = [];
    for (const s of cfg.series) {
      const p = [...s.values, ...(s.forecast || [])].find((q) => q.x === hx);
      if (!p || p.y == null) continue;
      ctx.fillStyle = s.color;
      ctx.strokeStyle = css('--surface-1');
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(X(hx), Y(p.y), 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      rows.push(`<div><i style="background:${s.color}"></i>${s.name}<b>${cfg.format(p.y)}</b></div>`);
    }
    const isF = hx >= fStart;
    tip.innerHTML = `<div class="tip-h">${cfg.xLabel} ${hx}${isF ? ' · ' + cfg.forecastLabel : ''}</div>${rows.join('')}`;
    tip.hidden = false;
    const left = X(hx) + 12;
    tip.style.left = (left + tip.offsetWidth > W ? X(hx) - tip.offsetWidth - 12 : left) + 'px';
    tip.style.top = pad.t + 'px';
  } else tip.hidden = true;
}

function line(ctx, pts, X, Y) {
  ctx.beginPath();
  let started = false;
  for (const p of pts) {
    if (p.y == null || !isFinite(p.y)) {
      started = false;
      continue;
    }
    if (!started) ctx.moveTo(X(p.x), Y(p.y));
    else ctx.lineTo(X(p.x), Y(p.y));
    started = true;
  }
  ctx.stroke();
}

function hover(root, e) {
  const L = layout(root);
  const rect = root.querySelector('.plot').getBoundingClientRect();
  const px = e.clientX - rect.left;
  const x = Math.round(L.xMin + ((px - L.pad.l) / (L.W - L.pad.l - L.pad.r)) * (L.xMax - L.xMin));
  root.__hoverX = Math.max(L.xMin, Math.min(L.xMax, x));
  draw(root);
}
