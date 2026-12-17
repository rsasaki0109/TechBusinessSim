# 📈 TechBusinessSim

An interactive business simulator for engineers to learn entrepreneurship, management, finance, marketing, and business strategy through hands-on experimentation.

エンジニアが「実験」しながら起業・マネジメント・財務・マーケティング・事業戦略を学べる、ブラウザで遊べるビジネスシミュレーターです。

**▶ Play:** `https://rsasaki0109.github.io/TechBusinessSim/` (once GitHub Pages is enabled, see below)

## What you do

You found a tech company. Each turn is one month. You decide:

| Area | Decisions | What you learn |
|---|---|---|
| **Product** | Price, engineering split between new features and paying down tech debt | Value-based pricing, price elasticity, tech debt, product-market fit |
| **Marketing** | Monthly ad budget, hiring marketers | Funnels, CAC, diminishing returns, brand |
| **Management** | Hiring/firing engineers, sales, marketing, support; salary level | Brooks's law, morale & attrition, support load vs churn |
| **Finance** | Fundraising (choose your dilution), revenue-based loans | Runway, burn, valuation multiples, dilution, debt vs equity |
| **Strategy** | Random events with trade-offs (competitor launch, rewrite proposal, security breach, recession…) | Competitive strategy, trust, sustainable pace, open-core |

### Built for experimentation

- **Forecast** — see a 12-month projection of your current settings (dashed lines) *before* committing.
- **Undo** — roll back a month and try a different decision. The world is seeded and deterministic, so the same seed + same decisions = same outcome. That makes real A/B experiments possible.
- **Advisor** — after each month, explains what happened (LTV:CAC, CAC payback, burn multiple, Rule of 40, churn, support overload, …) and links to the concept.
- **Glossary** — every concept with plain-language explanation, the formula, and *your company's current value*.
- **P&L** — a monthly income statement and funnel.
- English / 日本語, light / dark mode, mobile friendly. Progress is saved in `localStorage`.

### Scenarios

| Scenario | Model | Goal |
|---|---|---|
| 🏢 B2B SaaS startup | High price, low churn, sales-driven, VC funded | $5M ARR in 60 months |
| 📱 Consumer subscription app | Cheap, high churn, viral, marketing-driven | 100k paying users in 48 months |
| 🛠️ Bootstrapped indie dev tool | Solo founder, $25k savings, no investors | $30k MRR & profitable in 48 months |
| 🤖 Physical AI robotics startup | Warehouse robots as a service (RaaS): $90k of robots upfront per site, autonomy improves with fleet data, teleoperation cost falls with autonomy, safety incidents | $30M ARR in 72 months |
| 🚕 Autonomous driving (robotaxi) | Driverless ride-hailing: safety drivers until autonomy ≥ 60, vehicle capex, city-by-city expansion gated by autonomy (ODD), permit risk | $100M ARR in 84 months |
| 🚁 Drone delivery | Household delivery subscription: hubs cap capacity (utilization, economies of density), weather seasonality causes refunds and churn, BVLOS approval doubles hub capacity | $20M ARR in 72 months |

## Run locally

No build step and no dependencies — it's plain HTML, CSS and ES modules.

```bash
python3 -m http.server 8000   # or: npm start
# open http://localhost:8000
```

Tests (Node 20+):

```bash
npm test
```

## Deploy to GitHub Pages

The workflow in `.github/workflows/pages.yml` runs the tests and deploys the site on every push to `main`.

1. Merge this into `main`.
2. In the repository: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. The next push to `main` (or *Actions → Test & deploy to GitHub Pages → Run workflow*) publishes the site at `https://<user>.github.io/<repo>/`.

## Project layout

```
index.html          page shell
css/style.css       styles (light + dark)
js/engine.js        simulation model — pure, deterministic, JSON state
js/scenarios.js     parameters of each business model
js/events.js        random decision events and their effects
js/insights.js      the Advisor's rules
js/i18n.js          English / Japanese text and glossary concepts
js/charts.js        small canvas line-chart with hover tooltip
js/ui.js            rendering and interaction
test/               node:test unit tests for the engine
```

### How the model works (short version)

- **Engineering output** = engineers × morale × (1 − 0.6·debt) / (1 + 0.025·engineers). It is split between quality (features) and debt reduction. Feature work adds debt.
- **Perceived value** grows with quality. **Conversion** follows a logistic curve on price ÷ value; churn rises with price ratio, low quality and overloaded support.
- **Leads** come from founder hustle, paid ads (diminishing returns), marketers' content, brand/organic, referrals and sales reps, all shrinking as the market saturates.
- **Costs**: payroll, cloud (per customer, worse with debt), overhead per head, marketing, one-off fees, loan repayments.
- **Physical AI**: each new site costs robot hardware upfront (counted in CAC). A data flywheel adds autonomy as the fleet grows; teleoperation cost per site is × (1.6 − autonomy/100); low autonomy raises the chance of safety incidents. Events cover pilot purgatory, sim-to-real, supply shortages, robot foundation models and humanoid hype.
- **Autonomous driving**: the market is riders-per-city × cities; launching a city costs mapping/depots and needs higher autonomy each time. Below autonomy 60 a paid safety driver multiplies per-ride cost. Autonomy is harder to improve (long tail). Events: collisions & permit suspension, LiDAR vs camera, HD maps vs map-light, city hearings, automaker deals, long-tail edge cases, driver protests.
- **Drone delivery**: customers are capped at hubs × capacity (half until BVLOS approval); extra demand goes to a waitlist. Each hub has capex and fixed monthly opex. Flight availability follows the calendar (winter, rainy season, typhoons) and lost flights become refunds and churn. LTV uses contribution margin (variable costs only).
- **Valuation** = ARR × a multiple driven mostly by growth rate. Investor odds depend on traction for the round, growth, quality and brand.

It is a teaching model, not a forecast of any real business — tweak `js/scenarios.js` to explore your own assumptions.
