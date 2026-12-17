// Random decision events. Text lives in i18n under event.<id>.*
// Each event links to a concept in the glossary so players learn the "why".
// apply(state, h) mutates the state; h = { rand, clamp }.

const c100 = (x) => Math.max(0, Math.min(100, x));
const addEffect = (s, kind, value, months) => s.effects.push({ kind, value, months });
const priceOf = (s) => s.policy.price;

export const EVENTS = [
  {
    id: 'enterpriseDeal',
    concept: 'techDebt',
    when: (s) => ['saas', 'bootstrap', 'physicalai'].includes(s.scenario) && s.users >= 8,
    choices: [
      {
        tone: 'neutral',
        apply: (s) => {
          s.cash += Math.round(priceOf(s) * (s.scenario === 'physicalai' ? 8 : 120));
          s.techDebt = c100(s.techDebt + 12);
          s.quality = c100(s.quality + 2);
        },
      },
      { tone: 'neutral', apply: (s) => (s.morale = c100(s.morale + 2)) },
    ],
  },
  {
    id: 'competitorLaunch',
    concept: 'competition',
    when: (s) => s.month > 6,
    choices: [
      { tone: 'neutral', apply: (s) => (s.policy.price = Math.max(0.99, +(s.policy.price * 0.8).toFixed(2))) },
      {
        tone: 'neutral',
        apply: (s) => {
          s.policy.featureFocus = Math.min(100, s.policy.featureFocus + 15);
          s.quality = c100(s.quality + 4);
          s.morale = c100(s.morale - 3);
        },
      },
      {
        tone: 'bad',
        apply: (s) => {
          s.brand = c100(s.brand - 5);
          addEffect(s, 'churn', 0.01, 3);
        },
      },
    ],
  },
  {
    id: 'viralPost',
    concept: 'pmf',
    when: (s) => s.quality >= 35,
    choices: [
      {
        tone: 'good',
        apply: (s) => {
          s.cash -= 5000;
          addEffect(s, 'leads', 1.0, 1);
          s.brand = c100(s.brand + 8);
        },
      },
      {
        tone: 'neutral',
        apply: (s) => {
          addEffect(s, 'leads', 0.6, 1);
          s.brand = c100(s.brand + 5);
          s.techDebt = c100(s.techDebt + 5);
        },
      },
    ],
  },
  {
    id: 'poached',
    concept: 'retention',
    when: (s) => s.team.eng >= 2,
    choices: [
      {
        tone: 'neutral',
        apply: (s) => {
          s.pendingCosts.push({ key: 'retention', amount: 25000 });
          s.morale = c100(s.morale - 2);
        },
      },
      {
        tone: 'bad',
        apply: (s) => {
          s.team.eng -= 1;
          addEffect(s, 'productivity', -0.12, 2);
        },
      },
    ],
  },
  {
    id: 'rewrite',
    concept: 'techDebt',
    when: (s) => s.techDebt > 50 && s.team.eng >= 1,
    choices: [
      {
        tone: 'neutral',
        apply: (s) => {
          s.techDebt = c100(s.techDebt - 45);
          s.quality = c100(s.quality - 8);
          addEffect(s, 'productivity', -0.5, 3);
        },
      },
      {
        tone: 'good',
        apply: (s) => {
          s.techDebt = c100(s.techDebt - 15);
          addEffect(s, 'productivity', -0.15, 2);
        },
      },
      { tone: 'neutral', apply: (s) => (s.morale = c100(s.morale - 5)) },
    ],
  },
  {
    id: 'breach',
    concept: 'trust',
    when: (s) => s.techDebt > 40 && s.users > 30,
    choices: [
      {
        tone: 'neutral',
        apply: (s) => {
          s.pendingCosts.push({ key: 'incident', amount: 15000 });
          s.brand = c100(s.brand - 3);
          addEffect(s, 'churn', 0.015, 2);
          s.techDebt = c100(s.techDebt - 5);
        },
      },
      {
        tone: 'bad',
        apply: (s, h) => {
          if (h.rand() < 0.6) {
            s.brand = c100(s.brand - 25);
            addEffect(s, 'churn', 0.06, 3);
            s.morale = c100(s.morale - 10);
            s.log.push({ month: s.month, key: 'log.coverupFound', params: {}, tone: 'bad' });
          }
        },
      },
    ],
  },
  {
    id: 'accelerator',
    concept: 'dilution',
    once: true,
    when: (s) => s.scenario !== 'bootstrap' && s.month <= 12 && s.investors.length === 0,
    choices: [
      {
        tone: 'good',
        apply: (s) => {
          s.cash += 125000;
          s.founderShare *= 0.93;
          s.investors.push({ round: 'accelerator', amount: 125000, share: 0.07, month: s.month });
          s.brand = c100(s.brand + 8);
        },
      },
      { tone: 'neutral', apply: () => {} },
    ],
  },
  {
    id: 'recession',
    concept: 'defaultAlive',
    once: true,
    when: (s) => s.month > 12,
    weight: 0.6,
    choices: [
      {
        tone: 'neutral',
        apply: (s) => {
          addEffect(s, 'leads', -0.3, 6);
          addEffect(s, 'churn', 0.008, 6);
          s.policy.marketing = Math.round(s.policy.marketing / 2);
          s.morale = c100(s.morale - 4);
        },
      },
      {
        tone: 'neutral',
        apply: (s) => {
          addEffect(s, 'leads', -0.3, 6);
          addEffect(s, 'churn', 0.008, 6);
        },
      },
    ],
  },
  {
    id: 'burnout',
    concept: 'sustainability',
    when: (s) => s.morale < 45 || (s.policy.featureFocus >= 90 && s.month > 4),
    choices: [
      {
        tone: 'good',
        apply: (s) => {
          addEffect(s, 'productivity', -0.3, 1);
          s.morale = c100(s.morale + 15);
        },
      },
      {
        tone: 'bad',
        apply: (s) => {
          s.morale = c100(s.morale - 10);
          s.quality = c100(s.quality + 2);
        },
      },
    ],
  },
  {
    id: 'priceComplaint',
    concept: 'elasticity',
    when: (s) => {
      const h = s.history[s.history.length - 1];
      return h && h.month > 2 && s.users > 20 && h.churnRate > Math.max(0.05, h.baseChurn * 1.5) && h.priceRatio > 0.9;
    },
    choices: [
      { tone: 'neutral', apply: (s) => (s.policy.price = Math.max(0.99, +(s.policy.price * 0.85).toFixed(2))) },
      { tone: 'neutral', apply: (s) => addEffect(s, 'churn', 0.01, 1) },
    ],
  },
  {
    id: 'openSource',
    concept: 'openCore',
    once: true,
    when: (s) => ['saas', 'bootstrap', 'physicalai'].includes(s.scenario) && s.month > 10,
    choices: [
      {
        tone: 'good',
        apply: (s) => {
          s.brand = c100(s.brand + 15);
          addEffect(s, 'leads', 0.4, 6);
          s.policy.price = +(s.policy.price * 0.9).toFixed(2);
        },
      },
      {
        tone: 'neutral',
        apply: (s) => {
          s.quality = c100(s.quality + 3);
          s.pendingCosts.push({ key: 'contractors', amount: 15000 });
        },
      },
    ],
  },
  {
    id: 'appStoreFeature',
    concept: 'scalability',
    when: (s) => s.scenario === 'consumer' && s.quality >= 40,
    choices: [
      {
        tone: 'good',
        apply: (s) => {
          s.pendingCosts.push({ key: 'infraBurst', amount: 8000 });
          addEffect(s, 'leads', 1.5, 1);
        },
      },
      {
        tone: 'neutral',
        apply: (s) => {
          addEffect(s, 'leads', 1.0, 1);
          s.techDebt = c100(s.techDebt + 10);
          addEffect(s, 'churn', 0.03, 1);
        },
      },
    ],
  },
  {
    id: 'starCandidate',
    concept: 'equityComp',
    when: (s) => s.month > 3,
    choices: [
      {
        tone: 'good',
        apply: (s) => {
          s.team.eng += 1;
          s.founderShare *= 0.99;
          addEffect(s, 'productivity', 0.15, 12);
        },
      },
      { tone: 'neutral', apply: () => {} },
    ],
  },
  {
    id: 'partnership',
    concept: 'channels',
    when: (s) => s.quality >= 45 && s.month > 8,
    choices: [
      {
        tone: 'good',
        apply: (s) => {
          addEffect(s, 'productivity', -0.2, 2);
          addEffect(s, 'leads', 0.35, 12);
        },
      },
      { tone: 'neutral', apply: () => {} },
    ],
  },
  {
    id: 'compliance',
    concept: 'compliance',
    once: true,
    when: (s) => s.users > 100 && s.month > 6,
    choices: [
      {
        tone: 'neutral',
        apply: (s) => {
          s.pendingCosts.push({ key: 'compliance', amount: 20000 });
          addEffect(s, 'productivity', -0.1, 2);
          addEffect(s, 'leads', 0.15, 12);
        },
      },
      {
        tone: 'neutral',
        apply: (s, h) => {
          if (h.rand() < 0.4) {
            s.pendingCosts.push({ key: 'fine', amount: 60000 });
            s.log.push({ month: s.month, key: 'log.fined', params: {}, tone: 'bad' });
          }
        },
      },
    ],
  },
  // ---------- Physical AI ----------
  {
    id: 'safetyIncident',
    concept: 'safety',
    when: (s) => s.scenario === 'physicalai' && s.users >= 3 && s.quality < 70,
    weight: 1.5,
    choices: [
      {
        tone: 'good',
        apply: (s) => {
          s.pendingCosts.push({ key: 'incident', amount: 40000 });
          addEffect(s, 'productivity', -0.2, 1);
          s.techDebt = c100(s.techDebt - 8);
          s.quality = c100(s.quality + 3);
          addEffect(s, 'churn', 0.01, 1);
        },
      },
      {
        tone: 'bad',
        apply: (s, h) => {
          if (h.rand() < 0.5) {
            s.brand = c100(s.brand - 20);
            addEffect(s, 'churn', 0.05, 3);
            s.pendingCosts.push({ key: 'fine', amount: 150000 });
            s.log.push({ month: s.month, key: 'log.safetyRepeat', params: {}, tone: 'bad' });
          }
        },
      },
    ],
  },
  {
    id: 'pilotPurgatory',
    concept: 'pilots',
    when: (s) => s.scenario === 'physicalai' && s.month > 2,
    choices: [
      {
        tone: 'neutral',
        apply: (s) => {
          s.pendingCosts.push({ key: 'pilot', amount: 120000 });
          addEffect(s, 'leads', 0.5, 6);
        },
      },
      {
        tone: 'neutral',
        apply: (s) => {
          s.pendingCosts.push({ key: 'pilot', amount: 30000 });
          addEffect(s, 'leads', 0.2, 6);
        },
      },
      { tone: 'neutral', apply: (s) => (s.brand = c100(s.brand - 2)) },
    ],
  },
  {
    id: 'simToReal',
    concept: 'simToReal',
    once: true,
    when: (s) => s.scenario === 'physicalai' && s.month > 4,
    choices: [
      {
        tone: 'good',
        apply: (s) => {
          s.pendingCosts.push({ key: 'simulation', amount: 80000 });
          addEffect(s, 'productivity', 0.25, 12);
        },
      },
      { tone: 'neutral', apply: (s) => (s.techDebt = c100(s.techDebt + 5)) },
    ],
  },
  {
    id: 'supplyShock',
    concept: 'supplyChain',
    when: (s) => s.scenario === 'physicalai' && s.month > 6,
    choices: [
      {
        tone: 'neutral',
        apply: (s) => {
          s.pendingCosts.push({ key: 'inventory', amount: 250000 });
          addEffect(s, 'hwCost', 0.1, 6);
        },
      },
      { tone: 'neutral', apply: (s) => addEffect(s, 'hwCost', 0.5, 6) },
      {
        tone: 'neutral',
        apply: (s) => {
          addEffect(s, 'productivity', -0.3, 3);
          addEffect(s, 'hwCost', 0.2, 6);
          s.log.push({ month: s.month, key: 'log.redesign', params: {}, tone: 'neutral' });
          addEffect(s, 'hwCost', -0.15, 24);
        },
      },
    ],
  },
  {
    id: 'foundationModel',
    concept: 'foundationModels',
    once: true,
    when: (s) => s.scenario === 'physicalai' && s.month > 8,
    choices: [
      {
        tone: 'good',
        apply: (s) => {
          s.quality = c100(s.quality + 10);
          s.techDebt = c100(s.techDebt + 12);
          s.infraFactor = (s.infraFactor || 1) * 1.15;
          s.pendingCosts.push({ key: 'gpu', amount: 60000 });
        },
      },
      {
        tone: 'neutral',
        apply: (s) => {
          s.morale = c100(s.morale - 3);
        },
      },
    ],
  },
  {
    id: 'humanoidHype',
    concept: 'focus',
    once: true,
    when: (s) => s.scenario === 'physicalai' && s.month > 10,
    choices: [
      {
        tone: 'bad',
        apply: (s) => {
          s.cash += 3000000;
          s.founderShare *= 0.85;
          s.investors.forEach((i) => (i.share *= 0.85));
          s.investors.push({ round: 'strategic', amount: 3000000, share: 0.15, month: s.month });
          s.quality = c100(s.quality - 15);
          addEffect(s, 'productivity', -0.3, 6);
          s.brand = c100(s.brand + 15);
        },
      },
      { tone: 'good', apply: (s) => (s.morale = c100(s.morale + 3)) },
    ],
  },
  // ---------- Autonomous driving ----------
  {
    id: 'avCrash',
    concept: 'safety',
    when: (s) => s.scenario === 'autonomous' && s.month > 3 && s.quality < 80,
    weight: 1.4,
    choices: [
      {
        tone: 'good',
        apply: (s) => {
          s.pendingCosts.push({ key: 'incident', amount: 300000 });
          addEffect(s, 'leads', -0.5, 2);
          s.quality = c100(s.quality + 3);
          s.techDebt = c100(s.techDebt - 6);
        },
      },
      {
        tone: 'bad',
        apply: (s, h) => {
          if (h.rand() < 0.6) {
            addEffect(s, 'leads', -0.95, 4);
            addEffect(s, 'churn', 0.08, 4);
            s.brand = c100(s.brand - 30);
            s.permitFreeze = 12;
            s.log.push({ month: s.month, key: 'log.permitSuspended', params: {}, tone: 'bad' });
          }
        },
      },
    ],
  },
  {
    id: 'lidarDebate',
    concept: 'sensors',
    once: true,
    when: (s) => s.scenario === 'autonomous' && s.month > 5,
    choices: [
      {
        tone: 'neutral',
        apply: (s) => {
          addEffect(s, 'hwCost', -0.35, 999);
          s.quality = c100(s.quality - 10);
          addEffect(s, 'productivity', -0.15, 6);
        },
      },
      { tone: 'neutral', apply: () => {} },
    ],
  },
  {
    id: 'hdMaps',
    concept: 'odd',
    once: true,
    when: (s) => s.scenario === 'autonomous' && s.month > 8,
    choices: [
      {
        tone: 'good',
        apply: (s) => {
          addEffect(s, 'productivity', -0.25, 4);
          s.cityCostFactor = (s.cityCostFactor || 1) * 0.5;
        },
      },
      { tone: 'neutral', apply: () => {} },
    ],
  },
  {
    id: 'cityHearing',
    concept: 'regulation',
    when: (s) => s.scenario === 'autonomous' && s.month > 6,
    choices: [
      {
        tone: 'good',
        apply: (s) => {
          s.pendingCosts.push({ key: 'compliance', amount: 100000 });
          s.brand = c100(s.brand + 8);
          s.permitFreeze = 0;
        },
      },
      {
        tone: 'neutral',
        apply: (s, h) => {
          s.pendingCosts.push({ key: 'lobbying', amount: 200000 });
          if (h.rand() < 0.4) {
            s.brand = c100(s.brand - 15);
            s.permitFreeze = Math.max(s.permitFreeze || 0, 6);
            s.log.push({ month: s.month, key: 'log.lobbyBackfire', params: {}, tone: 'bad' });
          }
        },
      },
    ],
  },
  {
    id: 'oemDeal',
    concept: 'partnerships',
    once: true,
    when: (s) => s.scenario === 'autonomous' && s.month > 10,
    choices: [
      {
        tone: 'neutral',
        apply: (s) => {
          addEffect(s, 'hwCost', -0.3, 36);
          s.founderShare *= 0.9;
          s.investors.forEach((i) => (i.share *= 0.9));
          s.investors.push({ round: 'oem', amount: 0, share: 0.1, month: s.month });
        },
      },
      { tone: 'neutral', apply: () => {} },
    ],
  },
  {
    id: 'longTail',
    concept: 'longTail',
    when: (s) => s.scenario === 'autonomous' && s.quality >= 40,
    choices: [
      {
        tone: 'good',
        apply: (s) => {
          s.pendingCosts.push({ key: 'dataCollection', amount: 250000 });
          s.quality = c100(s.quality + 4);
        },
      },
      {
        tone: 'neutral',
        apply: (s) => {
          s.infraFactor = (s.infraFactor || 1) * 1.08;
        },
      },
    ],
  },
  {
    id: 'driverProtest',
    concept: 'stakeholders',
    once: true,
    when: (s) => s.scenario === 'autonomous' && s.users > 3000,
    choices: [
      {
        tone: 'good',
        apply: (s) => {
          s.pendingCosts.push({ key: 'community', amount: 150000 });
          s.brand = c100(s.brand + 6);
        },
      },
      {
        tone: 'bad',
        apply: (s) => {
          s.brand = c100(s.brand - 10);
          addEffect(s, 'leads', -0.2, 3);
        },
      },
    ],
  },
  // ---------- Drone delivery ----------
  {
    id: 'bvlos',
    concept: 'bvlos',
    when: (s) => s.scenario === 'drone' && !s.bvlos && s.quality >= 50,
    weight: 3,
    choices: [
      {
        tone: 'good',
        apply: (s) => {
          s.pendingCosts.push({ key: 'compliance', amount: 200000 });
          addEffect(s, 'productivity', -0.2, 2);
          s.bvlos = true;
        },
      },
      {
        tone: 'neutral',
        apply: (s, h) => {
          s.pendingCosts.push({ key: 'compliance', amount: 40000 });
          if (h.rand() < 0.35) s.bvlos = true;
          else s.log.push({ month: s.month, key: 'log.bvlosRejected', params: {}, tone: 'bad' });
        },
      },
      { tone: 'neutral', apply: () => {} },
    ],
  },
  {
    id: 'droneCrash',
    concept: 'safety',
    when: (s) => s.scenario === 'drone' && s.month > 3 && s.quality < 75,
    choices: [
      {
        tone: 'good',
        apply: (s) => {
          s.pendingCosts.push({ key: 'incident', amount: 80000 });
          addEffect(s, 'leads', -0.3, 1);
          s.quality = c100(s.quality + 3);
        },
      },
      {
        tone: 'bad',
        apply: (s, h) => {
          if (h.rand() < 0.5) {
            s.bvlos = false;
            s.brand = c100(s.brand - 15);
            addEffect(s, 'churn', 0.04, 3);
            s.log.push({ month: s.month, key: 'log.bvlosRevoked', params: {}, tone: 'bad' });
          }
        },
      },
    ],
  },
  {
    id: 'noise',
    concept: 'stakeholders',
    when: (s) => s.scenario === 'drone' && s.users > 2000,
    choices: [
      {
        tone: 'good',
        apply: (s) => {
          addEffect(s, 'productivity', -0.15, 3);
          s.pendingCosts.push({ key: 'contractors', amount: 60000 });
          s.brand = c100(s.brand + 5);
        },
      },
      {
        tone: 'bad',
        apply: (s) => {
          s.brand = c100(s.brand - 8);
          addEffect(s, 'leads', -0.25, 4);
        },
      },
    ],
  },
  {
    id: 'battery',
    concept: 'utilization',
    once: true,
    when: (s) => s.scenario === 'drone' && s.month > 9,
    choices: [
      {
        tone: 'good',
        apply: (s) => {
          s.pendingCosts.push({ key: 'fleetRetrofit', amount: 250000 + s.hubs * 50000 });
          s.capacityBoost = (s.capacityBoost || 1) * 1.3;
        },
      },
      { tone: 'neutral', apply: () => {} },
    ],
  },
  {
    id: 'allWeather',
    concept: 'seasonality',
    once: true,
    when: (s) => s.scenario === 'drone' && s.month > 6,
    choices: [
      {
        tone: 'good',
        apply: (s) => {
          s.pendingCosts.push({ key: 'fleetRetrofit', amount: 150000 + s.hubs * 80000 });
          s.weatherproof = 0.5;
          addEffect(s, 'hwCost', 0.2, 999);
        },
      },
      { tone: 'neutral', apply: () => {} },
    ],
  },
  {
    id: 'pharmacy',
    concept: 'channels',
    once: true,
    when: (s) => s.scenario === 'drone' && s.quality >= 55,
    choices: [
      {
        tone: 'good',
        apply: (s) => {
          addEffect(s, 'productivity', -0.15, 2);
          addEffect(s, 'leads', 0.4, 12);
          s.brand = c100(s.brand + 6);
        },
      },
      { tone: 'neutral', apply: () => {} },
    ],
  },
];
