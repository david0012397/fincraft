export type PageRoute =
  | 'home'
  | 'students'
  | 'trainings'
  | 'placements'
  | 'partnerships'
  | 'login'
  | 'courses'
  | 'qualification'
  | 'learning-plan'
  | 'portal'
  | 'portal-login'
  | 'explore-courses'
  | 'portal-course'
  | 'portal-learn'
  | 'portal-admin'
  | 'teacher'
  | 'privacy-policy'
  | 'terms'
  | 'refund-policy'
  | 'apply-to-teach';

export type AuthRole = 'student' | 'teacher';

export interface AuthUser {
  id: string;
  role: AuthRole;
  name: string;
  email: string;
  credentialOrTarget?: string;
  signedInAt: string;
}

export type CertificationId =
  | 'CA Foundation'
  | 'US CPA'
  | 'Australian CPA'
  | 'Canadian CPA'
  | 'CFA'
  | 'US CMA';

export interface RescuePack {
  id: 'group-rescue' | 'one-on-one-rescue' | 'mastery-pack';
  name: string;
  priceInr: number;
  priceLabel: string;
  durationLabel: string;
  durationMinutes: number;
  description: string;
  badge?: string;
}

export interface DiagnosticLead {
  id: string;
  studentName: string;
  mobileNumber: string;
  level: string;
  chapter: string;
  score: string;
  weakAreas: string;
  date: string;
  followUpStatus: 'Pending Follow-up' | 'Contacted on WhatsApp' | 'Booked Rescue Session' | 'Completed';
}

export type LearningStyleId = 
  | 'real-world'
  | 'fundamentals'
  | 'exam-focused'
  | 'visual';

export interface LearningStyle {
  id: LearningStyleId;
  title: string;
  shortDesc: string;
  fullDesc: string;
  iconName: string;
  sessionBenefit: string;
}

export interface Chapter {
  id: string;
  name: string;
  certification: CertificationId;
  difficulty: 'Moderate' | 'Challenging' | 'High Failure Rate';
  typicalExamWeight: string;
  category: string;
}

export interface Review {
  id: string;
  studentName: string;
  targetExam: string;
  rating: number;
  date: string;
  comment: string;
  scoreImprovement?: string;
  isDemo: true;
}

export interface LessonStep {
  step: number;
  title: string;
  duration: string;
  description: string;
}

export interface Specialist {
  id: string;
  name: string;
  title: string;
  credentials: string[];
  certifications: CertificationId[];
  signatureChapter: string;
  learningStyles: string[];
  rating?: number;
  reviewCount?: number;
  completedSessions?: number;
  feePerSession: number; // in INR
  sessionDurationMins: number;
  liveStatus?: 'Live Now';
  assignedChapters?: string[];
  introVideoUrl?: string;
  promise: string;
  bio: string;
  teachingPhilosophy: string;
  experienceYears: number;
  currentRole: string;
  firmBackground: string;
  avatarInitials: string;
  avatarColor: string;
  nextAvailableSlot: string;
  demoBadge: string;
  supportedCurriculum: string[];
  lessonPlan: LessonStep[];
  reviews: Review[];
  availableSlots: {
    date: string;
    dayLabel: string;
    slots: string[];
  }[];
}

export interface Booking {
  id: string;
  reference: string;
  specialistId: string;
  specialistName: string;
  specialistTitle: string;
  specialistCredentials: string[];
  chapter: string;
  certification: CertificationId;
  learningStyle: LearningStyleId;
  date: string;
  timeSlot: string;
  timezone: string;
  durationMinutes: number;
  feeAmount: number;
  status: 'confirmed' | 'rescheduled' | 'cancelled';
  createdAt: string;
  studentNote?: string;
  meetingLinkPlaceholder: string;
  isDemo: true;
}

export interface DiagnosticQuestion {
  id: number;
  title: string;
  subtitle: string;
  field: 'certification' | 'chapter' | 'confidence' | 'learningStyle' | 'schedule';
  options: {
    id: string;
    label: string;
    description?: string;
    badge?: string;
  }[];
}

export interface DiagnosticResult {
  id: string;
  completedAt: string;
  certification: CertificationId;
  targetChapter: string;
  confidenceScore: number; // 1 to 5
  confidenceLabel: string;
  preferredStyle: LearningStyleId;
  preferredTiming: string;
  diagnosisSummary: string;
  recommendedPedagogy: string;
  suggestedSpecialistId: string;
}

export interface EducatorApplication {
  id: string;
  reference: string;
  fullName: string;
  email: string;
  phone: string;
  city: string;
  qualification: string;
  yearsExperience: number;
  credentials: string;
  linkedinUrl: string;
  professionalRole: string;
  targetCertifications: CertificationId[];
  strongestChapters: string[]; // max 2
  facultyRoleId?: string;
  facultyRoleName?: string;
  coreTopicOwnership?: string;
  teachingPhilosophy: string;
  preferredDays: string[];
  preferredHours: string;
  expectedRate: number;
  submittedAt: string;
  status: 'verification_pending';
  isDemo: true;
}

export type MasteryStatus = 'not_started' | 'learning' | 'needs_revision' | 'confident';

export interface ChapterMasteryRecord {
  chapterId: string;
  chapterName: string;
  certification: CertificationId;
  status: MasteryStatus;
  confidencePercent: number;
  lastUpdated: string;
}

export type TrainingCategory =
  | 'All'
  | 'Financial Modeling & Excel'
  | 'Audit & Tax Practice'
  | 'Tech & Analytics'
  | 'Certification Mastery';

export interface TrainingTrack {
  id: string;
  title: string;
  category: Exclude<TrainingCategory, 'All'>;
  alignedCertifications: CertificationId[];
  duration: string;
  format: string;
  level: string;
  feeEstimate: string;
  summary: string;
  deliverables: string[];
  modules: string[];
}

export interface TrainingInquiry {
  id: string;
  reference: string;
  trackId: string;
  trackTitle: string;
  studentName: string;
  email: string;
  certificationGoal: string;
  preferredFormat: string;
  submittedAt: string;
  isDemo: true;
}

export interface HiringEcosystem {
  id: string;
  sector: string;
  partnerExamples: string;
  targetRoles: string[];
  coreCompetencies: string[];
  timelineStatus: string;
}

export interface InterviewSampleQuestion {
  id: string;
  track: 'Technical Accounting' | 'Excel & Modeling' | 'Case & Credit' | 'FP&A Defense';
  difficulty: 'Associate' | 'Senior Analyst';
  prompt: string;
  hint: string;
  modelAnswer: string;
}

export interface PlacementSubmission {
  id: string;
  reference: string;
  submissionType: 'candidate' | 'recruiter';
  fullName: string;
  email: string;
  organizationOrExam: string;
  targetRole: string;
  notes: string;
  submittedAt: string;
  isDemo: true;
}

export interface PartnershipProgram {
  id: 'university' | 'corporate' | 'institutional';
  title: string;
  subtitle: string;
  audience: string;
  summary: string;
  keyDeliverables: string[];
  platformArchitecture: string[];
}

export interface PartnershipInquiry {
  id: string;
  reference: string;
  programType: 'university' | 'corporate' | 'institutional';
  organizationName: string;
  contactName: string;
  email: string;
  cohortSize: string;
  goals: string;
  submittedAt: string;
  isDemo: true;
}

export type LectureAttendanceStatus = 'attended' | 'upcoming' | 'missed';

export type LectureAlignmentStatus = 'aligned' | 'reschedule_needed' | 'self_paced';

export interface StudentLectureItem {
  id: string;
  lectureNumber: number;
  title: string;
  chapter: string;
  expertName: string;
  scheduledDate: string;
  scheduledTime: string;
  durationMins: number;
  attendance: LectureAttendanceStatus;
  alignment: LectureAlignmentStatus;
  assignmentCompleted: boolean;
  notes: string;
}

export interface StudentCourseRecord {
  id: string;
  title: string;
  certification: CertificationId;
  targetExamDate: string;
  cohortFormat: string;
  lectures: StudentLectureItem[];
}
