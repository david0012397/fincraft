export interface FacultyRole {
  id: string;
  role: string;
  coreTopicOwnership: string;
  category:
    | 'Accounting & Reporting'
    | 'Law & Governance'
    | 'Taxation'
    | 'Audit & Assurance'
    | 'Costing, Finance & Quantitative';
}

export const FACULTY_ROLES: FacultyRole[] = [
  {
    id: 'F01',
    role: 'Accounting foundations & bookkeeping',
    coreTopicOwnership: 'Accounting concepts; double entry; journal/ledger; trial balance; BRS; error correction; basic final accounts',
    category: 'Accounting & Reporting',
  },
  {
    id: 'F02',
    role: 'Financial statements & core reporting',
    coreTopicOwnership: 'Sole proprietorship/company statements; inventory; depreciation; provisions; events after reporting period; basic disclosures',
    category: 'Accounting & Reporting',
  },
  {
    id: 'F03',
    role: 'IFRS, Ind AS & US GAAP technical standards',
    coreTopicOwnership: 'PPE; intangibles; impairment; revenue; leases; provisions; employee benefits; financial instruments; framework comparisons',
    category: 'Accounting & Reporting',
  },
  {
    id: 'F04',
    role: 'Consolidation & business combinations',
    coreTopicOwnership: 'Group accounts; acquisition accounting; goodwill; NCI; associates/JVs; foreign operations; group cash flows',
    category: 'Accounting & Reporting',
  },
  {
    id: 'F05',
    role: 'Financial statement analysis & disclosure',
    coreTopicOwnership: 'Ratio analysis; cash-flow analysis; earnings quality; segment reporting; related parties; accounting policy/estimate changes; integrated analysis',
    category: 'Accounting & Reporting',
  },
  {
    id: 'F06',
    role: 'Contract law & general principles',
    coreTopicOwnership: 'Indian Contract Act; offer/acceptance; consideration; capacity; free consent; performance; breach/remedies; contingent/quasi contracts; indemnity/guarantee; bailment/pledge; agency',
    category: 'Law & Governance',
  },
  {
    id: 'F07',
    role: 'Sale of goods & commercial transactions',
    coreTopicOwnership: 'Sale of Goods Act; formation; conditions/warranties; transfer of property; delivery; unpaid seller; commercial transaction principles',
    category: 'Law & Governance',
  },
  {
    id: 'F08',
    role: 'Partnership, LLP & business forms',
    coreTopicOwnership: 'Indian Partnership Act; nature/relations; registration/dissolution; LLP Act; partner rights/duties; business organisation forms',
    category: 'Law & Governance',
  },
  {
    id: 'F09',
    role: 'Companies Act & company administration',
    coreTopicOwnership: 'Incorporation; prospectus/allotment; share capital; debentures; membership; management/administration; meetings; resolutions; dividend; accounts',
    category: 'Law & Governance',
  },
  {
    id: 'F10',
    role: 'Corporate regulation, governance & insolvency',
    coreTopicOwnership: 'Directors/KMP; audit provisions; charges; inspection/investigation; compromises; oppression/mismanagement; winding up/IBC; securities regulation; interpretation of statutes',
    category: 'Law & Governance',
  },
  {
    id: 'F11',
    role: 'Indian direct tax: foundations & residential status',
    coreTopicOwnership: 'Basic concepts; previous year/assessment year; person; assessee; income; exempt income; residential status; scope of total income',
    category: 'Taxation',
  },
  {
    id: 'F12',
    role: 'Indian direct tax: salary & house property',
    coreTopicOwnership: 'Salary; perquisites; retirement benefits; deductions; income from house property; annual value; deductions; practical computations',
    category: 'Taxation',
  },
  {
    id: 'F13',
    role: 'Indian direct tax: business/profession',
    coreTopicOwnership: 'PGBP; allowable/disallowable expenses; depreciation; presumptive taxation; books/audit provisions; business deductions; tax adjustments',
    category: 'Taxation',
  },
  {
    id: 'F14',
    role: 'Indian direct tax: capital gains & other sources',
    coreTopicOwnership: 'Capital gains; transfer; cost/indexation where applicable; exemptions; securities/property cases; income from other sources; clubbing and loss set-off',
    category: 'Taxation',
  },
  {
    id: 'F15',
    role: 'Indian direct tax: computation, procedure & international tax',
    coreTopicOwnership: 'Total income/tax liability; deductions; TDS/TCS; advance tax; return filing; assessment; appeals; penalties; transfer pricing and international tax concepts',
    category: 'Taxation',
  },
  {
    id: 'F16',
    role: 'GST: concepts, supply & levy',
    coreTopicOwnership: 'GST framework; supply; charge; taxable event; time/place/value of supply; exemptions; composition; registration',
    category: 'Taxation',
  },
  {
    id: 'F17',
    role: 'GST: ITC, compliance & customs',
    coreTopicOwnership: 'Input tax credit; invoicing; e-way bill; returns; payment; refunds; assessments/audit; demand/recovery; customs basics and valuation',
    category: 'Taxation',
  },
  {
    id: 'F18',
    role: 'US federal taxation',
    coreTopicOwnership: 'Individuals; entities; partnerships; property transactions; basis; federal tax procedures; tax planning and compliance',
    category: 'Taxation',
  },
  {
    id: 'F19',
    role: 'Canadian taxation',
    coreTopicOwnership: 'Canadian personal and corporate tax; income computation; deductions/credits; GST/HST; tax planning; compliance',
    category: 'Taxation',
  },
  {
    id: 'F20',
    role: 'Australian taxation',
    coreTopicOwnership: 'Australian income tax; business entities; GST; CGT; deductions; tax administration; compliance and planning',
    category: 'Taxation',
  },
  {
    id: 'F21',
    role: 'Audit planning, risk & controls',
    coreTopicOwnership: 'Audit objectives; engagement; ethics interface; planning; materiality; risk assessment; internal controls; fraud; audit strategy',
    category: 'Audit & Assurance',
  },
  {
    id: 'F22',
    role: 'Audit procedures, evidence & reporting',
    coreTopicOwnership: 'Audit evidence; assertions; substantive tests; sampling; documentation; completion; audit opinions; key audit matters; special engagements',
    category: 'Audit & Assurance',
  },
  {
    id: 'F23',
    role: 'Internal audit, governance, ethics & assurance systems',
    coreTopicOwnership: 'Internal audit; governance; professional ethics; independence; IT general/application controls; SOC assurance and systems assurance',
    category: 'Audit & Assurance',
  },
  {
    id: 'F24',
    role: 'Cost accounting & quantitative cost methods',
    coreTopicOwnership: 'Materials/labour/overheads; cost sheets; job/process/batch costing; ABC; marginal/CVP; standard costing; variances; service costing',
    category: 'Costing, Finance & Quantitative',
  },
  {
    id: 'F25',
    role: 'Management accounting, strategy & performance',
    coreTopicOwnership: 'Budgeting; forecasting; KPIs; responsibility accounting; divisional performance; transfer pricing; strategic management; decision support',
    category: 'Costing, Finance & Quantitative',
  },
  {
    id: 'F26',
    role: 'Corporate finance & financial management',
    coreTopicOwnership: 'TVM; risk/return; cost of capital; capital budgeting; capital structure; dividend; working capital; financing decisions',
    category: 'Costing, Finance & Quantitative',
  },
  {
    id: 'F27',
    role: 'Investments, derivatives, risk & treasury',
    coreTopicOwnership: 'Equity; fixed income; derivatives; alternatives; portfolio theory; asset allocation; hedging; FX/interest-rate risk; treasury/ERM',
    category: 'Costing, Finance & Quantitative',
  },
  {
    id: 'F28',
    role: 'Business mathematics & financial mathematics',
    coreTopicOwnership: 'Algebra; equations and inequalities; ratios; indices/logarithms; sequences/series; sets/functions; calculus basics; time value of money and financial mathematics',
    category: 'Costing, Finance & Quantitative',
  },
  {
    id: 'F29',
    role: 'Statistics, probability & data analysis',
    coreTopicOwnership: 'Descriptive statistics; central tendency; dispersion; probability; distributions; sampling; correlation; regression; time-series/forecasting foundations; data interpretation',
    category: 'Costing, Finance & Quantitative',
  },
  {
    id: 'F30',
    role: 'Microeconomics, macroeconomics & business environment',
    coreTopicOwnership: 'Demand/supply and elasticity; consumer/producer behaviour; production and cost; market structures; national income; inflation; unemployment; monetary/fiscal policy; business cycles; international economic environment',
    category: 'Costing, Finance & Quantitative',
  },
];

export const FACULTY_ROLE_CATEGORIES: FacultyRole['category'][] = [
  'Accounting & Reporting',
  'Law & Governance',
  'Taxation',
  'Audit & Assurance',
  'Costing, Finance & Quantitative',
];
