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
    description: '90-minute live group chapter rescue. Minimum group rule: 3 Foundation students.',
    badge: 'Min. 3 Students',
  },
  {
    id: 'one-on-one-rescue',
    name: 'CA Foundation 1-on-1 Rescue',
    priceInr: 1499,
    priceLabel: '₹1,499',
    durationLabel: '60 minutes',
    durationMinutes: 60,
    description: '60 minutes = weak topic rescue. Dedicated 1-on-1 live session targeted at your mistakes.',
    badge: 'Weak Topic Rescue',
  },
  {
    id: 'mastery-pack',
    name: 'CA Foundation 3-Session Mastery Pack',
    priceInr: 1299,
    priceLabel: '₹1,299 per student',
    durationLabel: 'Group • 3 sessions (90 min each)',
    durationMinutes: 270,
    description: 'Full chapter = 3-session Mastery Pack. Group, 90 minutes each, minimum 4 Foundation students.',
    badge: 'Min. 4 Students',
  },
];

const DEFAULT_SLOT_TIMES = ['04:00 PM IST', '06:00 PM IST', '08:00 PM IST'];

/**
 * Generates upcoming booking dates starting from tomorrow (today + 1 day),
 * ensuring today is never labelled "Tomorrow" and no consecutive dates are skipped.
 */
export function getUpcomingBookingSlots(
  daysCount = 5,
  slotsPerDay: string[] = DEFAULT_SLOT_TIMES
): { date: string; dayLabel: string; slots: string[] }[] {
  const result: { date: string; dayLabel: string; slots: string[] }[] = [];
  const base = new Date();
  for (let i = 1; i <= daysCount; i += 1) {
    const d = new Date(base.getFullYear(), base.getMonth(), base.getDate() + i);
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    const dateStr = `${yyyy}-${mm}-${dd}`;
    const shortDate = d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
    const weekday = d.toLocaleDateString('en-IN', { weekday: 'short' });
    const dayLabel = i === 1 ? `Tomorrow (${shortDate})` : `${weekday} (${shortDate})`;
    result.push({
      date: dateStr,
      dayLabel,
      slots: slotsPerDay,
    });
  }
  return result;
}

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
    availableSlots: getUpcomingBookingSlots(5, ['04:00 PM IST', '06:00 PM IST', '08:00 PM IST']),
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
    availableSlots: getUpcomingBookingSlots(5, ['03:00 PM IST', '05:30 PM IST', '07:30 PM IST']),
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
    availableSlots: getUpcomingBookingSlots(5, ['04:30 PM IST', '06:30 PM IST', '08:30 PM IST']),
  },
  {
    id: 'barkha',
    name: 'Barkha',
    title: 'Chapter Rescuer',
    credentials: ['Chapter Rescuer', 'Founder-Checked Faculty'],
    certifications: ['CA Foundation'],
    signatureChapter: 'Partnership and LLP Accounts & Company Accounts',
    learningStyles: ['fundamentals', 'exam-focused'],
    feePerSession: 1499,
    sessionDurationMins: 60,
    liveStatus: 'Live Now',
    assignedChapters: [
      'Partnership and LLP Accounts',
      'Company Accounts',
    ],
    promise: 'Founder-checked chapter rescuer focused on fixing accounting adjustments and exam presentation.',
    bio: 'Founder-checked Chapter Rescuer at CRK1 supporting CA Foundation Accounting chapters.',
    teachingPhilosophy: 'Clear step-by-step working notes help students eliminate avoidable mistakes in high-weightage chapters.',
    experienceYears: 0,
    currentRole: 'Chapter Rescuer',
    firmBackground: 'Founder-Checked Faculty • CRK1 Education',
    avatarInitials: 'BK',
    avatarColor: 'bg-midnight text-champagne border-champagne',
    nextAvailableSlot: 'Assigned per chapter & slot',
    demoBadge: 'Live Now',
    supportedCurriculum: [
      'Partnership and LLP Accounts',
      'Company Accounts',
    ],
    lessonPlan: [
      { step: 1, title: 'Diagnostic Mistake Review', duration: '10 min', description: 'Identify exact adjustment gaps flagged in your diagnostic.' },
      { step: 2, title: 'Concept Clarity & Working Notes', duration: '20 min', description: 'Walk through core accounting entries step by step.' },
      { step: 3, title: 'Exam Problem Practice', duration: '20 min', description: 'Solve ICAI-pattern questions with guided feedback.' },
      { step: 4, title: 'Revision Checklist', duration: '10 min', description: 'Quick summary of common pitfalls to avoid.' },
    ],
    reviews: [],
    availableSlots: getUpcomingBookingSlots(5, ['04:00 PM IST', '06:00 PM IST', '08:00 PM IST']),
  },
  {
    id: 'sibani',
    name: 'Sibani',
    title: 'Chapter Rescuer',
    credentials: ['Chapter Rescuer', 'Founder-Checked Faculty'],
    certifications: ['CA Foundation'],
    signatureChapter: 'Not for Profit Organisations & Accounts from Incomplete Records',
    learningStyles: ['fundamentals', 'visual'],
    feePerSession: 1499,
    sessionDurationMins: 60,
    liveStatus: 'Live Now',
    assignedChapters: [
      'Not for Profit Organisations',
      'Accounts from Incomplete Records',
    ],
    promise: 'Founder-checked chapter rescuer helping students fix recurring errors in NPO and incomplete records.',
    bio: 'Founder-checked Chapter Rescuer at CRK1 supporting CA Foundation Accounting chapters.',
    teachingPhilosophy: 'Breaking down Receipts & Payments and Statement of Affairs into simple ledger links builds lasting clarity.',
    experienceYears: 0,
    currentRole: 'Chapter Rescuer',
    firmBackground: 'Founder-Checked Faculty • CRK1 Education',
    avatarInitials: 'SB',
    avatarColor: 'bg-emerald-900 text-emerald-100 border-emerald-700',
    nextAvailableSlot: 'Assigned per chapter & slot',
    demoBadge: 'Live Now',
    supportedCurriculum: [
      'Not for Profit Organisations',
      'Accounts from Incomplete Records',
    ],
    lessonPlan: [
      { step: 1, title: 'Diagnostic Mistake Review', duration: '10 min', description: 'Review where subscription or missing-figure calculations went wrong.' },
      { step: 2, title: 'Ledger Linking Logic', duration: '20 min', description: 'Connect accounts cleanly without memorising formulas.' },
      { step: 3, title: 'Guided Practice', duration: '20 min', description: 'Solve exam-level questions with live corrections.' },
      { step: 4, title: 'Summary Notes', duration: '10 min', description: 'Recap adjustment rules for exam day.' },
    ],
    reviews: [],
    availableSlots: getUpcomingBookingSlots(5, ['03:30 PM IST', '05:30 PM IST', '07:30 PM IST']),
  },
  {
    id: 'bibhav-mishra',
    name: 'Bibhav Mishra',
    title: 'Chapter Rescuer',
    credentials: ['Chapter Rescuer', 'Founder-Checked Faculty'],
    certifications: ['CA Foundation'],
    signatureChapter: 'Bills of Exchange and Promissory Notes & Partnership and LLP Accounts',
    learningStyles: ['fundamentals', 'exam-focused'],
    feePerSession: 1499,
    sessionDurationMins: 60,
    liveStatus: 'Live Now',
    assignedChapters: [
      'Bills of Exchange and Promissory Notes',
      'Partnership and LLP Accounts',
    ],
    promise: 'Founder-checked chapter rescuer focused on bills of exchange, due dates, dishonour, and partnership adjustments.',
    bio: 'Founder-checked Chapter Rescuer at CRK1 supporting CA Foundation Accounting chapters.',
    teachingPhilosophy: 'Understanding the logic behind every party’s journal entry makes bills and partnership questions straightforward.',
    experienceYears: 0,
    currentRole: 'Chapter Rescuer',
    firmBackground: 'Founder-Checked Faculty • CRK1 Education',
    avatarInitials: 'BM',
    avatarColor: 'bg-midnight-soft text-champagne border-champagne-border',
    nextAvailableSlot: 'Assigned per chapter & slot',
    demoBadge: 'Live Now',
    supportedCurriculum: [
      'Bills of Exchange and Promissory Notes',
      'Partnership and LLP Accounts',
    ],
    lessonPlan: [
      { step: 1, title: 'Diagnostic Mistake Review', duration: '10 min', description: 'Pinpoint errors in due dates, rebate, or goodwill treatment.' },
      { step: 2, title: 'Journal & Working Note Mechanics', duration: '20 min', description: 'Build accurate step-by-step entries for each transaction.' },
      { step: 3, title: 'ICAI Problem Walkthrough', duration: '20 min', description: 'Solve full examination problems from start to finish.' },
      { step: 4, title: 'Mistake Prevention Recap', duration: '10 min', description: 'Review key traps before the exam.' },
    ],
    reviews: [],
    availableSlots: getUpcomingBookingSlots(5, ['04:30 PM IST', '06:30 PM IST', '08:30 PM IST']),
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
