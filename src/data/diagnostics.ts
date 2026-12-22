export interface DiagnosticTrack {
  id: string;
  name: string;
  subtitle: string;
  comingSoon: boolean;
  /** Paste the Google Form URL here (e.g. https://docs.google.com/forms/d/e/.../viewform) */
  googleFormUrl: string;
}

export const DIAGNOSTIC_TRACKS: DiagnosticTrack[] = [
  {
    id: 'ca-foundation',
    name: 'CA Foundation',
    subtitle: 'ICAI New Scheme — Accounting, Business Laws, Quantitative Aptitude & Business Economics',
    comingSoon: false,
    googleFormUrl: ''
  },
  {
    id: 'ca-intermediate',
    name: 'CA Intermediate',
    subtitle: 'ICAI New Scheme — Group I & Group II (Advanced Accounting, Law, Tax, Costing, Audit, FM & SM)',
    comingSoon: false,
    googleFormUrl: ''
  },
  {
    id: 'ca-final',
    name: 'CA Final',
    subtitle: 'Group I & Group II',
    comingSoon: true,
    googleFormUrl: ''
  },
  {
    id: 'us-cpa',
    name: 'US CPA',
    subtitle: 'Core (FAR, AUD, REG) & Discipline (BAR, ISC, TCP)',
    comingSoon: true,
    googleFormUrl: ''
  },
  {
    id: 'us-cma',
    name: 'US CMA',
    subtitle: 'Part 1 & Part 2',
    comingSoon: true,
    googleFormUrl: ''
  },
  {
    id: 'cpa-australia',
    name: 'CPA Australia',
    subtitle: 'Compulsory & Electives',
    comingSoon: true,
    googleFormUrl: ''
  },
  {
    id: 'canada-cpa',
    name: 'Canada CPA',
    subtitle: '2027 Professional Program & Legacy PEP',
    comingSoon: true,
    googleFormUrl: ''
  },
  {
    id: 'cfa',
    name: 'CFA',
    subtitle: 'Level I, Level II & Level III',
    comingSoon: true,
    googleFormUrl: ''
  },
  {
    id: 'acca',
    name: 'ACCA',
    subtitle: 'Existing & New 2027 Structure',
    comingSoon: true,
    googleFormUrl: ''
  }
];
