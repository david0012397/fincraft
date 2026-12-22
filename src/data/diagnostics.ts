export interface DiagnosticSubject {
  id: string;
  name: string;
  googleFormUrl: string;
}

export interface DiagnosticTrack {
  id: string;
  name: string;
  subtitle: string;
  comingSoon: boolean;
  /** Paste the Google Form URL here (e.g. https://docs.google.com/forms/d/e/.../viewform) */
  googleFormUrl: string;
  subjects?: DiagnosticSubject[];
}

export const DIAGNOSTIC_TRACKS: DiagnosticTrack[] = [
  {
    id: 'ca-foundation',
    name: 'CA Foundation',
    subtitle: 'ICAI New Scheme — Select a subject diagnostic below to begin',
    comingSoon: false,
    googleFormUrl: '',
    subjects: [
      {
        id: 'npo-subscription',
        name: 'NPO - Subscription',
        googleFormUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSfwUxbURmUiNRN_KabeCxczpivJMLAVTz5AU2mD0oePsD6xCw/viewform?usp=publish-editor',
      },
      {
        id: 'incomplete-records',
        name: 'Incomplete Records',
        googleFormUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSfO4AyemNdsLJ_UiGjawsXQCpURbOXaSm1_AusMtpo3BBQ5ZQ/viewform?usp=publish-editor',
      },
      {
        id: 'partnership',
        name: 'Partnership',
        googleFormUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSfXdNz_4aADHIHdOZtYjfDAx7DvOgk04evwvTI_AEqUyiYwgw/viewform?usp=publish-editor',
      },
      {
        id: 'company',
        name: 'Company',
        googleFormUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSeidlZhHRtrrJAyJkTWM1-WeatffDF2OpuPenkgefkI5pwJlw/viewform?usp=publish-editor',
      },
      {
        id: 'bills-accommodation',
        name: 'Bills - Accommodation',
        googleFormUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSfKTyB0hgH0HgN5kGjr0HwM_ZF62YsNGFyzwuwbIQSUFF-M7A/viewform?usp=publish-editor',
      },
    ],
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
