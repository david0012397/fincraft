export interface IcaiResourceLink {
  id: string;
  title: string;
  category: 'Study Material (eBook)' | 'Syllabus & Corrigendum' | 'MCQs & BoS Portal';
  level: 'CA Foundation' | 'CA Intermediate' | 'CA Final';
  paper?: string;
  description: string;
  url: string;
}

export interface CaMcqQuestion {
  id: string;
  chapter: string;
  topic: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface CaPaperSection {
  id: string;
  code: string;
  name: string;
  icaiUrl: string;
  chapters: {
    id: string;
    name: string;
    liveRescue?: boolean;
    subtopics: string[];
  }[];
}

export const ICAI_OFFICIAL_RESOURCES: IcaiResourceLink[] = [
  {
    id: 'icai-nset-hub',
    title: 'ICAI New Scheme Study Material Hub',
    category: 'Study Material (eBook)',
    level: 'CA Foundation',
    description: 'Official ICAI portal hosting chapter-wise study materials and eBooks under the New Scheme of Education and Training.',
    url: 'https://www.icai.org/post/study-material-nset',
  },
  {
    id: 'icai-fnd-hub',
    title: 'CA Foundation — Official Study Material Portal',
    category: 'Study Material (eBook)',
    level: 'CA Foundation',
    description: 'Direct ICAI Foundation New Scheme page linking Paper 1 to Paper 4 study materials.',
    url: 'https://www.icai.org/post/foundation-nset',
  },
  {
    id: 'icai-fnd-p1',
    title: 'Paper 1: Accounting — Official ICAI eBook',
    category: 'Study Material (eBook)',
    level: 'CA Foundation',
    paper: 'Paper 1',
    description: 'Official ICAI study material for Accounting (Theoretical Framework, Accounting Process, BRS, Partnership, Company, NPO, Incomplete Records, Bills).',
    url: 'https://www.icai.org/post/sm-foundation-paper1',
  },
  {
    id: 'icai-fnd-p2',
    title: 'Paper 2: Business Laws — Official ICAI eBook',
    category: 'Study Material (eBook)',
    level: 'CA Foundation',
    paper: 'Paper 2',
    description: 'Official ICAI study material for Business Laws (Indian Regulatory Framework, Contract Act, Sale of Goods Act, Partnership Act, LLP Act, Companies Act).',
    url: 'https://www.icai.org/post/sm-foundation-paper2',
  },
  {
    id: 'icai-fnd-p3',
    title: 'Paper 3: Quantitative Aptitude — Official ICAI eBook',
    category: 'Study Material (eBook)',
    level: 'CA Foundation',
    paper: 'Paper 3',
    description: 'Official ICAI study material for Business Mathematics, Logical Reasoning, and Statistics.',
    url: 'https://www.icai.org/post/sm-foundation-paper3',
  },
  {
    id: 'icai-fnd-p4',
    title: 'Paper 4: Business Economics — Official ICAI eBook',
    category: 'Study Material (eBook)',
    level: 'CA Foundation',
    paper: 'Paper 4',
    description: 'Official ICAI study material for Microeconomics, Price Determination, Business Cycles, National Income, Public Finance, and International Trade.',
    url: 'https://www.icai.org/post/sm-foundation-paper4',
  },
  {
    id: 'icai-fnd-syllabus-pdf',
    title: 'CA Foundation Syllabus & New Scheme PDF',
    category: 'Syllabus & Corrigendum',
    level: 'CA Foundation',
    description: 'Official ICAI Board of Studies PDF detailing the Foundation New Scheme structure and weightage.',
    url: 'https://resource.cdn.icai.org/84774bos68243.pdf',
  },
  {
    id: 'icai-fnd-corrigendum',
    title: 'Paper 1 Accounting — Official Corrigendum PDF',
    category: 'Syllabus & Corrigendum',
    level: 'CA Foundation',
    paper: 'Paper 1',
    description: 'Official ICAI BoS corrigendum and updates for Foundation Paper 1 Accounting.',
    url: 'https://resource.cdn.icai.org/91739bos-aps4767-fnd-corrigendum.pdf',
  },
  {
    id: 'icai-bos-live',
    title: 'ICAI BoS Knowledge Portal (RTPs, MTPs, MCQs)',
    category: 'MCQs & BoS Portal',
    level: 'CA Foundation',
    description: 'Official ICAI Board of Studies portal for Revision Test Papers (RTPs), Mock Test Papers (MTPs), and MCQ practice booklets.',
    url: 'https://boslive.icai.org/',
  },
  {
    id: 'icai-inter-hub',
    title: 'CA Intermediate — Official ICAI Study Material',
    category: 'Study Material (eBook)',
    level: 'CA Intermediate',
    description: 'Official ICAI Intermediate New Scheme portal (CRK1 live classes opening January 2027).',
    url: 'https://www.icai.org/post/intermediate-nset',
  },
  {
    id: 'icai-final-hub',
    title: 'CA Final — Official ICAI Study Material',
    category: 'Study Material (eBook)',
    level: 'CA Final',
    description: 'Official ICAI Final New Scheme portal (CRK1 live classes opening January 2027).',
    url: 'https://www.icai.org/post/final-nset',
  },
];

export const CA_FOUNDATION_PAPERS: CaPaperSection[] = [
  {
    id: 'paper-1',
    code: 'Paper 1',
    name: 'Accounting',
    icaiUrl: 'https://www.icai.org/post/sm-foundation-paper1',
    chapters: [
      {
        id: 'p1-partnership',
        name: 'Partnership and LLP Accounts',
        liveRescue: true,
        subtopics: ['Final Accounts of Partnership Firms', 'Goodwill Treatment', 'Admission, Retirement & Death of a Partner', 'Dissolution of Partnership & LLP'],
      },
      {
        id: 'p1-company',
        name: 'Company Accounts',
        liveRescue: true,
        subtopics: ['Issue of Shares & Pro-Rata Allotment', 'Forfeiture & Re-issue of Shares', 'Issue & Redemption of Debentures', 'Bonus & Rights Issue'],
      },
      {
        id: 'p1-npo',
        name: 'Not for Profit Organisations',
        liveRescue: true,
        subtopics: ['Receipts & Payments Account', 'Income & Expenditure Account', 'Subscription & Fund-Based Adjustments', 'Balance Sheet of NPOs'],
      },
      {
        id: 'p1-incomplete',
        name: 'Accounts from Incomplete Records',
        liveRescue: true,
        subtopics: ['Statement of Affairs / Net Worth Method', 'Conversion into Double Entry', 'Total Debtors & Total Creditors Accounts', 'Memorandum Trading Account'],
      },
      {
        id: 'p1-bills',
        name: 'Bills of Exchange and Promissory Notes',
        liveRescue: true,
        subtopics: ['Maturity Date & Grace Days', 'Discounting & Endorsement', 'Dishonour & Noting Charges', 'Accommodation Bills & Retirement under Rebate'],
      },
      {
        id: 'p1-framework',
        name: 'Theoretical Framework & Accounting Process',
        subtopics: ['Accounting Concepts & Conventions', 'Journal, Ledger & Trial Balance', 'Rectification of Errors', 'Bank Reconciliation Statement & Inventories'],
      },
      {
        id: 'p1-final-accounts',
        name: 'Depreciation & Final Accounts of Sole Proprietors',
        subtopics: ['SLM & WDV Depreciation Methods', 'Change in Method / Useful Life', 'Trading, P&L & Balance Sheet Adjustments'],
      },
    ],
  },
  {
    id: 'paper-2',
    code: 'Paper 2',
    name: 'Business Laws',
    icaiUrl: 'https://www.icai.org/post/sm-foundation-paper2',
    chapters: [
      {
        id: 'p2-regulatory',
        name: 'Indian Regulatory Framework',
        subtopics: ['Sources of Law', 'Ministry & Regulatory Bodies (MCA, SEBI, RBI, IBBI)'],
      },
      {
        id: 'p2-contract',
        name: 'The Indian Contract Act, 1872',
        subtopics: ['Offer & Acceptance', 'Consideration & Capacity', 'Free Consent & Void Agreements', 'Performance, Breach & Contingent Contracts'],
      },
      {
        id: 'p2-soga',
        name: 'The Sale of Goods Act, 1930',
        subtopics: ['Formation of Contract of Sale', 'Conditions & Warranties', 'Transfer of Ownership', 'Unpaid Seller Rights'],
      },
      {
        id: 'p2-partnership-llp',
        name: 'Indian Partnership Act, 1932 & LLP Act, 2008',
        subtopics: ['Nature of Partnership & Relations of Partners', 'Registration & Dissolution', 'Incorporation & Partners of LLP'],
      },
      {
        id: 'p2-companies',
        name: 'The Companies Act, 2013 & Negotiable Instruments Act, 1881',
        subtopics: ['Types of Companies & Incorporation', 'MOA & AOA', 'Promissory Notes, Bills of Exchange & Cheques'],
      },
    ],
  },
  {
    id: 'paper-3',
    code: 'Paper 3',
    name: 'Quantitative Aptitude',
    icaiUrl: 'https://www.icai.org/post/sm-foundation-paper3',
    chapters: [
      {
        id: 'p3-math',
        name: 'Business Mathematics',
        subtopics: ['Ratio, Proportion, Indices & Logarithms', 'Equations & Linear Inequalities', 'Mathematics of Finance (TVM, Annuities)', 'Permutations, Combinations, Sequences & Calculus'],
      },
      {
        id: 'p3-lr',
        name: 'Logical Reasoning',
        subtopics: ['Number Series, Coding-Decoding & Odd Man Out', 'Direction Tests & Seating Arrangements', 'Blood Relations'],
      },
      {
        id: 'p3-stats',
        name: 'Statistics',
        subtopics: ['Statistical Description of Data', 'Measures of Central Tendency & Dispersion', 'Probability & Theoretical Distributions', 'Correlation, Regression & Index Numbers'],
      },
    ],
  },
  {
    id: 'paper-4',
    code: 'Paper 4',
    name: 'Business Economics',
    icaiUrl: 'https://www.icai.org/post/sm-foundation-paper4',
    chapters: [
      {
        id: 'p4-micro',
        name: 'Demand, Supply, Production & Price Determination',
        subtopics: ['Nature & Scope of Business Economics', 'Theory of Demand & Supply', 'Theory of Production & Cost', 'Price Determination in Different Markets'],
      },
      {
        id: 'p4-macro',
        name: 'Business Cycles, National Income & Public Finance',
        subtopics: ['Business Cycles', 'Determination of National Income', 'Public Finance & Fiscal Policy'],
      },
      {
        id: 'p4-money-trade',
        name: 'Money Market, International Trade & Indian Economy',
        subtopics: ['Money Demand & Supply', 'Monetary Policy', 'International Trade Theories & Exchange Rates', 'Indian Economy Overview'],
      },
    ],
  },
];

export const CA_FOUNDATION_MCQS: CaMcqQuestion[] = [
  {
    id: 'mcq-part-1',
    chapter: 'Partnership and LLP Accounts',
    topic: 'Goodwill Ratio',
    question: 'When a new partner brings goodwill in cash, it is credited to the existing partners’ capital accounts in:',
    options: ['Old profit-sharing ratio', 'Sacrificing ratio', 'New profit-sharing ratio', 'Equal ratio'],
    correctIndex: 1,
    explanation: 'Goodwill premium compensates only those existing partners who sacrifice a share of future profits, so it is credited in the Sacrificing Ratio.',
  },
  {
    id: 'mcq-part-2',
    chapter: 'Partnership and LLP Accounts',
    topic: 'Interest on Drawings',
    question: 'If a partner withdraws a fixed sum at the beginning of each month for 12 months, average period for interest on drawings is:',
    options: ['5.5 months', '6 months', '6.5 months', '7 months'],
    correctIndex: 2,
    explanation: 'Average period = (12 + 1) / 2 = 6.5 months when fixed drawings are made at the beginning of every month.',
  },
  {
    id: 'mcq-comp-1',
    chapter: 'Company Accounts',
    topic: 'Share Forfeiture',
    question: 'When shares issued at a premium are forfeited after securities premium has already been received, Securities Premium Account is:',
    options: ['Debited with full premium', 'Not debited on forfeiture', 'Credited to Capital Reserve', 'Transferred to Calls-in-Arrears'],
    correctIndex: 1,
    explanation: 'Under Section 52 of the Companies Act, once securities premium is received, it cannot be cancelled or debited on forfeiture.',
  },
  {
    id: 'mcq-comp-2',
    chapter: 'Company Accounts',
    topic: 'Re-issue Surplus',
    question: 'Any profit left in Share Forfeiture Account after re-issuing forfeited shares is transferred to:',
    options: ['General Reserve', 'Statement of Profit & Loss', 'Capital Reserve', 'Securities Premium'],
    correctIndex: 2,
    explanation: 'Surplus on re-issue of forfeited shares is a capital profit and must be transferred to Capital Reserve.',
  },
  {
    id: 'mcq-npo-1',
    chapter: 'Not for Profit Organisations',
    topic: 'Subscription Income',
    question: 'To compute Subscription Income for the current year from Cash Received, closing outstanding subscription is:',
    options: ['Subtracted from cash received', 'Added to cash received', 'Shown only in Receipts & Payments', 'Ignored'],
    correctIndex: 1,
    explanation: 'Closing outstanding subscription is earned during the current year but not yet received, so it is added to cash received.',
  },
  {
    id: 'mcq-npo-2',
    chapter: 'Not for Profit Organisations',
    topic: 'Specific Funds',
    question: 'If expenses against a Prize Fund exceed the available Prize Fund balance, the excess expense is:',
    options: ['Shown as an asset', 'Debited to Income & Expenditure Account', 'Deducted from Capital Fund directly', 'Carried as negative fund'],
    correctIndex: 1,
    explanation: 'Expenses exceeding a specific fund balance are charged to the debit side of the Income & Expenditure Account.',
  },
  {
    id: 'mcq-inc-1',
    chapter: 'Accounts from Incomplete Records',
    topic: 'Statement of Affairs',
    question: 'Under the Net Worth Method, Profit = Closing Capital + Drawings - Additional Capital - :',
    options: ['Total Debtors', 'Opening Capital', 'Closing Creditors', 'Cash Balance'],
    correctIndex: 1,
    explanation: 'Profit = Closing Capital + Drawings - Fresh Capital Introduced - Opening Capital.',
  },
  {
    id: 'mcq-inc-2',
    chapter: 'Accounts from Incomplete Records',
    topic: 'Total Debtors Account',
    question: 'When Closing Stock is missing and Gross Profit % on Sales is given, which account derives Closing Stock?',
    options: ['Cash Book', 'Memorandum Trading Account', 'Statement of Affairs', 'Bills Payable Account'],
    correctIndex: 1,
    explanation: 'A Memorandum Trading Account uses Opening Stock, Purchases, Direct Expenses, Sales, and Gross Profit to derive Closing Stock.',
  },
  {
    id: 'mcq-bill-1',
    chapter: 'Bills of Exchange and Promissory Notes',
    topic: 'Due Date Calculation',
    question: 'If the maturity date of a bill of exchange falls on a public (gazetted) holiday, the bill becomes due on:',
    options: ['The next succeeding business day', 'The preceding business day', '3 days later', 'Exact date'],
    correctIndex: 1,
    explanation: 'Under the Negotiable Instruments Act, maturity falling on a public holiday shifts to the preceding business day.',
  },
  {
    id: 'mcq-bill-2',
    chapter: 'Bills of Exchange and Promissory Notes',
    topic: 'Noting Charges',
    question: 'Noting charges paid by the holder/bank on dishonour of a bill are ultimately borne by:',
    options: ['Drawer', 'Drawee (Acceptor)', 'Endorsee', 'Discounting Bank'],
    correctIndex: 1,
    explanation: 'Noting charges are ultimately recovered from the acceptor (drawee) who defaulted on payment.',
  },
];
