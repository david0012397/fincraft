import { CertificationId, Chapter } from '../types';

export interface CertificationDetailGroup {
  title: string;
  items: string[];
}

export interface CertificationMeta {
  id: CertificationId;
  name: string;
  badge: string;
  structureSummary: string;
  description: string;
  examFocus: string;
  groups: CertificationDetailGroup[];
  importantNote: string;
}

export const CERTIFICATIONS: CertificationMeta[] = [
  {
    id: 'US CPA',
    name: 'US CPA (AICPA)',
    badge: 'US CPA',
    structureSummary: '4 sections (3 Core + 1 Discipline), no levels',
    description:
      'There are no levels, only four exam sections, taken in any order under the current "Evolution" model.',
    examFocus: '3 Core (FAR, AUD, REG) + 1 Discipline (BAR, ISC, or TCP)',
    groups: [
      {
        title: 'Core (all three compulsory)',
        items: [
          'FAR (Financial Accounting and Reporting)',
          'AUD (Auditing and Attestation)',
          'REG (Taxation and Regulation, including business law)'
        ]
      },
      {
        title: 'Discipline (choose ONE)',
        items: [
          'BAR (Business Analysis and Reporting)',
          'ISC (Information Systems and Controls)',
          'TCP (Tax Compliance and Planning)'
        ]
      }
    ],
    importantNote:
      'Eligibility rules (education credits, experience) vary by state board, so check the board you plan to apply through.'
  },
  {
    id: 'Australian CPA',
    name: 'CPA Australia',
    badge: 'AU CPA',
    structureSummary: 'Optional foundation exams, then 6 subjects (4 compulsory + 2 electives)',
    description:
      'CPA Program has six subjects in total (four compulsory and two electives), each run over one semester and ending in an exam.',
    examFocus: '4 Compulsory + 2 Electives (+ optional Foundation if degree has gaps)',
    groups: [
      {
        title: 'Foundation Exams (only if degree has gaps)',
        items: [
          'Foundations of Accounting, Financial Accounting and Reporting, Management Accounting, Business Finance (enrol in all 4 together; confirm with CPA Australia)',
          'Business Law and Economics are no longer separate foundation exams and are folded into CPA Program subjects as supplementary learning'
        ]
      },
      {
        title: 'CPA Program – Compulsory (4 subjects)',
        items: [
          'Ethics and Governance',
          'Strategic Management Accounting',
          'Financial Reporting',
          'Global Strategy and Leadership (capstone)'
        ]
      },
      {
        title: 'CPA Program – Electives (choose 2)',
        items: [
          'Advanced Audit and Assurance, Contemporary Business Issues, Financial Risk Management, Digital Finance',
          'Australia Taxation or Taxation – Advanced (plus local tax variants for Singapore, Malaysia, Hong Kong and New Zealand)'
        ]
      }
    ],
    importantNote:
      'If you have no recognised tax or audit study and tax is compulsory for you, you must take a tax elective. Experience: 36 months of relevant work and at least 10 skills across four categories.'
  },
  {
    id: 'Canadian CPA',
    name: 'CPA Canada',
    badge: 'CAN CPA',
    structureSummary: 'PEP: 6 modules + CFE (new program from 2027)',
    description:
      'Two pathways: the current CPA PEP (six modules plus CFE, taken in order) and the New CPA Professional Program launching in 2027.',
    examFocus: 'Current PEP (Core 1, Core 2, 2 Electives, Capstones, CFE) & New 2027 Program',
    groups: [
      {
        title: 'Current CPA PEP (taken in order: 6 modules + 3-day CFE)',
        items: [
          'Core 1: financial reporting, audit and assurance, finance, and taxation',
          'Core 2: management accounting, finance, strategy and governance, and financial reporting',
          'Electives (2): Assurance, Finance, Performance Management, Taxation (public practice auditor: Assurance & Taxation; internal auditor: Assurance & Performance Management)',
          'Capstone 1 (integrative + group presentation) → Capstone 2 → CFE (3-day Common Final Examination)'
        ]
      },
      {
        title: 'New CPA Professional Program (launching 2027)',
        items: [
          'Foundational Development module → three integrated modules: CPA Core, CPA Leadership, and CPA Professional Readiness',
          'Must pass CPA Professional Final Examination 3 before applying for membership',
          'Knowledge Assessment Exam: March 2027 | First cohort: May 2027 | Last PEP Core 1: Jan 2027 | Final CFE: Sept 2028'
        ]
      }
    ],
    importantNote:
      'Anyone starting now should plan around the new 2027 CPA Professional Program.'
  },
  {
    id: 'CFA',
    name: 'CFA (CFA Institute)',
    badge: 'CFA',
    structureSummary: '3 levels (taken in order)',
    description:
      'CFA has three formal levels, taken in order. Levels I and II share the same 10 topic areas, and Level III changes shape.',
    examFocus: 'Level I, Level II (10 topics), Level III (Core 65–70% + Pathway 30–35%)',
    groups: [
      {
        title: 'Level I & Level II (10 topic areas; Level II in more valuation depth)',
        items: [
          'Ethical and Professional Standards, Quantitative Methods, Economics, Financial Statement Analysis, Corporate Issuers',
          'Equity Investments, Fixed Income, Derivatives, Alternative Investments, Portfolio Management'
        ]
      },
      {
        title: 'Level III (Core + Chosen Pathway)',
        items: [
          'Core (65–70%): Ethics, Asset Allocation, Portfolio Construction, Performance Measurement, Derivatives and Risk Management',
          'Pathway (30–35%, choose ONE): Portfolio Management, Private Wealth, or Private Markets'
        ]
      }
    ],
    importantNote:
      '2027 curriculum changes mostly affect Level I Quantitative Methods and Equity Investments, and apply to exams from February 2027.'
  },
  {
    id: 'US CMA',
    name: 'US CMA (IMA)',
    badge: 'US CMA',
    structureSummary: '2 parts (taken in any order)',
    description:
      'Two parts, taken in any order. Both must be passed within 3 years of enrolling.',
    examFocus: 'Part 1 (6 sections) & Part 2 (6 sections)',
    groups: [
      {
        title: 'Part 1: Financial Planning, Performance and Analytics',
        items: [
          'A. External Financial Reporting Decisions',
          'B. Planning, Budgeting and Forecasting',
          'C. Performance Management',
          'D. Cost Management',
          'E. Internal Controls',
          'F. Technology and Analytics'
        ]
      },
      {
        title: 'Part 2: Strategic Financial Management',
        items: [
          'A. Financial Statement Analysis',
          'B. Corporate Finance',
          'C. Business Decision Analysis',
          'D. Enterprise Risk Management',
          'E. Capital Investment Decisions',
          'F. Professional Ethics'
        ]
      }
    ],
    importantNote:
      'IMA is changing how the exam is assessed (case-based questions instead of essays), while the content outline and learning outcomes stay the same.'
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
