import { CertificationId, Chapter } from '../types';

export const CERTIFICATIONS: {
  id: CertificationId;
  name: string;
  badge: string;
  description: string;
  examFocus: string;
}[] = [
  {
    id: 'US CPA',
    name: 'US Certified Public Accountant',
    badge: 'US CPA',
    description: 'Premier global accounting credential issued by AICPA/NASBA covering FAR, AUD, REG, and discipline sections.',
    examFocus: 'FAR, AUD, REG, BAR, ISC, TCP'
  },
  {
    id: 'Australian CPA',
    name: 'CPA Australia',
    badge: 'AU CPA',
    description: 'Internationally recognized business and accounting designation with focus on strategic leadership and IFRS/AASB.',
    examFocus: 'Financial Reporting, SMA, Global Strategy, Ethics & Governance'
  },
  {
    id: 'Canadian CPA',
    name: 'Chartered Professional Accountant (Canada)',
    badge: 'CAN CPA',
    description: 'Rigorous Canadian accounting certification emphasizing Canadian ASPE, IFRS, CAS audit standards, and taxation.',
    examFocus: 'Core 1, Core 2, Electives, CFE Preparation'
  },
  {
    id: 'CFA',
    name: 'Chartered Financial Analyst',
    badge: 'CFA',
    description: 'Gold standard in investment analysis, asset valuation, derivatives, fixed income, and portfolio management.',
    examFocus: 'Level I, Level II, Level III'
  },
  {
    id: 'US CMA',
    name: 'Certified Management Accountant (IMA)',
    badge: 'US CMA',
    description: 'Leading global credential for management accountants and FP&A professionals.',
    examFocus: 'Part 1: Financial Planning & Analytics, Part 2: Strategic Financial Management'
  }
];

export const CHAPTERS_DATA: Chapter[] = [
  {
    id: 'cfs',
    name: 'Cash Flow Statements',
    certification: 'US CPA',
    difficulty: 'High Failure Rate',
    typicalExamWeight: '12-16% of FAR',
    category: 'Financial Accounting & Reporting'
  },
  {
    id: 'leases-taxes',
    name: 'Deferred Taxes & Leases',
    certification: 'US CPA',
    difficulty: 'High Failure Rate',
    typicalExamWeight: '14-18% of FAR',
    category: 'Financial Accounting & Reporting'
  },
  {
    id: 'consolidation',
    name: 'Consolidation & Group Accounting',
    certification: 'Australian CPA',
    difficulty: 'High Failure Rate',
    typicalExamWeight: '20-25% of Financial Reporting',
    category: 'Advanced Financial Accounting'
  },
  {
    id: 'derivatives',
    name: 'Derivatives & Fixed Income',
    certification: 'CFA',
    difficulty: 'High Failure Rate',
    typicalExamWeight: '15-20% of Level I & II',
    category: 'Asset Valuation & Quantitative'
  },
  {
    id: 'variance',
    name: 'Performance Management & Variance Analysis',
    certification: 'US CMA',
    difficulty: 'Challenging',
    typicalExamWeight: '20% of Part 1',
    category: 'Cost & Management Accounting'
  },
  {
    id: 'audit-risk',
    name: 'Audit Risk & Sampling',
    certification: 'Canadian CPA',
    difficulty: 'Challenging',
    typicalExamWeight: '25% of Assurance',
    category: 'Assurance & Auditing Standards'
  },
  {
    id: 'rev-rec',
    name: 'Revenue Recognition (ASC 606)',
    certification: 'US CPA',
    difficulty: 'Moderate',
    typicalExamWeight: '10-14% of FAR',
    category: 'Financial Accounting & Reporting'
  },
  {
    id: 'fixed-income-duration',
    name: 'Duration, Convexity & Curve Strategies',
    certification: 'CFA',
    difficulty: 'Challenging',
    typicalExamWeight: '12-15% of CFA L2',
    category: 'Fixed Income Analysis'
  }
];
