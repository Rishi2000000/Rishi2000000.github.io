export interface Metric {
  value: string;
  label: string;
  highlight?: boolean;
}

export interface FlagshipCase {
  id: string;
  index: string;
  company: string;
  period: string;
  title: string;
  summary: string;
  problem: string;
  solution: string;
  impact: string;
  diagram: 'fpna' | 'logistics' | 'growth';
  stack: string[];
  accent: 'emerald' | 'amber';
}

export interface AnalyticsProject {
  name: string;
  category: string;
  filterGroup: 'cv' | 'bi' | 'sql' | 'python';
  description: string;
  metric: string;
  stack: string[];
  repoUrl: string;
  demoUrl?: string;
  demoLabel?: string;
  featured?: boolean;
}

export interface ExperienceItem {
  period: string;
  company: string;
  location: string;
  role: string;
  highlights: string[];
  stack: string[];
}

export interface SkillGroup {
  label: string;
  items: string[];
}

export interface Certification {
  name: string;
  issuer: string;
  detail: string;
  url: string;
}

export interface LinkItem {
  name: string;
  handle: string;
  description: string;
  url: string;
  icon:
    | 'resume'
    | 'portfolio'
    | 'linkedin'
    | 'github'
    | 'mail'
    | 'database'
    | 'award'
    | 'play';
  group: 'Hiring & Core' | 'Code & Dashboards' | 'Credentials';
  primary?: boolean;
}

export const SITE = {
  name: 'Rishi Kumar',
  shortName: 'Rishi',
  initials: 'RK',
  role: 'Data Analyst & BI Specialist',
  tagline: 'FP&A & P&L Analytics · Logistics SLA · Marketing Funnels & BI',
  location: 'Gurugram, India',
  availability: 'Open to Senior Data Analyst & BI roles',
  email: 'royr54534@gmail.com',
  phone: '+91-7678684887',
  url: 'https://Rishi2000000.github.io',
  resumeUrl: '/Rishi_Kumar_Resume.pdf',
  githubUrl: 'https://github.com/Rishi2000000',
  linkedinUrl: 'https://www.linkedin.com/in/rishikumardata',
  contactFormEndpoint: '',
  metaDescription:
    'Data Analyst & BI Specialist with 3.5+ years of experience across hotel FP&A & P&L variance, logistics SLA analytics on Snowflake, and marketing CPA optimization using SQL, Python, Power BI, and Tableau.',
  bio: 'Data Analyst & Business Intelligence Specialist with 3.5+ years of experience across hotel financial analytics (FP&A / P&L variance), logistics & supply chain analytics, and marketing funnel CPA optimization across 1M+ daily records.',
} as const;

export const PROOF_METRICS: Metric[] = [
  { value: '3.5+ yrs', label: 'Data & BI analytics' },
  { value: '1M+', label: 'Daily records analyzed' },
  { value: '+18%', label: 'SLA compliance lift', highlight: true },
  { value: '-22%', label: 'Marketing CPA cut', highlight: true },
  { value: '15+ hrs/wk', label: 'Reporting automated' },
  { value: '100%', label: 'Audit accuracy' },
];

export const STACK_MARQUEE: string[] = [
  'SQL (CTEs · Window Functions)',
  'Python (Pandas · NumPy)',
  'Power BI (DAX)',
  'Tableau',
  'Snowflake',
  'dbt Core',
  'AWS Redshift & S3',
  'PostgreSQL',
  'T-SQL / MSSQL',
  'Looker Studio',
  'Metabase',
  'Advanced Excel',
  'A/B Testing',
  'FP&A & P&L Variance',
];

export const FLAGSHIP_CASES: FlagshipCase[] = [
  {
    id: 'hospitality-fpna',
    index: '01',
    company: 'Lemon Tree',
    period: 'Jul 2026 – Present',
    title: 'Automated Hotel P&L & FP&A Variance Platform',
    summary:
      'Consolidated 6 disconnected financial data sources into an automated monthly MIS pack and 40+ line P&L variance report across 4 departments.',
    problem:
      'Manual monthly financial closes across multiple databases required extensive spreadsheet reconciliation and risked cross-source mismatches.',
    solution:
      'Built Python consolidation pipelines and SQL audit reconciliations across AWS (Redshift / S3) and PostgreSQL, tracking income, expenses, fees, PBT, and pricing assurance.',
    impact: '15+ hrs/week saved · 40+ line P&L variance · 100% financial audit accuracy',
    diagram: 'fpna',
    stack: ['Python', 'SQL', 'AWS Redshift / S3', 'PostgreSQL', 'FP&A / P&L'],
    accent: 'emerald',
  },
  {
    id: 'logistics-sla-snowflake',
    index: '02',
    company: 'Shiprocket & Fleetx',
    period: '2023 – Jun 2026',
    title: '1M+ Shipment Snowflake Reporting & Rider SLA Scorecard',
    summary:
      'Automated daily KPI extraction on 1M+ shipment records in Snowflake and engineered a 15+ KPI Rider Scorecard covering 5,000+ couriers.',
    problem:
      'Fragmented metric definitions across 500K+ monthly trips and manual courier reporting delayed root-cause identification on SLA breaches.',
    solution:
      'Standardized SQL & Python extraction pipelines in Snowflake, built self-service Power BI (DAX) & Tableau views for 50+ enterprise stakeholders, and applied RCA on courier lanes.',
    impact: '+18% SLA compliance · -30% prep time · +12% fulfillment efficiency · -8% fuel waste',
    diagram: 'logistics',
    stack: ['Snowflake', 'SQL & Python', 'Power BI (DAX)', 'Tableau', 'Root Cause Analysis'],
    accent: 'emerald',
  },
  {
    id: 'marketing-funnel-churn',
    index: '03',
    company: 'Shiprocket & Fleetx',
    period: '2023 – Jun 2026',
    title: 'Marketing Funnel A/B Testing & 200K+ Merchant Churn Engine',
    summary:
      'Executed customer segmentation, funnel diagnostics, and A/B experiments while modeling cohort churn across 200K+ merchants.',
    problem:
      'High acquisition costs on underperforming funnel cohorts and silent merchant drop-offs after initial onboarding eroded net retention.',
    solution:
      'Ran controlled A/B tests across marketing funnels, deployed cohort retention scorecards, and built automated daily Python/SQL operational tracking.',
    impact: '-22% cost-per-acquisition (CPA) · 14% merchant reactivation in 30 days · +11% fleet retention',
    diagram: 'growth',
    stack: ['A/B Testing', 'Cohort & Churn', 'Funnel Analytics', 'Python', 'SQL'],
    accent: 'amber',
  },
];

export const PORTFOLIO_PROJECTS: AnalyticsProject[] = [
  // --- CV & Core Pipelines ---
  {
    name: 'Telecom Customer Churn & Retention Analytics',
    category: 'CV Project · Cohort & Statistical Modeling',
    filterGroup: 'cv',
    description:
      'Cohort survival and churn driver diagnostics on 7,043 subscribers (Customer-Churn.csv) with z-test validation (z = 34.0) and targeted retention modeling.',
    metric: '-19.7% churn modeled',
    stack: ['Python', 'Pandas', 'SQLite', 'Jupyter Notebook'],
    repoUrl: 'https://github.com/Rishi2000000/Customer_churn_analysis',
    demoUrl: 'https://rishi2000000.github.io/Customer_churn_analysis/',
    demoLabel: 'Live Dashboard',
    featured: true,
  },
  {
    name: 'Zomato Consumer Behavior & Marketing CPA',
    category: 'CV Project · Funnel & RFM Segmentation',
    filterGroup: 'cv',
    description:
      'Analyzed 10,500 sessions (5,105 orders) across meal windows, cuisine promo tiers, and RFM segments to optimize channel CPA and campaign ROI.',
    metric: '-14.7% CPA · +26.5% ROI',
    stack: ['Python', 'Pandas', 'SQL', 'RFM Segmentation'],
    repoUrl: 'https://github.com/Rishi2000000/zomato-marketing-cpa-analytics',
    demoUrl: '/demos/zomato-marketing-cpa-analytics/index.html',
    demoLabel: 'Live Dashboard',
    featured: true,
  },
  {
    name: 'Logistics & Fleet Intelligence (Snowflake + dbt)',
    category: 'Analytics Engineering · Medallion Lakehouse',
    filterGroup: 'cv',
    description:
      'Snowflake + dbt Core Medallion pipeline (RAW -> STAGING -> MARTS) modeling 9,994 shipments, SLA breach macros, Kimball star schema, and GitHub CI.',
    metric: '67.3% SLA · 0 test fails',
    stack: ['Snowflake', 'dbt Core', 'SQL', 'GitHub Actions'],
    repoUrl: 'https://github.com/Rishi2000000/logistics-analytics-pipeline',
    demoUrl: 'https://rishi2000000.github.io/logistics-analytics-pipeline/',
    demoLabel: 'Live Dashboard',
    featured: true,
  },
  {
    name: 'Hotel FP&A & Monthly P&L MIS Automation',
    category: 'Hospitality Finance · Automated Reconciliation',
    filterGroup: 'cv',
    description:
      'Multi-property GL-to-FSLI consolidation and Actual vs Budget P&L variance pipeline across 6 synthetic properties with SQLite pre-close audit checks.',
    metric: '100% GL audit · 57% GOP',
    stack: ['Python', 'OpenPyXL', 'SQLite', 'FP&A Variance'],
    repoUrl: 'https://github.com/Rishi2000000/hotel-fpna-pnl-automation',
    demoUrl: 'https://rishi2000000.github.io/hotel-fpna-pnl-automation/',
    demoLabel: 'Live Dashboard',
    featured: true,
  },

  // --- Power BI & BI ---
  {
    name: 'Credit Card & Customer Portfolio Power BI',
    category: 'Power BI · Financial & Risk KPIs',
    filterGroup: 'bi',
    description:
      'Joined 10,108 credit card & demographic accounts to track $44.52M transaction volume, $10.79M direct fee + interest revenue, and 6.07% delinquency.',
    metric: '$44.52M volume',
    stack: ['Power BI', 'DAX', 'SQL', 'Python'],
    repoUrl: 'https://github.com/Rishi2000000/Credit_Card_Dashboard',
    demoUrl: 'https://rishi2000000.github.io/Credit_Card_Dashboard/',
    demoLabel: 'Live Dashboard',
    featured: true,
  },
  {
    name: 'Retail & Walmart Sales-Profitability Analytics',
    category: 'BI + Excel · Margin Leakage EDA',
    filterGroup: 'bi',
    description:
      'Profitability and discount elasticity study across 5,009 retail orders ($2.30M sales), isolating -$135K margin leakage in 20%+ discount bands.',
    metric: '12.5% net margin',
    stack: ['Power BI / Excel', 'Python', 'SQL', 'OpenPyXL'],
    repoUrl: 'https://github.com/Rishi2000000/retail-walmart-profitability-analytics',
    demoUrl: 'https://rishi2000000.github.io/retail-walmart-profitability-analytics/',
    demoLabel: 'Live Dashboard',
    featured: true,
  },
  {
    name: 'US Labor Market & Real Wage Growth Analytics',
    category: 'Excel + BI · Macroeconomic Workforce',
    filterGroup: 'bi',
    description:
      'Multi-quarter employment, unemployment, and CPI-adjusted real wage analysis across 8 US sectors with automated OpenPyXL Excel workbook output.',
    metric: '112.8M workforce',
    stack: ['Excel', 'Python', 'OpenPyXL', 'CPI Adjustment'],
    repoUrl: 'https://github.com/Rishi2000000/us-labor-market-workforce-analytics',
    demoUrl: '/demos/us-labor-market-workforce-analytics/index.html',
    demoLabel: 'Live Dashboard',
  },

  // --- SQL Analytics ---
  {
    name: 'Digital Marketing Funnel & Attribution SQL (Clique Bait)',
    category: 'SQL · Clickstream Funnel Analytics',
    filterGroup: 'sql',
    description:
      'End-to-end clickstream conversion funnel (Visit -> Cart -> Purchase) across 6,500 sessions, quantifying SKU abandonment and campaign CPA.',
    metric: '50.0% checkout conv',
    stack: ['SQL', 'CTEs', 'Python', 'Funnel Analysis'],
    repoUrl: 'https://github.com/Rishi2000000/digital-marketing-funnel-sql',
    demoUrl: 'https://rishi2000000.github.io/digital-marketing-funnel-sql/',
    demoLabel: 'Live Dashboard',
    featured: true,
  },
  {
    name: 'University Success & Global Ranking Analytics',
    category: 'SQL + Capstone · Star Schema & MECE',
    filterGroup: 'sql',
    description:
      'Normalized 6-table relational SQL & MECE driver analysis across 1,247 universities in 74 countries (29,612 ranking observations).',
    metric: '1,247 universities',
    stack: ['SQL', 'Python', 'Star Schema', 'MECE'],
    repoUrl: 'https://github.com/Rishi2000000/university-success-analytics',
    demoUrl: 'https://rishi2000000.github.io/university-success-analytics/',
    demoLabel: 'Live Dashboard',
    featured: true,
  },
  {
    name: 'Spotify Audio Features & Streaming Trends SQL',
    category: 'SQL + Python · Music Catalog Analytics',
    filterGroup: 'sql',
    description:
      'Normalized SQL queries and audio-feature mood segmentation across 9,161 tracks and 2,890 artists with milli-dB loudness correction.',
    metric: '9,161 tracks',
    stack: ['SQL', 'Window Functions', 'Python', 'Pandas'],
    repoUrl: 'https://github.com/Rishi2000000/spotify-streaming-trends-sql',
    demoUrl: 'https://rishi2000000.github.io/spotify-streaming-trends-sql/',
    demoLabel: 'Live Dashboard',
  },

  // --- Python & Domain EDA ---
  {
    name: 'US Healthcare Claims Cost & Payer Utilization',
    category: 'Python + SQL · Revenue Cycle Analytics',
    filterGroup: 'python',
    description:
      'Cleaned mixed-type Adjustment billing fields across 83,999 claim lines ($12.56M billed) to evaluate insurance coverage (57.8%) and CPT mix.',
    metric: '83,999 claims',
    stack: ['Python', 'Pandas', 'SQL', 'Healthcare Billing'],
    repoUrl: 'https://github.com/Rishi2000000/us-healthcare-cost-utilization-analytics',
    demoUrl: 'https://rishi2000000.github.io/us-healthcare-cost-utilization-analytics/',
    demoLabel: 'Live Dashboard',
  },
  {
    name: 'Global Security Incident Completeness Audit & EDA',
    category: 'Python + EDA · Threshold Filtering',
    filterGroup: 'python',
    description:
      'Automated 80% non-null completeness schema gate and regional/decade incident distribution analysis on 18,000 benchmark records.',
    metric: '80% completeness gate',
    stack: ['Python', 'SQL', 'Data Audit', 'EDA'],
    repoUrl: 'https://github.com/Rishi2000000/global-terrorism-risk-eda',
    demoUrl: 'https://rishi2000000.github.io/global-terrorism-risk-eda/',
    demoLabel: 'Live Dashboard',
  },
  {
    name: 'Automated Python Data Cleaning & Quality Scorecard',
    category: 'Python · Deduplication & Hygiene Pipeline',
    filterGroup: 'python',
    description:
      'Deterministic Python pipeline resolving 1,868 anomalies (320 duplicates, currency/date drift, negative outliers), raising DQ score 61.2% -> 100%.',
    metric: '61.2% -> 100% DQ',
    stack: ['Python', 'Pandas', 'Regex', 'Data Quality'],
    repoUrl: 'https://github.com/Rishi2000000/python-data-cleaning-pipeline',
    demoUrl: 'https://rishi2000000.github.io/python-data-cleaning-pipeline/',
    demoLabel: 'Live Dashboard',
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    period: 'Jul 2026 – Present',
    company: 'Lemon Tree',
    location: 'Gurugram, India',
    role: 'Data Analyst',
    highlights: [
      'Automated monthly financial MIS reporting packs by consolidating 6 data sources via Python, saving 15+ hrs/week.',
      'Developed a 40+ line hotel P&L and FP&A variance report (income, expenses, fees, PBT) and pricing assurance tracking across 4 departments.',
      'Conducted multi-source financial reconciliations across AWS (Redshift / S3) and PostgreSQL databases using SQL, ensuring 100% audit accuracy.',
    ],
    stack: ['Python', 'SQL', 'AWS Redshift / S3', 'PostgreSQL', 'FP&A'],
  },
  {
    period: 'Apr 2025 – Jun 2026',
    company: 'Shiprocket',
    location: 'Gurugram, India',
    role: 'Data Analyst',
    highlights: [
      'Automated daily data extraction and KPI reporting on 1M+ shipment records in Snowflake using SQL & Python, cutting prep by 30%.',
      'Designed Rider Scorecard (15+ KPIs, 5,000+ couriers); applied Root Cause Analysis (RCA) to lift SLA compliance by 18%.',
      'Executed customer segmentation, funnel analysis, and A/B testing on marketing funnels, reducing cost-per-acquisition (CPA) by 22%.',
      'Cohort & churn analysis on 200K+ merchants guided retention campaigns that reactivated 14% of accounts within 30 days.',
      'Built self-service interactive dashboards in Power BI (DAX) and Tableau for 50+ enterprise stakeholders, improving fulfillment efficiency by 12%.',
    ],
    stack: ['Snowflake', 'SQL', 'Python', 'Power BI (DAX)', 'Tableau', 'A/B Testing'],
  },
  {
    period: 'Mar 2023 – Mar 2025',
    company: 'Fleetx',
    location: 'Gurugram, India',
    role: 'Data Analyst',
    highlights: [
      'Standardized metric definitions and centralized reporting for 500K+ monthly trips, improving SLA reporting accuracy by 20%.',
      'Performed forecasting & trend analysis on fleet driver metrics (10+ KPIs), enabling vehicle reallocation that cut fuel waste by 8%.',
      'Delivered Looker Studio and Metabase dashboards to 30+ clients; translated business requirements into Agile Jira sprints.',
      'Automated 20+ daily operational reports via Python and SQL (saving 15+ hrs/week); churn cohort analysis lifted retention by 11%.',
    ],
    stack: ['SQL', 'Python', 'Looker Studio', 'Metabase', 'Jira'],
  },
  {
    period: 'Jul 2022 – Mar 2023',
    company: 'Function-up',
    location: 'Remote',
    role: 'Data Analyst Intern',
    highlights: [
      'Optimized analytical SQL queries on 500K+ rows, cutting runtime by 50%; cleaned 2,000+ records via Power Query and Advanced Excel.',
    ],
    stack: ['SQL', 'Power Query', 'Advanced Excel'],
  },
];

export const EARLIER_EXPERIENCE =
  'AutoCAD Engineer, Enphase Solar Energy (2021–2022) · Graduate Engineer Trainee, Bharat Coking Coal Limited (2020–2021)';

export const EDUCATION = {
  degree: 'Bachelor of Technology in CSE Engineering',
  school: 'Maharshi Dayanand University',
  location: 'CGPA: 8.0 / 10',
  period: 'B.Tech CSE',
} as const;

export const SKILL_GROUPS: SkillGroup[] = [
  {
    label: 'Core Languages & BI',
    items: ['SQL (CTEs, Window Functions)', 'Python (Pandas, NumPy)', 'Power BI (DAX)', 'Tableau', 'T-SQL / MSSQL'],
  },
  {
    label: 'Analytics & Diagnostics',
    items: [
      'Exploratory Data Analysis',
      'Root Cause Analysis (RCA)',
      'Trend & Variance Analysis',
      'Cohort & Churn Analysis',
      'Customer Segmentation',
      'Funnel Analysis',
      'A/B Testing & Experimentation',
    ],
  },
  {
    label: 'Business Analysis & Domain',
    items: [
      'FP&A / Financial Analytics',
      'Pricing & Revenue Assurance',
      'Logistics & Supply Chain',
      'Marketing Analytics & CPA',
      'KPI & Metric Trees',
      'BRD & Stakeholder Mgmt',
    ],
  },
  {
    label: 'Cloud & Operations',
    items: ['Snowflake', 'AWS (Redshift / S3)', 'PostgreSQL', 'Advanced Excel (Power Query, XLOOKUP)', 'Git', 'Jira & Agile'],
  },
];

export const CERTIFICATIONS: Certification[] = [
  {
    name: 'Data Analyst Bootcamp',
    issuer: 'Function Up',
    detail: 'SQL, Python, Power BI & Advanced Excel',
    url: 'https://drive.google.com/file/d/1MlbpXW-bQ5KQkFU6tHtEQEHGODtfgK2b/view?usp=sharing',
  },
  {
    name: 'Advanced SQL',
    issuer: 'HackerRank',
    detail: 'Window Functions, CTEs & Query Optimization',
    url: 'https://www.hackerrank.com/certificates/fb4b0f33bc28',
  },
];

export const LINKS: LinkItem[] = [
  {
    name: 'Latest Resume',
    handle: 'PDF · 3.5+ YOE Data Analyst',
    description: 'One-page ATS-friendly resume covering Lemon Tree, Shiprocket & Fleetx',
    url: '/Rishi_Kumar_Resume.pdf',
    icon: 'resume',
    group: 'Hiring & Core',
    primary: true,
  },
  {
    name: 'LinkedIn',
    handle: 'in/rishikumardata',
    description: 'Work history, endorsements, and direct messages',
    url: 'https://www.linkedin.com/in/rishikumardata',
    icon: 'linkedin',
    group: 'Hiring & Core',
    primary: true,
  },
  {
    name: 'Email',
    handle: 'royr54534@gmail.com',
    description: 'Direct email for Data Analyst & BI opportunities',
    url: 'mailto:royr54534@gmail.com',
    icon: 'mail',
    group: 'Hiring & Core',
    primary: true,
  },
  {
    name: 'Portfolio Home',
    handle: 'Rishi2000000.github.io',
    description: 'Flagship case studies, 13 live analytics projects & experience',
    url: 'https://Rishi2000000.github.io/',
    icon: 'portfolio',
    group: 'Hiring & Core',
  },
  {
    name: 'GitHub',
    handle: '@Rishi2000000',
    description: 'Python, SQL, Snowflake/dbt, Power BI & Excel analytics repos',
    url: 'https://github.com/Rishi2000000',
    icon: 'github',
    group: 'Code & Dashboards',
  },
  {
    name: 'Telecom Churn Live Dashboard',
    handle: '/demos/customer-churn-analysis',
    description: '7,043 subscribers · cohort retention & 19.7% churn reduction model',
    url: '/demos/customer-churn-analysis/index.html',
    icon: 'play',
    group: 'Code & Dashboards',
  },
  {
    name: 'Credit Card Power BI Demo',
    handle: '/demos/credit-card-dashboard',
    description: '10,108 cardholder accounts · $44.52M transaction volume',
    url: '/demos/credit-card-dashboard/index.html',
    icon: 'database',
    group: 'Code & Dashboards',
  },
  {
    name: 'Logistics Snowflake + dbt Demo',
    handle: '/demos/logistics-analytics-pipeline',
    description: 'Medallion star schema · 9,994 shipments SLA compliance',
    url: '/demos/logistics-analytics-pipeline/index.html',
    icon: 'database',
    group: 'Code & Dashboards',
  },
  {
    name: 'HackerRank Advanced SQL',
    handle: 'Verified Certificate',
    description: 'Verified SQL certification (CTEs, window functions, optimization)',
    url: 'https://www.hackerrank.com/certificates/fb4b0f33bc28',
    icon: 'award',
    group: 'Credentials',
  },
  {
    name: 'Data Analyst Bootcamp',
    handle: 'Function Up',
    description: 'Verified Data Analytics completion certificate',
    url: 'https://drive.google.com/file/d/1MlbpXW-bQ5KQkFU6tHtEQEHGODtfgK2b/view?usp=sharing',
    icon: 'award',
    group: 'Credentials',
  },
];

export const TOUR_STEPS = [
  { id: 'hero', label: 'Overview' },
  { id: 'flagship', label: 'Flagship Work' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'certifications', label: 'Certifications & CV' },
  { id: 'contact', label: 'Contact' },
] as const;
