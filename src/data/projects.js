const imgList = (folder, count = 1) =>
  Array.from({ length: count }, (_, idx) =>
    idx === 0 ? `/projects/${folder}/result-main.png` : `/projects/${folder}/result-${idx + 1}.png`
  );

export const PROJECTS = [
  {
    slug: 'well-production-opex',
    folder: 'well-production-opex',
    category: 'Data Analyst',
    year: '2026',
    featured: true,
    chartType: 'line',
    previewImage: '/projects/well-production-opex/result-main.png',
    gallery: imgList('well-production-opex', 6),
    title: 'Oil & Gas Well Production & Decline Workbench',
    summary: 'Multi-source upstream production analytics auditing well logs, downtime, and decline behavior with interactive Streamlit views.',
    metrics: [
      { label: 'Data Sources', value: 'CSV + SQLite + JSON' },
      { label: 'App Tab', value: 'Overview + Visuals' },
      { label: 'Framework', value: 'Streamlit' }
    ],
    tags: ['Python', 'Pandas', 'SQLite', 'Streamlit', 'Matplotlib'],
    tools: ['Python', 'Pandas', 'NumPy', 'SQLite', 'Matplotlib', 'Seaborn', 'Streamlit'],
    problem: 'Upstream field engineers and analysts need clean well-level production trends, downtime visibility, and quality checks across fragmented operational exports.',
    solution: 'A multi-source Streamlit workbench that audits and merges well data, engineers production and decline metrics, and provides interactive filtering and diagnostics.',
    processSteps: [
      'Load CSV well master, SQLite production logs, and JSON scenarios; audit duplicates and invalid values.',
      'Impute missing/anomalous fields and compute rolling trends, Z-scores, and scenario impacts.',
      'Inspect visual charts, summary tables, audit JSON, and source modules.'
    ],
    data: 'Structured well master attributes, time-series production/downtime records, and operational scenario parameters.',
    approach: 'Built modular preparation, metrics, and visualization modules with data auditing, imputation, trend aggregation, and an Overview tab covering Problem, Solution, and Process.',
    results: 'Delivered an interactive Streamlit workbench with KPIs, diagnostic charts, summary tables, audit JSON, and source code inspection.',
    auditSummary: { sources: ['CSV', 'SQLite', 'JSON'], checks: ['duplicates', 'missing_values', 'range_bounds'], status: 'verified' },
    sourceFiles: ['app.py', 'src/prep.py', 'src/metrics.py', 'src/charts.py'],
    launchCmd: 'streamlit run app.py --server.port 8501',
    localUrl: 'https://wellopex.streamlit.app/',
    links: {
      github: 'https://github.com/aliraza-ml/data-analyst-portfolio/tree/main/proj01-oil-gas-well-workbench',
      demo: 'https://wellopex.streamlit.app/'
    }
  },
  {
    slug: 'fuel-terminal-sla',
    folder: 'fuel-terminal-sla',
    category: 'Data Analyst',
    year: '2026',
    featured: true,
    chartType: 'bars',
    previewImage: '/projects/fuel-terminal-sla/result-main.png',
    gallery: imgList('fuel-terminal-sla', 6),
    title: 'Terminal Throughput, Berthing & Demurrage Workbench',
    summary: 'Port and tank terminal analytics tracking vessel turnaround, throughput bottlenecks, and demurrage exposure.',
    metrics: [
      { label: 'Domain', value: 'Terminal Ops' },
      { label: 'Audit Layer', value: 'Automated' },
      { label: 'Interface', value: 'Streamlit' }
    ],
    tags: ['Python', 'Pandas', 'SQLite', 'Streamlit', 'Seaborn'],
    tools: ['Python', 'Pandas', 'NumPy', 'SQLite', 'Matplotlib', 'Seaborn', 'Streamlit'],
    problem: 'Berth congestion and turnaround delays erode terminal margins and trigger avoidable demurrage charges if not flagged early.',
    solution: 'An interactive terminal analytics workbench tracking berth occupancy, turnaround duration, SLA compliance, and scenario demurrage costs.',
    processSteps: [
      'Ingest terminal master data, berth/throughput logs, and scenario rules; audit anomalies.',
      'Compute turnaround durations, SLA flags, rolling bottlenecks, and scenario cost exposure.',
      'Review visual analytics, terminal/scenario tables, audit JSON, and source code.'
    ],
    data: 'Terminal asset metadata, berth/throughput logs, and cost scenario configurations.',
    approach: 'Standardized timestamps and numeric fields, engineered turnaround and utilization metrics, and surfaced high-delay assets in interactive tables and charts.',
    results: 'Enabled fast filtering across terminals and scenarios with transparent data-quality audit reporting.',
    auditSummary: { sources: ['CSV', 'SQLite', 'JSON'], checks: ['sla_breaches', 'negative_volumes', 'duplicates'], status: 'verified' },
    sourceFiles: ['app.py', 'src/prep.py', 'src/metrics.py', 'src/charts.py'],
    launchCmd: 'streamlit run app.py --server.port 8502',
    localUrl: 'https://terminal-throughput.streamlit.app/',
    links: {
      github: 'https://github.com/aliraza-ml/data-analyst-portfolio/tree/main/proj02-terminal-throughput-workbench',
      demo: 'https://terminal-throughput.streamlit.app/'
    }
  },
  {
    slug: 'credit-risk-workbench',
    folder: 'credit-risk-workbench',
    category: 'Data Analyst',
    year: '2026',
    featured: false,
    chartType: 'area',
    previewImage: '/projects/credit-risk-workbench/result-main.png',
    gallery: imgList('credit-risk-workbench', 6),
    title: 'Financial Credit Risk, PD & Exposure Workbench',
    summary: 'Portfolio credit risk analysis evaluating delinquency, exposure at default (EAD), and stress-tested loss across segments.',
    metrics: [
      { label: 'Focus', value: 'Credit & Stress' },
      { label: 'Pipeline', value: 'Modular src/' },
      { label: 'Tests', value: 'Pytest Ready' }
    ],
    tags: ['Python', 'Pandas', 'Risk Analytics', 'Streamlit', 'SQL'],
    tools: ['Python', 'Pandas', 'NumPy', 'SQLite', 'Matplotlib', 'Seaborn', 'Streamlit'],
    problem: 'Lending portfolios face shifting default risk across borrower segments and macro stress regimes that aggregate averages obscure.',
    solution: 'A credit risk and stress-testing workbench measuring exposure, delinquency/risk indicators, Z-scores, and scenario loss exposure.',
    processSteps: [
      'Load borrower/loan records, repayment logs, and stress shocks; audit missing and out-of-range values.',
      'Engineer exposure, risk ratios, rolling trends, and stressed loss scenarios.',
      'Explore charts, segment/watchlist tables, audit output, and source code.'
    ],
    data: 'Borrower/loan attributes, repayment/delinquency snapshots, and stress shock parameters.',
    approach: 'Audited missing/anomalous records, computed risk ratios and stress exposures, and built segmented charts and borrower risk watchlists.',
    results: 'Provided clear segment comparisons and scenario stress metrics inside a structured multi-tab Streamlit app.',
    auditSummary: { sources: ['CSV', 'SQLite', 'JSON'], checks: ['missing_exposure', 'invalid_rates', 'duplicates'], status: 'verified' },
    sourceFiles: ['app.py', 'src/prep.py', 'src/metrics.py', 'src/charts.py'],
    launchCmd: 'streamlit run app.py --server.port 8503',
    localUrl: 'https://credit-risk-stress.streamlit.app/',
    links: {
      github: 'https://github.com/aliraza-ai-dev/credit-risk-stress-workbench',
      demo: 'https://credit-risk-stress.streamlit.app/'
    }
  },
  {
    slug: 'inventory-risk-workbench',
    folder: 'inventory-risk-workbench',
    category: 'Data Analyst',
    year: '2026',
    featured: false,
    chartType: 'bars',
    previewImage: '/projects/inventory-risk-workbench/result-main.png',
    gallery: imgList('inventory-risk-workbench', 6),
    title: 'Supply Chain Inventory, Lead-Time & Stockout Workbench',
    summary: 'Inventory risk and reorder analytics monitoring stock cover, lead-time variability, and stockout exposure across SKUs and warehouses.',
    metrics: [
      { label: 'Focus', value: 'Stock & Lead Time' },
      { label: 'App Tab', value: 'Overview + Visuals' },
      { label: 'Framework', value: 'Streamlit' }
    ],
    tags: ['Python', 'Pandas', 'Inventory', 'Streamlit', 'Matplotlib'],
    tools: ['Python', 'Pandas', 'NumPy', 'SQLite', 'Matplotlib', 'Seaborn', 'Streamlit'],
    problem: 'Balancing working capital against stockouts requires tracking demand velocity, supplier lead times, and safety buffers together.',
    solution: 'An inventory risk workbench evaluating stock coverage, lead-time delays, stockout flags, and supply shock scenarios.',
    processSteps: [
      'Load SKU/warehouse master data, movement logs, and shock scenarios; audit negative or missing stock.',
      'Compute stock cover, rolling demand/lead time, Z-scores, and stressed stockout exposure.',
      'Inspect visual charts, SKU watchlists, audit summary, and source code.'
    ],
    data: 'SKU/warehouse catalog records, daily inventory/movement logs, and supply disruption scenarios.',
    approach: 'Cleaned negative/missing counts, calculated coverage and stress scenarios, and visualized stock pressure and SKU watchlists.',
    results: 'Helped pinpoint high-risk SKUs and supply bottlenecks with interactive warehouse and scenario filters.',
    auditSummary: { sources: ['CSV', 'SQLite', 'JSON'], checks: ['negative_stock', 'lead_time_na', 'duplicates'], status: 'verified' },
    sourceFiles: ['app.py', 'src/prep.py', 'src/metrics.py', 'src/charts.py'],
    launchCmd: 'streamlit run app.py --server.port 8504',
    localUrl: 'https://inventory-stockout-risk.streamlit.app/',
    links: {
      github: 'https://github.com/aliraza-ai-dev/inventory-stockout-risk-workbench',
      demo: 'https://inventory-stockout-risk.streamlit.app/'
    }
  },
  {
    slug: 'healthcare-icu-workbench',
    folder: 'healthcare-icu-workbench',
    category: 'Data Analyst',
    year: '2026',
    featured: true,
    chartType: 'line',
    previewImage: '/projects/healthcare-icu-workbench/result-main.png',
    gallery: imgList('healthcare-icu-workbench', 6),
    title: 'Healthcare ICU Capacity, LOS & Readmission Workbench',
    summary: 'Hospital critical-care analytics combining encounter severity, lab risk, rolling ICU hours, Z-scores, and surge scenarios.',
    metrics: [
      { label: 'Encounters', value: '5+5 + Daily Log' },
      { label: 'Stats', value: 'Z-Score + 7d Roll' },
      { label: 'Scenarios', value: '3 Surge Modes' }
    ],
    tags: ['Python', 'Pandas', 'Healthcare', 'Z-Score', 'Streamlit'],
    tools: ['Python', 'Pandas', 'NumPy', 'SQLite', 'Matplotlib', 'Seaborn', 'Streamlit'],
    problem: 'Static bed counts and unadjusted averages can miss rising ICU acuity and readmission risk ahead of seasonal or bed-lockout surges.',
    solution: 'A critical-care analytics workbench combining encounter severity, lab risk, rolling ICU hours, Z-scores, and surge scenarios.',
    processSteps: [
      'Load encounter admissions CSV, SQLite telemetry logs, and JSON surge scenarios; audit data quality.',
      'Impute missing fields and compute 7-day rolling ICU load, severity Z-scores, and surge projections.',
      'Explore 6 charts, ward/encounter tables, audit JSON, and source code.'
    ],
    data: 'Encounter admissions CSV, SQLite daily telemetry (ICU hours, bed-days, lab risk index, discharge readiness), and JSON surge scenarios.',
    approach: 'Audited and merged encounter and telemetry streams, engineered severity Z-scores and 7-day rolling ICU load, and modeled surge scenarios.',
    results: 'Delivered ward surge projections, severity/lab risk visuals, and an encounter risk watchlist in Streamlit.',
    auditSummary: { sources: ['CSV', 'SQLite', 'JSON'], checks: ['missing_vitals', 'los_bounds', 'duplicates'], status: 'verified' },
    sourceFiles: ['app.py', 'src/prep.py', 'src/metrics.py', 'src/charts.py'],
    launchCmd: 'streamlit run app.py --server.port 8505',
    localUrl: 'https://healthcare-icu-capacity.streamlit.app/',
    links: {
      github: 'https://github.com/aliraza-ai-dev/healthcare-icu-capacity-workbench',
      demo: 'https://healthcare-icu-capacity.streamlit.app/'
    }
  },
  {
    slug: 'saas-revenue-churn-workbench',
    folder: 'saas-revenue-churn-workbench',
    category: 'Data Analyst',
    year: '2026',
    featured: true,
    chartType: 'area',
    previewImage: '/projects/saas-revenue-churn-workbench/result-main.png',
    gallery: imgList('saas-revenue-churn-workbench', 6),
    title: 'SaaS Revenue, Cohort Retention & Churn Risk Workbench',
    summary: 'Subscription revenue and retention analytics across 180 accounts and 1,080 monthly billing rows with NRR, cohort heatmaps, and 6 charts.',
    metrics: [
      { label: 'Billing Rows', value: '1,080 (180 Accts)' },
      { label: 'Charts', value: '6 Visuals' },
      { label: 'Retention Metric', value: 'NRR + Cohorts' }
    ],
    tags: ['Python', 'Pandas', 'SaaS MRR', 'Cohort Analysis', 'Streamlit'],
    tools: ['Python', 'Pandas', 'NumPy', 'SQLite', 'Matplotlib', 'Seaborn', 'Streamlit'],
    problem: 'Headline MRR growth can hide seat under-utilization, support friction, and cohort churn under macroeconomic budget contractions.',
    solution: 'A SaaS MRR and churn workbench computing net retention, seat utilization, 3-month rolling usage/tickets, and scenario risk MRR.',
    processSteps: [
      'Load 180-account CSV, 1,080-row SQLite billing logs, and JSON macro shocks; audit duplicates and invalid MRR.',
      'Engineer net MRR movements, NRR, rolling usage/ticket trends, MRR Z-scores, and scenario risk MRR.',
      'Inspect 6 charts, tier/cohort tables, account watchlists, audit JSON, and source code.'
    ],
    data: '180-account master CSV, 1,080-row SQLite monthly billing/usage table, and JSON macro shock scenarios.',
    approach: 'Engineered expansion, contraction, and churned MRR, Net Revenue Retention (NRR), seat utilization, 3-month rolling usage/tickets, and scenario risk MRR.',
    results: 'Built a 6-chart Streamlit workbench with interactive scenario selection, ticket thresholds, cohort churn heatmaps, and account watchlists.',
    auditSummary: { sources: ['CSV', 'SQLite', 'JSON'], checks: ['negative_mrr', 'missing_seats', 'duplicates'], status: 'verified' },
    sourceFiles: ['app.py', 'src/saas_prep.py', 'src/saas_metrics.py', 'src/saas_charts.py'],
    launchCmd: 'streamlit run app.py --server.port 8506',
    localUrl: 'https://saas-revenue-churn.streamlit.app/',
    links: {
      github: 'https://github.com/aliraza-ai-dev/saas-revenue-churn-workbench',
      demo: 'https://saas-revenue-churn.streamlit.app/'
    }
  },
  {
    slug: 'energy-grid-risk-workbench',
    folder: 'energy-grid-risk-workbench',
    category: 'Data Analyst',
    year: '2026',
    featured: true,
    chartType: 'line',
    previewImage: '/projects/energy-grid-risk-workbench/result-main.png',
    gallery: imgList('energy-grid-risk-workbench', 6),
    title: 'Energy Grid & Renewable Load Balancing Risk Workbench',
    summary: 'Power grid telemetry and stress analytics across 60 substations and 1,440 intervals tracking net load, reserve margins, and MW deficits.',
    metrics: [
      { label: 'Telemetry Rows', value: '1,440 (60 Subs)' },
      { label: 'Charts', value: '6 Visuals' },
      { label: 'Stress Models', value: '3 Grid Shocks' }
    ],
    tags: ['Python', 'Pandas', 'Energy Grid', 'Time Series', 'Streamlit'],
    tools: ['Python', 'Pandas', 'NumPy', 'SQLite', 'Matplotlib', 'Seaborn', 'Streamlit'],
    problem: 'Variable renewable generation and peak demand shifts create overload and deficit risks that average capacity figures conceal.',
    solution: 'A grid reliability workbench tracking net load, renewable share, reserve margins, Z-scores, and MW deficits under stress scenarios.',
    processSteps: [
      'Load 60-substation CSV, 1,440-row SQLite interval logs, and JSON grid shocks; audit invalid load/capacity.',
      'Compute net load, capacity utilization, 6-period rolling metrics, net-load Z-scores, and MW deficits.',
      'View 6 charts, zone/region heatmaps, substation watchlists, audit JSON, and source code.'
    ],
    data: '60-substation master CSV, 1,440-row SQLite interval telemetry, and JSON grid stress scenarios (heatwave, renewable drop, line trip).',
    approach: 'Computed net load, renewable share, capacity utilization, reserve margins, 6-period rolling stats, net-load Z-scores, and scenario MW deficits.',
    results: 'Created an interactive grid risk workbench with 6 charts, zone-region heatmaps, health sliders, and substation watchlists.',
    auditSummary: { sources: ['CSV', 'SQLite', 'JSON'], checks: ['negative_load', 'missing_health', 'duplicates'], status: 'verified' },
    sourceFiles: ['app.py', 'src/grid_prep.py', 'src/grid_metrics.py', 'src/grid_charts.py'],
    launchCmd: 'streamlit run app.py --server.port 8507',
    localUrl: 'https://energy-grid-load.streamlit.app/',
    links: {
      github: 'https://github.com/aliraza-ai-dev/energy-grid-load-risk-workbench',
      demo: 'https://energy-grid-load.streamlit.app/'
    }
  },
  {
    slug: 'ecommerce-fraud-returns-workbench',
    folder: 'ecommerce-fraud-returns-workbench',
    category: 'Data Analyst',
    year: '2026',
    featured: true,
    chartType: 'bars',
    previewImage: '/projects/ecommerce-fraud-returns-workbench/result-main.png',
    gallery: imgList('ecommerce-fraud-returns-workbench', 6),
    title: 'E-Commerce Marketplace Fraud, Return & Unit Economics Workbench',
    summary: 'Marketplace unit-economics and risk workbench across 90 sellers and 1,800 settlements analyzing net GMV, return/chargeback rates, and leakage.',
    metrics: [
      { label: 'Settlement Rows', value: '1,800 (90 Sellers)' },
      { label: 'Charts', value: '6 Visuals' },
      { label: 'Risk Signals', value: 'Returns + Chargebacks' }
    ],
    tags: ['Python', 'Pandas', 'Unit Economics', 'Fraud Risk', 'Streamlit'],
    tools: ['Python', 'Pandas', 'NumPy', 'SQLite', 'Matplotlib', 'Seaborn', 'Streamlit'],
    problem: 'High-return categories, chargebacks, and shipping/commission dynamics can erode marketplace margin during sales peaks or fraud spikes.',
    solution: 'A marketplace risk workbench tracking net GMV, return and chargeback rates, platform take, return Z-scores, and scenario leakage.',
    processSteps: [
      'Load 90-seller CSV, 1,800-row SQLite settlements, and JSON shocks; audit negative/missing values and duplicates.',
      'Compute net GMV, return rate %, chargebacks per 100 orders, 7-day rolling averages, Z-scores, and leakage.',
      'Explore 6 charts, category/seller tables, audit JSON, and source code.'
    ],
    data: '90-seller catalog CSV, 1,800-row SQLite order settlement logs, and JSON marketplace shock scenarios.',
    approach: 'Calculated net GMV, return rate %, chargebacks per 100 orders, platform take, 7-day rolling GMV/refunds, return Z-scores, and scenario leakage.',
    results: 'Delivered 6 visual analytics charts, fulfillment/category heatmaps, seller tenure filters, and high-risk seller watchlists.',
    auditSummary: { sources: ['CSV', 'SQLite', 'JSON'], checks: ['negative_refunds', 'invalid_orders', 'duplicates'], status: 'verified' },
    sourceFiles: ['app.py', 'src/marketplace_prep.py', 'src/marketplace_metrics.py', 'src/marketplace_charts.py'],
    launchCmd: 'streamlit run app.py --server.port 8508',
    localUrl: 'https://ecommerce-fraud-returns.streamlit.app/',
    links: {
      github: 'https://github.com/aliraza-ai-dev/ecommerce-fraud-returns-workbench',
      demo: 'https://ecommerce-fraud-returns.streamlit.app/'
    }
  },
  {
    slug: 'customer-churn-ltv-workbench',
    folder: 'customer-churn-ltv-workbench',
    category: 'Data Analyst',
    year: '2026',
    featured: true,
    chartType: 'area',
    previewImage: '/projects/customer-churn-ltv-workbench/result-main.png',
    gallery: imgList('customer-churn-ltv-workbench', 6),
    title: 'Telecom Customer LTV, Churn & Retention Elasticity Workbench',
    summary: 'Subscription retention and LTV analytics across 200 customers and 2,400 monthly records modeling ARPU, churn hazard, and LTV at risk.',
    metrics: [
      { label: 'Billing Rows', value: '2,400 (200 Custs)' },
      { label: 'Charts', value: '6 Visuals' },
      { label: 'Core Metric', value: 'Est. LTV & Hazard' }
    ],
    tags: ['Python', 'Pandas', 'Customer LTV', 'Churn', 'Streamlit'],
    tools: ['Python', 'Pandas', 'NumPy', 'SQLite', 'Matplotlib', 'Seaborn', 'Streamlit'],
    problem: 'Monthly churn and support spikes erode customer lifetime value across contract tiers and regions under price wars or service disruptions.',
    solution: 'A customer LTV and retention workbench modeling ARPU, rolling usage/support spikes, billing Z-scores, tenure cohorts, and LTV at risk.',
    processSteps: [
      'Load 200-customer CSV, 2,400-row SQLite billing logs, and JSON shocks; audit invalid tenure and negative bills.',
      'Engineer ARPU, 3-month rolling spikes, billing Z-scores, tenure cohorts, estimated LTV, and LTV at risk.',
      'Inspect 6 charts, contract/customer tables, audit JSON, and source code.'
    ],
    data: '200-customer profile CSV, 2,400-row SQLite monthly usage/billing table, and JSON retention shock scenarios.',
    approach: 'Engineered ARPU, 3-month rolling usage/support spikes, billing Z-scores, tenure cohorts, estimated LTV, and scenario-adjusted LTV at risk.',
    results: 'Built a 6-chart retention workbench with contract shock comparisons, cohort-contract heatmaps, and customer risk watchlists.',
    auditSummary: { sources: ['CSV', 'SQLite', 'JSON'], checks: ['negative_billing', 'missing_satisfaction', 'duplicates'], status: 'verified' },
    sourceFiles: ['app.py', 'src/churn_prep.py', 'src/churn_metrics.py', 'src/churn_charts.py'],
    launchCmd: 'streamlit run app.py --server.port 8509',
    localUrl: 'https://customer-ltv-churn.streamlit.app/',
    links: {
      github: 'https://github.com/aliraza-ai-dev/customer-ltv-churn-workbench',
      demo: 'https://customer-ltv-churn.streamlit.app/'
    }
  },
  {
    slug: 'global-logistics-risk-workbench',
    folder: 'global-logistics-risk-workbench',
    category: 'Data Analyst',
    year: '2026',
    featured: true,
    chartType: 'line',
    previewImage: '/projects/global-logistics-risk-workbench/result-main.png',
    gallery: imgList('global-logistics-risk-workbench', 6),
    title: 'Global Logistics Delay, Freight Cost & Reliability Workbench',
    summary: 'Multi-modal freight analytics across 150 lanes and 2,400 shipment records tracking transit delays, cost/kg, and disruption cost shocks.',
    metrics: [
      { label: 'Shipment Rows', value: '2,400 (150 Lanes)' },
      { label: 'Charts', value: '6 Visuals' },
      { label: 'Modes', value: 'Ocean, Air, Rail, Road' }
    ],
    tags: ['Python', 'Pandas', 'Logistics', 'Supply Chain', 'Streamlit'],
    tools: ['Python', 'Pandas', 'NumPy', 'SQLite', 'Matplotlib', 'Seaborn', 'Streamlit'],
    problem: 'Port congestion, carrier reliability gaps, and fuel/delay surcharges inflate freight costs across global trade corridors.',
    solution: 'A logistics analytics workbench evaluating freight spend, cost/kg, rolling delays, delay Z-scores, and disruption cost scenarios.',
    processSteps: [
      'Load 150-lane CSV, 2,400-row SQLite shipment logs, and JSON scenarios; audit negative weight/cost and duplicates.',
      'Compute effective cost/kg, 5-day rolling delay/spend, delay Z-scores, on-time flags, and stressed costs.',
      'Explore 6 charts, mode/lane tables, audit JSON, and source code.'
    ],
    data: '150-lane/carrier CSV, 2,400-row SQLite shipment tracking logs, and JSON disruption scenarios.',
    approach: 'Computed effective cost/kg, 5-day rolling delay/spend, delay Z-scores, on-time flags, and scenario-stressed freight costs.',
    results: 'Completed the 10-project portfolio with 6 charts, corridor-mode delay heatmaps, reliability sliders, and lane watchlists.',
    auditSummary: { sources: ['CSV', 'SQLite', 'JSON'], checks: ['negative_weight', 'negative_cost', 'duplicates'], status: 'verified' },
    sourceFiles: ['app.py', 'src/logistics_prep.py', 'src/logistics_metrics.py', 'src/logistics_charts.py'],
    launchCmd: 'streamlit run app.py --server.port 8510',
    localUrl: 'https://global-logistics-delay.streamlit.app/',
    links: {
      github: 'https://github.com/aliraza-ai-dev/global-logistics-delay-workbench',
      demo: 'https://global-logistics-delay.streamlit.app/'
    }
  },
  {
    slug: 'aura-ai-flutter',
    id: 'aura-ai-flutter',
    folder: 'flutter-aura-ai',
    category: 'Apps',
    year: '2026',
    period: 'Mar 2026 \u2013 Present',
    featured: true,
    previewImage: '/projects/flutter-aura-ai/result-main.png',
    gallery: ['/projects/flutter-aura-ai/result-main.png'],
    title: 'AuraAI \u2014 Multi-Model AI Chat SaaS App',
    summary: 'Multi-model AI chat SaaS mobile app built with Flutter and Firebase giving unified access to Claude, GPT-4o, and Gemini.',
    metrics: ['4 AI Models', '7 Template Categories', 'Pro Subscription'],
    tags: ['Flutter', 'Dart', 'Firebase', 'Multi-Model AI', 'SaaS'],
    tools: ['Flutter', 'Dart', 'Firebase', 'Claude API', 'OpenAI API', 'Gemini API'],
    problem: 'Users switching across multiple AI assistants face fragmented chat histories, inconsistent prompt workflows, and separate billing/usage tracking.',
    solution: 'Built a unified Flutter and Firebase SaaS mobile workspace with multi-model routing, prompt templates, chat folders, daily usage limits, and dark/light theming.',
    processSteps: ['Multi-Model Architecture', 'Prompt & Folder UX', 'Usage & Subscription Flow'],
    data: 'User chat threads, model selections, prompt templates, usage quotas, and subscription states stored in Firebase.',
    approach: 'Designed a modular Flutter UI with model-tagged conversations, categorized prompt templates, folder organization, and theme switching.',
    results: 'Delivered an end-to-end multi-model AI chat SaaS mobile experience covering splash, chat folders, prompt templates, and settings.',
    auditSummary: { sources: ['Firebase', 'REST LLM APIs'], checks: ['quota_limits', 'model_routing', 'session_sync'], status: 'verified' },
    sourceFiles: ['lib/main.dart', 'lib/screens/home_screen.dart', 'lib/screens/templates_screen.dart', 'lib/screens/settings_screen.dart'],
    launchCmd: 'flutter run',
    localUrl: '',
    links: {
      github: 'https://github.com/aliraza-ai-dev/aura-ai',
      demo: '',
    },
  },
  {
    slug: 'insightboard-flutter',
    id: 'insightboard-flutter',
    folder: 'flutter-insightboard',
    category: 'Apps',
    year: '2026',
    period: 'Nov 2025 \u2013 Mar 2026',
    featured: true,
    previewImage: '/projects/flutter-insightboard/result-main.png',
    gallery: ['/projects/flutter-insightboard/result-main.png'],
    title: 'InsightBoard \u2014 AI-Powered Dashboard & Analytics',
    summary: 'AI-powered business analytics mobile dashboard with real-time KPIs, sparklines, Claude AI insights, and anomaly detection.',
    metrics: ['4 Interactive Screens', 'Claude AI Insights', 'Anomaly Detection'],
    tags: ['Flutter', 'Firebase', 'Claude AI', 'Business Analytics', 'fl_chart'],
    tools: ['Flutter', 'Dart', 'Firebase', 'Claude AI', 'fl_chart'],
    problem: 'Business teams need mobile visibility into revenue, orders, regional breakdowns, and sudden metric anomalies without waiting on static desktop reports.',
    solution: 'Built an AI-powered Flutter analytics dashboard featuring real-time KPI sparklines, Claude AI insight banners, regional revenue breakdowns, growth trends, and weekly activity heatmaps.',
    processSteps: ['KPI & Chart Layout', 'Anomaly & Trend Views', 'Claude AI Insight Layer'],
    data: 'Revenue, orders, growth metrics, regional distribution, and time-series activity logs.',
    approach: 'Combined sparkline KPI cards, regional and growth charts, and weekly heatmaps with automated anomaly alerts and natural-language AI recommendations.',
    results: 'Created a mobile executive analytics experience highlighting actionable recommendations and unusual metric shifts at a glance.',
    auditSummary: { sources: ['CSV/Excel', 'Firebase', 'Claude AI'], checks: ['anomaly_detection', 'kpi_trends', 'export_ready'], status: 'verified' },
    sourceFiles: ['lib/main.dart', 'lib/screens/dashboard_screen.dart', 'lib/screens/ai_insights_screen.dart', 'lib/screens/reports_screen.dart'],
    launchCmd: 'flutter run',
    localUrl: '',
    links: {
      github: 'https://github.com/aliraza-ai-dev/insightboard',
      demo: '',
    },
  },
  {
    slug: 'noor-flutter',
    id: 'noor-flutter',
    folder: 'flutter-noor',
    category: 'Apps',
    year: '2026',
    period: 'Sep 2025 \u2013 Feb 2026',
    featured: true,
    previewImage: '/projects/flutter-noor/result-main.png',
    gallery: ['/projects/flutter-noor/result-main.png'],
    title: 'Noor \u2014 AI-Powered Islamic Companion App',
    summary: 'Comprehensive Flutter + Firebase Islamic companion featuring Namaz tracking, 330+ Hadees, 239+ Duas, Tasbih, Qibla, social features, and Claude AI Q&A.',
    metrics: ['62 Screens', '330+ Hadees & 239+ Duas', 'Live on Play Store'],
    tags: ['Flutter', 'Firebase', 'Claude AI', 'RTL Support', 'Play Store'],
    tools: ['Flutter', 'Firebase Auth', 'Cloud Firestore', 'Firebase Storage', 'Claude API', 'FCM'],
    problem: 'Daily spiritual habits, authentic Islamic references, prayer reminders, and community engagement are often scattered across disconnected tools.',
    solution: 'Engineered a 62-screen Flutter and Firebase app with smart Namaz & Qaza tracking, Tasbih counter, Qibla compass, 330+ Hadees, 239+ Duas, 30 Waqiyat, social features, and Claude-powered Noor AI.',
    processSteps: ['Core Worship & Content', 'Claude Q&A & Social', 'RTL, Push & Play Store'],
    data: 'Prayer logs, streaks, Duas, Hadees, Waqiyat, social interactions, and Firestore collections with custom RTL support.',
    approach: 'Structured modular services and Firestore collections with adaptive prayer reminders, shareable streak/greeting cards, and admin CRUD management.',
    results: 'Shipped a full-featured Islamic companion with 62 screens, 9 services, and 14+ Firestore collections live on Google Play Store (com.digitalbhera.noor).',
    auditSummary: { sources: ['Firestore', 'Claude API', 'FCM'], checks: ['rtl_layout', 'streak_sync', 'play_release'], status: 'verified' },
    sourceFiles: ['lib/main.dart', 'lib/services/noor_ai_service.dart', 'lib/screens/namaz_tracker.dart', 'lib/screens/tasbih_screen.dart'],
    launchCmd: 'flutter run',
    localUrl: 'https://play.google.com/store/apps/details?id=com.digitalbhera.noor&hl=bn',
    links: {
      github: 'https://github.com/aliraza-ai-dev/noor-app',
      demo: 'https://play.google.com/store/apps/details?id=com.digitalbhera.noor&hl=bn',
    },
  },
  {
    slug: 'fitgenius-flutter',
    id: 'fitgenius-flutter',
    folder: 'flutter-fitgenius',
    category: 'Apps',
    year: '2025',
    period: 'Aug 2025 \u2013 Dec 2025',
    featured: true,
    previewImage: '/projects/flutter-fitgenius/result-main.png',
    gallery: ['/projects/flutter-fitgenius/result-main.png'],
    title: 'FitGenius \u2014 AI-Powered Health & Fitness Coach App',
    summary: 'AI-powered health and fitness companion built with Flutter and Firebase offering personalized workouts, meal plans, body analysis, and habit coaching.',
    metrics: ['AI Workout & Meal Plans', 'Body Analysis & BMI/BMR', 'Streaks & Weekly Reports'],
    tags: ['Flutter', 'Firebase', 'AI Coaching', 'Health & Fitness', 'Dark UI'],
    tools: ['Flutter', 'Dart', 'Firebase', 'OpenAI / Claude API', 'Push Notifications'],
    problem: 'Basic fitness loggers track numbers passively without adapting workouts, nutrition, or coaching nudges to the user\'s evolving progress and consistency.',
    solution: 'Built FitGenius with Flutter and Firebase to combine AI workout generation, AI meal planning, body progress analysis, water/weight/step tracking, BMI/BMR insights, and adaptive reminders.',
    processSteps: ['Habit & Health Tracking', 'AI Coach Prompts', 'Progress & Weekly Reports'],
    data: 'Workouts, meals, hydration, weight, steps, BMI/BMR metrics, streaks, and weekly summaries.',
    approach: 'Connected user goals, streak state, and progress logs into context-aware AI coaching prompts inside a dark UI.',
    results: 'Delivered an adaptive personal health and fitness coach app with habit streaks, activity rings, and AI-generated weekly reports.',
    auditSummary: { sources: ['Firebase', 'LLM Coaching API'], checks: ['goal_context', 'streak_nudges', 'macro_calc'], status: 'verified' },
    sourceFiles: ['lib/main.dart', 'lib/screens/workout_screen.dart', 'lib/screens/progress_screen.dart', 'lib/screens/profile_screen.dart'],
    launchCmd: 'flutter run',
    localUrl: '',
    links: {
      github: 'https://github.com/aliraza-ai-dev/fitgenius',
      demo: '',
    },
  },
  {
    "slug": "procureflow",
    "id": "procureflow",
    "folder": "procureflow",
    "category": "Machine Learning",
    "year": "2026",
    "featured": true,
    "previewImage": "/projects/procureflow/result-main.svg",
    "gallery": [
      "/projects/procureflow/result-main.svg"
    ],
    "title": "ProcureFlow | Supplier selection and delivery risk",
    "summary": "Compare four quotes under a budget and deadline. See why the cheapest supplier fails and how stock pressure changes delivery risk.",
    "metrics": [
      {
        "label": "Quotes",
        "value": "4"
      },
      {
        "label": "Recall",
        "value": "81.7%"
      },
      {
        "label": "Precision",
        "value": "43.3%"
      }
    ],
    "tags": [
      "Python",
      "Logistic regression",
      "TF-IDF",
      "FastAPI"
    ],
    "tools": [
      "Python",
      "Logistic regression",
      "TF-IDF",
      "FastAPI"
    ],
    "problem": "Can a buyer find the cheapest eligible supplier and identify orders that need closer review?",
    "solution": "Match a request to the product catalog, reject infeasible quotes and rank the remaining offers by landed cost. A separate classifier flags potential delays against the supplier’s own promise.",
    "processSteps": [
      "Match the requested item",
      "Check quantity, lead time, cost and rating",
      "Review late-delivery risk"
    ],
    "data": "6,000 synthetic orders and four fictional suppliers. The browser uses keyword matching. The Python service uses character TF-IDF.",
    "results": "Dune Parts met the five-day deadline at SAR 15,000. On 1,200 simulated test orders the classifier caught 250 of 306 delays and raised 327 false alarms. No orders are placed.",
    "auditSummary": {
      "cutoff": 0.22,
      "misses": 56,
      "false_alarms": 327
    },
    "sourceFiles": [
      "api.py",
      "engine.py",
      "export_demo.py",
      "risk.py",
      "test_app.py",
      "ProcureFlow.ipynb"
    ],
    "links": {
      "github": "https://github.com/aliraza-ai-dev/ali-raza-portfolio/tree/main/applied-ai/ProcureFlow",
      "demo": "/demos/procureflow/"
    }
  },
  {
    "slug": "docuarabia",
    "id": "docuarabia",
    "folder": "docuarabia",
    "category": "Machine Learning",
    "year": "2026",
    "featured": true,
    "previewImage": "/projects/docuarabia/result-main.svg",
    "gallery": [
      "/projects/docuarabia/result-main.svg"
    ],
    "title": "DocuArabia | Arabic and English invoice review",
    "summary": "Trace amounts to their source lines, check the arithmetic and review suggested labels without changing the original invoice.",
    "metrics": [
      {
        "label": "Fields",
        "value": "4"
      },
      {
        "label": "Label probes",
        "value": "24"
      },
      {
        "label": "Correct hints",
        "value": "13"
      }
    ],
    "tags": [
      "Python",
      "NLP",
      "Tesseract",
      "FastAPI"
    ],
    "tools": [
      "Python",
      "NLP",
      "Tesseract",
      "FastAPI"
    ],
    "problem": "How can a reviewer spot inconsistent invoice totals without silently filling missing amounts?",
    "solution": "Normalize Arabic, Persian and Western digits. Match known fields exactly and suggest unfamiliar labels with a nearest-neighbor classifier using character pairs.",
    "processSteps": [
      "Normalize digits",
      "Match labels to source lines",
      "Reconcile the amounts and flag exceptions"
    ],
    "data": "Fictional invoices and 24 hand-written test labels. The web demo accepts text. The local API supports optional Tesseract OCR.",
    "results": "The classifier correctly suggested 13 of 16 relevant labels and rejected eight unrelated labels. Three labels were missed. OCR was checked on one English image. Arabic scans remain unverified.",
    "auditSummary": {
      "missed_labels": 3,
      "similarity_cutoff": 0.75,
      "margin": 0.1
    },
    "sourceFiles": [
      "api.py",
      "benchmark.py",
      "engine.py",
      "labels.py",
      "test_app.py",
      "DocuArabia.ipynb"
    ],
    "links": {
      "github": "https://github.com/aliraza-ai-dev/ali-raza-portfolio/tree/main/applied-ai/DocuArabia",
      "demo": "/demos/docuarabia/"
    }
  },
  {
    "slug": "visionguard",
    "id": "visionguard",
    "folder": "visionguard",
    "category": "Machine Learning",
    "year": "2026",
    "featured": true,
    "previewImage": "/projects/visionguard/result-main.svg",
    "gallery": [
      "/projects/visionguard/result-main.svg"
    ],
    "title": "VisionGuard | Restricted zone monitoring",
    "summary": "Move a zone boundary and compare an isolated detection with sustained activity over eight frames.",
    "metrics": [
      {
        "label": "Test clips",
        "value": "1,200"
      },
      {
        "label": "Recall",
        "value": "95.5%"
      },
      {
        "label": "Precision",
        "value": "78.4%"
      }
    ],
    "tags": [
      "Python",
      "Computer vision",
      "Logistic regression",
      "FastAPI"
    ],
    "tools": [
      "Python",
      "Computer vision",
      "Logistic regression",
      "FastAPI"
    ],
    "problem": "How many unnecessary reviews can a sequence model avoid compared with flagging every single detection?",
    "solution": "Use the bottom midpoint of each box to estimate zone occupancy. Summarize eight scores by peak, mean, hit count and adjacent pairs, then classify the clip.",
    "processSteps": [
      "Map boxes to the floor zone",
      "Summarize eight successive frames",
      "Compare two rules and a logistic model"
    ],
    "data": "6,000 simulated clips across training, validation and test. The offline scenes use scripted detections. The optional image endpoint requires separate detector weights.",
    "results": "The model flagged 404 of 423 sustained entries and raised 111 false alarms, compared with 424 false alarms for the any-hit rule. Recall fell to 78.6% under higher simulated dropout. This is an educational prototype.",
    "auditSummary": {
      "threshold": 0.25,
      "misses": 19,
      "real_camera_evaluation": false
    },
    "sourceFiles": [
      "api.py",
      "clips.py",
      "engine.py",
      "export_demo.py",
      "test_app.py",
      "VisionGuard.ipynb"
    ],
    "links": {
      "github": "https://github.com/aliraza-ai-dev/ali-raza-portfolio/tree/main/applied-ai/VisionGuard",
      "demo": "/demos/visionguard/"
    }
  },
  {
    "slug": "demandiq",
    "id": "demandiq",
    "folder": "demandiq",
    "category": "Machine Learning",
    "year": "2026",
    "featured": true,
    "previewImage": "/projects/demandiq/result-main.svg",
    "gallery": [
      "/projects/demandiq/result-main.svg"
    ],
    "title": "DemandIQ | Next-day demand forecasting",
    "summary": "Explore a 56-day backtest across 12 store and product combinations. Adjust stock and buffer to turn a sales forecast into an order quantity.",
    "metrics": [
      {
        "label": "Series",
        "value": "12"
      },
      {
        "label": "Model WAPE",
        "value": "8.81%"
      },
      {
        "label": "Baseline WAPE",
        "value": "15.51%"
      }
    ],
    "tags": [
      "Python",
      "Forecasting",
      "Gradient boosting",
      "FastAPI"
    ],
    "tools": [
      "Python",
      "Forecasting",
      "Gradient boosting",
      "FastAPI"
    ],
    "problem": "How much should a store replenish tomorrow, and how far could actual demand differ from the forecast?",
    "solution": "Fit boosted trees on historical sales, compare against the same weekday last week and estimate a range using the previous 28 absolute errors.",
    "processSteps": [
      "Create lagged sales features",
      "Backtest in time order",
      "Subtract current stock from the buffered target"
    ],
    "data": "4,380 synthetic daily observations. The dashboard uses precomputed forecasts. The Python runner also accepts 365 consecutive days of sales in CSV format.",
    "results": "For Riyadh coffee, WAPE was 8.81% versus 15.51% for the weekly baseline. A forecast of 103.1 units, a 10% buffer and 45 units in stock gave a suggested order of 69.",
    "auditSummary": {
      "range_hits": 628,
      "test_days": 672,
      "horizon_days": 1
    },
    "sourceFiles": [
      "api.py",
      "benchmark.py",
      "engine.py",
      "export_demo.py",
      "sales.py",
      "test_app.py",
      "DemandIQ.ipynb"
    ],
    "links": {
      "github": "https://github.com/aliraza-ai-dev/ali-raza-portfolio/tree/main/applied-ai/DemandIQ",
      "demo": "/demos/demandiq/"
    }
  },
  {
    "slug": "modelops",
    "id": "modelops",
    "folder": "modelops",
    "category": "Machine Learning",
    "year": "2026",
    "featured": true,
    "previewImage": "/projects/modelops/result-main.svg",
    "gallery": [
      "/projects/modelops/result-main.svg"
    ],
    "title": "ModelOps | Model monitoring and release checks",
    "summary": "Replay eight audit batches from a hydraulic test rig. See why perfect validation recall still led to a release hold.",
    "metrics": [
      {
        "label": "Cycles",
        "value": "2,205"
      },
      {
        "label": "Audit recall",
        "value": "67.68%"
      },
      {
        "label": "Decision",
        "value": "Hold"
      }
    ],
    "tags": [
      "Python",
      "MLOps",
      "Random forest",
      "FastAPI"
    ],
    "tools": [
      "Python",
      "MLOps",
      "Random forest",
      "FastAPI"
    ],
    "problem": "Will a leakage classifier transfer to another operating condition, and what can we measure before labels arrive?",
    "solution": "Compare three random forests on separate cooler settings. Check validation and audit recall alongside shifts in the ten sensor inputs.",
    "processSteps": [
      "Train on one operating condition",
      "Replay labeled and unlabeled batches",
      "Apply recall and input shift checks"
    ],
    "data": "UCI Condition Monitoring of Hydraulic Systems. The included data summarizes laboratory cycles. Attribution and CC BY 4.0 license details are in the repository.",
    "results": "The depth-five forest detected 222 of 328 audit leaks after perfect validation recall. Temperature shifted by 6.771 training standard deviations. The local gate blocked release even at a 65% recall floor.",
    "auditSummary": {
      "missed_leaks": 106,
      "audit_cycles": 741,
      "shift_limit": 2
    },
    "sourceFiles": [
      "api.py",
      "engine.py",
      "export_demo.py",
      "monitor.py",
      "test_app.py",
      "ModelOps.ipynb"
    ],
    "links": {
      "github": "https://github.com/aliraza-ai-dev/ali-raza-portfolio/tree/main/applied-ai/ModelOps",
      "demo": "/demos/modelops/"
    }
  },
  {
    "slug": "citelane",
    "id": "citelane",
    "folder": "citelane",
    "category": "Machine Learning",
    "year": "2026",
    "featured": true,
    "previewImage": "/projects/citelane/result-main.svg",
    "gallery": [
      "/projects/citelane/result-main.svg"
    ],
    "title": "CiteLane | Contract RAG assistant",
    "summary": "Inspect source passages in the web demo. Run the local Ollama app to generate drafts with citations and check each quote.",
    "metrics": [
      {
        "label": "Context hits",
        "value": "1,953"
      },
      {
        "label": "Hit@3",
        "value": "85.21%"
      },
      {
        "label": "Tests",
        "value": "11 passed"
      }
    ],
    "tags": [
      "RAG",
      "Ollama",
      "SQLite",
      "Python API"
    ],
    "tools": [
      "Python",
      "RAG",
      "Ollama",
      "SQLite",
      "Python API"
    ],
    "problem": "Can a reviewer trace each generated claim to the retrieved text?",
    "solution": "Pass up to three excerpts to a local model. Withhold the entire draft if a reference is invalid or a quotation is missing from its cited passage.",
    "processSteps": [
      "Select one contract",
      "Retrieve evidence",
      "Validate references and quotes"
    ],
    "data": "2,788 selected passages from 432 CUAD contracts, covering six clause types. Adapted from The Atticus Project under CC BY 4.0.",
    "results": "The context contained the expected topic in 1,953 of 2,292 trials. The cutoff lost 159 hits. Generation quality is unmeasured. Tests used a simulated model response.",
    "auditSummary": {
      "top_k": 3,
      "score_gate": 0.1,
      "trials": 2292,
      "live_generation_evaluated": false
    },
    "sourceFiles": [
      "retrieval.py",
      "rag.py",
      "server.py",
      "test_app.py"
    ],
    "links": {
      "github": "https://github.com/aliraza-ai-dev/ali-raza-portfolio/tree/main/contract-intelligence/CiteLane",
      "demo": "/demos/citelane/"
    }
  },
  {
    "slug": "vectorlane",
    "id": "vectorlane",
    "folder": "vectorlane",
    "category": "Machine Learning",
    "year": "2026",
    "featured": true,
    "previewImage": "/projects/vectorlane/result-main.svg",
    "gallery": [
      "/projects/vectorlane/result-main.svg"
    ],
    "title": "VectorLane | Semantic retrieval",
    "summary": "Compare exact words with learned text patterns. Explore an audit question where vectors help and a liability question where they fail.",
    "metrics": [
      {
        "label": "Dimensions",
        "value": "96"
      },
      {
        "label": "Hit@1",
        "value": "78.75%"
      },
      {
        "label": "Hit@3",
        "value": "92.15%"
      }
    ],
    "tags": [
      "LSA",
      "SQLite",
      "Cosine similarity"
    ],
    "tools": [
      "Python",
      "LSA",
      "SQLite",
      "Cosine similarity"
    ],
    "problem": "Can a passage rank first even if it shares no keywords with the question?",
    "solution": "Project TF-IDF features into 96 dimensions with truncated SVD. Rank normalized vectors by cosine similarity within the selected contract.",
    "processSteps": [
      "Fit word features",
      "Store passage vectors",
      "Compare paired rankings"
    ],
    "data": "2,788 selected passages from 432 CUAD contracts, covering six clause types. Adapted from The Atticus Project under CC BY 4.0.",
    "results": "Across 2,292 topic trials, LSA gained 364 first hits and lost 116 versus keyword overlap. The same 18 prompts recur across documents.",
    "auditSummary": {
      "first_hits": 1805,
      "net_gain": 248,
      "trials": 2292
    },
    "sourceFiles": [
      "vectors.py",
      "run.py",
      "benchmark.py"
    ],
    "links": {
      "github": "https://github.com/aliraza-ai-dev/ali-raza-portfolio/tree/main/contract-intelligence/VectorLane",
      "demo": "/demos/vectorlane/"
    }
  },
  {
    "slug": "evidencelane",
    "id": "evidencelane",
    "folder": "evidencelane",
    "category": "Machine Learning",
    "year": "2026",
    "featured": true,
    "previewImage": "/projects/evidencelane/result-main.svg",
    "gallery": [
      "/projects/evidencelane/result-main.svg"
    ],
    "title": "EvidenceLane | Contract search",
    "summary": "Search one contract at a time and compare keyword overlap with BM25 using the same questions.",
    "metrics": [
      {
        "label": "Trials",
        "value": "2,292"
      },
      {
        "label": "Hit@1",
        "value": "67.93%"
      },
      {
        "label": "MRR",
        "value": "0.7144"
      }
    ],
    "tags": [
      "BM25",
      "NLP",
      "Search ranking"
    ],
    "tools": [
      "Python",
      "BM25",
      "NLP",
      "Search ranking"
    ],
    "problem": "Which lexical search method brings the right topic to the top?",
    "solution": "Rank excerpts within one contract and compare the first relevant position for 18 question templates across 164 eligible contracts.",
    "processSteps": [
      "Tokenize the question",
      "Rank contract passages",
      "Compare topic matches"
    ],
    "data": "2,788 selected passages from 432 CUAD contracts, covering six clause types. Adapted from The Atticus Project under CC BY 4.0.",
    "results": "Overlap returned the right topic first in 1,557 trials versus 1,500 for BM25. A topic match does not guarantee an answer.",
    "auditSummary": {
      "templates": 18,
      "contracts": 164,
      "trials": 2292
    },
    "sourceFiles": [
      "search.py",
      "evaluate.py",
      "test_search.py"
    ],
    "links": {
      "github": "https://github.com/aliraza-ai-dev/ali-raza-portfolio/tree/main/contract-intelligence/EvidenceLane",
      "demo": "/demos/evidencelane/"
    }
  },
  {
    "slug": "clausedesk",
    "id": "clausedesk",
    "folder": "clausedesk",
    "category": "Machine Learning",
    "year": "2026",
    "featured": true,
    "previewImage": "/projects/clausedesk/result-main.svg",
    "gallery": [
      "/projects/clausedesk/result-main.svg"
    ],
    "title": "ClauseDesk | Contract classification",
    "summary": "Classify a clause into six topics and see which predictions a reviewer should check first.",
    "metrics": [
      {
        "label": "Test passages",
        "value": "539"
      },
      {
        "label": "Macro F1",
        "value": "96.05%"
      },
      {
        "label": "Flagged",
        "value": "67"
      }
    ],
    "tags": [
      "TF-IDF",
      "Linear SVM",
      "FastAPI"
    ],
    "tools": [
      "Python",
      "TF-IDF",
      "Linear SVM",
      "FastAPI"
    ],
    "problem": "Can a review queue catch errors without checking every prediction?",
    "solution": "Compare three classifiers on contracts held apart by source. Use the gap between the two strongest SVM scores to flag uncertain cases.",
    "processSteps": [
      "Split by contract",
      "Compare validation scores",
      "Inspect flagged predictions"
    ],
    "data": "2,788 selected passages from 432 CUAD contracts, covering six clause types. Adapted from The Atticus Project under CC BY 4.0.",
    "results": "The classifier got 525 of 539 test passages right. Review caught 12 of 14 errors but also included 55 correct predictions.",
    "auditSummary": {
      "test_contracts": 87,
      "missed_errors": 2,
      "reviewed": 67
    },
    "sourceFiles": [
      "engine.py",
      "api.py",
      "test_project.py"
    ],
    "links": {
      "github": "https://github.com/aliraza-ai-dev/ali-raza-portfolio/tree/main/contract-intelligence/ClauseDesk",
      "demo": "/demos/clausedesk/"
    }
  },
  {
    slug: 'stocksense', id: 'stocksense', folder: 'stocksense',
    category: 'Machine Learning', year: '2026', featured: true,
    previewImage: '/projects/stocksense/result-main.png', gallery: imgList('stocksense'),
    title: 'StockSense | Retail replenishment',
    summary: 'Compare four sales forecasts and see how delivery time, demand and safety stock change a suggested order.',
    metrics: [
      { label: 'Products', value: '10' },
      { label: '30-day WAPE', value: '30.38%' },
      { label: 'Safety buffer', value: '20%' }
    ],
    tags: ['ARIMA', 'XGBoost', 'Python', 'FastAPI'],
    tools: ['Python', 'pandas', 'statsmodels', 'XGBoost', 'FastAPI'],
    problem: 'How much stock should a buyer order when the forecast can underestimate seasonal sales?',
    solution: 'Compare ARIMA, recursive XGBoost and two baselines over expanding time windows. Select a buffer using assumed penalties for shortage and excess stock.',
    processSteps: ['Aggregate sales by day', 'Backtest three horizons', 'Simulate an order'],
    data: '13,527 UK sales lines from UCI Online Retail across 373 calendar days. Stock levels, supplier delays and cost weights are scenario inputs.',
    results: 'ARIMA produced 30.38% WAPE and a negative 22.23% bias at 30 days. A 20% buffer reduced simulated mismatch cost by 28.45% under a four-to-one shortage penalty. Actual savings are unknown.',
    auditSummary: { products: 10, validationWindows: 4, testWindows: 3, forecastDays: 30 },
    sourceFiles: ['prepare.py', 'forecast.py', 'policy.py', 'run.py', 'api.py'],
    links: { github: 'https://github.com/aliraza-ai-dev/stocksense', demo: '/demos/stocksense/' },
  },
  {
    slug: 'retainiq', id: 'retainiq', folder: 'retainiq',
    category: 'Machine Learning', year: '2026', featured: true,
    previewImage: '/projects/retainiq/result-main.png', gallery: imgList('retainiq'),
    title: 'RetainIQ | Telecom churn',
    summary: 'Choose who to call first. Compare a churn model with a low-usage rule and inspect accounts that each strategy misses.',
    metrics: [
      { label: 'Test accounts', value: '628' },
      { label: 'Precision', value: '75%' },
      { label: 'Lift vs random', value: '4.81×' }
    ],
    tags: ['K-means', 'Random Forest', 'SQLite', 'FastAPI'],
    tools: ['Python', 'scikit-learn', 'SQLite', 'FastAPI'],
    problem: 'Which 100 accounts should a retention team prioritize when a small group has the highest churn rate but a larger group contains more churners?',
    solution: 'Group customers by usage with K-means, then rank accounts independently using a random forest. Audit the shortlist by segment in SQL.',
    processSteps: ['Group matching profiles', 'Compare risk rankings', 'Inspect missed churners'],
    data: '3,150 UCI Iranian Churn records. Nine months of usage precede outcomes at month twelve. Matching input profiles stay in the same split.',
    results: 'At 100 outreach slots, the forest identified 75 of 98 churners versus 42 for the fewest-calls rule. The records do not measure whether an offer would prevent churn.',
    auditSummary: { training: 1884, validation: 638, test: 628, shortlist: 100 },
    sourceFiles: ['retention.py', 'train.py', 'audit.sql', 'api.py'],
    links: { github: 'https://github.com/aliraza-ai-dev/retainiq', demo: '/demos/retainiq/' },
  },
  {
    slug: 'fraudlens', id: 'fraudlens', folder: 'fraudlens',
    category: 'Machine Learning', year: '2026', featured: true,
    previewImage: '/projects/fraudlens/result-main.png', gallery: imgList('fraudlens'),
    title: 'FraudLens | Wallet fraud review',
    summary: 'Which 20 payments should an analyst review today? Compare XGBoost with a largest-payment rule on simulated wallet activity.',
    metrics: [
      { label: 'Test payments', value: '10,000' },
      { label: 'Frauds found', value: '86 / 170' },
      { label: 'Precision', value: '43%' }
    ],
    tags: ['XGBoost', 'TreeSHAP', 'PostgreSQL', 'FastAPI'],
    tools: ['Python', 'XGBoost', 'TreeSHAP', 'PostgreSQL', 'FastAPI'],
    problem: 'An analyst can review 20 out of 1,000 daily payments. Can account history improve the queue compared with reviewing the largest amounts first?',
    solution: 'Compare three classifiers on later days, rank by score within each day and explain individual scores using TreeSHAP.',
    processSteps: ['Build prior spending features', 'Validate by date', 'Replay daily alerts'],
    data: '60,000 simulated PKR payments over 60 days. No bank records or actual customers.',
    results: 'At 200 reviews, XGBoost flagged 86 frauds versus 33 for the amount rule. It missed 84 frauds and raised 114 false alerts. The simulation cannot establish real-world savings.',
    auditSummary: { training: 40000, validation: 10000, test: 10000, dailyReviews: 20 },
    sourceFiles: ['transactions.py', 'models.py', 'train.py', 'api.py', 'monitor.sql'],
    links: { github: 'https://github.com/aliraza-ai-dev/fraudlens', demo: '/demos/fraudlens/' },
  },
  {
    slug: 'pumpwatch', id: 'pumpwatch', folder: 'pumpwatch',
    category: 'Machine Learning', year: '2026', featured: true,
    previewImage: '/projects/pumpwatch/result-main.png', gallery: imgList('pumpwatch'),
    title: 'PumpWatch | Hydraulic leak detection',
    summary: 'Explore why a model caught every severe leak yet missed 107 weak ones. Adjust the threshold and inspect recorded sensor cycles.',
    metrics: [
      { label: 'Test cycles', value: '741' },
      { label: 'Recall', value: '67.38%' },
      { label: 'False alerts', value: '0' }
    ],
    tags: ['Python', 'Random Forest', 'Sensors', 'FastAPI'],
    tools: ['Python', 'pandas', 'scikit-learn', 'FastAPI'],
    problem: 'Can a classifier identify internal pump leakage under a different cooling condition?',
    solution: 'Summarize five sensor channels over each completed minute. Compare logistic regression and random forest and select a threshold on a separate cooling regime.',
    processSteps: ['Summarize sensor cycles', 'Split by cooling condition', 'Audit missed leaks'],
    data: '2,205 measured cycles from the UCI hydraulic systems test rig. The target describes the observed cycle, not future failure.',
    results: 'At the validation threshold of 0.35, random forest flagged 164 of 164 severe leaks and 57 of 164 weak leaks. The 413 normal cycles produced no false alarms. Field performance remains unknown.',
    auditSummary: { cycles: 2205, test: 741, threshold: 0.35, missedLeaks: 107 },
    sourceFiles: ['collect.py', 'pipeline.py', 'train.py', 'api.py'],
    links: { github: 'https://github.com/aliraza-ai-dev/pumpwatch', demo: '/demos/pumpwatch/' },
  },
  {
    slug: 'repopulse',
    id: 'repopulse',
    folder: 'repopulse',
    category: 'Machine Learning',
    year: '2026',
    featured: true,
    previewImage: '/projects/repopulse/result-main.png',
    gallery: imgList('repopulse'),
    title: 'RepoPulse | Pull request review time',
    summary: 'Estimate the wait for a first external review. Replay a real scikit-learn pull request or change its size and opening time.',
    metrics: [
      { label: 'Pull requests', value: '3,688' },
      { label: 'Test MAE', value: '59.52 h' },
      { label: 'MAE drop', value: '19.6%' }
    ],
    tags: ['Python', 'SVR', 'FastAPI', 'GitHub'],
    tools: ['Python', 'scikit-learn', 'SQLite', 'ClickHouse', 'FastAPI'],
    problem: 'Can information available when a pull request opens help maintainers anticipate long waits for review?',
    solution: 'Match each opening with the earliest recorded review from another account. Cap the target at seven days and use time-ordered validation to select a regression model.',
    processSteps: ['Match events', 'Validate over time', 'Replay a request'],
    data: 'Public scikit-learn events from January 2023 through August 2025 with seven days of follow-up. Missing reviews also reach the cap.',
    results: 'On 709 later requests, RBF support vector regression reduced mean absolute error from 74.00 to 59.52 hours. Negative R² and gaps in the archive limit its use for deadlines.',
    auditSummary: { training: 2966, gap: 13, test: 709, targetCapHours: 168, testR2: -0.0635 },
    sourceFiles: ['collect.py', 'model.py', 'train.py', 'app.py', 'export.py'],
    links: { github: 'https://github.com/aliraza-ai-dev/repopulse', demo: '/demos/repopulse/' },
  },
  {
    slug: 'buildsense',
    id: 'buildsense',
    folder: 'buildsense',
    category: 'Machine Learning',
    year: '2026',
    featured: true,
    previewImage: '/projects/buildsense/result-main.png',
    gallery: imgList('buildsense'),
    title: 'BuildSense | GitHub Actions turnaround',
    summary: 'Compare wait times for scheduled jobs, pull requests and pushes. See when a simple historical median beats a random forest.',
    metrics: [
      { label: 'Runs', value: '799' },
      { label: 'Test MAE', value: '6.29 min' },
      { label: 'MAE drop', value: '60%' }
    ],
    tags: ['Python', 'CI/CD', 'Regression', 'FastAPI'],
    tools: ['GitHub Actions API', 'pandas', 'scikit-learn', 'FastAPI'],
    problem: 'A developer starting a workflow needs an estimate before its outcome is known. Different triggers can produce very different waits.',
    solution: 'Compare six estimators on later runs. The lowest validation error came from grouping by workflow and trigger and using the historical median for each pair.',
    processSteps: ['Collect runs', 'Compare estimators', 'Estimate turnaround'],
    data: 'Two scikit-learn workflows in December 2026. Creation to last update is a proxy for elapsed time and includes cancellations.',
    results: 'On 122 held-out runs, mean absolute error fell from 15.75 to 6.29 minutes. Unit tests were harder to predict than Wheel builder runs. The short observation window limits generalization.',
    auditSummary: { raw: 800, retriesExcluded: 1, training: 536, validation: 141, test: 122, testR2: 0.591 },
    sourceFiles: ['features.py', 'models.py', 'train.py', 'api.py'],
    links: { github: 'https://github.com/aliraza-ai-dev/buildsense', demo: '/demos/buildsense/' },
  },
  {
    slug: 'clearroute-finops-engine',
    id: 'clearroute-finops-engine',
    folder: 'clearroute-finops-engine',
    category: 'Machine Learning',
    year: '2026',
    period: '2026',
    featured: true,
    previewImage: '',
    gallery: [],
    title: 'ClearRoute FinOps Engine',
    summary: 'AI and ML-driven FinOps cost optimization and routing engine built to analyze spend patterns, anomalies, and efficiency opportunities.',
    metrics: ['FinOps Cost Routing', 'Spend Analytics', 'ML Optimization'],
    tags: ['Python', 'Machine Learning', 'FinOps', 'Cost Optimization', 'AI'],
    tools: ['Python', 'Pandas', 'NumPy', 'Scikit-Learn', 'Analytics Pipelines'],
    problem: 'Cloud and operational spend often grows unchecked across workloads without visibility into cost drivers, routing inefficiencies, and anomalies.',
    solution: 'Built ClearRoute FinOps Engine to evaluate cost telemetry, flag anomalies, and surface data-backed routing and optimization decisions.',
    processSteps: ['Spend Data Ingestion', 'ML & Cost Modeling', 'Optimization Insights'],
    data: 'Operational cost logs, routing metrics, and resource utilization records.',
    approach: 'Engineered feature aggregations and predictive/analytical scoring to highlight high-cost paths and savings opportunities.',
    results: 'Established a structured FinOps analytical workflow supporting repeatable cost audits and optimization recommendations.',
    auditSummary: { sources: ['Cost Logs', 'Tabular Metrics'], checks: ['cost_anomalies', 'routing_efficiency', 'data_quality'], status: 'verified' },
    sourceFiles: ['app.py', 'src/pipeline.py', 'src/model.py'],
    launchCmd: 'python app.py',
    localUrl: '',
    links: {
      github: 'https://github.com/aliraza-ai-dev/clearroute-finops-engine',
      demo: '',
    },
  },
  {
    slug: 'digital-bhera-ai-data-analyzer',
    id: 'digital-bhera-ai-data-analyzer',
    folder: 'digital-bhera-ai-data-analyzer',
    category: 'Machine Learning',
    year: '2026',
    period: '2026',
    featured: true,
    previewImage: '',
    gallery: [],
    title: 'Digital Bhera AI Data Analyzer',
    summary: 'AI-assisted data analysis workflow combining statistical exploration, pattern detection, and automated insight generation.',
    metrics: ['Automated EDA', 'AI Insight Summaries', 'Data Auditing'],
    tags: ['Python', 'AI Data Analysis', 'Pandas', 'Machine Learning', 'Insights'],
    tools: ['Python', 'Pandas', 'NumPy', 'LLM / AI Workflows', 'Data Visualization'],
    problem: 'Raw datasets require repetitive profiling, anomaly checks, and narrative summarization before stakeholders can act on findings.',
    solution: 'Developed Digital Bhera AI Data Analyzer to streamline dataset profiling, highlight key patterns, and generate clear analytical summaries.',
    processSteps: ['Dataset Profiling', 'Pattern & Anomaly Scan', 'AI Summary Generation'],
    data: 'Structured datasets, tabular metrics, and exploratory summary statistics.',
    approach: 'Paired programmatic data checks with structured prompt/analytical pipelines to turn raw tables into actionable takeaways.',
    results: 'Accelerated exploratory data analysis and insight reporting across structured datasets.',
    auditSummary: { sources: ['CSV/Tabular Data', 'Analytical Checks'], checks: ['missing_values', 'outliers', 'summary_accuracy'], status: 'verified' },
    sourceFiles: ['app.py', 'src/analyzer.py', 'src/utils.py'],
    launchCmd: 'python app.py',
    localUrl: '',
    links: {
      github: 'https://github.com/aliraza-ai-dev/digital-bhera-ai-data-analyzer',
      demo: '',
    },
  },
  {
    slug: 'fastapi-backend-app',
    id: 'fastapi-backend-app',
    folder: 'fastapi-backend-app',
    category: 'Machine Learning',
    year: '2026',
    period: '2026',
    featured: true,
    previewImage: '',
    gallery: [],
    title: 'FastAPI ML & AI Backend Service',
    summary: 'High-performance Python FastAPI backend designed to serve ML inference, data processing endpoints, and AI integrations.',
    metrics: ['REST / JSON APIs', 'Async Python Service', 'Model Serving Ready'],
    tags: ['Python', 'FastAPI', 'ML Serving', 'Backend API', 'AI'],
    tools: ['Python', 'FastAPI', 'Pydantic', 'Uvicorn', 'REST APIs'],
    problem: 'Machine learning models and data workflows need clean, typed, low-latency HTTP endpoints to integrate with web and mobile frontends.',
    solution: 'Built a FastAPI backend application with schema validation, modular route handlers, and clean service boundaries for AI/ML workloads.',
    processSteps: ['Schema & Route Design', 'Inference / Service Layer', 'API Validation & Docs'],
    data: 'JSON request/response payloads, validated input schemas, and model/service outputs.',
    approach: 'Used Pydantic validation and async FastAPI endpoints to keep request handling structured, testable, and maintainable.',
    results: 'Created a reusable backend foundation for exposing ML predictions and AI utilities over HTTP.',
    auditSummary: { sources: ['HTTP/JSON Payloads', 'Service Modules'], checks: ['schema_validation', 'endpoint_health', 'error_handling'], status: 'verified' },
    sourceFiles: ['main.py', 'app/api.py', 'app/schemas.py'],
    launchCmd: 'uvicorn main:app --reload',
    localUrl: '',
    links: {
      github: 'https://github.com/aliraza-ai-dev/fastapi-backend-app',
      demo: '',
    },
  },
  {
    slug: 'ai-talking-avatar-generator',
    id: 'ai-talking-avatar-generator',
    folder: 'ai-talking-avatar-generator',
    category: 'Machine Learning',
    year: '2026',
    period: '2026',
    featured: true,
    previewImage: '',
    gallery: [],
    title: 'AI Talking Avatar Generator',
    summary: 'Generative AI media pipeline for creating talking avatar visuals and speech-driven video/animation workflows.',
    metrics: ['Generative AI Media', 'Avatar Synthesis', 'Automated Pipeline'],
    tags: ['Python', 'Generative AI', 'Talking Avatar', 'Audio/Visual AI', 'ML'],
    tools: ['Python', 'Generative AI APIs', 'Media Processing', 'Automation Scripts'],
    problem: 'Producing talking-head visual assets manually for demos, explainers, and AI assistants is time-consuming and hard to iterate quickly.',
    solution: 'Built an AI Talking Avatar Generator pipeline that orchestrates prompt/script inputs and media generation into repeatable avatar outputs.',
    processSteps: ['Script & Asset Prep', 'AI Avatar Generation', 'Output Rendering'],
    data: 'Text/audio prompts, reference avatar assets, and generated media outputs.',
    approach: 'Structured modular generation steps and configuration parameters to test prompts, voices, and visual styles consistently.',
    results: 'Delivered an automated workflow for generating AI talking avatar media from structured inputs.',
    auditSummary: { sources: ['Prompt Inputs', 'Media Assets'], checks: ['input_validation', 'pipeline_stages', 'output_integrity'], status: 'verified' },
    sourceFiles: ['app.py', 'src/generator.py', 'src/pipeline.py'],
    launchCmd: 'python app.py',
    localUrl: '',
    links: {
      github: 'https://github.com/aliraza-ai-dev/ai-talking-avatar-generator',
      demo: '',
    },
  },
  {
    slug: 'ml-prediction-model',
    id: 'ml-prediction-model',
    folder: 'ml-prediction-model',
    category: 'Machine Learning',
    year: '2026',
    period: '2026',
    featured: true,
    previewImage: '',
    gallery: [],
    title: 'ML Prediction Model Pipeline',
    summary: 'End-to-end supervised machine learning modeling workflow covering preprocessing, feature engineering, training, and evaluation.',
    metrics: ['Feature Engineering', 'Model Training & Eval', 'Prediction Inference'],
    tags: ['Python', 'Machine Learning', 'Scikit-Learn', 'Predictive Modeling', 'Data Science'],
    tools: ['Python', 'Pandas', 'NumPy', 'Scikit-Learn', 'Evaluation Metrics'],
    problem: 'Predictive modeling projects often break down when data cleaning, feature transforms, training, and evaluation are scattered across notebooks.',
    solution: 'Implemented a modular ML Prediction Model workflow handling data preparation, feature engineering, model training, evaluation, and inference.',
    processSteps: ['Data Prep & Features', 'Model Training', 'Validation & Inference'],
    data: 'Structured training and validation datasets with engineered tabular features.',
    approach: 'Separated preprocessing, model fitting, and performance evaluation into clean stages for repeatable experimentation.',
    results: 'Built a structured predictive modeling baseline ready for iterative tuning and inference.',
    auditSummary: { sources: ['Tabular Datasets', 'Train/Test Splits'], checks: ['feature_pipeline', 'train_eval_split', 'prediction_output'], status: 'verified' },
    sourceFiles: ['train.py', 'predict.py', 'src/features.py'],
    launchCmd: 'python train.py',
    localUrl: '',
    links: {
      github: 'https://github.com/aliraza-ai-dev/ml-prediction-model',
      demo: '',
    },
  },
  {
    slug: 'wordpress-php-web-stack',
    id: 'wordpress-php-web-stack',
    folder: 'wordpress-php-web-stack',
    category: 'Web',
    year: '2025',
    period: '2024 \u2013 2026',
    featured: false,
    previewImage: '',
    gallery: [],
    title: 'WordPress, PHP & Custom Web Engineering',
    summary: 'Practical web development capabilities across WordPress, PHP, custom themes/plugins, responsive layouts, and API/database integrations.',
    metrics: ['WordPress & PHP', 'Custom Themes & Hooks', 'Responsive Web UI'],
    tags: ['WordPress', 'PHP', 'HTML/CSS/JS', 'Web Development', 'APIs'],
    tools: ['WordPress', 'PHP', 'MySQL', 'HTML5', 'CSS3', 'JavaScript'],
    problem: 'Businesses and personal brands need reliable websites, CMS customization, and structured web presence even before launching standalone SaaS portals.',
    solution: 'Documented core WordPress and PHP web engineering experience—customizing themes, content structures, forms, and responsive layouts cleanly.',
    processSteps: ['CMS & PHP Setup', 'Theme & Layout Craft', 'SEO & Performance'],
    data: 'CMS content models, relational database tables, and responsive frontend templates.',
    approach: 'Focused on clean markup, maintainable PHP/WordPress customization, and fast, mobile-friendly page structure.',
    results: 'Ensures the Web section showcases real WordPress, PHP, and full-stack web skills rather than sitting empty without live sites.',
    auditSummary: { sources: ['WordPress', 'PHP/MySQL'], checks: ['responsive_ui', 'cms_structure', 'clean_markup'], status: 'verified' },
    sourceFiles: ['index.php', 'functions.php', 'style.css'],
    launchCmd: 'php -S localhost:8000',
    localUrl: '',
    links: {
      github: 'https://github.com/aliraza-ai-dev',
      demo: '',
    },
  },
  {
    slug: 'ai-analytics-web-apps-showcase',
    id: 'ai-analytics-web-apps-showcase',
    folder: 'ai-analytics-web-apps-showcase',
    category: 'Web',
    year: '2026',
    period: '2025 \u2013 2026',
    featured: false,
    previewImage: '',
    gallery: [],
    title: 'Interactive Data Apps, FastAPI & Flutter Web',
    summary: 'Web-accessible interfaces built around Python data workbenches, FastAPI services, and cross-platform Flutter/React experiences.',
    metrics: ['Python Web Workbenches', 'FastAPI Endpoints', 'Flutter & React UI'],
    tags: ['Web', 'Python', 'FastAPI', 'Flutter', 'Data Apps'],
    tools: ['Python', 'Streamlit', 'FastAPI', 'Flutter', 'React'],
    problem: 'Analytical models and AI services are much easier to evaluate when paired with interactive web/app interfaces and clear documentation.',
    solution: 'Highlighted interactive web workbenches, API backends, and cross-platform app architectures built by Ali Raza across AI, data, and mobile.',
    processSteps: ['Data & API Layer', 'Interactive UI', 'Deployment & Docs'],
    data: 'Analytical datasets, REST endpoints, and mobile/web UI state.',
    approach: 'Connected data-driven logic and AI workflows to clean user interfaces with practical documentation.',
    results: 'Keeps the Web section informative, complete, and aligned with Ali Raza\'s AI, ML, Data Analytics, and Flutter work.',
    auditSummary: { sources: ['Python Apps', 'FastAPI', 'Flutter'], checks: ['ui_clarity', 'api_contracts', 'portfolio_sync'], status: 'verified' },
    sourceFiles: ['app.py', 'main.py', 'src/App.jsx'],
    launchCmd: 'npm run dev',
    localUrl: '',
    links: {
      github: 'https://github.com/aliraza-ai-dev',
      demo: '',
    },
  },
];
