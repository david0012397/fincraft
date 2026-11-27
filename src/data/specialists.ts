import { Specialist } from '../types';

export const SPECIALISTS_DATA: Specialist[] = [
  {
    id: 'ananya-mehta',
    name: 'Ananya Mehta',
    title: 'Senior Technical Accounting Specialist',
    credentials: ['CA', 'US CPA'],
    certifications: ['US CPA'],
    signatureChapter: 'Cash Flow Statements',
    learningStyles: ['visual', 'real-world', 'fundamentals'],
    rating: 4.9,
    reviewCount: 88,
    completedSessions: 320,
    feePerSession: 1499,
    sessionDurationMins: 60,
    promise: 'Make indirect cash flow adjustments intuitive.',
    bio: 'Former Big Four senior manager with 8+ years advising Fortune 500 tech clients on complex US GAAP reporting. Specializes exclusively in breaking down ASC 230 cash flow mechanics.',
    teachingPhilosophy: 'Cash flow statements are not about memorizing whether to add or subtract changes in working capital. When you see the balance sheet as water pipes and cash as the flow gauge, the indirect method becomes instantly intuitive.',
    experienceYears: 8,
    currentRole: 'Senior Manager, Technical Accounting (PwC Alum)',
    firmBackground: 'PwC Technical Accounting Group & US Financial Advisory',
    avatarInitials: 'AM',
    avatarColor: 'bg-emerald-900 text-emerald-100 border-emerald-700',
    nextAvailableSlot: 'Tomorrow, 5:30 PM IST',
    demoBadge: 'Demo Verified Specialist',
    supportedCurriculum: ['US CPA FAR - Statement of Cash Flows', 'Operating Activities Adjustments', 'Non-Cash Investing & Financing', 'Direct Method Reconciliation'],
    lessonPlan: [
      { step: 1, title: 'Balance Sheet Plumbing', duration: '12 min', description: 'Intuitive visual model: why asset increases drain cash and liability increases replenish it.' },
      { step: 2, title: 'Non-Cash & Investing Filters', duration: '15 min', description: 'Handling depreciation, gain/loss on asset disposal, stock-based compensation, and bond amortization.' },
      { step: 3, title: 'Live Simulation & Exam Traps', duration: '18 min', description: 'Solving a notorious 7-item FAR simulation with tricky deferred tax and pension changes.' },
      { step: 4, title: 'Common Mistakes Teardown', duration: '10 min', description: 'Analyzing why 64% of candidates flip signs on prepaid expenses and accounts payable.' },
      { step: 5, title: 'One-Page Memory Cheat Sheet', duration: '5 min', description: 'Reviewing a high-density reference sheet you can visualize during the exam.' }
    ],
    reviews: [
      { id: 'r1', studentName: 'Siddharth M.', targetExam: 'US CPA FAR', rating: 5, date: '12 Nov 2026', comment: 'Ananya spent 60 minutes and resolved a concept I had struggled with for two full months in my full-syllabus batch.', scoreImprovement: 'FAR Score: 87', isDemo: true },
      { id: 'r2', studentName: 'Neha R.', targetExam: 'US CPA', rating: 5, date: '04 Nov 2026', comment: 'The visual ledger diagram for indirect method reconciliation made everything click. Worth 10x the fee.', scoreImprovement: 'Concept Clarity 100%', isDemo: true }
    ],
    availableSlots: [
      { date: '2026-11-27', dayLabel: 'Tomorrow', slots: ['09:30 AM', '02:00 PM', '05:30 PM', '08:00 PM'] },
      { date: '2026-11-28', dayLabel: 'Friday', slots: ['10:00 AM', '03:30 PM', '07:00 PM'] },
      { date: '2026-11-29', dayLabel: 'Saturday', slots: ['11:00 AM', '01:00 PM', '04:30 PM', '06:30 PM'] }
    ]
  },
  {
    id: 'rohan-shah',
    name: 'Rohan Shah',
    title: 'Director, International IFRS & M&A Advisory',
    credentials: ['CA', 'Australian CPA'],
    certifications: ['Australian CPA'],
    signatureChapter: 'Consolidation & Group Accounting',
    learningStyles: ['real-world', 'fundamentals'],
    rating: 4.9,
    reviewCount: 64,
    completedSessions: 245,
    feePerSession: 1799,
    sessionDurationMins: 60,
    promise: 'Understand consolidation through practical group scenarios.',
    bio: '9+ years in cross-border M&A valuations and statutory consolidation under AASB 10 and IFRS 10. Experienced in non-controlling interest, fair value step-ups, and foreign currency translation.',
    teachingPhilosophy: 'Consolidation is treated like an incomprehensible spreadsheet monster. When you break it down into the core economic entity concept and step through the acquisition date worksheet, you will never get confused by goodwill or NCI again.',
    experienceYears: 9,
    currentRole: 'Director of Financial Reporting & Advisory',
    firmBackground: 'Deloitte Australia Advisory / Ernst & Young Corporate Finance',
    avatarInitials: 'RS',
    avatarColor: 'bg-midnight text-champagne-light border-champagne',
    nextAvailableSlot: 'Friday, 11:00 AM IST',
    demoBadge: 'Demo Verified Specialist',
    supportedCurriculum: ['AASB 10 / IFRS 10 Consolidated Statements', 'Goodwill Calculation & Impairment', 'Non-Controlling Interests (NCI)', 'Intercompany Inventory & Asset Eliminations'],
    lessonPlan: [
      { step: 1, title: 'The Single Entity Mental Model', duration: '10 min', description: 'Understanding why we eliminate parent investment and subsidiary equity at acquisition date.' },
      { step: 2, title: 'Worksheet Elimination Mechanics', duration: '18 min', description: 'Step-by-step journal entries for fair value excess, depreciation adjustments, and deferred taxes.' },
      { step: 3, title: 'Intercompany Unrealized Profits', duration: '17 min', description: 'Mastering downstream vs. upstream inventory sales and their distinct impact on NCI.' },
      { step: 4, title: 'Exam Case Study Walkthrough', duration: '10 min', description: 'Solving a past Australian CPA Financial Reporting exam question in under 15 minutes.' },
      { step: 5, title: 'Summary Decision Tree', duration: '5 min', description: 'Consolidation flowchart covering every step from acquisition to reporting date.' }
    ],
    reviews: [
      { id: 'r3', studentName: 'Aditya K.', targetExam: 'CPA Australia', rating: 5, date: '18 Nov 2026', comment: 'Rohan eliminated my fear of group accounting in just one session. His downstream vs upstream explanation is legendary.', scoreImprovement: 'Exam Result: High Distinction', isDemo: true },
      { id: 'r4', studentName: 'Meera V.', targetExam: 'CPA Australia', rating: 4.8, date: '01 Nov 2026', comment: 'Clean, structured, and no unnecessary theoretical fluff. Straight to practical application.', scoreImprovement: 'Confidence: 5/5', isDemo: true }
    ],
    availableSlots: [
      { date: '2026-11-28', dayLabel: 'Friday', slots: ['11:00 AM', '02:30 PM', '06:00 PM'] },
      { date: '2026-11-29', dayLabel: 'Saturday', slots: ['10:00 AM', '03:00 PM', '07:30 PM'] },
      { date: '2026-11-30', dayLabel: 'Sunday', slots: ['09:00 AM', '12:00 PM', '04:00 PM'] }
    ]
  },
  {
    id: 'priya-nair',
    name: 'Priya Nair',
    title: 'Senior Portfolio Risk & Derivatives Strategist',
    credentials: ['CFA Charterholder'],
    certifications: ['CFA'],
    signatureChapter: 'Derivatives & Fixed Income',
    learningStyles: ['fundamentals', 'real-world', 'visual'],
    rating: 5.0,
    reviewCount: 112,
    completedSessions: 410,
    feePerSession: 1999,
    sessionDurationMins: 60,
    promise: 'Break down complex derivatives valuation.',
    bio: '11+ years trading structured interest rate derivatives and overseeing portfolio risk for global institutional funds. Passionate about de-mystifying options pricing, swaps, and bond convexity.',
    teachingPhilosophy: 'Most candidates fail derivatives because they memorize 40 formula variations. In my session, we derive everything from no-arbitrage replication. Once you see the hedge portfolio, every formula solves itself.',
    experienceYears: 11,
    currentRole: 'Principal, Quantitative Risk & Fixed Income',
    firmBackground: 'Morgan Stanley Global Markets & Institutional Asset Management',
    avatarInitials: 'PN',
    avatarColor: 'bg-midnight-soft text-champagne border-champagne-border',
    nextAvailableSlot: 'Tomorrow, 7:00 PM IST',
    demoBadge: 'Demo Verified Specialist',
    supportedCurriculum: ['CFA Level I & II Derivatives', 'Binomial Option Valuation & Black-Scholes-Merton', 'Interest Rate Swaps & FRAs', 'Fixed Income Convexity & Key Rate Duration'],
    lessonPlan: [
      { step: 1, title: 'No-Arbitrage Core Intuition', duration: '12 min', description: 'Why derivative pricing is not about predicting market direction, but creating synthetic equivalents.' },
      { step: 2, title: 'Binomial Trees Without Memorization', duration: '15 min', description: 'Mastering risk-neutral probability and multi-step backwards induction in 3 easy rules.' },
      { step: 3, title: 'Interest Rate Swap Pricing & Valuation', duration: '18 min', description: 'Valuing a fixed-for-floating swap at inception vs. off-market dates with discount factors.' },
      { step: 4, title: 'Examiner Traps & Calculator Secrets', duration: '10 min', description: 'Solving CFA Level 2 vignette problems using HP12C / BA II Plus shortcuts.' },
      { step: 5, title: 'Action Plan & Formula Map', duration: '5 min', description: 'Providing the 1-page Derivatives Framework Map.' }
    ],
    reviews: [
      { id: 'r5', studentName: 'Vikram S.', targetExam: 'CFA Level II', rating: 5, date: '20 Nov 2026', comment: 'Priya is phenomenal. Derivatives went from my lowest diagnostic category (28%) to my strongest mock score (88%).', scoreImprovement: 'Mock Score: +60%', isDemo: true },
      { id: 'r6', studentName: 'Tanvi G.', targetExam: 'CFA Level I', rating: 5, date: '14 Nov 2026', comment: 'Clear, concise, and deeply knowledgeable. She explains swap valuation better than any textbook.', scoreImprovement: 'Score: 90th Percentile', isDemo: true }
    ],
    availableSlots: [
      { date: '2026-11-27', dayLabel: 'Tomorrow', slots: ['08:00 AM', '01:00 PM', '07:00 PM', '09:00 PM'] },
      { date: '2026-11-28', dayLabel: 'Friday', slots: ['02:00 PM', '06:00 PM', '08:30 PM'] },
      { date: '2026-11-30', dayLabel: 'Sunday', slots: ['10:30 AM', '03:30 PM', '06:00 PM'] }
    ]
  },
  {
    id: 'arjun-kapoor',
    name: 'Arjun Kapoor',
    title: 'Lead Financial Reporting & Tax Accounting Partner',
    credentials: ['CA', 'US CPA'],
    certifications: ['US CPA'],
    signatureChapter: 'US GAAP Leases & Deferred Taxes',
    learningStyles: ['exam-focused', 'fundamentals'],
    rating: 4.8,
    reviewCount: 79,
    completedSessions: 280,
    feePerSession: 1499,
    sessionDurationMins: 60,
    promise: 'Master lease accounting and tax adjustments.',
    bio: '7+ years leading US corporate tax accounting and financial reporting engagements. Specialist in ASC 842 lease transitions, operating vs. finance lease test criteria, and ASC 740 DTAs/DTLs.',
    teachingPhilosophy: 'Leases and deferred taxes are pure systematic logic. If you learn the classification criteria and tax-versus-book timing differences as a repeatable flow, you will score 100% on these exam sections.',
    experienceYears: 7,
    currentRole: 'US GAAP Accounting Advisory Manager',
    firmBackground: 'KPMG US Tax & Accounting Practice',
    avatarInitials: 'AK',
    avatarColor: 'bg-slate text-white border-slate-300',
    nextAvailableSlot: 'Today, 8:30 PM IST',
    demoBadge: 'Demo Verified Specialist',
    supportedCurriculum: ['ASC 842 Lease Classification (Finance vs. Operating)', 'Right-of-Use (ROU) Asset Amortization', 'ASC 740 Temporary vs. Permanent Differences', 'Valuation Allowance & Net Operating Loss (NOL) Carryforwards'],
    lessonPlan: [
      { step: 1, title: 'ASC 842 Classification Logic', duration: '10 min', description: 'The 5 criteria for finance lease vs. operating lease tested on every CPA FAR window.' },
      { step: 2, title: 'ROU & Lease Liability Scheduling', duration: '18 min', description: 'Amortization schedules and the exact journal entries that examiners test.' },
      { step: 3, title: 'ASC 740 Deferred Tax Engine', duration: '17 min', description: 'Setting up the temporary difference schedule to calculate DTA/DTL without getting tangled.' },
      { step: 4, title: 'Simulated Task-Based Simulation (TBS)', duration: '10 min', description: 'Solving a complete lease schedule simulation with partial-year lease adjustments.' },
      { step: 5, title: 'Trap Summary', duration: '5 min', description: 'The 6 subtle traps examiners place in lease commencement date calculations.' }
    ],
    reviews: [
      { id: 'r7', studentName: 'Deepak J.', targetExam: 'US CPA FAR', rating: 5, date: '16 Nov 2026', comment: 'I failed FAR twice because of ASC 842 simulations. Arjun diagnosed my misunderstanding in 20 minutes.', scoreImprovement: 'FAR Passed: 81', isDemo: true },
      { id: 'r8', studentName: 'Simran B.', targetExam: 'US CPA FAR', rating: 4.7, date: '05 Nov 2026', comment: 'Arjun is laser-focused on what actually shows up on the exam. No time wasted.', scoreImprovement: 'Leases Confidence: High', isDemo: true }
    ],
    availableSlots: [
      { date: '2026-11-26', dayLabel: 'Today', slots: ['08:30 PM', '10:00 PM'] },
      { date: '2026-11-27', dayLabel: 'Tomorrow', slots: ['03:00 PM', '06:30 PM', '09:00 PM'] },
      { date: '2026-11-29', dayLabel: 'Saturday', slots: ['09:30 AM', '01:30 PM', '05:00 PM'] }
    ]
  },
  {
    id: 'sneha-iyer',
    name: 'Sneha Iyer',
    title: 'Director of Strategic Cost Management & FP&A',
    credentials: ['CA', 'US CMA'],
    certifications: ['US CMA'],
    signatureChapter: 'Performance Management & Variance Analysis',
    learningStyles: ['fundamentals', 'real-world', 'visual'],
    rating: 4.9,
    reviewCount: 53,
    completedSessions: 190,
    feePerSession: 1299,
    sessionDurationMins: 60,
    promise: 'Turn complex variance calculations into a clear process.',
    bio: '8+ years leading enterprise FP&A teams across manufacturing and SaaS sectors. Master of standard costing systems, 2-way, 3-way, and 4-way overhead variance splits, and sales mix analysis.',
    teachingPhilosophy: 'Variance formulas look identical and confusing on paper. When you visualize standard inputs vs. actual outputs through three columns (Actual, Flexible Budget, Master Budget), the algebra disappears.',
    experienceYears: 8,
    currentRole: 'Head of FP&A & Strategic Planning',
    firmBackground: 'Unilever / General Electric Financial Leadership Program',
    avatarInitials: 'SI',
    avatarColor: 'bg-emerald-800 text-white border-emerald-500',
    nextAvailableSlot: 'Tomorrow, 4:00 PM IST',
    demoBadge: 'Demo Verified Specialist',
    supportedCurriculum: ['US CMA Part 1 - Variance Analysis', 'Material Price & Usage Variances', 'Labor Rate & Efficiency Variances', 'Overhead Spending, Efficiency & Volume Variances', 'Sales Price & Volume/Mix Variances'],
    lessonPlan: [
      { step: 1, title: 'The 3-Column Master Framework', duration: '12 min', description: 'Setting up Actual × Actual vs. Actual × Standard vs. Standard × Standard.' },
      { step: 2, title: 'Overhead 4-Way Split Decoded', duration: '18 min', description: 'Spending, efficiency, variable budget, and fixed volume variance calculated in 4 minutes.' },
      { step: 3, title: 'Sales Mix & Quantity Variances', duration: '15 min', description: 'Handling multi-product scenarios without confusing weighted average contribution margins.' },
      { step: 4, title: 'CMA Multiple Choice Speed Drills', duration: '10 min', description: 'Solving 8 complex past CMA questions under timed examination constraints.' },
      { step: 5, title: 'Synthesis & Memory Anchors', duration: '5 min', description: 'Reviewing the standardized column template to use in scratch paper during the exam.' }
    ],
    reviews: [
      { id: 'r9', studentName: 'Raghav P.', targetExam: 'US CMA Part 1', rating: 5, date: '19 Nov 2026', comment: 'Sneha’s 3-column system is pure genius. Variance analysis was my nightmare, now I solve questions in 90 seconds.', scoreImprovement: 'Score: 430/500', isDemo: true },
      { id: 'r10', studentName: 'Aishwarya T.', targetExam: 'US CMA', rating: 4.9, date: '09 Nov 2026', comment: 'Patient, methodical, and incredibly clear. She genuinely cares that you grasp the underlying economics.', scoreImprovement: 'CMA Cleared', isDemo: true }
    ],
    availableSlots: [
      { date: '2026-11-27', dayLabel: 'Tomorrow', slots: ['10:00 AM', '04:00 PM', '07:30 PM'] },
      { date: '2026-11-28', dayLabel: 'Friday', slots: ['01:00 PM', '05:00 PM', '08:00 PM'] },
      { date: '2026-11-30', dayLabel: 'Sunday', slots: ['11:00 AM', '02:00 PM', '06:00 PM'] }
    ]
  },
  {
    id: 'karan-malhotra',
    name: 'Karan Malhotra',
    title: 'Senior Manager, Assurance & Risk Methodology',
    credentials: ['CA', 'Canadian CPA'],
    certifications: ['Canadian CPA'],
    signatureChapter: 'Audit Risk & Sampling',
    learningStyles: ['real-world', 'exam-focused'],
    rating: 4.8,
    reviewCount: 58,
    completedSessions: 215,
    feePerSession: 1599,
    sessionDurationMins: 60,
    promise: 'Connect audit theory with practical engagement decisions.',
    bio: '10+ years managing high-stakes financial statement audits in Toronto and Mumbai under Canadian Auditing Standards (CAS/ISA). Specializes in audit risk model (Inherent, Control, Detection) and MUS sampling.',
    teachingPhilosophy: 'Audit questions in Canadian CPA are not memorization tests; they are simulation cases. When you learn how to evaluate risks and link them to tailored assertion-level procedures, the CFE scoring rubric awards Level 1/Level 2 immediately.',
    experienceYears: 10,
    currentRole: 'Senior Audit Manager (BDO / EY Canada Alum)',
    firmBackground: 'EY Canada Assurance & Risk Advisory',
    avatarInitials: 'KM',
    avatarColor: 'bg-midnight-muted text-champagne border-champagne-light',
    nextAvailableSlot: 'Saturday, 10:00 AM IST',
    demoBadge: 'Demo Verified Specialist',
    supportedCurriculum: ['Canadian Auditing Standards (CAS 315 & 330)', 'The Audit Risk Model & Detection Risk', 'Monetary Unit Sampling (MUS) & Sample Sizing', 'CFE Assurance Role Simulation Response Strategy'],
    lessonPlan: [
      { step: 1, title: 'The CAS Risk Identification Engine', duration: '12 min', description: 'Deconstructing case facts into Inherent Risk, Control Risk, and Financial Statement Level risks.' },
      { step: 2, title: 'Audit Sampling Mechanics', duration: '15 min', description: 'Tolerable misstatement, expected misstatement, and calculating sample intervals in MUS.' },
      { step: 3, title: 'Tailored Audit Procedures', duration: '18 min', description: 'Writing specific, actionable procedures (RAP and Substantive) that achieve depth on the CFE.' },
      { step: 4, title: 'Case Analysis & Trap Avoidance', duration: '10 min', description: 'Reviewing a 75-minute Canadian CPA case simulation and dissecting examiner rubrics.' },
      { step: 5, title: 'Framework Recap', duration: '5 min', description: 'The 4-step Assurance response matrix for exam day.' }
    ],
    reviews: [
      { id: 'r11', studentName: 'Harpreet S.', targetExam: 'Canadian CPA CFE', rating: 5, date: '17 Nov 2026', comment: 'Karan showed me how Canadian CPA markers actually grade the Assurance role. Transformed my case writing.', scoreImprovement: 'CFE Passed Day 2/3', isDemo: true },
      { id: 'r12', studentName: 'Devika N.', targetExam: 'Canadian CPA Core 1', rating: 4.8, date: '03 Nov 2026', comment: 'Practical, crisp, and direct. The sampling calculation example made total sense.', scoreImprovement: 'Core 1 Distinction', isDemo: true }
    ],
    availableSlots: [
      { date: '2026-11-28', dayLabel: 'Friday', slots: ['03:00 PM', '06:00 PM', '09:00 PM'] },
      { date: '2026-11-29', dayLabel: 'Saturday', slots: ['10:00 AM', '02:00 PM', '05:30 PM'] },
      { date: '2026-11-30', dayLabel: 'Sunday', slots: ['11:30 AM', '03:30 PM', '07:00 PM'] }
    ]
  }
];
