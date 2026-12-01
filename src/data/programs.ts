import {
  TrainingTrack,
  HiringEcosystem,
  InterviewSampleQuestion,
  PartnershipProgram
} from '../types';

export const CORPORATE_READINESS_PHASES = [
  {
    phase: 'Phase 01',
    title: 'Foundations & Compliance Mechanics',
    alignedBase: 'US CPA / AU CPA / CAN CPA',
    deliverable: 'Flawless financial statement reading, month-end close schedules & disclosure checks',
    skills: ['US GAAP & IFRS 18/19 navigation', 'ASC 842 & ASC 740 workpapers', 'Trial balance to statutory pack']
  },
  {
    phase: 'Phase 02',
    title: 'Applied Financial Modeling & Valuation',
    alignedBase: 'CFA / FP&A Foundations',
    deliverable: 'Dynamic 3-statement operational model & DCF / Comps valuation output',
    skills: ['Audit-proof INDEX-MATCH & XLOOKUP', 'WACC, DCF & sensitivity tables', 'Capital budgeting (IRR / NPV)']
  },
  {
    phase: 'Phase 03',
    title: 'FP&A Execution & Business Storytelling',
    alignedBase: 'US CMA / Strategic Finance',
    deliverable: 'Executive variance deck & board-ready rolling forecast defense',
    skills: ['Actual vs. Budget variance bridges', 'Unit economics & margin trees', 'CFO stakeholder Q&A defense']
  },
  {
    phase: 'Phase 04',
    title: 'Finance Tech Stack & Data Analytics',
    alignedBase: 'Modern Finance Stack',
    deliverable: 'Automated Power BI executive dashboard & clean ERP reconciliation pipeline',
    skills: ['Power BI & SQL data extraction', 'SAP / Oracle general ledger mapping', 'AI-assisted close automation']
  }
];

export const TRAINING_TRACKS: TrainingTrack[] = [
  {
    id: 'three-statement-valuation',
    title: 'Applied 3-Statement Modeling & DCF Valuation Lab',
    category: 'Financial Modeling & Excel',
    alignedCertifications: ['CFA', 'US CMA', 'US CPA'],
    duration: '4 Weeks • Weekend Live Labs',
    format: 'Small Cohort + 1-on-1 Model Review',
    level: 'Intermediate',
    feeEstimate: '₹6,500 / complete lab',
    summary:
      'Bridge CFA/CMA theory to live corporate deal-making. Build an audit-proof, dynamic 3-statement model from raw 10-K filings, then value the enterprise via DCF, WACC, and Trading Comps.',
    deliverables: [
      'Error-free 3-statement Excel model with dynamic circularity switches',
      'Discounted Cash Flow (DCF) & WACC sensitivity matrix',
      'Peer Comparable Company Valuation (EV/EBITDA, P/E) tear-sheet'
    ],
    modules: [
      'Audit-proof Excel architecture (XLOOKUP, INDEX-MATCH, SUMIFS)',
      'Linking Income Statement, Balance Sheet & Cash Flow working capital',
      'Building debt schedules, revolver mechanics & deferred tax roll-forwards',
      'Terminal value calibration, sensitivity tables & investment memo'
    ]
  },
  {
    id: 'big4-audit-gaap-workpapers',
    title: 'Big Four Audit Workpapers, Month-End Close & SOX Controls',
    category: 'Audit & Tax Practice',
    alignedCertifications: ['US CPA', 'Canadian CPA', 'Australian CPA'],
    duration: '3 Weeks • Practical Simulation',
    format: 'Practitioner-Led Live Workshops',
    level: 'Exam Candidates & Freshers',
    feeEstimate: '₹5,499 / complete lab',
    summary:
      'Certification exams test rules via MCQs; audit firms expect clean working papers on Day 1. Practice executing real PBC reconciliations, ASC 842 lease schedules, and internal control testing.',
    deliverables: [
      'Complete ASC 842 Lease & ASC 740 Deferred Tax audit workpaper pack',
      'Monetary Unit Sampling (MUS) & substantive testing memo',
      'SOX 404 Risk & Control Matrix (RCM) walkthrough template'
    ],
    modules: [
      'Month-end close checklist, accruals & cutoff testing mechanics',
      'ASC 606 5-step revenue contract review & disclosure drafting',
      'Consolidation elimination journals & intercompany reconciliation',
      'Audit assertion mapping (Completeness, Valuation, Rights & Obligations)'
    ]
  },
  {
    id: 'fpa-variance-storytelling',
    title: 'Strategic FP&A, Rolling Forecasts & Executive Variance Defense',
    category: 'Certification Mastery',
    alignedCertifications: ['US CMA', 'Australian CPA'],
    duration: '3 Weeks • Case-Driven',
    format: 'Live Case Studio + 1-on-1 Feedback',
    level: 'Intermediate',
    feeEstimate: '₹4,999 / complete lab',
    summary:
      'Move beyond memorizing standard costing formulas. Learn how modern FP&A teams build rolling 12-month forecasts, decompose price-volume-mix variances, and defend margins to division heads.',
    deliverables: [
      'Multi-product Price-Volume-Mix (PVM) variance waterfall model',
      '12-Month Rolling Forecast & SaaS/Manufacturing Unit Economics sheet',
      '10-slide CFO Quarterly Business Review (QBR) presentation deck'
    ],
    modules: [
      'Flexible vs. master budgets & multi-tier overhead absorption',
      'Cohort unit economics, CAC payback & working capital cash cycle',
      'Translating accounting variances into operational KPI narratives',
      'Simulated CFO Q&A defense session with a corporate FP&A Head'
    ]
  },
  {
    id: 'powerbi-sql-finance',
    title: 'Finance Data Analytics: Power BI, SQL & ERP Reconciliation',
    category: 'Tech & Analytics',
    alignedCertifications: ['US CPA', 'US CMA', 'CFA'],
    duration: '4 Weeks • Hands-on Sandbox',
    format: 'Guided Data Labs + Capstone',
    level: 'Beginner to Intermediate',
    feeEstimate: '₹5,999 / complete lab',
    summary:
      'Modern finance functions automate repetitive reconciliations. Learn to query raw trial balance extracts with SQL, clean messy multi-entity ledgers, and publish executive Power BI P&L dashboards.',
    deliverables: [
      'Automated Power BI Executive P&L and Cash Burn Dashboard',
      'SQL scripts for high-volume invoice & sub-ledger reconciliation',
      'AI-assisted variance commentary & close workflow blueprint'
    ],
    modules: [
      'Querying ERP general ledger tables (SAP / Oracle schema logic) via SQL',
      'Power Query ETL pipelines for multi-currency trial balance cleanup',
      'DAX measures for YoY growth, gross margin bridges & budget variance',
      'Responsible AI workflows for drafting audit & management summaries'
    ]
  },
  {
    id: 'us-cpa-far-intensive',
    title: 'US CPA High-Failure Chapters Intensive (Cash Flows, Leases & Taxes)',
    category: 'Certification Mastery',
    alignedCertifications: ['US CPA'],
    duration: '6 Live Sessions (1-on-1 or Duo)',
    format: 'Targeted Chapter Breakthroughs',
    level: 'Exam-Window Intensive',
    feeEstimate: '₹7,999 / 6-session bundle',
    summary:
      'Designed specifically for candidates retaking FAR or targeting 85+. Pair directly with CA + US CPA specialists to dismantle Task-Based Simulations (TBS) across the three highest-failure chapters.',
    deliverables: [
      'ASC 230 Cash Flow direct/indirect reconciliation cheat-matrix',
      'ASC 842 Finance vs. Operating lease amortization toolkit',
      'Timed TBS simulation debriefs covering top examiner traps'
    ],
    modules: [
      'Indirect Cash Flow plumbing & non-cash investing/financing disclosures',
      'ROU asset, lease liability & modification accounting under ASC 842',
      'ASC 740 DTA/DTL scheduling, valuation allowances & NOL carryforwards',
      'Full 60-minute timed FAR TBS simulation walkthrough'
    ]
  },
  {
    id: 'cfa-derivatives-fi-clinic',
    title: 'CFA Derivatives & Fixed Income Quantitative Clinic',
    category: 'Certification Mastery',
    alignedCertifications: ['CFA'],
    duration: '4 Live Sessions (1-on-1)',
    format: 'No-Arbitrage Concept Clinic',
    level: 'CFA Level I & II',
    feeEstimate: '₹6,999 / 4-session bundle',
    summary:
      'Stop memorizing 40 isolated option and swap formulas. Derive binomial trees, FRA/swap pricing, and key-rate duration from first-principles replication with a CFA Charterholder.',
    deliverables: [
      '1-Page Derivatives No-Arbitrage Framework Map',
      'Fixed Income convexity, OAS & yield-curve shift drill workbook',
      'BA II Plus / HP12C speed shortcuts for vignette items'
    ],
    modules: [
      'Forward commitments, FRA arbitrage & swap valuation at off-market dates',
      'Binomial option trees, risk-neutral probabilities & put-call parity',
      'Effective duration, convexity & credit spread sensitivity analysis',
      'Level II vignette dissection & common quantitative traps'
    ]
  }
];

export const READINESS_CHECKLIST_ITEMS = [
  { id: 'rc-1', label: 'Can build an interlinked 3-statement Excel model without hardcoded plugs', area: 'Modeling' },
  { id: 'rc-2', label: 'Comfortable reconciling Indirect Cash Flows from complex balance sheets', area: 'Reporting' },
  { id: 'rc-3', label: 'Know how to explain Price-Volume-Mix variances to non-finance managers', area: 'FP&A' },
  { id: 'rc-4', label: 'Able to clean raw ERP/CSV ledger exports using Power Query, XLOOKUP, or SQL', area: 'Tech Stack' },
  { id: 'rc-5', label: 'Practiced drafting audit working papers for Leases (ASC 842 / IFRS 16) & Revenue', area: 'Compliance' },
  { id: 'rc-6', label: 'Confident defending a valuation thesis or quarterly budget deck in a 10-min Q&A', area: 'Communication' }
];

export const HIRING_ECOSYSTEMS: HiringEcosystem[] = [
  {
    id: 'big4-gcc',
    sector: 'Big Four & Global Capability Centers (GCCs)',
    partnerExamples: 'Assurance, International Tax, Financial Accounting Advisory & Risk GCCs',
    targetRoles: [
      'Statutory Audit Associate',
      'US GAAP / IFRS Technical Accounting Analyst',
      'International Tax & Transfer Pricing Associate',
      'SOX & Internal Controls Consultant'
    ],
    coreCompetencies: [
      'ASC 606 / 842 / 740 or IFRS 15 / 16 execution',
      'Clean audit workpaper documentation',
      'Substantive sampling & variance investigation'
    ],
    timelineStatus: 'Phase 02 Pipeline • Beta Onboarding'
  },
  {
    id: 'ib-nbfc-fintech',
    sector: 'Investment Banking, NBFCs & Fintechs',
    partnerExamples: 'Institutional Research Desks, Credit Committees & Fintech Treasury Teams',
    targetRoles: [
      'Credit Risk & Underwriting Analyst',
      'Equity Research & Valuation Associate',
      'Treasury Operations Specialist',
      'Corporate Finance Deal Analyst'
    ],
    coreCompetencies: [
      '3-statement modeling, DCF & Comps valuation',
      'Debt covenants, DSCR & liquidity stress testing',
      'Fixed income duration & risk sensitivity'
    ],
    timelineStatus: 'Phase 02 Pipeline • Beta Onboarding'
  },
  {
    id: 'corp-fpa',
    sector: 'Corporate Finance, SaaS & Enterprise FP&A',
    partnerExamples: 'Multinational Controllerships, SaaS Finance Teams & Manufacturing Groups',
    targetRoles: [
      'FP&A & Budgeting Analyst',
      'Management Trainee — Controllership',
      'Business Finance & MIS Specialist',
      'Commercial Costing Analyst'
    ],
    coreCompetencies: [
      'Rolling forecasts & Actual vs. Budget bridges',
      'Power BI dashboards & ERP sub-ledger tracking',
      'Unit economics & Price-Volume-Mix analysis'
    ],
    timelineStatus: 'Phase 02 Pipeline • Beta Onboarding'
  },
  {
    id: 'boutique-ca',
    sector: 'Boutique CA & Cross-Border Advisory Firms',
    partnerExamples: 'Cross-Border CPA Practices, Virtual CFO Firms & Statutory Advisory Studios',
    targetRoles: [
      'Cross-Border Tax & Compliance Specialist',
      'Virtual CFO Junior Controller',
      'US / Australia / Canada Bookkeeping & Close Lead',
      'Article / Semi-Qualified Audit Specialist'
    ],
    coreCompetencies: [
      'Multi-entity month-end close & consolidations',
      'Cross-border tax disclosures & statutory packs',
      'Client-ready financial commentary'
    ],
    timelineStatus: 'Phase 02 Pipeline • Beta Onboarding'
  }
];

export const INTERVIEW_SAMPLE_QUESTIONS: InterviewSampleQuestion[] = [
  {
    id: 'iq-tech',
    track: 'Technical Accounting',
    difficulty: 'Associate',
    prompt:
      'A company signs a 5-year office lease with escalating annual cash payments, while lease expense on a straight-line basis is higher than cash paid in Year 1. How does this impact the Right-of-Use (ROU) Asset, Lease Liability, and Operating Cash Flow under ASC 842?',
    hint: 'Track the difference between straight-line lease expense and actual Year 1 cash outflow.',
    modelAnswer:
      'In Year 1, straight-line lease expense exceeds cash paid, so the Lease Liability decreases by less than the ROU Asset amortization (ROU Asset amortizes faster by the difference between straight-line expense and cash paid). On the Indirect Cash Flow statement, the net reduction in ROU Asset and Lease Liability is reconciled as an operating cash flow adjustment so net operating cash outflow equals actual Year 1 cash rent paid.'
  },
  {
    id: 'iq-excel',
    track: 'Excel & Modeling',
    difficulty: 'Senior Analyst',
    prompt:
      'Your 3-statement balance sheet is out of balance by exact ₹1,250 in Forecast Year 2, which equals the Year 2 Debt Issuance fee amortization. Where did the linkage break?',
    hint: 'Trace non-cash amortization across Net Income, Debt balance, and Cash Flow from Operations.',
    modelAnswer:
      'Amortization of deferred financing fees reduces Net Income as a non-cash interest expense on the Income Statement and increases the net carrying value of Debt on the Balance Sheet. If the model properly increases Debt by ₹1,250 on the Balance Sheet OR adds back ₹1,250 as non-cash expense in CFO, both sides stay balanced; an imbalance of exactly ₹1,250 indicates the non-cash add-back was omitted in Cash Flow from Operations while Debt carrying value increased (or vice-versa).'
  },
  {
    id: 'iq-credit',
    track: 'Case & Credit',
    difficulty: 'Associate',
    prompt:
      'A mid-market manufacturing borrower reports 28% YoY revenue growth and positive Net Income, yet its Operating Cash Flow turned negative and short-term credit line utilization jumped from 35% to 88%. What two working capital red flags do you investigate first?',
    hint: 'Look at Days Sales Outstanding (DSO) and Inventory Days relative to revenue growth.',
    modelAnswer:
      'First, check Accounts Receivable aging & DSO to see if aggressive credit terms or uncollectible revenue drove paper growth without cash collection. Second, inspect Inventory Days & obsolescence—excess stock buildup consumes cash and may indicate slowing real demand, creating a working capital crunch disguised by positive accrual net income.'
  },
  {
    id: 'iq-fpa',
    track: 'FP&A Defense',
    difficulty: 'Senior Analyst',
    prompt:
      'Gross Margin dropped 220 bps this quarter even though selling prices increased 3%. How do you structure a 60-second CFO briefing explaining what happened?',
    hint: 'Separate Mix shift, Input Cost inflation, and Fixed Overhead absorption.',
    modelAnswer:
      'Lead with the bridge: "+90 bps favorable price realization was offset by -180 bps product mix shift toward lower-margin enterprise SKUs and -130 bps raw material inflation / lower factory volume absorption." Conclude immediately with one corrective lever (e.g., renegotiating supplier contracts or repricing the enterprise tier) rather than listing raw GL variances.'
  }
];

export const PARTNERSHIP_PROGRAMS: PartnershipProgram[] = [
  {
    id: 'university',
    title: 'Universities & Commerce Colleges',
    subtitle: 'Academia-to-Industry Curriculum & Readiness Integration',
    audience: 'B.Com, M.Com, BBA Finance & MBA Institutions',
    summary:
      'Modernize legacy degree programs with practical global accounting standards, financial modeling labs, and verified chapter-level mastery diagnostics—structured to uphold full academic governance and regulatory compliance.',
    keyDeliverables: [
      'Joint Curriculum Co-Creation: Embed US GAAP, IFRS, Excel 3-Statement Modeling & Power BI modules into semester electives',
      'Faculty Enablement Workshops: Equip campus professors with industry case datasets, working papers & grading rubrics',
      'Blended Virtual Labs & Diagnostic Drives: Run campus-wide finance readiness assessments before placement season',
      'Regulatory-Aligned Delivery: Supports institutional autonomy without unauthorized franchise arrangements'
    ],
    platformArchitecture: [
      'LTI 1.3 & SSO compatibility for Canvas, Moodle, and campus LMS portals',
      'Cohort-level diagnostic analytics & skill-gap heatmaps for placement cells',
      'Verifiable digital micro-credentials anchored to completed technical assessments'
    ]
  },
  {
    id: 'corporate',
    title: 'Corporate L&D & Finance Leadership Teams',
    subtitle: 'Skills-to-Roles Upskilling & Custom Enterprise Academies',
    audience: 'Big Four GCCs, CFO Offices, Audit Practices & Fintech Teams',
    summary:
      'Upskill newly hired analysts or transition seasoned teams across evolving standards (IFRS 18/19, ASC 842, FP&A automation) through precision 1-on-1 or small-group sessions led by practicing subject masters.',
    keyDeliverables: [
      'Skills-to-Roles Mapping: Diagnose exact technical gaps across audit, tax, controllership, or valuation teams',
      'Cohort-Based Custom Academies: Closed-loop corporate workshops tailored to your internal ERP and reporting packs',
      'Live Capstone Business Challenges: Project-based assessments using anonymized real-world financial disclosures',
      'Continuing Education & Retention: Measurable progression from conceptual gaps to desk-ready autonomy'
    ],
    platformArchitecture: [
      'Enterprise LXP / SSO integration & centralized team competency dashboards',
      'Real-time L&D ROI tracking linking completed modules to technical mastery scores',
      'Compliant cross-border multi-currency invoicing for distributed global finance teams'
    ]
  },
  {
    id: 'institutional',
    title: 'Finance Coaching Institutes & Expert Collectives',
    subtitle: 'Chapter-Level Specialist Augmentation & Student Success Alliances',
    audience: 'CPA/CFA/CMA Prep Centers, Study Hubs & Regional Academies',
    summary:
      'Do not lose pass rates over two notoriously difficult chapters. Partner with FinCraft to plug verified practicing specialists into your student ecosystem for targeted high-failure-rate topics like Derivatives, Consolidation, or Leases.',
    keyDeliverables: [
      'Chapter-Specialist Augmentation: Provide students with 1-on-1 rescue clinics on your toughest syllabus chapters',
      'Diagnostic Co-Branding: Offer incoming batches a structured Learning Style & Chapter Readiness diagnostic',
      'Zero Cannibalization Model: Complements your core batch curriculum while lifting overall candidate pass confidence',
      'Flexible Cross-Border Access: Accessible per-session pricing with transparent scholarship/partner codes'
    ],
    platformArchitecture: [
      'Dedicated institutional referral links & unified cohort mastery tracking',
      'Automated session scheduling across Asia/Kolkata and global candidate timezones',
      'Transparent audit trail of candidate attendance and chapter confidence progression'
    ]
  }
];
