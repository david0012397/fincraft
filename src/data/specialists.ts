import { RescuePack, Specialist } from '../types';

export const CA_FOUNDATION_CHAPTERS = [
  'Partnership and LLP Accounts',
  'Company Accounts',
  'Not for Profit Organisations',
  'Accounts from Incomplete Records',
  'Bills of Exchange and Promissory Notes',
] as const;

export type CAFoundationChapter = (typeof CA_FOUNDATION_CHAPTERS)[number];

export const RESCUE_PACKS: RescuePack[] = [
  {
    id: 'group-rescue',
    name: 'CA Foundation Group Rescue',
    priceInr: 499,
    priceLabel: '₹499 per student',
    durationLabel: '90 minutes',
    durationMinutes: 90,
    description: 'Focused 90-minute live group chapter rescue covering key concepts and exam-style mistakes.',
  },
  {
    id: 'one-on-one-rescue',
    name: 'CA Foundation 1-on-1 Rescue',
    priceInr: 1499,
    priceLabel: '₹1,499',
    durationLabel: '60 minutes',
    durationMinutes: 60,
    description: 'Dedicated 1-on-1 live session targeted at your weak topic and diagnostic mistake report.',
    badge: 'Weak Topic Rescue',
  },
  {
    id: 'mastery-pack',
    name: 'CA Foundation 3-Session Mastery Pack',
    priceInr: 1299,
    priceLabel: '₹1,299 per student',
    durationLabel: '3 sessions',
    durationMinutes: 180,
    description: 'Complete chapter coverage across 3 structured sessions: concepts, problem solving, and exam traps.',
    badge: 'Full Chapter',
  },
];

export const SPECIALISTS_DATA: Specialist[] = [
  {
    id: 'ca-sahil-kumar',
    name: 'CA Sahil Kumar',
    title: 'CA Foundation Accounting Rescuer',
    credentials: ['Chartered Accountant (CA)', 'CA Foundation Accounting Rescuer'],
    certifications: ['CA Foundation'],
    signatureChapter: 'Partnership and LLP Accounts & Company Accounts',
    learningStyles: ['fundamentals', 'exam-focused'],
    feePerSession: 1499,
    sessionDurationMins: 60,
    liveStatus: 'Live Now',
    introVideoUrl: './videos/sahil.mp4',
    assignedChapters: [
      'Partnership and LLP Accounts',
      'Company Accounts',
      'Not for Profit Organisations',
    ],
    promise: 'Founder-checked accounting clarity built around fixing exact adjustment and presentation mistakes.',
    bio: 'Qualified Chartered Accountant and founder-checked CA Foundation Accounting Rescuer at CRK1.',
    teachingPhilosophy: 'Every accounting error has a root conceptual trigger. Once we isolate the exact entry or adjustment you miss, full chapter confidence follows.',
    experienceYears: 0,
    currentRole: 'CA Foundation Accounting Rescuer',
    firmBackground: 'Founder-Checked Faculty • CRK1 Education',
    avatarInitials: 'SK',
    avatarColor: 'bg-midnight text-champagne border-champagne',
    nextAvailableSlot: 'Assigned per chapter & slot',
    demoBadge: 'Live Now',
    supportedCurriculum: [
      'Partnership and LLP Accounts',
      'Company Accounts',
      'Not for Profit Organisations',
    ],
    lessonPlan: [
      { step: 1, title: 'Diagnostic Mistake Review', duration: '10 min', description: 'Pinpoint the exact adjustment errors flagged in your chapter diagnostic.' },
      { step: 2, title: 'Core Concept Rebuild', duration: '20 min', description: 'Clarify the underlying accounting treatment without rote memorisation.' },
      { step: 3, title: 'ICAI-Style Problem Solving', duration: '20 min', description: 'Work through structured examination problems step by step.' },
      { step: 4, title: 'Exam Trap Checklist', duration: '10 min', description: 'Summary of common presentation and calculation pitfalls to avoid.' },
    ],
    reviews: [],
    availableSlots: [
      { date: '2026-12-23', dayLabel: 'Tomorrow', slots: ['04:00 PM IST', '06:00 PM IST', '08:00 PM IST'] },
      { date: '2026-12-24', dayLabel: 'Thursday', slots: ['11:00 AM IST', '05:00 PM IST', '07:30 PM IST'] },
      { date: '2026-12-26', dayLabel: 'Saturday', slots: ['10:00 AM IST', '03:00 PM IST', '06:30 PM IST'] },
    ],
  },
  {
    id: 'vani-kalia',
    name: 'Vani Kalia',
    title: 'CA Inter Cleared, CA Foundation Faculty',
    credentials: ['CA Inter Cleared', 'CA Foundation Faculty'],
    certifications: ['CA Foundation'],
    signatureChapter: 'Not for Profit Organisations & Accounts from Incomplete Records',
    learningStyles: ['fundamentals', 'visual'],
    feePerSession: 1499,
    sessionDurationMins: 60,
    liveStatus: 'Live Now',
    introVideoUrl: './videos/vani.mp4',
    assignedChapters: [
      'Not for Profit Organisations',
      'Accounts from Incomplete Records',
      'Partnership and LLP Accounts',
    ],
    promise: 'Step-by-step clarity on subscription adjustments, incomplete records reconciliation, and final presentation.',
    bio: 'CA Inter Cleared and founder-checked CA Foundation Faculty at CRK1, focused on high-error Foundation Accounting chapters.',
    teachingPhilosophy: 'Students rarely fail because they do not study — they lose marks on small recurring adjustments. Fixing those step by step makes every question predictable.',
    experienceYears: 0,
    currentRole: 'CA Inter Cleared, CA Foundation Faculty',
    firmBackground: 'Founder-Checked Faculty • CRK1 Education',
    avatarInitials: 'VK',
    avatarColor: 'bg-emerald-900 text-emerald-100 border-emerald-700',
    nextAvailableSlot: 'Assigned per chapter & slot',
    demoBadge: 'Live Now',
    supportedCurriculum: [
      'Not for Profit Organisations',
      'Accounts from Incomplete Records',
      'Partnership and LLP Accounts',
    ],
    lessonPlan: [
      { step: 1, title: 'Diagnostic Mistake Review', duration: '10 min', description: 'Identify recurring errors in subscription, opening capital, or missing figures.' },
      { step: 2, title: 'Ledger & Statement Linking', duration: '20 min', description: 'Connect Receipts & Payments or Cash/Debtors accounts cleanly.' },
      { step: 3, title: 'Guided Practice Questions', duration: '20 min', description: 'Solve exam-level adjustments together with live feedback.' },
      { step: 4, title: 'Revision Notes', duration: '10 min', description: 'Structured recap of adjustment rules for quick revision.' },
    ],
    reviews: [],
    availableSlots: [
      { date: '2026-12-23', dayLabel: 'Tomorrow', slots: ['03:00 PM IST', '05:30 PM IST', '07:30 PM IST'] },
      { date: '2026-12-24', dayLabel: 'Thursday', slots: ['10:30 AM IST', '04:00 PM IST', '08:00 PM IST'] },
      { date: '2026-12-26', dayLabel: 'Saturday', slots: ['11:30 AM IST', '04:30 PM IST', '07:00 PM IST'] },
    ],
  },
  {
    id: 'gargi-arora',
    name: 'Gargi Arora',
    title: 'CA Inter Cleared, CA Foundation Faculty',
    credentials: ['CA Inter Cleared', 'CA Foundation Faculty'],
    certifications: ['CA Foundation'],
    signatureChapter: 'Bills of Exchange and Promissory Notes & Company Accounts',
    learningStyles: ['fundamentals', 'exam-focused'],
    feePerSession: 1499,
    sessionDurationMins: 60,
    liveStatus: 'Live Now',
    introVideoUrl: './videos/gargi.mp4',
    assignedChapters: [
      'Bills of Exchange and Promissory Notes',
      'Company Accounts',
      'Accounts from Incomplete Records',
    ],
    promise: 'Clear journal mechanics for accommodation bills, dishonour, forfeiture, and pro-rata allotment.',
    bio: 'CA Inter Cleared and founder-checked CA Foundation Faculty at CRK1, helping students master tricky journal entries and exam calculations.',
    teachingPhilosophy: 'When you understand why each party passes an entry, bills of exchange and share forfeiture stop feeling like guesswork.',
    experienceYears: 0,
    currentRole: 'CA Inter Cleared, CA Foundation Faculty',
    firmBackground: 'Founder-Checked Faculty • CRK1 Education',
    avatarInitials: 'GA',
    avatarColor: 'bg-midnight-soft text-champagne border-champagne-border',
    nextAvailableSlot: 'Assigned per chapter & slot',
    demoBadge: 'Live Now',
    supportedCurriculum: [
      'Bills of Exchange and Promissory Notes',
      'Company Accounts',
      'Accounts from Incomplete Records',
    ],
    lessonPlan: [
      { step: 1, title: 'Diagnostic Mistake Review', duration: '10 min', description: 'Review where entries or working notes broke down in the diagnostic.' },
      { step: 2, title: 'Entry & Working Note Logic', duration: '20 min', description: 'Build clear working notes for due dates, rebate, or pro-rata allotment.' },
      { step: 3, title: 'Exam Problem Walkthrough', duration: '20 min', description: 'Complete ICAI-pattern problem from working note to final entries.' },
      { step: 4, title: 'Error Prevention Recap', duration: '10 min', description: 'Checklist of high-frequency mistakes before your exam.' },
    ],
    reviews: [],
    availableSlots: [
      { date: '2026-12-23', dayLabel: 'Tomorrow', slots: ['04:30 PM IST', '06:30 PM IST', '08:30 PM IST'] },
      { date: '2026-12-24', dayLabel: 'Thursday', slots: ['12:00 PM IST', '05:30 PM IST', '07:00 PM IST'] },
      { date: '2026-12-26', dayLabel: 'Saturday', slots: ['10:30 AM IST', '02:30 PM IST', '06:00 PM IST'] },
    ],
  },
];

/**
 * Assigns a founder-checked rescuer based on selected CA Foundation chapter & slot.
 * Students choose level, subject, chapter, and slot; CRK1 assigns the suitable rescuer.
 */
export function assignRescuerForChapter(chapter: string, slotIndex = 0): Specialist {
  const normalized = chapter.toLowerCase();
  const candidates = SPECIALISTS_DATA.filter((s) =>
    (s.assignedChapters || []).some((ch) => ch.toLowerCase() === normalized)
  );
  if (candidates.length > 0) {
    return candidates[slotIndex % candidates.length];
  }
  return SPECIALISTS_DATA[0];
}
