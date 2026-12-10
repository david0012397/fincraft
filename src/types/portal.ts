export type PortalUserRole = 'student' | 'teacher' | 'admin';

export type AccountStatus = 'active' | 'pending' | 'approved' | 'rejected' | 'disabled';

export interface PortalUserProfile {
  uid: string;
  fullName: string;
  email: string;
  mobileNumber: string;
  profilePhoto: string;
  createdAt: string;
  updatedAt?: string;
  lastLoginAt?: string;
  role: PortalUserRole;
  accountStatus: AccountStatus;
  specialization?: string;
  loginMethod?: 'email' | 'google';
  disabled?: boolean;
  emailVerified?: boolean;
}

export interface PortalLessonResource {
  title: string;
  url: string;
  type?: 'pdf' | 'sheet' | 'link';
}

export interface PortalLesson {
  lessonId: string;
  title: string;
  description: string;
  durationMins: number;
  videoUrl: string;
  studyNotes: string;
  resources: PortalLessonResource[];
  isFreePreview?: boolean;
}

export interface PortalChapter {
  chapterId: string;
  title: string;
  description?: string;
  lessons: PortalLesson[];
}

export interface PortalFAQ {
  question: string;
  answer: string;
}

export interface PortalCourse {
  courseId: string;
  title: string;
  shortDescription: string;
  description: string;
  thumbnail: string;
  instructor: string;
  instructorBio?: string;
  price: number;
  discountPrice?: number | null;
  currency: string;
  category: string;
  duration: string;
  published: boolean;
  featured?: boolean;
  popular?: boolean;
  createdAt: string;
  whatYouWillLearn: string[];
  faqs: PortalFAQ[];
  chapters: PortalChapter[];
}

export type EnrollmentStatus = 'active' | 'revoked' | 'refunded';

export interface EnrollmentRecord {
  enrollmentId: string;
  studentUid: string;
  courseId: string;
  purchaseId: string;
  enrolledAt: string;
  status: EnrollmentStatus;
  progress: number;
  lastLessonId?: string;
  lastAccessedAt?: string;
  grantedBy?: 'payment' | 'admin';
}

export type PaymentStatus = 'paid' | 'pending' | 'failed' | 'refunded';

export interface OrderRecord {
  orderId: string;
  studentUid: string;
  studentEmail?: string;
  studentName?: string;
  courseId: string;
  courseTitle: string;
  amount: number;
  currency: string;
  paymentStatus: PaymentStatus;
  paymentProvider?: string;
  paymentReference: string;
  receiptUrl?: string;
  createdAt: string;
  updatedAt?: string;
}

export interface LessonProgressRecord {
  id: string;
  studentUid: string;
  courseId: string;
  lessonId: string;
  completed: boolean;
  lastPosition: number;
  updatedAt: string;
}

export interface PortalNotification {
  notificationId: string;
  studentUid: string;
  title: string;
  message: string;
  category: 'purchase' | 'enrollment' | 'course_update' | 'announcement' | 'account';
  read: boolean;
  createdAt: string;
}

export interface PortalAnnouncement {
  announcementId: string;
  title: string;
  message: string;
  courseId?: string;
  createdAt: string;
  createdBy: string;
}
