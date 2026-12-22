export interface DiagnosticQuizQuestion {
  id: string;
  topicTag: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface DiagnosticSubject {
  id: string;
  name: string;
  googleFormUrl: string;
  questions: DiagnosticQuizQuestion[];
}

export interface DiagnosticTrack {
  id: string;
  name: string;
  subtitle: string;
  comingSoon: boolean;
  waitlistBadge?: string;
  googleFormUrl: string;
  subjects?: DiagnosticSubject[];
}

export const DIAGNOSTIC_TRACKS: DiagnosticTrack[] = [
  {
    id: 'ca-foundation',
    name: 'CA Foundation',
    subtitle: 'Paper 1: Accounting — 5 Live Chapters with Instant Mistake Report',
    comingSoon: false,
    googleFormUrl: '',
    subjects: [
      {
        id: 'partnership',
        name: 'Partnership and LLP Accounts',
        googleFormUrl:
          'https://docs.google.com/forms/d/e/1FAIpQLSfXdNz_4aADHIHdOZtYjfDAx7DvOgk04evwvTI_AEqUyiYwgw/viewform?usp=publish-editor',
        questions: [
          {
            id: 'part-1',
            topicTag: 'Sacrificing & Gaining Ratio',
            question:
              'When a new partner brings goodwill in cash, in which ratio is it credited to the old partners’ capital accounts?',
            options: [
              'Old profit-sharing ratio',
              'Sacrificing ratio',
              'New profit-sharing ratio',
              'Equal ratio',
            ],
            correctIndex: 1,
            explanation:
              'Premium for goodwill brought by an incoming partner compensates only those existing partners who sacrifice their profit share, so it is distributed in the Sacrificing Ratio.',
          },
          {
            id: 'part-2',
            topicTag: 'Interest on Drawings',
            question:
              'If a partner withdraws a fixed amount at the beginning of every month for 12 months, interest on drawings is calculated for an average period of:',
            options: ['5.5 months', '6 months', '6.5 months', '7 months'],
            correctIndex: 2,
            explanation:
              'Average period = (12 + 1) / 2 = 6.5 months when fixed drawings are made at the beginning of each month.',
          },
          {
            id: 'part-3',
            topicTag: 'Revaluation Account',
            question:
              'An unrecorded liability discovered at the time of admission of a partner is:',
            options: [
              'Credited to Revaluation Account',
              'Debited to Revaluation Account',
              'Debited directly to New Partner’s Capital Account',
              'Ignored until dissolution',
            ],
            correctIndex: 1,
            explanation:
              'Recording a new liability increases losses/obligations of the firm, so Revaluation Account is debited and the liability is created.',
          },
          {
            id: 'part-4',
            topicTag: 'LLP Accounting Rules',
            question:
              'Under the Limited Liability Partnership (LLP) Act, 2008, what is the minimum number of designated partners required?',
            options: ['One', 'Two', 'Three', 'Five'],
            correctIndex: 1,
            explanation:
              'Every LLP must have at least two designated partners who are individuals, and at least one of them must be resident in India.',
          },
        ],
      },
      {
        id: 'company',
        name: 'Company Accounts',
        googleFormUrl:
          'https://docs.google.com/forms/d/e/1FAIpQLSeidlZhHRtrrJAyJkTWM1-WeatffDF2OpuPenkgefkI5pwJlw/viewform?usp=publish-editor',
        questions: [
          {
            id: 'comp-1',
            topicTag: 'Share Forfeiture',
            question:
              'When shares issued at a premium are forfeited for non-payment of calls (after securities premium was already received), Securities Premium Account is:',
            options: [
              'Debited with the full premium amount',
              'Not debited on forfeiture',
              'Credited to Capital Reserve',
              'Transferred to Share Call Account',
            ],
            correctIndex: 1,
            explanation:
              'Once securities premium is actually received, it cannot be cancelled or debited upon forfeiture under Section 52.',
          },
          {
            id: 'comp-2',
            topicTag: 'Re-issue & Capital Reserve',
            question:
              'Profit on re-issue of forfeited shares is finally transferred to:',
            options: [
              'General Reserve',
              'Statement of Profit & Loss',
              'Capital Reserve',
              'Securities Premium Account',
            ],
            correctIndex: 2,
            explanation:
              'Any surplus left in Share Forfeiture Account relating to the re-issued shares is a capital profit and transferred to Capital Reserve.',
          },
          {
            id: 'comp-3',
            topicTag: 'Pro-Rata Allotment',
            question:
              'Excess application money adjusted towards allotment under pro-rata allotment is credited to:',
            options: [
              'Share Allotment Account',
              'Calls-in-Arrears Account',
              'Share Capital Account directly',
              'Bank Account',
            ],
            correctIndex: 0,
            explanation:
              'Surplus application money retained on pro-rata allotment reduces the amount due on allotment, so Share Allotment Account is credited.',
          },
          {
            id: 'comp-4',
            topicTag: 'Debenture Issue & Redemption',
            question:
              'Loss on Issue of Debentures is treated as:',
            options: [
              'Current Liability',
              'Capital loss written off against Securities Premium / Statement of P&L',
              'Intangible Fixed Asset',
              'Operating Revenue',
            ],
            correctIndex: 1,
            explanation:
              'Discount or Loss on Issue of Debentures is written off in the year of issue against Securities Premium or Statement of Profit & Loss.',
          },
        ],
      },
      {
        id: 'npo-subscription',
        name: 'Not for Profit Organisations',
        googleFormUrl:
          'https://docs.google.com/forms/d/e/1FAIpQLSfwUxbURmUiNRN_KabeCxczpivJMLAVTz5AU2mD0oePsD6xCw/viewform?usp=publish-editor',
        questions: [
          {
            id: 'npo-1',
            topicTag: 'Subscription Adjustment',
            question:
              'To calculate Subscription Income for the current year from Cash Received, closing outstanding subscription is:',
            options: [
              'Subtracted from cash received',
              'Added to cash received',
              'Transferred to Balance Sheet liability side',
              'Ignored in Income & Expenditure Account',
            ],
            correctIndex: 1,
            explanation:
              'Closing outstanding subscription belongs to the current accounting year (accrued but not yet received), so it is added to cash received.',
          },
          {
            id: 'npo-2',
            topicTag: 'Fund-Based Accounting',
            question:
              'If a Prize Fund exists and expenses on prizes exceed the Prize Fund balance, the excess expenditure is:',
            options: [
              'Shown as an asset in the Balance Sheet',
              'Debited to the Income & Expenditure Account',
              'Deducted from General Donations',
              'Carried forward as a negative fund',
            ],
            correctIndex: 1,
            explanation:
              'Specific fund expenses are set off against the fund first; any excess over the fund balance is charged to the Income & Expenditure Account.',
          },
          {
            id: 'npo-3',
            topicTag: 'Capital vs Revenue Receipts',
            question:
              'Legacy received for a specific building construction without general use permission is treated as:',
            options: [
              'Revenue Income',
              'Capital Receipt shown on Liabilities side',
              'Deferred Revenue Expense',
              'Credited to Receipts & Payments only',
            ],
            correctIndex: 1,
            explanation:
              'Specific-purpose legacies are capital receipts and are shown on the Liabilities side of the Balance Sheet as a dedicated fund.',
          },
          {
            id: 'npo-4',
            topicTag: 'Consumables Calculation',
            question:
              'How is Stationery Consumed during the year calculated?',
            options: [
              'Cash paid for stationery + Closing Stock - Opening Stock',
              'Purchases during the year + Opening Stock - Closing Stock',
              'Opening Creditors + Cash Paid - Closing Stock',
              'Cash Paid - Closing Creditors only',
            ],
            correctIndex: 1,
            explanation:
              'Stationery Consumed = Opening Stock + Credit & Cash Purchases (adjusted for creditors/advances) - Closing Stock.',
          },
        ],
      },
      {
        id: 'incomplete-records',
        name: 'Accounts from Incomplete Records',
        googleFormUrl:
          'https://docs.google.com/forms/d/e/1FAIpQLSfO4AyemNdsLJ_UiGjawsXQCpURbOXaSm1_AusMtpo3BBQ5ZQ/viewform?usp=publish-editor',
        questions: [
          {
            id: 'inc-1',
            topicTag: 'Statement of Affairs Method',
            question:
              'Under the Net Worth / Statement of Affairs method, Profit = Closing Capital + Drawings - Additional Capital - :',
            options: [
              'Total Debtors',
              'Opening Capital',
              'Cash in Hand',
              'Closing Creditors',
            ],
            correctIndex: 1,
            explanation:
              'Profit = Closing Capital + Drawings - Fresh Capital Introduced - Opening Capital.',
          },
          {
            id: 'inc-2',
            topicTag: 'Total Debtors Account',
            question:
              'Which missing figure is normally found by preparing the Total Debtors Account?',
            options: [
              'Credit Purchases',
              'Credit Sales',
              'Closing Capital',
              'Cash Expenses',
            ],
            correctIndex: 1,
            explanation:
              'When Opening/Closing Debtors, Cash Received, Discount Allowed, Bad Debts, and Sales Returns are known, Total Debtors Account reveals Credit Sales.',
          },
          {
            id: 'inc-3',
            topicTag: 'Bills Receivable & Debtors Link',
            question:
              'When a bill receivable received from a customer is dishonoured, where is it posted in Total Debtors Account?',
            options: [
              'Credit side of Total Debtors Account',
              'Debit side of Total Debtors Account',
              'Debit side of Total Creditors Account',
              'Not recorded in Debtors Account',
            ],
            correctIndex: 1,
            explanation:
              'Dishonour restores the debtor’s liability, so Total Debtors Account is debited and Bills Receivable Account is credited.',
          },
          {
            id: 'inc-4',
            topicTag: 'Gross Profit Ratio Missing Stock',
            question:
              'When Closing Stock is missing and Gross Profit % on Sales is given, which account is prepared to find Closing Stock?',
            options: [
              'Cash Book',
              'Memorandum Trading Account',
              'Statement of Affairs',
              'Bills Payable Account',
            ],
            correctIndex: 1,
            explanation:
              'A Memorandum Trading Account uses known Opening Stock, Purchases, Direct Expenses, Sales, and Gross Profit to derive Closing Stock.',
          },
        ],
      },
      {
        id: 'bills-accommodation',
        name: 'Bills of Exchange and Promissory Notes',
        googleFormUrl:
          'https://docs.google.com/forms/d/e/1FAIpQLSfKTyB0hgH0HgN5kGjr0HwM_ZF62YsNGFyzwuwbIQSUFF-M7A/viewform?usp=publish-editor',
        questions: [
          {
            id: 'bill-1',
            topicTag: 'Maturity Date & Grace Days',
            question:
              'If a bill of exchange is due on a public holiday (gazetted holiday), the due date of payment becomes:',
            options: [
              'The next succeeding business day',
              'The preceding business day',
              '3 days after the holiday',
              'Exact date regardless of holiday',
            ],
            correctIndex: 1,
            explanation:
              'Under the Negotiable Instruments Act, if maturity falls on a public holiday, it is due on the preceding business day (unlike an emergency holiday, which moves to the next business day).',
          },
          {
            id: 'bill-2',
            topicTag: 'Accommodation Bills',
            question:
              'In an accommodation bill discounted with a bank and proceeds shared equally, the discounting charges are borne by:',
            options: [
              'Drawer only',
              'Drawee only',
              'Both parties in the ratio in which proceeds are shared',
              'The discounting bank',
            ],
            correctIndex: 2,
            explanation:
              'Discounting charges on an accommodation bill are shared in the exact proportion in which the discounted proceeds are shared.',
          },
          {
            id: 'bill-3',
            topicTag: 'Noting Charges on Dishonour',
            question:
              'Noting charges paid by the bank when a discounted bill is dishonoured are ultimately borne by:',
            options: [
              'Drawer',
              'Drawee (Acceptor)',
              'Endorsee',
              'Bank',
            ],
            correctIndex: 1,
            explanation:
              'Although initially paid by the holder/bank, noting charges are recovered from the acceptor (drawee) who defaulted.',
          },
          {
            id: 'bill-4',
            topicTag: 'Retirement Under Rebate',
            question:
              'When the drawee retires a bill before maturity under rebate, Rebate Account in the books of the drawer is:',
            options: [
              'Credited (income)',
              'Debited (expense/allowance)',
              'Ignored',
              'Transferred to Bills Payable',
            ],
            correctIndex: 1,
            explanation:
              'For the drawer/holder receiving early payment, rebate allowed is an expense/loss, so Rebate Account is debited.',
          },
        ],
      },
    ],
  },
  {
    id: 'ca-intermediate',
    name: 'CA Intermediate',
    subtitle: 'Opening January 2027 — Join Waitlist',
    comingSoon: true,
    waitlistBadge: 'Opening January 2027 — Join Waitlist',
    googleFormUrl: '',
  },
  {
    id: 'ca-final',
    name: 'CA Final',
    subtitle: 'Opening January 2027 — Join Waitlist',
    comingSoon: true,
    waitlistBadge: 'Opening January 2027 — Join Waitlist',
    googleFormUrl: '',
  },
  {
    id: 'us-cpa',
    name: 'US CPA',
    subtitle: 'Opening January 2027 — Join Waitlist',
    comingSoon: true,
    waitlistBadge: 'Opening January 2027 — Join Waitlist',
    googleFormUrl: '',
  },
  {
    id: 'us-cma',
    name: 'US CMA',
    subtitle: 'Opening January 2027 — Join Waitlist',
    comingSoon: true,
    waitlistBadge: 'Opening January 2027 — Join Waitlist',
    googleFormUrl: '',
  },
  {
    id: 'cpa-australia',
    name: 'CPA Australia',
    subtitle: 'Opening January 2027 — Join Waitlist',
    comingSoon: true,
    waitlistBadge: 'Opening January 2027 — Join Waitlist',
    googleFormUrl: '',
  },
  {
    id: 'canada-cpa',
    name: 'Canada CPA',
    subtitle: 'Opening January 2027 — Join Waitlist',
    comingSoon: true,
    waitlistBadge: 'Opening January 2027 — Join Waitlist',
    googleFormUrl: '',
  },
  {
    id: 'cfa',
    name: 'CFA',
    subtitle: 'Opening January 2027 — Join Waitlist',
    comingSoon: true,
    waitlistBadge: 'Opening January 2027 — Join Waitlist',
    googleFormUrl: '',
  },
  {
    id: 'acca',
    name: 'ACCA',
    subtitle: 'Opening January 2027 — Join Waitlist',
    comingSoon: true,
    waitlistBadge: 'Opening January 2027 — Join Waitlist',
    googleFormUrl: '',
  },
];
