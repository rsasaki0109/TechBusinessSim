// Bilingual strings: key -> [English, 日本語]
// Params in {braces}. Money/percent params are formatted by fmtParam().

const S = {
  // ---------- App / start ----------
  'app.title': ['TechBusinessSim', 'TechBusinessSim'],
  'app.tagline': [
    'A hands-on business simulator for engineers — learn entrepreneurship, management, finance, marketing and strategy by experimenting.',
    'エンジニアのための体験型ビジネスシミュレーター。起業・マネジメント・財務・マーケティング・戦略を「実験」しながら学ぼう。',
  ],
  'start.choose': ['Choose a scenario', 'シナリオを選択'],
  'start.seed': ['Random seed (same seed = same world, great for experiments)', '乱数シード（同じシード＝同じ世界。比較実験に便利）'],
  'start.begin': ['Start company', '会社を設立する'],
  'start.continue': ['Continue saved game', 'セーブデータから再開'],
  'start.howto': ['How it works', '遊び方'],
  'start.how1': ['Each turn is one month. Set price, marketing, engineering focus, salaries and hire your team.', '1ターン＝1ヶ月。価格・広告費・開発方針・給与水準を決め、チームを採用します。'],
  'start.how2': ['Press “Forecast” to see where your current strategy leads in 12 months — before committing.', '「予測」で現在の戦略を続けた場合の12ヶ月後を事前に確認できます。'],
  'start.how3': ['Run the month. Read the P&L and the Advisor, who explains what happened and why.', '月を進めたら損益計算書とアドバイザーを確認。何が起きたか・なぜかを解説します。'],
  'start.how4': ['Made a bad call? Undo and try a different decision — the world is deterministic, so you can run real A/B experiments.', '失敗したら「元に戻す」で別の判断を試せます。世界は決定論的なので、本物のA/B実験ができます。'],
  'start.how5': ['Every metric and event links to the Glossary, which explains the concept and the formula.', '各指標やイベントは用語集にリンクしており、概念と計算式を学べます。'],

  'scenario.saas.name': ['B2B SaaS startup', 'B2B SaaS スタートアップ'],
  'scenario.saas.desc': [
    'A DevOps tool for companies. High price, low churn, sales matter. Venture-funded.',
    '企業向けDevOpsツール。高単価・低解約率で営業が重要。VC資金調達あり。',
  ],
  'scenario.saas.goal': ['Reach $5M ARR within 60 months.', '60ヶ月以内にARR 500万ドルを達成。'],
  'scenario.consumer.name': ['Consumer subscription app', '消費者向けサブスクアプリ'],
  'scenario.consumer.desc': [
    'A mobile habit-tracking app. Cheap, high churn, huge market, virality and marketing are everything.',
    '習慣化モバイルアプリ。低単価・高解約率・巨大市場。バイラルと広告がすべて。',
  ],
  'scenario.consumer.goal': ['Reach 100,000 paying users within 48 months.', '48ヶ月以内に有料ユーザー10万人を達成。'],
  'scenario.bootstrap.name': ['Bootstrapped indie dev tool', '自己資金のインディー開発ツール'],
  'scenario.bootstrap.desc': [
    'You alone, $25k in savings, no investors. Every dollar must come from customers.',
    'あなた一人、貯金2.5万ドル、投資家なし。すべての資金は顧客から得る必要があります。',
  ],
  'scenario.bootstrap.goal': ['Reach $30k MRR while profitable within 48 months.', '48ヶ月以内に黒字でMRR 3万ドルを達成。'],
  'scenario.months': ['{n} months', '{n}ヶ月'],
  'scenario.startCash': ['Starting cash', '初期資金'],

  // ---------- Header / actions ----------
  'hdr.month': ['Month {n} / {max}', '{n}ヶ月目 / {max}'],
  'act.next': ['Run next month ▶', '次の月へ ▶'],
  'act.forecast': ['Forecast 12 months', '12ヶ月予測'],
  'act.clearForecast': ['Hide forecast', '予測を隠す'],
  'act.undo': ['↶ Undo month', '↶ 1ヶ月戻す'],
  'act.new': ['New game', '新しいゲーム'],
  'act.glossary': ['📖 Glossary', '📖 用語集'],
  'act.close': ['Close', '閉じる'],
  'act.lang': ['日本語', 'English'],
  'act.continue': ['Keep playing', 'プレイを続ける'],
  'act.restart': ['Start over', '最初からやり直す'],
  'act.undoBankrupt': ['Undo last month', '1ヶ月前に戻る'],

  // ---------- KPIs ----------
  'kpi.cash': ['Cash', '現金'],
  'kpi.mrr': ['MRR', 'MRR（月次収益）'],
  'kpi.arr': ['ARR', 'ARR'],
  'kpi.users': ['Customers', '顧客数'],
  'kpi.profit': ['Monthly profit', '月次利益'],
  'kpi.runway': ['Runway', 'ランウェイ'],
  'kpi.runwayInf': ['∞ (profitable)', '∞（黒字）'],
  'kpi.months': ['{n} mo', '{n}ヶ月'],
  'kpi.valuation': ['Valuation', '企業価値'],
  'kpi.stake': ['Your stake', 'あなたの持分'],
  'kpi.quality': ['Product quality', 'プロダクト品質'],
  'kpi.techDebt': ['Tech debt', '技術的負債'],
  'kpi.morale': ['Team morale', 'チーム士気'],
  'kpi.brand': ['Brand awareness', 'ブランド認知'],
  'kpi.headcount': ['Headcount', '人数'],
  'kpi.ltvCac': ['LTV : CAC', 'LTV : CAC'],
  'kpi.churn': ['Monthly churn', '月次解約率'],
  'kpi.vsLast': ['vs last month', '前月比'],

  // ---------- Decisions ----------
  'dec.title': ['Decisions', '意思決定'],
  'dec.product': ['Product & pricing', 'プロダクトと価格'],
  'dec.price': ['Price / customer / month', '価格（顧客1人・月額）'],
  'dec.priceHint': ['Customers perceive the product as worth ≈ {value}. Price ratio {ratio}.', '顧客が感じる価値 ≈ {value}。価格比 {ratio}。'],
  'dec.marketing': ['Marketing budget / month', '月間広告費'],
  'dec.marketingHint': ['Paid ads have diminishing returns — doubling spend does not double leads.', '広告には収穫逓減があります。予算を2倍にしてもリードは2倍になりません。'],
  'dec.focus': ['Engineering: features ⟷ debt paydown', '開発配分：新機能 ⟷ 負債返済'],
  'dec.focusHint': ['{f}% new features / {d}% refactoring & reliability', '新機能 {f}% ／ リファクタリング・信頼性 {d}%'],
  'dec.salary': ['Salary level vs market', '給与水準（市場比）'],
  'dec.salaryHint': ['Higher pay raises morale and retention but burns cash.', '高い給与は士気と定着率を上げますが、現金を消費します。'],
  'dec.team': ['Team', 'チーム'],
  'dec.founder': ['You (founder): codes, sells and does support. No salary.', 'あなた（創業者）：開発・営業・サポートを兼任。給与なし。'],
  'dec.payroll': ['Payroll: {amount}/mo', '人件費：{amount}/月'],
  'dec.hireCost': ['Hire: one-time recruiting fee {fee}, salary {salary}/mo. Layoff: severance 1 month + morale hit.', '採用：採用費 {fee}（一時）、給与 {salary}/月。解雇：退職金1ヶ月分＋士気低下。'],
  'role.eng': ['Engineers', 'エンジニア'],
  'role.sales': ['Sales', '営業'],
  'role.marketing': ['Marketers', 'マーケター'],
  'role.support': ['Support', 'サポート'],
  'role.eng.desc': ['Build features & pay down debt', '機能開発と負債返済'],
  'role.sales.desc': ['Generate & close leads', 'リード獲得と成約'],
  'role.marketing.desc': ['Content, brand, ad efficiency', 'コンテンツ・ブランド・広告効率'],
  'role.support.desc': ['Keep customers happy (lower churn)', '顧客満足（解約率低下）'],
  'role.support.load': ['Support load: {users} customers / capacity {cap}', 'サポート負荷：顧客 {users} ／ 対応能力 {cap}'],
  'dec.finance': ['Financing', '資金調達'],
  'dec.raise': ['Raise {round}', '{round} を調達'],
  'dec.raiseDesc': ['Sell {dilution} of the company at a {pre} pre-money valuation → {amount}.', '企業価値 {pre}（プレマネー）で株式 {dilution} を売却 → {amount}。'],
  'dec.dilution': ['Dilution', '希薄化率'],
  'dec.odds': ['Estimated chance investors say yes: {odds}', '投資家が承諾する推定確率：{odds}'],
  'dec.cooldown': ['Fundraising again possible in {n} month(s).', 'あと {n} ヶ月で再び資金調達できます。'],
  'dec.pitch': ['Pitch investors', '投資家にピッチ'],
  'dec.noRaise': ['No investors in this scenario — you are bootstrapping.', 'このシナリオに投資家はいません。自己資金経営です。'],
  'dec.loan': ['Revenue-based loan', '売上連動型ローン'],
  'dec.loanDesc': ['Borrow up to 6× MRR. 1%/month interest, repaid over 24 months. No dilution.', 'MRRの6倍まで借入可。月利1%、24ヶ月返済。株式の希薄化なし。'],
  'dec.loanBtn': ['Borrow {amount}', '{amount} を借りる'],
  'dec.loanNone': ['Not enough revenue to borrow yet.', 'まだ借入に必要な売上がありません。'],
  'dec.capTable': ['Cap table', '資本政策（株主構成）'],
  'dec.you': ['You', 'あなた'],

  'round.preseed': ['Pre-seed', 'プレシード'],
  'round.seed': ['Seed', 'シード'],
  'round.seriesA': ['Series A', 'シリーズA'],
  'round.seriesB': ['Series B', 'シリーズB'],
  'round.seriesC': ['Series C', 'シリーズC'],
  'round.seriesD': ['Series D', 'シリーズD'],
  'round.accelerator': ['Accelerator', 'アクセラレーター'],

  // ---------- Charts ----------
  'chart.money': ['Money', 'お金'],
  'chart.customers': ['Customers', '顧客'],
  'chart.health': ['Product & team', 'プロダクトとチーム'],
  'chart.unit': ['Unit economics', 'ユニットエコノミクス'],
  'chart.forecastNote': ['Dashed = forecast if you keep current settings (no random events).', '破線＝現在の設定を続けた場合の予測（ランダムイベントなし）。'],
  'chart.month': ['Month', '月'],
  'chart.table': ['Show table', '表で見る'],
  'chart.hideTable': ['Hide table', '表を隠す'],
  's.cash': ['Cash', '現金'],
  's.mrr': ['MRR', 'MRR'],
  's.costs': ['Costs', 'コスト'],
  's.users': ['Customers', '顧客数'],
  's.newUsers': ['New', '新規'],
  's.churned': ['Churned', '解約'],
  's.quality': ['Quality', '品質'],
  's.techDebt': ['Tech debt', '技術的負債'],
  's.morale': ['Morale', '士気'],
  's.brand': ['Brand', 'ブランド'],
  's.ltv': ['LTV', 'LTV'],
  's.cac': ['CAC', 'CAC'],

  // ---------- Report ----------
  'rep.title': ['Last month’s P&L', '先月の損益計算書'],
  'rep.none': ['Run your first month to see the P&L.', '最初の月を進めると損益計算書が表示されます。'],
  'rep.revenue': ['Revenue', '売上'],
  'rep.payroll': ['Payroll', '人件費'],
  'rep.infra': ['Cloud infrastructure', 'クラウドインフラ'],
  'rep.overhead': ['Office, tools, overhead', 'オフィス・ツール・諸経費'],
  'rep.marketing': ['Marketing', '広告宣伝費'],
  'rep.oneTime': ['One-time (hiring, legal, …)', '一時費用（採用・法務等）'],
  'rep.loanCost': ['Loan repayment + interest', 'ローン返済＋利息'],
  'rep.profit': ['Net profit / loss', '純利益／損失'],
  'rep.funnel': ['Funnel: {leads} leads → {newUsers} new customers; {churned} churned.', 'ファネル：リード {leads} → 新規顧客 {newUsers}、解約 {churned}。'],
  'rep.grossMargin': ['Gross margin', '粗利率'],

  // ---------- Advisor ----------
  'adv.title': ['Advisor', 'アドバイザー'],
  'adv.empty': ['Make your decisions and run the first month. I will comment on what happens.', '意思決定をして最初の月を進めてください。結果を解説します。'],
  'adv.learn': ['Learn →', '学ぶ →'],
  'adv.runwayCritical': ['Only {n} months of runway left. Cut costs, raise money or reach profitability now.', 'ランウェイ残り {n} ヶ月。今すぐコスト削減・資金調達・黒字化を。'],
  'adv.runwayLow': ['Runway is {n} months. Fundraising takes time — start before you are desperate.', 'ランウェイ {n} ヶ月。資金調達は時間がかかるので、追い詰められる前に始めましょう。'],
  'adv.profitable': ['You are profitable — “default alive”. You control your own destiny.', '黒字です（Default Alive）。会社の運命を自分で決められます。'],
  'adv.ltvCacBad': ['LTV:CAC is {r}. Each customer costs more to acquire than they will ever pay you.', 'LTV:CACが {r}。顧客獲得コストが顧客生涯価値を上回っています。'],
  'adv.ltvCacWarn': ['LTV:CAC is {r}. Healthy SaaS aims for ≥ 3.', 'LTV:CACが {r}。健全なSaaSは3以上が目安です。'],
  'adv.ltvCacGood': ['LTV:CAC is {r} — efficient growth. You could afford to spend more on acquisition.', 'LTV:CACが {r}。効率的な成長です。獲得投資を増やす余地があります。'],
  'adv.payback': ['CAC payback is {n} months — cash comes back slowly.', 'CAC回収期間が {n} ヶ月。投資回収に時間がかかっています。'],
  'adv.churnHigh': ['Churn is {c}/month — you are filling a leaky bucket. Check price, quality and support.', '月次解約率 {c}。穴の空いたバケツです。価格・品質・サポートを見直しましょう。'],
  'adv.underpriced': ['Price is far below perceived value ({ratio}). You may be leaving money on the table.', '価格が知覚価値を大きく下回っています（{ratio}）。収益を取りこぼしているかも。'],
  'adv.overpriced': ['Price is above perceived value ({ratio}). Conversions drop and churn rises.', '価格が知覚価値を上回っています（{ratio}）。成約率が下がり解約率が上がります。'],
  'adv.supportOverload': ['Support is overloaded ({load}). Unhappy customers churn.', 'サポートが過負荷（{load}）。不満を持った顧客が解約します。'],
  'adv.debtHigh': ['Tech debt is {d}. Engineers slow down and outages become likely.', '技術的負債が {d}。開発速度が落ち、障害が起きやすくなります。'],
  'adv.outage': ['An outage hit customers this month. Reliability work is product work.', '今月は障害が発生しました。信頼性への投資もプロダクト開発です。'],
  'adv.moraleLow': ['Morale is {m}. People will start quitting. Look at pay, workload and debt.', '士気が {m}。退職者が出始めます。給与・業務量・負債を見直しましょう。'],
  'adv.grossMargin': ['Gross margin is only {g}. Infra costs per customer are eating revenue.', '粗利率がわずか {g}。顧客あたりのインフラコストが売上を圧迫しています。'],
  'adv.burnMultipleBad': ['Burn multiple is {b}: you burn {b} dollars for each dollar of new ARR.', 'バーンマルチプルが {b}：新規ARR 1ドルあたり {b} ドルを消費しています。'],
  'adv.burnMultipleGood': ['Burn multiple is {b} — very capital-efficient growth.', 'バーンマルチプルが {b}。非常に資本効率の良い成長です。'],
  'adv.ruleOf40': ['Rule of 40 score: {s}. (Growth % + profit margin %)', 'Rule of 40 スコア：{s}（成長率％＋利益率％）'],
  'adv.brooks': ['With {n} engineers, communication overhead is real. Adding people adds less each time.', 'エンジニア {n} 人。コミュニケーションコストが増え、増員の効果は逓減します。'],
  'adv.saturation': ['You have {p} of the addressable market. Growth will slow as it saturates.', '獲得可能市場の {p} を獲得済み。飽和に近づくと成長は鈍化します。'],
  'adv.noLeads': ['Very few leads ({n}). Without marketing, sales or brand, nobody finds you.', 'リードがほとんどありません（{n}）。マーケティング・営業・ブランドなしでは誰にも見つけてもらえません。'],
  'adv.lowQuality': ['Quality is {q}. Customers don’t yet love the product — focus on product-market fit.', '品質が {q}。まだ顧客に愛されていません。PMF（プロダクトマーケットフィット）に集中しましょう。'],
  'adv.growthGood': ['MRR is growing {g}/month. Investors love this.', 'MRRが月 {g} で成長中。投資家が好む数字です。'],

  // ---------- Log ----------
  'log.title': ['Company log', '会社の記録'],
  'log.month': ['M{n}', '{n}月目'],
  'log.layoff': ['Laid off {n} {role}. Morale dropped.', '{role} を {n} 人解雇。士気が低下。'],
  'log.quit': ['{n} {role} quit due to low morale.', '士気低下により {role} が {n} 人退職。'],
  'log.raised': ['Closed {round}: {amount} at {pre} pre-money ({dilution} dilution).', '{round} 完了：プレマネー {pre} で {amount} 調達（希薄化 {dilution}）。'],
  'log.raiseFailed': ['{round} pitch failed — investors passed (odds were {odds}). Try again in 3 months.', '{round} のピッチ失敗。投資家に見送られました（確率 {odds}）。3ヶ月後に再挑戦可能。'],
  'log.loan': ['Took a loan of {amount}.', '{amount} を借入。'],
  'log.outage': ['Major outage! (tech debt {debt}) Customers churned and brand suffered.', '大規模障害発生！（技術的負債 {debt}）顧客が解約し、ブランドが毀損。'],
  'log.bankrupt': ['Out of cash. The company is bankrupt.', '資金が尽き、会社は倒産しました。'],
  'log.goal': ['🎉 Goal reached!', '🎉 目標達成！'],
  'log.coverupFound': ['The breach was discovered by journalists. Trust collapsed.', '情報漏洩が記者に暴かれ、信頼が崩壊しました。'],
  'log.fined': ['Regulators fined you for non-compliance.', 'コンプライアンス違反で規制当局から罰金を科されました。'],
  'log.start': ['Company founded. Good luck!', '会社を設立しました。健闘を祈ります！'],

  // ---------- End screens ----------
  'end.bankrupt.title': ['Bankrupt 💸', '倒産 💸'],
  'end.bankrupt.body': [
    'You ran out of cash in month {n}. Most startups die this way — not from competition, but from running out of runway. Undo and try a different strategy, or start over.',
    '{n}ヶ月目に資金が尽きました。多くのスタートアップは競合ではなく、ランウェイ切れで倒れます。前の月に戻って別の戦略を試すか、最初からやり直しましょう。',
  ],
  'end.won.title': ['Goal reached! 🎉', '目標達成！🎉'],
  'end.won.body': ['You hit the goal in month {n}. Your stake is worth {stake}.', '{n}ヶ月目に目標を達成しました。あなたの持分の価値は {stake} です。'],
  'end.ended.title': ['Time is up ⏱', 'タイムアップ ⏱'],
  'end.ended.body': ['The simulation period is over. Your stake is worth {stake}. Goal reached: {goal}.', 'シミュレーション期間が終了しました。持分価値は {stake}。目標達成：{goal}。'],
  'end.yes': ['yes', 'はい'],
  'end.no': ['no', 'いいえ'],
  'end.stats': ['Final: MRR {mrr} · Customers {users} · Valuation {val} · Ownership {share}', '最終結果：MRR {mrr} ・顧客数 {users} ・企業価値 {val} ・持分 {share}'],

  // ---------- Events ----------
  'event.label': ['Decision needed', '意思決定が必要です'],
  'event.enterpriseDeal.title': ['A big customer wants a custom feature', '大口顧客がカスタム機能を要求'],
  'event.enterpriseDeal.body': [
    'An enterprise prospect offers a large upfront payment if you build a one-off feature only they need. It is quick money, but bespoke code tends to rot.',
    '大企業の見込み客が、自社専用の機能を作れば大きな前払いをすると提案。手早く現金が入りますが、特注コードは腐りやすいものです。',
  ],
  'event.enterpriseDeal.choice0': ['Take the deal (cash now, more tech debt)', '受ける（今すぐ現金、技術的負債増）'],
  'event.enterpriseDeal.choice1': ['Decline and stay focused', '断ってフォーカスを保つ'],
  'event.enterpriseDeal.choice0.result': ['You took the custom deal. Cash in, debt up.', 'カスタム案件を受注。現金増、負債増。'],
  'event.enterpriseDeal.choice1.result': ['You declined. The team appreciates the focus.', '辞退しました。チームはフォーカスを評価。'],

  'event.competitorLaunch.title': ['A well-funded competitor launches', '資金豊富な競合が参入'],
  'event.competitorLaunch.body': [
    'A competitor just raised a big round and launched a similar product with lots of noise. How do you respond?',
    '競合が大型調達を発表し、類似製品を大々的にローンチ。どう対応しますか？',
  ],
  'event.competitorLaunch.choice0': ['Cut price by 20%', '価格を20%下げる'],
  'event.competitorLaunch.choice1': ['Out-build them: shift focus to features', '開発で勝つ：新機能に注力'],
  'event.competitorLaunch.choice2': ['Ignore it', '無視する'],
  'event.competitorLaunch.choice0.result': ['You cut prices. Watch your margins and LTV.', '値下げしました。利益率とLTVに注意。'],
  'event.competitorLaunch.choice1.result': ['You doubled down on product differentiation.', 'プロダクトの差別化に注力しました。'],
  'event.competitorLaunch.choice2.result': ['You ignored them. Some customers got curious and left.', '無視した結果、一部の顧客が流出しました。'],

  'event.viralPost.title': ['You hit the front page!', 'ニュースサイトのトップに掲載！'],
  'event.viralPost.body': [
    'A blog post about your product is trending on a big tech news site. A flood of traffic is coming.',
    'あなたのプロダクトの記事が大手テックニュースで話題に。大量のトラフィックが押し寄せます。',
  ],
  'event.viralPost.choice0': ['Spend $5k to scale servers and onboard properly', '5,000ドルでサーバー増強とオンボーディング整備'],
  'event.viralPost.choice1': ['Ride it as-is', 'そのまま乗り切る'],
  'event.viralPost.choice0.result': ['Smooth launch. Lots of new leads and a brand boost.', 'スムーズに対応。多くのリードとブランド向上を獲得。'],
  'event.viralPost.choice1.result': ['Servers creaked, but many people signed up.', 'サーバーは悲鳴を上げましたが、多くの登録がありました。'],

  'event.poached.title': ['Big Tech is poaching your best engineer', '大手テック企業がエースを引き抜き'],
  'event.poached.body': [
    'Your strongest engineer has an offer with a much higher salary. Losing them hurts velocity and the team’s knowledge.',
    '最も優秀なエンジニアが高額オファーを受けました。失えば開発速度とチームの知識が損なわれます。',
  ],
  'event.poached.choice0': ['Counter-offer ($25k retention bonus)', 'カウンターオファー（引き留めボーナス2.5万ドル）'],
  'event.poached.choice1': ['Let them go', '送り出す'],
  'event.poached.choice0.result': ['They stayed. Others noticed the special deal, though.', '残ってくれました。ただ他のメンバーは特別待遇に気付いています。'],
  'event.poached.choice1.result': ['They left. Knowledge walked out the door.', '退職しました。知識も一緒に去りました。'],

  'event.rewrite.title': ['“Let’s rewrite it from scratch!”', '「ゼロから書き直そう！」'],
  'event.rewrite.body': [
    'Tech debt is painful. An engineer proposes a full rewrite in a shiny new language. Others suggest incremental refactoring.',
    '技術的負債がつらい状況。あるエンジニアが新しい言語での全面書き直しを提案。他のメンバーは段階的リファクタリングを推します。',
  ],
  'event.rewrite.choice0': ['Full rewrite (big debt reduction, months of slowdown)', '全面書き直し（負債大幅減、数ヶ月の停滞）'],
  'event.rewrite.choice1': ['Incremental refactor', '段階的リファクタリング'],
  'event.rewrite.choice2': ['No time, keep shipping', '時間がない、出荷を続ける'],
  'event.rewrite.choice0.result': ['The rewrite began. Features froze and some regressions slipped in.', '書き直し開始。機能開発が止まり、いくつかの退行も発生。'],
  'event.rewrite.choice1.result': ['Steady refactoring improved the codebase.', '着実なリファクタリングでコードベースが改善。'],
  'event.rewrite.choice2.result': ['The team is frustrated by the mess.', 'チームは混乱したコードに不満を募らせています。'],

  'event.breach.title': ['Security breach', 'セキュリティインシデント'],
  'event.breach.body': [
    'An attacker exploited an old, unpatched endpoint. Some customer data may have been exposed.',
    '攻撃者が古い未修正のエンドポイントを悪用。顧客データの一部が漏洩した可能性があります。',
  ],
  'event.breach.choice0': ['Disclose transparently, fix and pay for audits', '誠実に公表し、修正と監査を実施'],
  'event.breach.choice1': ['Keep quiet and hope nobody notices', '黙って誰も気づかないことを祈る'],
  'event.breach.choice0.result': ['You disclosed. Painful, but customers respected the honesty.', '公表しました。痛手ですが、顧客は誠実さを評価しました。'],
  'event.breach.choice1.result': ['You kept quiet…', '黙っていることにしました…'],

  'event.accelerator.title': ['Accelerator offer', 'アクセラレーターからのオファー'],
  'event.accelerator.body': [
    'A top accelerator offers $125k for 7% of your company, plus mentorship and a demo day.',
    '有名アクセラレーターが、7%の株式と引き換えに12.5万ドルとメンタリング・デモデーを提供すると提案。',
  ],
  'event.accelerator.choice0': ['Accept ($125k for 7%)', '受け入れる（7%で12.5万ドル）'],
  'event.accelerator.choice1': ['Decline, keep the equity', '断って株式を守る'],
  'event.accelerator.choice0.result': ['You joined the accelerator. Cash and credibility up.', 'アクセラレーターに参加。資金と信用が向上。'],
  'event.accelerator.choice1.result': ['You kept 100% of your equity — for now.', '今のところ株式を100%保持しています。'],

  'event.recession.title': ['Economic downturn', '景気後退'],
  'event.recession.body': [
    'A recession hits. Customers cut budgets, deals take longer, and investors get cautious for the next 6 months.',
    '景気後退が到来。今後6ヶ月、顧客は予算を削り、商談は長引き、投資家は慎重になります。',
  ],
  'event.recession.choice0': ['Cut marketing in half to extend runway', '広告費を半減しランウェイを延ばす'],
  'event.recession.choice1': ['Stay the course', '方針を維持する'],
  'event.recession.choice0.result': ['You tightened the belt.', '支出を引き締めました。'],
  'event.recession.choice1.result': ['You kept investing through the downturn.', '不況下でも投資を継続しました。'],

  'event.burnout.title': ['The team is burning out', 'チームが燃え尽きかけている'],
  'event.burnout.body': [
    'People are working late every night. Mistakes are creeping in and someone cried in a standup.',
    'メンバーは毎晩遅くまで働いています。ミスが増え、朝会で泣き出す人もいました。',
  ],
  'event.burnout.choice0': ['Mandatory week off for everyone', '全員に1週間の強制休暇'],
  'event.burnout.choice1': ['Push through the deadline', '締め切りまで押し切る'],
  'event.burnout.choice0.result': ['The team came back refreshed.', 'チームはリフレッシュして戻ってきました。'],
  'event.burnout.choice1.result': ['You shipped, but people are exhausted.', '出荷はできましたが、メンバーは疲弊しています。'],

  'event.priceComplaint.title': ['Customers are complaining about price', '顧客から価格への不満'],
  'event.priceComplaint.body': [
    'Churn is high and exit surveys say “too expensive for what it does”.',
    '解約率が高く、解約アンケートでは「機能の割に高すぎる」との声。',
  ],
  'event.priceComplaint.choice0': ['Lower the price by 15%', '価格を15%下げる'],
  'event.priceComplaint.choice1': ['Hold the price, improve the product instead', '価格を維持し、プロダクト改善で応える'],
  'event.priceComplaint.choice0.result': ['You lowered the price.', '値下げしました。'],
  'event.priceComplaint.choice1.result': ['You held the price. A few more customers left.', '価格を維持。さらに数人の顧客が離れました。'],

  'event.openSource.title': ['An open-source clone appears', 'オープンソースのクローンが登場'],
  'event.openSource.body': [
    'A popular open-source project now does 70% of what you do, for free.',
    '人気のオープンソースプロジェクトが、あなたの製品の70%を無料で実現しています。',
  ],
  'event.openSource.choice0': ['Go open-core: open-source your core, charge for the rest', 'オープンコア化：コアを公開し、他を有料に'],
  'event.openSource.choice1': ['Compete on enterprise features (hire contractors)', 'エンタープライズ機能で勝負（外注を活用）'],
  'event.openSource.choice0.result': ['Open-core boosted adoption and goodwill.', 'オープンコア化で普及と好感度が向上。'],
  'event.openSource.choice1.result': ['You built features the clone lacks.', 'クローンにない機能を開発しました。'],

  'event.appStoreFeature.title': ['Featured in the App Store!', 'App Storeで特集されました！'],
  'event.appStoreFeature.body': [
    'Your app is featured on the front page this month. Expect a huge spike in installs.',
    '今月、アプリがトップページで特集されます。インストール数の急増が見込まれます。',
  ],
  'event.appStoreFeature.choice0': ['Pre-scale infrastructure ($8k)', 'インフラを事前増強（8,000ドル）'],
  'event.appStoreFeature.choice1': ['Hope the servers hold', 'サーバーが耐えることを祈る'],
  'event.appStoreFeature.choice0.result': ['Smooth sailing — a wave of new users.', '順調に対応し、新規ユーザーが大量流入。'],
  'event.appStoreFeature.choice1.result': ['The app crashed under load. Many first impressions were bad.', '負荷でアプリがクラッシュ。多くの第一印象が悪化。'],

  'event.starCandidate.title': ['A star engineer wants to join', 'スターエンジニアが入社を希望'],
  'event.starCandidate.body': [
    'A brilliant engineer wants to join for a normal salary plus 1% equity. They would boost the whole team.',
    '優秀なエンジニアが、通常の給与＋株式1%で入社を希望。チーム全体を底上げしてくれそうです。',
  ],
  'event.starCandidate.choice0': ['Hire with 1% equity', '株式1%で採用'],
  'event.starCandidate.choice1': ['Pass', '見送る'],
  'event.starCandidate.choice0.result': ['They joined and raised the bar for everyone.', '入社し、チーム全体の水準を引き上げました。'],
  'event.starCandidate.choice1.result': ['You passed on the candidate.', '採用を見送りました。'],

  'event.partnership.title': ['Platform partnership offer', 'プラットフォーム提携の提案'],
  'event.partnership.body': [
    'A big platform offers to list you in their marketplace. It needs two months of integration work.',
    '大手プラットフォームがマーケットプレイスへの掲載を提案。統合作業に2ヶ月かかります。',
  ],
  'event.partnership.choice0': ['Build the integration', '統合を開発する'],
  'event.partnership.choice1': ['Not now', '今はやめておく'],
  'event.partnership.choice0.result': ['The integration opened a new acquisition channel.', '統合により新たな顧客獲得チャネルが開けました。'],
  'event.partnership.choice1.result': ['You stayed focused on your own roadmap.', '自社のロードマップに集中しました。'],

  'event.compliance.title': ['Compliance requirements', 'コンプライアンス要件'],
  'event.compliance.body': [
    'Larger customers ask about data-protection compliance and security certification. It costs money and engineering time.',
    '大口顧客がデータ保護規制への準拠やセキュリティ認証について質問してきます。費用と開発時間がかかります。',
  ],
  'event.compliance.choice0': ['Get compliant ($20k + engineering time)', '準拠する（2万ドル＋開発時間）'],
  'event.compliance.choice1': ['Skip it for now', '今は見送る'],
  'event.compliance.choice0.result': ['You are compliant — enterprise deals got easier.', '準拠完了。大企業との商談が進めやすくなりました。'],
  'event.compliance.choice1.result': ['You skipped compliance.', 'コンプライアンス対応を見送りました。'],

  // ---------- Physical AI scenario ----------
  'scenario.physicalai.name': ['Physical AI robotics startup', 'フィジカルAI ロボティクス・スタートアップ'],
  'scenario.physicalai.desc': [
    'AI-powered warehouse picking robots, rented as a service (RaaS). Every new site needs $90k of robots upfront. Autonomy improves with fleet data; until then, remote operators cover the gaps.',
    'AI搭載の倉庫ピッキングロボットをサービスとして提供（RaaS）。新規拠点ごとに9万ドルのロボットを先行投資。自律性はフリートのデータで向上し、それまでは遠隔オペレーターが穴を埋めます。',
  ],
  'scenario.physicalai.goal': ['Reach $30M ARR within 72 months.', '72ヶ月以内にARR 3,000万ドルを達成。'],
  'kpi.quality@physicalai': ['Autonomy level', '自律レベル'],
  's.quality@physicalai': ['Autonomy', '自律レベル'],
  'kpi.users@physicalai': ['Customer sites', '導入拠点数'],
  's.users@physicalai': ['Sites', '拠点数'],
  'chart.customers@physicalai': ['Sites', '拠点'],
  'dec.price@physicalai': ['RaaS fee / site / month', 'RaaS料金（1拠点・月額）'],
  'role.eng@physicalai': ['Robotics engineers', 'ロボティクスエンジニア'],
  'role.eng.desc@physicalai': ['ML, controls, perception; build autonomy', 'ML・制御・認識。自律性を開発'],
  'role.support@physicalai': ['Field engineers', 'フィールドエンジニア'],
  'role.support.desc@physicalai': ['Install & maintain robots on site (~6 sites each)', 'ロボットの設置・保守（1人約6拠点）'],
  'role.support.load@physicalai': ['Field load: {users} sites / capacity {cap}', '現場負荷：拠点 {users} ／ 対応能力 {cap}'],
  'rep.infra@physicalai': ['Teleoperation, maintenance & GPUs', '遠隔操作・保守・GPU'],
  'adv.supportOverload@physicalai': ['Not enough field engineers ({load} sites/capacity). Robots wait for repairs and customers churn.', 'フィールドエンジニアが不足（拠点/対応能力 {load}）。ロボットが修理待ちになり、顧客が解約します。'],
  'adv.grossMargin@physicalai': ['Gross margin is only {g}. Teleoperation and maintenance are eating revenue — raise autonomy or the fee.', '粗利率がわずか {g}。遠隔操作と保守が売上を圧迫しています。自律性か料金を上げましょう。'],
  'rep.hardware': ['Robot hardware for new sites (capex)', '新規拠点のロボット機体（設備投資）'],
  'log.outage@physicalai': ['Safety incident: a robot collided with a rack (debt {debt}). Customers paused fleets.', '安全事故：ロボットが棚に衝突（負債 {debt}）。顧客がフリートを一時停止。'],
  'adv.outage@physicalai': ['A safety incident happened. In the physical world, reliability is a license to operate.', '安全事故が発生しました。物理世界では、信頼性は事業を続けるための免許です。'],
  'adv.lowQuality@physicalai': ['Autonomy is {q}. Remote operators are doing much of the work — that is expensive.', '自律レベルが {q}。作業の多くを遠隔オペレーターが担っており、高コストです。'],
  'adv.hwPayback': ['Each new site needs {hw} of robots and earns {gp}/mo after operating costs: {n}-month hardware payback.', '新規拠点ごとに {hw} のロボットが必要で、運用費控除後の粗利は月 {gp}。機体の回収期間は {n} ヶ月です。'],
  'adv.hwPaybackNever': ['Each site costs more to operate than it pays ({gp}/mo). Raise the fee or improve autonomy before deploying more robots.', '拠点の運用費が料金を上回っています（月 {gp}）。ロボットを増やす前に、料金を上げるか自律性を高めましょう。'],
  'adv.capexCrunch': ['Robot hardware consumed {amount} last month. Fast growth in hardware businesses eats cash.', '先月はロボット機体に {amount} を投じました。ハードウェア事業の急成長は現金を食い尽くします。'],
  'round.strategic': ['Strategic (humanoid)', '戦略投資（ヒューマノイド）'],
  'log.safetyRepeat': ['A second, worse incident occurred. Regulators fined you and customers pulled fleets.', 'さらに深刻な二度目の事故が発生。規制当局から罰金を科され、顧客がフリートを撤去しました。'],
  'log.redesign': ['Engineers started redesigning around commodity parts.', '汎用部品で再設計を開始しました。'],

  'event.safetyIncident.title': ['Near-miss on the warehouse floor', '倉庫で事故寸前のヒヤリハット'],
  'event.safetyIncident.body': [
    'A robot misjudged a forklift and stopped centimeters from a worker. Nobody was hurt, but the customer’s safety officer is asking questions.',
    'ロボットがフォークリフトの動きを誤認し、作業員の数センチ手前で停止。けが人はいませんが、顧客の安全責任者が説明を求めています。',
  ],
  'event.safetyIncident.choice0': ['Pause the fleet, root-cause, publish a safety report', 'フリートを停止し、原因究明と安全レポートを公開'],
  'event.safetyIncident.choice1': ['Ship a quick patch and keep running', '急ぎのパッチを当てて稼働を続ける'],
  'event.safetyIncident.choice0.result': ['You paused and fixed it properly. Customers trust you more.', '停止して根本対策を実施。顧客からの信頼が高まりました。'],
  'event.safetyIncident.choice1.result': ['You kept the robots running…', 'ロボットを稼働させ続けました…'],

  'event.pilotPurgatory.title': ['A giant retailer wants a pilot', '大手小売がPoCを希望'],
  'event.pilotPurgatory.body': [
    'A household-name retailer wants a 6-month paid-by-you pilot in one warehouse “before deciding on a rollout”. Big logo — but pilots often never convert.',
    '誰もが知る小売大手が「全面導入を判断する前に」1倉庫で6ヶ月のPoCを希望。費用はこちら持ち。大きな実績になり得ますが、PoCは本導入に至らないことも多いものです。',
  ],
  'event.pilotPurgatory.choice0': ['Do a big free pilot ($120k)', '大規模な無償PoCを実施（12万ドル）'],
  'event.pilotPurgatory.choice1': ['Offer a small paid pilot with success criteria ($30k)', '成功基準つきの小規模有償PoCを提案（3万ドル）'],
  'event.pilotPurgatory.choice2': ['Decline: we only do real deployments', '断る：本導入のみ対応'],
  'event.pilotPurgatory.choice0.result': ['The pilot is running. The logo helps your pipeline.', 'PoCが始まりました。大手の実績が商談に効いています。'],
  'event.pilotPurgatory.choice1.result': ['They agreed to clear success criteria. Smart.', '明確な成功基準に合意してもらえました。賢明です。'],
  'event.pilotPurgatory.choice2.result': ['They went with a competitor’s pilot.', '競合のPoCが採用されました。'],

  'event.simToReal.title': ['Build a simulation pipeline?', 'シミュレーション基盤を作るか？'],
  'event.simToReal.body': [
    'Your team tests every model change on real robots, which is slow. A photorealistic simulator with domain randomization could speed up iteration — if sim-to-real transfer works.',
    'チームはモデル変更のたびに実機でテストしており、時間がかかっています。ドメインランダム化を用いたフォトリアルなシミュレーターがあれば反復が速くなります（Sim-to-Realがうまくいけば）。',
  ],
  'event.simToReal.choice0': ['Invest $80k in simulation', 'シミュレーションに8万ドル投資'],
  'event.simToReal.choice1': ['Keep testing on real hardware', '実機テストを続ける'],
  'event.simToReal.choice0.result': ['Simulation is live. Iteration got much faster.', 'シミュレーション基盤が稼働。反復が大幅に速くなりました。'],
  'event.simToReal.choice1.result': ['You kept testing on hardware. Slow, but real.', '実機テストを継続。遅いですが確実です。'],

  'event.supplyShock.title': ['Actuator & chip shortage', 'アクチュエーターと半導体の供給不足'],
  'event.supplyShock.body': [
    'Lead times for motors and edge-AI chips jumped to 9 months. Robot costs will spike for the next half year.',
    'モーターとエッジAIチップのリードタイムが9ヶ月に延びました。今後半年、ロボットのコストが急騰します。',
  ],
  'event.supplyShock.choice0': ['Pre-buy inventory now ($250k)', '今すぐ在庫を先行購入（25万ドル）'],
  'event.supplyShock.choice1': ['Pay spot prices as you go', 'その都度スポット価格で調達'],
  'event.supplyShock.choice2': ['Redesign around commodity parts', '汎用部品で再設計する'],
  'event.supplyShock.choice0.result': ['Inventory secured — cash tied up in parts.', '在庫を確保。現金が部品に固定されました。'],
  'event.supplyShock.choice1.result': ['Hardware costs jumped 50%.', '機体コストが50%上昇しました。'],
  'event.supplyShock.choice2.result': ['The redesign slows engineering now but cuts long-term costs.', '再設計で当面は開発が遅れますが、長期的なコストが下がります。'],

  'event.foundationModel.title': ['A robot foundation model is released', 'ロボット基盤モデルが公開'],
  'event.foundationModel.body': [
    'A major lab open-sourced a vision-language-action model trained on millions of robot episodes. Adopting it could jump your autonomy — but it is big, GPU-hungry, and you would need to rebuild your stack around it.',
    '大手研究機関が、数百万エピソードのロボットデータで学習したVLA（Vision-Language-Action）モデルを公開。導入すれば自律性が跳ね上がる可能性がありますが、巨大でGPUを大量に使い、スタックの作り直しが必要です。',
  ],
  'event.foundationModel.choice0': ['Adopt it and fine-tune on your fleet data', '導入して自社フリートのデータでファインチューニング'],
  'event.foundationModel.choice1': ['Stay with your own specialized models', '自社の特化型モデルを使い続ける'],
  'event.foundationModel.choice0.result': ['Autonomy jumped. GPU bills and integration debt rose too.', '自律性が向上。GPU費用と統合の負債も増えました。'],
  'event.foundationModel.choice1.result': ['You kept your focused stack. Some engineers wanted to try it.', '特化型スタックを維持。試したがったエンジニアもいました。'],

  'event.humanoidHype.title': ['“Pivot to humanoids!”', '「ヒューマノイドにピボットしよう！」'],
  'event.humanoidHype.body': [
    'Humanoid robots are the hottest thing in tech. A strategic investor offers $3M for 15% if you pivot your roadmap to a general-purpose humanoid.',
    'ヒューマノイドロボットがテック業界で最も熱い話題に。ロードマップを汎用ヒューマノイドに切り替えるなら、戦略投資家が株式15%で300万ドルを出すと提案。',
  ],
  'event.humanoidHype.choice0': ['Take the money and pivot', '資金を受けてピボットする'],
  'event.humanoidHype.choice1': ['Stay focused on warehouse picking', '倉庫ピッキングに集中し続ける'],
  'event.humanoidHype.choice0.result': ['Cash and buzz — but your product regressed while the team chased a new form factor.', '資金と話題を得ましたが、チームが新しい形態を追う間にプロダクトは後退しました。'],
  'event.humanoidHype.choice1.result': ['You stayed focused on the customer problem you can solve today.', '今日解決できる顧客の課題に集中し続けました。'],

  // ---------- Autonomous driving scenario ----------
  'scenario.autonomous.name': ['Autonomous driving (robotaxi)', '自動運転（ロボタクシー）'],
  'scenario.autonomous.desc': [
    'Run a driverless ride-hailing service. Until autonomy is good enough, a paid safety driver rides in every car. Grow city by city: each new operating area needs higher autonomy and costly mapping.',
    '無人の配車サービスを運営。自律性が十分になるまでは、全車両に有償のセーフティドライバーが同乗します。都市ごとに拡大し、新しい運行エリアにはより高い自律性と高額なマッピング費用が必要です。',
  ],
  'scenario.autonomous.goal': ['Reach $100M ARR within 84 months.', '84ヶ月以内にARR 1億ドルを達成。'],
  'kpi.quality@autonomous': ['Autonomy level', '自律レベル'],
  's.quality@autonomous': ['Autonomy', '自律レベル'],
  'kpi.users@autonomous': ['Monthly riders', '月間利用者数'],
  's.users@autonomous': ['Riders', '利用者'],
  'chart.customers@autonomous': ['Riders', '利用者'],
  'dec.price@autonomous': ['Fare level (avg spend / rider / month)', '運賃水準（利用者1人あたり月間平均支出）'],
  'role.eng@autonomous': ['Autonomy engineers', '自動運転エンジニア'],
  'role.eng.desc@autonomous': ['Perception, planning, simulation, safety', '認識・計画・シミュレーション・安全性'],
  'role.support@autonomous': ['Fleet operations', 'フリート運用'],
  'role.support.desc@autonomous': ['Depots, charging, cleaning, rider support', '車両基地・充電・清掃・利用者サポート'],
  'role.support.load@autonomous': ['Ops load: {users} riders / capacity {cap}', '運用負荷：利用者 {users} ／ 対応能力 {cap}'],
  'rep.infra@autonomous': ['Safety drivers, remote assistance, insurance, compute', 'セーフティドライバー・遠隔支援・保険・計算資源'],
  'rep.hardware@autonomous': ['New vehicles & sensors (capex)', '新規車両とセンサー（設備投資）'],
  'log.outage@autonomous': ['A robotaxi stalled in an intersection and blocked traffic (debt {debt}). It went viral.', 'ロボタクシーが交差点で立ち往生し交通を妨げました（負債 {debt}）。SNSで拡散。'],
  'adv.outage@autonomous': ['A public incident happened. Every robotaxi mistake is on the evening news.', '公の場でインシデントが発生。ロボタクシーのミスはすべてニュースになります。'],
  'adv.lowQuality@autonomous': ['Autonomy is {q}. Remote assistants intervene constantly.', '自律レベルが {q}。遠隔支援が頻繁に介入しています。'],
  'adv.supportOverload@autonomous': ['Fleet operations are overloaded ({load}). Dirty, uncharged cars mean bad rides and churn.', 'フリート運用が過負荷（{load}）。汚れた車や充電切れは体験を損ない、解約につながります。'],
  'adv.grossMargin@autonomous': ['Gross margin is only {g}. Safety drivers and remote assistance are eating fares.', '粗利率がわずか {g}。セーフティドライバーと遠隔支援が運賃を食っています。'],
  'adv.safetyDrivers': ['Autonomy {q} < {need}: a paid safety driver still rides in every car. Reaching {need} cuts per-ride cost sharply.', '自律レベル {q} < {need}：まだ全車両に有償のセーフティドライバーが同乗しています。{need} に到達すると1乗車あたりのコストが大きく下がります。'],
  'adv.expandReady': ['This city is filling up. You can launch in a new city now ({amount}).', 'この都市は飽和しつつあります。新しい都市に進出できます（{amount}）。'],
  'adv.expandBlocked': ['This city is filling up, but the next city needs autonomy {need}.', 'この都市は飽和しつつありますが、次の都市には自律レベル {need} が必要です。'],
  'dec.cities': ['Operating areas', '運行エリア'],
  'dec.citiesNow': ['Cities: {n} · market {riders} riders', '{n} 都市 ・ 市場規模 {riders} 人'],
  'dec.cityLaunch': ['Launch city #{n} ({amount})', '{n} 都市目に進出（{amount}）'],
  'dec.cityNeed': ['Next city needs autonomy {need} (now {q}).', '次の都市には自律レベル {need} が必要（現在 {q}）。'],
  'dec.cityFrozen': ['Regulators froze new permits for {n} more month(s).', '規制当局が新規許可を凍結中（あと {n} ヶ月）。'],
  'dec.cityMax': ['All target cities launched.', '目標の全都市に進出済み。'],
  'dec.driverless': ['Driverless at autonomy ≥ {need}', '自律レベル {need} 以上で無人運行'],
  'log.cityLaunch': ['Launched operations in city #{n}.', '{n} 都市目で運行を開始しました。'],
  'log.permitSuspended': ['Regulators suspended your permit after the cover-up surfaced. New riders frozen, expansion frozen for a year.', '隠蔽が発覚し、規制当局が許可を停止。新規利用者の獲得と都市拡大が1年間凍結されました。'],
  'log.lobbyBackfire': ['Your lobbying campaign leaked and backfired. New permits frozen.', 'ロビー活動が報道され逆効果に。新規許可が凍結されました。'],
  'adv.hwPayback@autonomous': ['Each new rider needs {hw} of vehicle capacity and earns {gp}/mo after operating costs: {n}-month vehicle payback.', '利用者1人の追加ごとに {hw} の車両キャパシティが必要で、運用費控除後の粗利は月 {gp}。車両の回収期間は {n} ヶ月です。'],
  'adv.hwPaybackNever@autonomous': ['Each ride costs more to operate than the fare ({gp}/mo per rider). Raise fares or reach driverless autonomy before scaling the fleet.', '運行コストが運賃を上回っています（利用者1人あたり月 {gp}）。フリート拡大の前に運賃を上げるか、無人運行レベルの自律性に到達しましょう。'],
  'adv.capexCrunch@autonomous': ['New vehicles consumed {amount} last month. Fleet growth eats cash.', '先月は新規車両に {amount} を投じました。フリートの拡大は現金を食い尽くします。'],
  'round.oem': ['Automaker (strategic)', '自動車メーカー（戦略）'],

  'event.avCrash.title': ['A robotaxi was involved in a collision', 'ロボタクシーが衝突事故に関与'],
  'event.avCrash.body': [
    'One of your cars struck a cyclist who ran a red light. Minor injuries. Your logs show the car could have braked earlier. Regulators and journalists are calling.',
    '自社の車両が信号無視の自転車と接触。軽傷です。ログを見ると、車両はもっと早くブレーキをかけられた可能性があります。規制当局と記者から問い合わせが来ています。',
  ],
  'event.avCrash.choice0': ['Ground the fleet, share full logs with regulators, publish a report', 'フリートを運休し、全ログを当局に提出し、報告書を公開'],
  'event.avCrash.choice1': ['Say the cyclist was at fault and keep operating', '自転車側の過失だと主張し運行を継続'],
  'event.avCrash.choice0.result': ['You grounded the fleet and were fully transparent. Painful, but your license to operate survived.', '運休し完全に情報開示しました。痛手ですが、事業許可は守られました。'],
  'event.avCrash.choice1.result': ['You kept operating…', '運行を続けました…'],

  'event.lidarDebate.title': ['LiDAR or cameras only?', 'LiDARかカメラのみか？'],
  'event.lidarDebate.body': [
    'LiDAR is a big part of each vehicle’s cost. Some argue cameras plus massive data are enough. Dropping LiDAR cuts hardware cost permanently, but your current models depend on it.',
    'LiDARは車両コストの大きな割合を占めます。カメラと大量のデータで十分だという主張もあります。LiDARをやめれば機体コストは恒久的に下がりますが、現在のモデルはLiDARに依存しています。',
  ],
  'event.lidarDebate.choice0': ['Go camera-only (−35% vehicle cost, autonomy setback)', 'カメラのみにする（車両コスト−35%、自律性が後退）'],
  'event.lidarDebate.choice1': ['Keep sensor redundancy', 'センサーの冗長性を維持'],
  'event.lidarDebate.choice0.result': ['You removed LiDAR. Cheaper cars, but the team must re-earn the lost autonomy.', 'LiDARを廃止。車両は安くなりましたが、失った自律性を取り戻す必要があります。'],
  'event.lidarDebate.choice1.result': ['You kept LiDAR for redundancy.', '冗長性のためLiDARを維持しました。'],

  'event.hdMaps.title': ['HD maps or map-less driving?', '高精度地図か、地図なし走行か？'],
  'event.hdMaps.body': [
    'Every new city requires expensive centimeter-level HD mapping. Investing in a map-light stack that generalizes would slow development now but halve the cost of launching new cities.',
    '新しい都市ごとに高額なセンチメートル級の高精度地図作成が必要です。汎化する地図依存の少ないスタックに投資すれば、当面は開発が遅れますが、都市進出コストが半分になります。',
  ],
  'event.hdMaps.choice0': ['Invest in map-light generalization', '地図依存の少ない汎化に投資'],
  'event.hdMaps.choice1': ['Keep relying on HD maps', '高精度地図に頼り続ける'],
  'event.hdMaps.choice0.result': ['Expansion will be much cheaper from now on.', '今後の都市進出が大幅に安くなります。'],
  'event.hdMaps.choice1.result': ['You kept the proven HD-map approach.', '実績のある高精度地図方式を維持しました。'],

  'event.cityHearing.title': ['City council hearing on robotaxis', 'ロボタクシーに関する市議会公聴会'],
  'event.cityHearing.body': [
    'A city council is debating new rules for driverless vehicles. You can share safety data openly with the public, or hire lobbyists to push for lighter rules.',
    '市議会が無人車両の新ルールを審議中。安全データを一般に公開するか、ロビイストを雇って規制緩和を働きかけるか。',
  ],
  'event.cityHearing.choice0': ['Publish safety data and testify openly ($100k)', '安全データを公開し、公聴会で証言（10万ドル）'],
  'event.cityHearing.choice1': ['Hire lobbyists ($200k)', 'ロビイストを雇う（20万ドル）'],
  'event.cityHearing.choice0.result': ['Transparency built public trust.', '透明性が市民の信頼を築きました。'],
  'event.cityHearing.choice1.result': ['The lobbyists went to work.', 'ロビイストが動き出しました。'],

  'event.oemDeal.title': ['An automaker wants to partner', '自動車メーカーが提携を希望'],
  'event.oemDeal.body': [
    'A major automaker offers purpose-built vehicles at 30% off for three years, in exchange for 10% of your company and exclusivity.',
    '大手自動車メーカーが、自社株式10%と独占契約と引き換えに、専用車両を3年間30%引きで供給すると提案。',
  ],
  'event.oemDeal.choice0': ['Accept (cheaper cars, 10% equity, exclusivity)', '受ける（車両が安くなる、株式10%、独占）'],
  'event.oemDeal.choice1': ['Stay independent', '独立を保つ'],
  'event.oemDeal.choice0.result': ['Vehicles got cheaper; you gave up equity and flexibility.', '車両は安くなりましたが、株式と柔軟性を手放しました。'],
  'event.oemDeal.choice1.result': ['You stayed independent of any automaker.', '特定の自動車メーカーに依存しない道を選びました。'],

  'event.longTail.title': ['The long tail strikes', 'ロングテールの壁'],
  'event.longTail.body': [
    'Construction zones, police hand signals, a parade… your cars freeze on rare situations and call remote assistance. You can run a targeted data-collection and simulation campaign, or just staff more remote assistants.',
    '工事区間、警察官の手信号、パレード… 車両がまれな状況で停止し、遠隔支援を呼んでいます。対象を絞ったデータ収集とシミュレーションを行うか、遠隔支援の人員を増やすか。',
  ],
  'event.longTail.choice0': ['Targeted data campaign ($250k)', '対象を絞ったデータ収集（25万ドル）'],
  'event.longTail.choice1': ['Staff more remote assistants (ongoing cost)', '遠隔支援の人員を増やす（継続コスト）'],
  'event.longTail.choice0.result': ['The edge cases are now in your training set.', 'エッジケースが学習データに加わりました。'],
  'event.longTail.choice1.result': ['Humans cover the gaps — at a recurring cost.', '人が穴を埋めます（継続的なコストで）。'],

  'event.driverProtest.title': ['Taxi drivers protest', 'タクシー運転手の抗議'],
  'event.driverProtest.body': [
    'Ride-hail and taxi drivers are protesting outside city hall about job losses from robotaxis.',
    '配車サービスやタクシーの運転手が、ロボタクシーによる雇用喪失に抗議して市役所前でデモを行っています。',
  ],
  'event.driverProtest.choice0': ['Fund a retraining program for fleet-ops jobs ($150k)', 'フリート運用職への再訓練プログラムを支援（15万ドル）'],
  'event.driverProtest.choice1': ['Ignore it: progress is inevitable', '無視する：技術の進歩は止められない'],
  'event.driverProtest.choice0.result': ['Some drivers joined your operations team. Good press.', '一部の運転手が運用チームに加わりました。好意的な報道も。'],
  'event.driverProtest.choice1.result': ['The story turned against you.', '世論はあなたに否定的になりました。'],

  // ---------- Drone delivery scenario ----------
  'scenario.drone.name': ['Drone delivery', 'ドローン配送'],
  'scenario.drone.desc': [
    'A drone-delivery subscription for households in one metro area. Each hub serves a limited number of homes, weather grounds flights for part of the year, and you need regulators to approve flights beyond visual line of sight.',
    '都市圏の家庭向けドローン配送サブスク。拠点（ハブ）ごとに対応できる世帯数に限りがあり、季節によっては天候で飛べず、目視外飛行（BVLOS）には規制当局の承認が必要です。',
  ],
  'scenario.drone.goal': ['Reach $20M ARR within 72 months.', '72ヶ月以内にARR 2,000万ドルを達成。'],
  'kpi.quality@drone': ['Autonomy level', '自律レベル'],
  's.quality@drone': ['Autonomy', '自律レベル'],
  'kpi.users@drone': ['Subscribers', '契約世帯数'],
  's.users@drone': ['Subscribers', '契約世帯'],
  'chart.customers@drone': ['Subscribers', '契約世帯'],
  'dec.price@drone': ['Subscription / household / month', 'サブスク料金（1世帯・月額）'],
  'role.eng@drone': ['Drone & autonomy engineers', 'ドローン・自律飛行エンジニア'],
  'role.eng.desc@drone': ['Flight control, detect-and-avoid, routing', '飛行制御・衝突回避・ルーティング'],
  'role.support@drone': ['Remote pilots & hub crew', '遠隔パイロット・ハブ要員'],
  'role.support.desc@drone': ['Supervise flights, swap batteries, load parcels', '飛行の監視・バッテリー交換・荷物の積み込み'],
  'role.support.load@drone': ['Crew load: {users} households / capacity {cap}', '要員負荷：世帯 {users} ／ 対応能力 {cap}'],
  'rep.infra@drone': ['Hubs, batteries, remote pilots', 'ハブ・バッテリー・遠隔パイロット'],
  'rep.hardware@drone': ['New drones (capex)', '新規ドローン（設備投資）'],
  'rep.refunds': ['Weather cancellations (refunds)', '悪天候による欠航（返金）'],
  'log.outage@drone': ['A drone made an emergency landing in a backyard (debt {debt}). Local news covered it.', 'ドローンが民家の庭に緊急着陸（負債 {debt}）。地元ニュースで報道されました。'],
  'adv.outage@drone': ['A flight incident happened. Drones fly over people’s homes — trust is fragile.', '飛行インシデントが発生しました。ドローンは人の家の上を飛ぶので、信頼は壊れやすいものです。'],
  'adv.lowQuality@drone': ['Autonomy is {q}. Remote pilots must supervise closely, which limits scale.', '自律レベルが {q}。遠隔パイロットによる綿密な監視が必要で、規模拡大の妨げになっています。'],
  'adv.supportOverload@drone': ['Hub crew is overloaded ({load}). Late deliveries drive churn.', 'ハブ要員が過負荷（{load}）。配送遅延が解約を招きます。'],
  'adv.grossMargin@drone': ['Gross margin is only {g}. Hub costs are spread over too few deliveries.', '粗利率がわずか {g}。ハブの固定費を少ない配送で負担しています。'],
  'adv.hwPayback@drone': ['Each new subscriber needs {hw} of drones and earns {gp}/mo after operating costs: {n}-month payback (plus hubs).', '契約1件ごとに {hw} のドローンが必要で、運用費控除後の粗利は月 {gp}。回収期間は {n} ヶ月です（ハブ代は別）。'],
  'adv.hwPaybackNever@drone': ['Each subscriber costs more to serve than they pay ({gp}/mo). Raise the price or improve autonomy.', '1世帯あたりの配送コストが料金を上回っています（月 {gp}）。料金を上げるか自律性を高めましょう。'],
  'adv.capexCrunch@drone': ['Drones and hubs consumed {amount} last month.', '先月はドローンとハブに {amount} を投じました。'],
  'adv.capacityFull': ['Hubs are full: {n} households were turned away to the waitlist last month. Build a hub (or get BVLOS approval) to grow.', 'ハブが満杯です。先月は {n} 世帯がウェイトリスト行きになりました。成長するにはハブを建設するか、BVLOS承認を取りましょう。'],
  'adv.lowUtilization': ['Hub utilization is only {u}. Fixed hub costs are spread thin — fill existing hubs before building more.', 'ハブ稼働率がわずか {u}。固定費が薄く広がっています。新設より先に既存ハブを埋めましょう。'],
  'adv.weatherAhead': ['Bad flying season ahead: only {a} of flights possible next month. Expect refunds and churn — keep a cash buffer.', '飛行に不向きな季節が近づいています。来月の運航可能率は {a} のみ。返金と解約に備えて現金を確保しましょう。'],
  'adv.weatherHit': ['Weather grounded flights last month: {amount} refunded.', '先月は悪天候で欠航し、{amount} を返金しました。'],
  'dec.hubs': ['Hubs & capacity', 'ハブと処理能力'],
  'dec.hubsNow': ['Hubs: {n} · capacity {cap} households', 'ハブ {n} 拠点 ・ 処理能力 {cap} 世帯'],
  'dec.utilization': ['Utilization {u}', '稼働率 {u}'],
  'dec.buildHub': ['Build hub #{n} ({amount}, +{opex}/mo)', '{n} 拠点目のハブを建設（{amount}、月 +{opex}）'],
  'dec.bvlosOn': ['BVLOS approved: full hub capacity', 'BVLOS承認済み：ハブの処理能力をフル活用'],
  'dec.bvlosOff': ['No BVLOS approval yet: visual observers halve hub capacity', 'BVLOS未承認：目視監視員が必要なため処理能力は半分'],
  'dec.weather': ['Flight weather, next 12 months', '今後12ヶ月の飛行可能率'],
  'log.hubBuilt': ['Built hub #{n}.', '{n} 拠点目のハブを建設しました。'],
  'log.bvlosRejected': ['The aviation authority rejected the thin application. Try again later.', '航空当局は不十分な申請を却下しました。後日再申請できます。'],
  'log.bvlosRevoked': ['The cover-up surfaced. The aviation authority revoked BVLOS approval.', '隠蔽が発覚し、航空当局がBVLOS承認を取り消しました。'],
  'month.short': ['J,F,M,A,M,J,J,A,S,O,N,D', '1,2,3,4,5,6,7,8,9,10,11,12'],

  'event.bvlos.title': ['Apply for BVLOS approval', '目視外飛行（BVLOS）の承認申請'],
  'event.bvlos.body': [
    'Your autonomy is now good enough to apply for beyond-visual-line-of-sight operations. Approval would remove the need for visual observers and double each hub’s capacity.',
    '自律性が目視外飛行の申請に十分なレベルに達しました。承認されれば目視監視員が不要になり、各ハブの処理能力が2倍になります。',
  ],
  'event.bvlos.choice0': ['Submit a full safety case with flight data ($200k, takes engineering time)', '飛行データ付きの完全なセーフティケースを提出（20万ドル、開発時間も必要）'],
  'event.bvlos.choice1': ['Submit a quick, minimal application ($40k)', '最小限の書類で素早く申請（4万ドル）'],
  'event.bvlos.choice2': ['Not yet', 'まだ申請しない'],
  'event.bvlos.choice0.result': ['Approved! Hubs can now run at full capacity.', '承認されました！ハブが最大能力で稼働できます。'],
  'event.bvlos.choice1.result': ['You submitted a minimal application.', '最小限の申請を提出しました。'],
  'event.bvlos.choice2.result': ['You postponed the application.', '申請を見送りました。'],

  'event.droneCrash.title': ['A drone dropped a package onto a car', 'ドローンが荷物を車の上に落下'],
  'event.droneCrash.body': [
    'A winch failure dropped a parcel onto a parked car. Nobody was hurt, but a neighbor filmed it.',
    'ウインチの故障で荷物が駐車中の車の上に落下。けが人はいませんが、近所の人が撮影していました。',
  ],
  'event.droneCrash.choice0': ['Report it, fix the winch fleet-wide, pay for the damage', '当局に報告し、全機のウインチを修理、損害を賠償'],
  'event.droneCrash.choice1': ['Settle quietly with the car owner', '車の持ち主と内々に示談する'],
  'event.droneCrash.choice0.result': ['You reported it and fixed the root cause.', '報告し、根本原因を修正しました。'],
  'event.droneCrash.choice1.result': ['You settled quietly…', '内々に示談しました…'],

  'event.noise.title': ['Neighbors complain about noise', '近隣住民から騒音の苦情'],
  'event.noise.body': [
    'Residents near your busiest hub say the constant buzzing is unbearable. A petition is circulating.',
    '最も忙しいハブの近くの住民が、絶え間ない羽音に耐えられないと訴えています。署名運動も始まりました。',
  ],
  'event.noise.choice0': ['Re-route flights and develop quieter propellers', '飛行ルートを変更し、静音プロペラを開発'],
  'event.noise.choice1': ['Ignore: flights are legal', '無視する：飛行は合法だ'],
  'event.noise.choice0.result': ['Quieter drones won back the neighborhood.', '静かなドローンで地域の信頼を取り戻しました。'],
  'event.noise.choice1.result': ['Local opposition grew.', '地域の反対が強まりました。'],

  'event.battery.title': ['New battery chemistry', '新しいバッテリー技術'],
  'event.battery.body': [
    'A supplier offers higher-density batteries: longer range and faster turnarounds, so each hub can serve 30% more homes. Retrofitting the fleet is expensive.',
    'サプライヤーが高密度バッテリーを提案。航続距離が伸び、ターンアラウンドが速くなり、各ハブが30%多くの世帯に対応できます。フリートの改修は高額です。',
  ],
  'event.battery.choice0': ['Retrofit the fleet (+30% hub capacity)', 'フリートを改修（ハブ処理能力+30%）'],
  'event.battery.choice1': ['Keep current batteries', '現行バッテリーを使い続ける'],
  'event.battery.choice0.result': ['Every hub can now serve more homes.', 'すべてのハブでより多くの世帯に対応できるようになりました。'],
  'event.battery.choice1.result': ['You kept the current batteries.', '現行バッテリーを維持しました。'],

  'event.allWeather.title': ['All-weather drones?', '全天候型ドローンにする？'],
  'event.allWeather.body': [
    'Engineers can make drones rain- and wind-resistant, recovering half of the flights lost to weather. Every drone gets heavier and more expensive.',
    'エンジニアがドローンを雨風に強くできます。天候で失っていた運航の半分を取り戻せますが、すべての機体が重く高価になります。',
  ],
  'event.allWeather.choice0': ['Upgrade to all-weather drones', '全天候型にアップグレード'],
  'event.allWeather.choice1': ['Accept seasonal downtime', '季節的な運休を受け入れる'],
  'event.allWeather.choice0.result': ['Weather now grounds you far less often.', '天候による欠航が大幅に減りました。'],
  'event.allWeather.choice1.result': ['You will plan cash around the seasons instead.', '季節に合わせて資金計画を立てることにしました。'],

  'event.pharmacy.title': ['Pharmacy chain partnership', '薬局チェーンとの提携'],
  'event.pharmacy.body': [
    'A pharmacy chain wants prescriptions delivered by drone. It needs integration work, but brings a steady stream of new households.',
    '薬局チェーンが処方薬のドローン配送を希望。システム連携の作業が必要ですが、新規世帯が安定的に流入します。',
  ],
  'event.pharmacy.choice0': ['Integrate with the pharmacy', '薬局と連携する'],
  'event.pharmacy.choice1': ['Not now', '今は見送る'],
  'event.pharmacy.choice0.result': ['Prescriptions by drone — a new acquisition channel.', '処方薬のドローン配送が新たな獲得チャネルになりました。'],
  'event.pharmacy.choice1.result': ['You stayed focused on groceries and takeout.', '食料品と出前に集中しました。'],

  // ---------- Glossary ----------
  'gloss.title': ['Glossary — business concepts for engineers', '用語集 — エンジニアのためのビジネス概念'],
  'gloss.formula': ['Formula', '計算式'],
  'gloss.now': ['Your company now', '現在のあなたの会社'],
  'gloss.search': ['Search…', '検索…'],
};

// ---------- Concepts (glossary entries) ----------
export const CONCEPTS = {
  mrr: {
    name: ['MRR / ARR', 'MRR / ARR'],
    body: [
      'Monthly Recurring Revenue: predictable subscription revenue per month. ARR = MRR × 12. Recurring revenue is valued far higher than one-off sales because it compounds.',
      '月次経常収益。毎月見込める定期収益です。ARR＝MRR×12。積み上がっていくため、単発売上より高く評価されます。',
    ],
    formula: 'MRR = customers × price',
  },
  churn: {
    name: ['Churn', 'チャーン（解約率）'],
    body: [
      'The share of customers who cancel each month. 5% monthly churn means losing ~46% of customers per year. Growth = new customers − churned; high churn caps your size no matter how much you spend.',
      '毎月解約する顧客の割合。月5%の解約は年間約46%の顧客喪失を意味します。成長＝新規−解約なので、解約率が高いといくら投資しても規模が頭打ちになります。',
    ],
    formula: 'churn = churned / customers at start of month',
  },
  cac: {
    name: ['CAC — Customer Acquisition Cost', 'CAC（顧客獲得コスト）'],
    body: [
      'All sales & marketing spend (ads + sales and marketing salaries) divided by new customers acquired.',
      '営業・マーケティングにかかった全費用（広告費＋営業とマーケターの人件費）を新規顧客数で割ったもの。',
    ],
    formula: 'CAC = (marketing + sales & marketing payroll) / new customers',
  },
  ltv: {
    name: ['LTV — Lifetime Value', 'LTV（顧客生涯価値）'],
    body: [
      'Gross profit a customer generates over their lifetime. Average lifetime ≈ 1 / churn months, so halving churn doubles LTV.',
      '顧客が生涯にもたらす粗利。平均継続期間 ≈ 1／解約率（月）なので、解約率を半分にするとLTVは2倍になります。',
    ],
    formula: 'LTV = price × gross margin / monthly churn',
  },
  ltvCac: {
    name: ['LTV : CAC ratio', 'LTV : CAC 比率'],
    body: [
      'Unit economics in one number. < 1: you lose money on every customer. ≈ 3: healthy. > 5: you are probably under-investing in growth.',
      'ユニットエコノミクスを一つで表す指標。1未満：顧客ごとに赤字。約3：健全。5超：成長への投資不足の可能性。',
    ],
    formula: 'LTV / CAC',
  },
  payback: {
    name: ['CAC payback period', 'CAC回収期間'],
    body: [
      'Months until a customer’s gross profit repays what it cost to acquire them. Shorter payback means growth needs less cash.',
      '顧客の粗利で獲得コストを回収するまでの月数。短いほど少ない資金で成長できます。',
    ],
    formula: 'payback = CAC / (price × gross margin)',
  },
  burn: {
    name: ['Burn rate', 'バーンレート'],
    body: [
      'Net cash lost per month. Gross burn is total spend; net burn is spend minus revenue.',
      '毎月失われる正味の現金。グロスバーンは総支出、ネットバーンは支出−売上。',
    ],
    formula: 'net burn = costs − revenue',
  },
  runway: {
    name: ['Runway', 'ランウェイ'],
    body: [
      'How many months until cash hits zero at the current burn. Raising money typically takes 3–6 months, so start with ≥ 9 months left.',
      '現在のバーンレートで現金が尽きるまでの月数。資金調達には通常3〜6ヶ月かかるため、残り9ヶ月以上あるうちに始めましょう。',
    ],
    formula: 'runway = cash / net burn',
  },
  grossMargin: {
    name: ['Gross margin', '粗利率'],
    body: [
      'Revenue left after the direct cost of serving customers (here: cloud infrastructure). Software businesses aim for 70–85%. Tech debt makes infrastructure less efficient.',
      '顧客へのサービス提供に直接かかる費用（ここではクラウドインフラ）を引いた後に残る売上の割合。ソフトウェア企業は70〜85%が目安。技術的負債はインフラ効率を下げます。',
    ],
    formula: 'GM = (revenue − infra) / revenue',
  },
  elasticity: {
    name: ['Price elasticity & value-based pricing', '価格弾力性と価値ベース価格設定'],
    body: [
      'Demand reacts to price relative to perceived value. Engineers tend to underprice. Raising price can increase revenue if you lose fewer customers than the price gain — experiment and measure!',
      '需要は知覚価値に対する価格に反応します。エンジニアは安くしがち。値上げで失う顧客より単価上昇の効果が大きければ売上は増えます。実験して測定しましょう！',
    ],
    formula: 'price ratio = price / perceived value (value grows with quality)',
  },
  techDebt: {
    name: ['Technical debt', '技術的負債'],
    body: [
      'Shortcuts taken to ship faster. Like financial debt it accrues interest: slower development, more outages, higher infra cost. Paying it down is an investment, not a waste.',
      '速く出荷するための近道。金融の借金のように利子が付きます：開発速度の低下、障害の増加、インフラコストの上昇。返済は無駄ではなく投資です。',
    ],
    formula: 'productivity × (1 − 0.6 × debt%)',
  },
  brooks: {
    name: ['Brooks’s law', 'ブルックスの法則'],
    body: [
      '“Adding manpower to a late software project makes it later.” Communication paths grow ~n², so each extra engineer adds less output.',
      '「遅れているソフトウェアプロジェクトへの要員追加は、さらに遅らせる」。コミュニケーション経路は約n²で増えるため、1人あたりの生産性は低下します。',
    ],
    formula: 'output ∝ engineers / (1 + 0.025 × engineers)',
  },
  dilution: {
    name: ['Equity & dilution', '株式と希薄化'],
    body: [
      'Selling shares to investors gives you cash but shrinks your ownership. 20% of a $10M company ($2M) beats 100% of a company that died. Dilution compounds across rounds.',
      '投資家に株式を売ると資金を得られますが、持分は減ります。1,000万ドルの会社の20%（200万ドル）は、潰れた会社の100%より価値があります。希薄化はラウンドごとに累積します。',
    ],
    formula: 'post-money = pre-money + investment; investor share = investment / post-money',
  },
  valuation: {
    name: ['Valuation & revenue multiples', '企業価値と売上倍率'],
    body: [
      'Startups are valued as a multiple of ARR. The multiple depends mostly on growth rate: fast-growing companies get much higher multiples.',
      'スタートアップはARRの倍数で評価されます。倍率は主に成長率で決まり、急成長企業ほど高い倍率がつきます。',
    ],
    formula: 'valuation ≈ ARR × multiple(growth, quality, brand)',
  },
  ruleOf40: {
    name: ['Rule of 40', 'Rule of 40'],
    body: [
      'A software company’s annual growth rate plus profit margin should exceed 40%. It captures the trade-off between growing fast and being profitable.',
      'ソフトウェア企業の年間成長率＋利益率は40%を超えるべき、という経験則。急成長と収益性のトレードオフを表します。',
    ],
    formula: 'annual growth % + profit margin %',
  },
  burnMultiple: {
    name: ['Burn multiple', 'バーンマルチプル'],
    body: [
      'How much cash you burn to add $1 of ARR. < 1 is amazing, 1–2 good, > 3 suspect. Measures capital efficiency.',
      '1ドルのARRを増やすのに消費する現金。1未満は素晴らしい、1〜2は良好、3超は要注意。資本効率の指標です。',
    ],
    formula: 'net burn / net new ARR',
  },
  pmf: {
    name: ['Product-market fit', 'プロダクトマーケットフィット（PMF）'],
    body: [
      'When a product satisfies a strong market demand: word of mouth, low churn, customers pulling the product from you. Before PMF, focus on product; after it, scale go-to-market.',
      '製品が強い市場ニーズを満たしている状態：口コミが広がり、解約が少なく、顧客が自ら製品を求めてきます。PMF前はプロダクトに集中し、達成後に販売を拡大します。',
    ],
    formula: 'signals: low churn, organic growth, high quality',
  },
  defaultAlive: {
    name: ['Default alive vs default dead', 'Default Alive と Default Dead'],
    body: [
      'If you keep current revenue growth and expenses, do you reach profitability before running out of money? If not, you are “default dead” and must change something now.',
      '現在の売上成長と支出を続けた場合、資金が尽きる前に黒字化できるか？できないなら「Default Dead」であり、今すぐ何かを変える必要があります。',
    ],
    formula: 'Use Forecast: does cash stay above 0?',
  },
  competition: {
    name: ['Competitive strategy', '競争戦略'],
    body: [
      'You can compete on price (cost leadership) or on differentiation. Price wars hurt everyone’s margins; startups usually win by being better for a niche.',
      'コストリーダーシップ（価格）か差別化で戦います。価格競争は全員の利益を損ないます。スタートアップは通常、特定のニッチで「より良い」ことで勝ちます。',
    ],
    formula: '—',
  },
  retention: {
    name: ['Employee retention', '人材の定着'],
    body: [
      'Replacing an engineer costs months of productivity and lost knowledge. Morale depends on pay, workload, a healthy codebase and momentum.',
      'エンジニアの入れ替えは数ヶ月分の生産性と知識の喪失を伴います。士気は給与・業務量・健全なコードベース・勢いで決まります。',
    ],
    formula: 'quit chance/month = max(0, (45 − morale) / 300)',
  },
  trust: {
    name: ['Trust & incident response', '信頼とインシデント対応'],
    body: [
      'B2B customers buy trust. Transparent incident handling costs short-term, but cover-ups destroy companies when discovered.',
      'B2Bの顧客は信頼を買っています。誠実なインシデント対応は短期的に痛手ですが、隠蔽は発覚した時に会社を破壊します。',
    ],
    formula: '—',
  },
  sustainability: {
    name: ['Sustainable pace', '持続可能なペース'],
    body: [
      'Crunch trades future productivity for present output. Burnt-out teams make mistakes and quit.',
      'デスマーチは将来の生産性を現在の成果と引き換えにします。燃え尽きたチームはミスをし、辞めていきます。',
    ],
    formula: '—',
  },
  openCore: {
    name: ['Open-core business model', 'オープンコアモデル'],
    body: [
      'Open-source the core to win adoption and community, then charge for enterprise features, hosting or support.',
      'コア部分をオープンソース化して普及とコミュニティを獲得し、エンタープライズ機能・ホスティング・サポートで課金するモデル。',
    ],
    formula: '—',
  },
  scalability: {
    name: ['Scalability', 'スケーラビリティ'],
    body: [
      'Growth spikes stress systems. Under-provisioning during a launch turns new users into bad first impressions.',
      '急成長はシステムに負荷をかけます。ローンチ時のリソース不足は、新規ユーザーに悪い第一印象を与えます。',
    ],
    formula: '—',
  },
  equityComp: {
    name: ['Equity compensation', '株式報酬'],
    body: [
      'Startups attract talent with stock options instead of top salaries. It aligns incentives but dilutes founders.',
      'スタートアップは高給の代わりにストックオプションで人材を惹きつけます。インセンティブを揃えますが、創業者の持分は希薄化します。',
    ],
    formula: '—',
  },
  channels: {
    name: ['Acquisition channels & funnel', '獲得チャネルとファネル'],
    body: [
      'Leads come from paid ads, content, sales outreach, word of mouth and partnerships. Each converts to customers at a rate that depends on price, quality and sales coverage.',
      'リードは広告・コンテンツ・営業・口コミ・提携から生まれます。それぞれ、価格・品質・営業のカバー率に応じた率で顧客に転換されます。',
    ],
    formula: 'new customers = leads × conversion rate',
  },
  compliance: {
    name: ['Compliance', 'コンプライアンス'],
    body: [
      'Data protection and security certifications cost money but unlock larger customers and reduce legal risk.',
      'データ保護やセキュリティ認証は費用がかかりますが、大口顧客の獲得につながり、法的リスクを減らします。',
    ],
    formula: '—',
  },
  raas: {
    name: ['Robotics-as-a-Service & hardware payback', 'RaaS（Robotics-as-a-Service）と機体の回収期間'],
    body: [
      'Instead of selling robots, you own them and charge a monthly fee. Customers avoid capex, you get recurring revenue — but you pay for the hardware upfront, so growth burns cash until each robot pays itself back.',
      'ロボットを販売せず自社で保有し、月額で提供するモデル。顧客は設備投資を避けられ、あなたは継続収益を得ますが、機体代を先に払うため、各ロボットの投資を回収するまで成長は現金を消費します。',
    ],
    formula: 'payback = hardware per site / (fee − teleop & maintenance per site)',
  },
  dataFlywheel: {
    name: ['Data flywheel', 'データフライホイール'],
    body: [
      'More deployed robots → more real-world data → better models → higher autonomy → better product → more deployments. Early deployments are worth more than their revenue.',
      '導入ロボットが増える → 実世界データが増える → モデルが改善 → 自律性が上がる → 製品が良くなる → さらに導入が増える。初期の導入は売上以上の価値があります。',
    ],
    formula: 'autonomy gain ∝ engineering + log10(1 + sites)',
  },
  teleop: {
    name: ['Teleoperation & human-in-the-loop', '遠隔操作とヒューマン・イン・ザ・ループ'],
    body: [
      'Robots that cannot handle an edge case call a remote human operator. This lets you ship before full autonomy, but operator cost scales with your fleet until autonomy improves.',
      '対応できない状況に遭遇したロボットは遠隔のオペレーターを呼びます。完全自律の前に出荷できますが、自律性が上がるまでオペレーター費用はフリートに比例して増えます。',
    ],
    formula: 'per-site cost × (1.6 − autonomy/100)',
  },
  simToReal: {
    name: ['Sim-to-real', 'Sim-to-Real'],
    body: [
      'Training and testing in simulation is fast and safe, but the “reality gap” means behaviours may not transfer to real robots. Domain randomization and real-world validation narrow the gap.',
      'シミュレーションでの学習・テストは速く安全ですが、「リアリティギャップ」により実機では同じように動かないことがあります。ドメインランダム化と実機検証でギャップを縮めます。',
    ],
    formula: '—',
  },
  safety: {
    name: ['Safety in physical AI', 'フィジカルAIの安全性'],
    body: [
      'Software bugs lose data; robot bugs can hurt people. Incidents shut down deployments and invite regulation. Safety cases, root-cause analysis and transparency are part of the product.',
      'ソフトウェアのバグはデータを失いますが、ロボットのバグは人を傷つけ得ます。事故は導入停止や規制を招きます。セーフティケース・根本原因分析・透明性はプロダクトの一部です。',
    ],
    formula: 'incident risk ↑ with tech debt and low autonomy',
  },
  pilots: {
    name: ['Pilot purgatory', 'PoC地獄'],
    body: [
      'Enterprises love pilots; many never convert to rollouts. Paid pilots with written success criteria and a pre-agreed path to deployment avoid burning cash on proofs-of-concept.',
      '大企業はPoCを好みますが、その多くは本導入に至りません。成功基準と本導入への道筋を事前に合意した有償PoCにすれば、検証で現金を浪費せずに済みます。',
    ],
    formula: '—',
  },
  supplyChain: {
    name: ['Supply chain & BOM cost', 'サプライチェーンと部品原価（BOM）'],
    body: [
      'Hardware startups depend on suppliers. Lead times, shortages and minimum order quantities affect both cost and how fast you can grow. Designing for commodity parts reduces risk.',
      'ハードウェアスタートアップはサプライヤーに依存します。リードタイム・供給不足・最低発注数量がコストと成長速度を左右します。汎用部品で設計するとリスクが下がります。',
    ],
    formula: '—',
  },
  foundationModels: {
    name: ['Robot foundation models', 'ロボット基盤モデル'],
    body: [
      'Large vision-language-action models trained on diverse robot data can generalize to new tasks. Build vs adopt: adopting saves research time but adds compute cost and dependency; your proprietary fleet data becomes the moat.',
      '多様なロボットデータで学習した大規模VLAモデルは新しいタスクにも汎化し得ます。自作か採用か：採用は研究時間を節約しますが計算コストと依存が増え、自社フリートのデータが競争優位の源泉になります。',
    ],
    formula: '—',
  },
  focus: {
    name: ['Focus vs hype', 'フォーカスとハイプ'],
    body: [
      'Hype cycles bring easy money for whatever is fashionable. Pivoting away from a working customer problem resets your progress; startups usually die of indigestion, not starvation.',
      'ハイプサイクルは流行のものに簡単にお金をもたらします。機能している顧客課題から離れるピボットは進捗をリセットします。スタートアップは飢餓より消化不良で死ぬことが多いのです。',
    ],
    formula: '—',
  },
  odd: {
    name: ['Operational Design Domain (ODD) & city expansion', '運行設計領域（ODD）と都市展開'],
    body: [
      'An autonomous system is only validated for specific conditions: areas, roads, weather, speeds. Expanding the ODD (new cities) needs more capability, mapping and permits — growth is gated by technology, not just demand.',
      '自動運転システムは特定の条件（地域・道路・天候・速度）でのみ検証されています。ODDの拡大（新都市への進出）には、より高い性能・地図・許認可が必要です。成長は需要だけでなく技術にも制約されます。',
    ],
    formula: 'market = riders per city × cities; next city needs higher autonomy',
  },
  safetyDrivers: {
    name: ['Safety drivers & the path to driverless', 'セーフティドライバーと無人化への道'],
    body: [
      'Before a robotaxi is safe enough, a paid human sits behind the wheel — so each ride costs more than a normal taxi. The business only works after removing the driver. That is why autonomy level is the key driver of unit economics.',
      'ロボタクシーが十分安全になるまでは有償の人間が運転席に座るため、1乗車あたりのコストは普通のタクシーより高くなります。ドライバーを外して初めて事業が成り立ちます。だからこそ自律レベルがユニットエコノミクスを決めるのです。',
    ],
    formula: 'per-rider cost × (1.6 − autonomy/100) × 1.6 while autonomy < 60',
  },
  longTail: {
    name: ['The long tail of edge cases', 'エッジケースのロングテール'],
    body: [
      'Getting to 90% autonomy is fast; each extra “nine” of reliability is much harder, because the remaining failures are rare and diverse. Data collection, simulation and remote assistance are the tools.',
      '自律性90%までは速く到達できますが、信頼性の「9」を1つ増やすたびに格段に難しくなります。残る失敗はまれで多様だからです。データ収集・シミュレーション・遠隔支援が対策です。',
    ],
    formula: 'autonomy gain ÷ difficulty, diminishing as autonomy rises',
  },
  sensors: {
    name: ['Sensor strategy (LiDAR vs camera)', 'センサー戦略（LiDAR vs カメラ）'],
    body: [
      'Redundant sensors (LiDAR, radar, cameras) make perception more robust but cost more per vehicle. Camera-only is cheaper and scales, but needs more data and model capability. A classic cost-vs-risk architecture decision.',
      '冗長なセンサー（LiDAR・レーダー・カメラ）は認識を頑健にしますが、車両あたりのコストが上がります。カメラのみは安くスケールしますが、より多くのデータとモデル性能が必要です。コストとリスクの典型的なアーキテクチャ判断です。',
    ],
    formula: '—',
  },
  regulation: {
    name: ['Regulation & license to operate', '規制と事業許可'],
    body: [
      'In regulated industries, governments decide whether you can operate at all. Trust built through transparency compounds; a loss of trust can freeze your growth for years.',
      '規制産業では、そもそも事業ができるかどうかを政府が決めます。透明性で築いた信頼は積み上がり、信頼を失えば成長が何年も止まり得ます。',
    ],
    formula: '—',
  },
  partnerships: {
    name: ['Strategic partnerships', '戦略的提携'],
    body: [
      'Partners (like automakers) can provide cheaper supply, distribution or credibility. The price is often equity, exclusivity and dependence — read the terms as carefully as a funding round.',
      'パートナー（自動車メーカーなど）は安価な供給・販路・信用を提供してくれます。その代償は株式・独占・依存であることが多く、資金調達と同じくらい慎重に条件を読む必要があります。',
    ],
    formula: '—',
  },
  stakeholders: {
    name: ['Stakeholders & social license', 'ステークホルダーと社会的受容'],
    body: [
      'Automation affects workers, cities and the public — not only customers. Companies that manage the transition well keep public support; those that ignore it face backlash and political risk.',
      '自動化は顧客だけでなく、労働者・都市・市民に影響します。移行をうまく管理する企業は支持を保ち、無視する企業は反発と政治的リスクに直面します。',
    ],
    formula: '—',
  },
  utilization: {
    name: ['Capacity & utilization', '処理能力と稼働率'],
    body: [
      'Assets like hubs have a fixed cost whether they are busy or idle. Too little capacity turns customers away; too much leaves expensive assets idle. Capacity planning means adding capacity just ahead of demand.',
      'ハブのような資産は、忙しくても暇でも固定費がかかります。能力不足なら顧客を逃し、過剰なら高価な資産が遊休化します。キャパシティ計画とは、需要の少し先に能力を追加することです。',
    ],
    formula: 'utilization = customers / (hubs × capacity per hub)',
  },
  density: {
    name: ['Economies of density & operating leverage', '密度の経済とオペレーティング・レバレッジ'],
    body: [
      'With high fixed costs, each extra customer in the same area is almost pure profit, so margins rise sharply as density grows — and fall sharply when it shrinks. That is operating leverage.',
      '固定費が大きい事業では、同じ地域の顧客が1人増えるごとにほぼそのまま利益になります。密度が上がると利益率は急上昇し、下がると急落します。これがオペレーティング・レバレッジです。',
    ],
    formula: 'cost per customer = fixed costs / customers + variable cost',
  },
  seasonality: {
    name: ['Seasonality & cash planning', '季節性と資金計画'],
    body: [
      'Many businesses have predictable good and bad months. Plan cash for the worst season, not the average — a profitable year can still run out of money in winter.',
      '多くの事業には予測可能な好調月と不調月があります。資金計画は平均ではなく最悪の季節に合わせましょう。年間で黒字でも、冬に資金が尽きることがあります。',
    ],
    formula: 'refunds = MRR × (1 − flight availability) × 0.6',
  },
  bvlos: {
    name: ['BVLOS (beyond visual line of sight)', 'BVLOS（目視外飛行）'],
    body: [
      'Drone regulations often require a human to keep the aircraft in sight. Approval to fly beyond visual line of sight requires a strong safety case — and it is what makes drone delivery scalable.',
      'ドローン規制では、人が機体を目視し続けることが求められる場合が多くあります。目視外飛行の承認には強力なセーフティケースが必要で、それこそがドローン配送をスケール可能にします。',
    ],
    formula: 'hub capacity × 0.5 until approved',
  },
  debtVsEquity: {
    name: ['Debt vs equity financing', 'デット vs エクイティ'],
    body: [
      'Loans do not dilute you but must be repaid with interest regardless of outcome. Equity is “free” if you fail but very expensive if you succeed.',
      '借入は持分を希薄化しませんが、結果に関わらず利息付きで返済が必要です。株式調達は失敗すれば返済不要ですが、成功すると非常に高くつきます。',
    ],
    formula: '—',
  },
};

let lang = 'en';
const LANG_KEY = 'tbs.lang';
try {
  const saved = typeof localStorage !== 'undefined' && localStorage.getItem(LANG_KEY);
  if (saved) lang = saved;
  else if (typeof navigator !== 'undefined' && navigator.language?.startsWith('ja')) lang = 'ja';
} catch {}

export const getLang = () => lang;
export function setLang(l) {
  lang = l;
  try { localStorage.setItem(LANG_KEY, l); } catch {}
}
const idx = () => (lang === 'ja' ? 1 : 0);

export function fmtMoney(n) {
  if (n == null || !isFinite(n)) return '—';
  const sign = n < 0 ? '−' : '';
  const a = Math.abs(n);
  if (a >= 1e9) return `${sign}$${(a / 1e9).toFixed(2)}B`;
  if (a >= 1e6) return `${sign}$${(a / 1e6).toFixed(2)}M`;
  if (a >= 1e4) return `${sign}$${(a / 1e3).toFixed(1)}k`;
  if (a >= 100) return `${sign}$${Math.round(a).toLocaleString('en-US')}`;
  return `${sign}$${a.toFixed(2)}`;
}
export const fmtPct = (x, d = 1) => (x == null || !isFinite(x) ? '—' : `${(x * 100).toFixed(d)}%`);
export const fmtNum = (n) => (n == null ? '—' : Math.round(n).toLocaleString('en-US'));

const MONEY = new Set(['amount', 'pre', 'value', 'fee', 'salary', 'stake', 'mrr', 'val', 'hw', 'gp', 'opex']);
const PCT = new Set(['dilution', 'odds', 'c', 'g', 'p', 'u', 'a']);

function fmtParam(k, v) {
  if (typeof v !== 'number') {
    if (k === 'role') return t('role.' + v);
    if (k === 'round') return t('round.' + v);
    return v;
  }
  if (MONEY.has(k)) return fmtMoney(v);
  if (PCT.has(k)) return fmtPct(v, k === 'odds' || k === 'dilution' ? 0 : 1);
  return String(v);
}

// Scenario context: a key "foo@physicalai" overrides "foo" while that scenario is played.
let ctx = null;
export const setContext = (c) => (ctx = c);

export function t(key, params = {}) {
  const e = (ctx && S[key + '@' + ctx]) || S[key];
  let s = e ? e[idx()] : key;
  return s.replace(/\{(\w+)\}/g, (_, k) => (k in params ? fmtParam(k, params[k]) : `{${k}}`));
}

export function concept(id) {
  const c = CONCEPTS[id];
  if (!c) return null;
  return { id, name: c.name[idx()], body: c.body[idx()], formula: c.formula };
}

export const hasKey = (k) => k in S;
