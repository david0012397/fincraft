import { useState, useEffect } from 'react';
import {
  Booking,
  ChapterMasteryRecord,
  EducatorApplication,
  DiagnosticResult,
  TrainingInquiry,
  PlacementSubmission,
  PartnershipInquiry,
  StudentCourseRecord,
  StudentLectureItem,
  LectureAttendanceStatus,
  LectureAlignmentStatus
} from '../types';

const INITIAL_BOOKINGS: Booking[] = [
  {
    id: 'demo-b1',
    reference: 'FC-2026-9182',
    specialistId: 'ananya-mehta',
    specialistName: 'Ananya Mehta',
    specialistTitle: 'Senior Technical Accounting Specialist',
    specialistCredentials: ['CA', 'US CPA'],
    chapter: 'Cash Flow Statements',
    certification: 'US CPA',
    learningStyle: 'visual',
    date: '2026-11-27',
    timeSlot: '05:30 PM',
    timezone: 'Asia/Kolkata (IST)',
    durationMinutes: 60,
    feeAmount: 1499,
    status: 'confirmed',
    createdAt: '2026-11-25T14:20:00Z',
    studentNote: 'Need help with indirect method operating activities reconciliation and non-cash items.',
    meetingLinkPlaceholder: 'https://meet.fincraft.example/fc-2026-9182',
    isDemo: true
  }
];

const INITIAL_MASTERY: ChapterMasteryRecord[] = [
  {
    chapterId: 'cfs',
    chapterName: 'Cash Flow Statements (ASC 230)',
    certification: 'US CPA',
    status: 'learning',
    confidencePercent: 55,
    lastUpdated: '2026-11-25'
  },
  {
    chapterId: 'leases-taxes',
    chapterName: 'Deferred Taxes & Leases (ASC 842 & 740)',
    certification: 'US CPA',
    status: 'needs_revision',
    confidencePercent: 35,
    lastUpdated: '2026-11-22'
  },
  {
    chapterId: 'derivatives',
    chapterName: 'Derivatives & Fixed Income',
    certification: 'CFA',
    status: 'not_started',
    confidencePercent: 20,
    lastUpdated: '2026-11-15'
  },
  {
    chapterId: 'consolidation',
    chapterName: 'Consolidation & Group Accounting (IFRS 10)',
    certification: 'Australian CPA',
    status: 'confident',
    confidencePercent: 90,
    lastUpdated: '2026-11-24'
  },
  {
    chapterId: 'variance',
    chapterName: 'Performance Management & Variance Analysis',
    certification: 'US CMA',
    status: 'learning',
    confidencePercent: 60,
    lastUpdated: '2026-11-20'
  }
];

export function usePersistentBookings() {
  const [bookings, setBookings] = useState<Booking[]>(() => {
    try {
      const stored = localStorage.getItem('fincraft_bookings');
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (e) {
      console.warn('Could not read bookings from localStorage', e);
    }
    return INITIAL_BOOKINGS;
  });

  useEffect(() => {
    try {
      localStorage.setItem('fincraft_bookings', JSON.stringify(bookings));
    } catch (e) {
      console.warn('Could not write bookings to localStorage', e);
    }
  }, [bookings]);

  const addBooking = (newBooking: Booking) => {
    setBookings((prev) => [newBooking, ...prev]);
  };

  const cancelBooking = (id: string) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === id ? { ...b, status: 'cancelled' } : b))
    );
  };

  return { bookings, addBooking, cancelBooking };
}

export function usePersistentMastery() {
  const [mastery, setMastery] = useState<ChapterMasteryRecord[]>(() => {
    try {
      const stored = localStorage.getItem('fincraft_chapter_mastery');
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (e) {
      console.warn('Could not read chapter mastery from localStorage', e);
    }
    return INITIAL_MASTERY;
  });

  useEffect(() => {
    try {
      localStorage.setItem('fincraft_chapter_mastery', JSON.stringify(mastery));
    } catch (e) {
      console.warn('Could not write chapter mastery to localStorage', e);
    }
  }, [mastery]);

  const updateMasteryStatus = (
    chapterId: string,
    status: ChapterMasteryRecord['status'],
    confidencePercent: number
  ) => {
    setMastery((prev) =>
      prev.map((item) =>
        item.chapterId === chapterId
          ? {
              ...item,
              status,
              confidencePercent,
              lastUpdated: new Date().toISOString().split('T')[0]
            }
          : item
      )
    );
  };

  return { mastery, updateMasteryStatus };
}

export function usePersistentSavedSpecialists() {
  const [savedIds, setSavedIds] = useState<string[]>(() => {
    try {
      const stored = localStorage.getItem('fincraft_saved_specialists');
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (e) {
      console.warn('Could not read saved specialists', e);
    }
    return ['ananya-mehta', 'priya-nair'];
  });

  useEffect(() => {
    try {
      localStorage.setItem('fincraft_saved_specialists', JSON.stringify(savedIds));
    } catch (e) {
      console.warn('Could not write saved specialists', e);
    }
  }, [savedIds]);

  const toggleSave = (specialistId: string) => {
    setSavedIds((prev) =>
      prev.includes(specialistId)
        ? prev.filter((id) => id !== specialistId)
        : [...prev, specialistId]
    );
  };

  return { savedIds, toggleSave };
}

export function usePersistentEducatorApplications() {
  const [applications, setApplications] = useState<EducatorApplication[]>(() => {
    try {
      const stored = localStorage.getItem('fincraft_educator_applications');
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (e) {
      console.warn('Could not read educator applications', e);
    }
    return [];
  });

  useEffect(() => {
    try {
      localStorage.setItem('fincraft_educator_applications', JSON.stringify(applications));
    } catch (e) {
      console.warn('Could not write educator applications', e);
    }
  }, [applications]);

  const addApplication = (app: EducatorApplication) => {
    setApplications((prev) => [app, ...prev]);
  };

  return { applications, addApplication };
}

export function usePersistentDiagnostic() {
  const [lastResult, setLastResult] = useState<DiagnosticResult | null>(() => {
    try {
      const stored = localStorage.getItem('fincraft_last_diagnostic');
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (e) {
      console.warn('Could not read diagnostic', e);
    }
    return null;
  });

  useEffect(() => {
    if (lastResult) {
      try {
        localStorage.setItem('fincraft_last_diagnostic', JSON.stringify(lastResult));
      } catch (e) {
        console.warn('Could not write diagnostic', e);
      }
    }
  }, [lastResult]);

  return { lastResult, setLastResult };
}

export function usePersistentTrainingInquiries() {
  const [inquiries, setInquiries] = useState<TrainingInquiry[]>(() => {
    try {
      const stored = localStorage.getItem('fincraft_training_inquiries');
      if (stored) return JSON.parse(stored);
    } catch (e) {
      console.warn('Could not read training inquiries', e);
    }
    return [];
  });

  useEffect(() => {
    try {
      localStorage.setItem('fincraft_training_inquiries', JSON.stringify(inquiries));
    } catch (e) {
      console.warn('Could not write training inquiries', e);
    }
  }, [inquiries]);

  const addInquiry = (item: TrainingInquiry) => setInquiries((prev) => [item, ...prev]);
  return { inquiries, addInquiry };
}

export function usePersistentPlacementSubmissions() {
  const [submissions, setSubmissions] = useState<PlacementSubmission[]>(() => {
    try {
      const stored = localStorage.getItem('fincraft_placement_submissions');
      if (stored) return JSON.parse(stored);
    } catch (e) {
      console.warn('Could not read placement submissions', e);
    }
    return [];
  });

  useEffect(() => {
    try {
      localStorage.setItem('fincraft_placement_submissions', JSON.stringify(submissions));
    } catch (e) {
      console.warn('Could not write placement submissions', e);
    }
  }, [submissions]);

  const addSubmission = (item: PlacementSubmission) => setSubmissions((prev) => [item, ...prev]);
  return { submissions, addSubmission };
}

export function usePersistentPartnershipInquiries() {
  const [inquiries, setInquiries] = useState<PartnershipInquiry[]>(() => {
    try {
      const stored = localStorage.getItem('fincraft_partnership_inquiries');
      if (stored) return JSON.parse(stored);
    } catch (e) {
      console.warn('Could not read partnership inquiries', e);
    }
    return [];
  });

  useEffect(() => {
    try {
      localStorage.setItem('fincraft_partnership_inquiries', JSON.stringify(inquiries));
    } catch (e) {
      console.warn('Could not write partnership inquiries', e);
    }
  }, [inquiries]);

  const addInquiry = (item: PartnershipInquiry) => setInquiries((prev) => [item, ...prev]);
  return { inquiries, addInquiry };
}

const INITIAL_STUDENT_COURSES: StudentCourseRecord[] = [
  {
    id: 'course-us-cpa-far',
    title: 'US CPA — Financial Accounting & Reporting (FAR)',
    certification: 'US CPA',
    targetExamDate: '2026-12-20',
    cohortFormat: 'Chapter-Expert 1-on-1 + Weekly Labs',
    lectures: [
      {
        id: 'lec-far-1',
        lectureNumber: 1,
        title: 'Indirect Cash Flow Operating Plumbing (ASC 230)',
        chapter: 'Cash Flow Statements',
        expertName: 'Ananya Mehta (CA, US CPA)',
        scheduledDate: '2026-11-24',
        scheduledTime: '06:00 PM IST',
        durationMins: 60,
        attendance: 'attended',
        alignment: 'aligned',
        assignmentCompleted: true,
        notes: 'Reviewed working capital sign reversals and non-cash SBC add-backs.'
      },
      {
        id: 'lec-far-2',
        lectureNumber: 2,
        title: 'ASC 842 Finance vs. Operating Lease Schedules',
        chapter: 'US GAAP Leases & Deferred Taxes',
        expertName: 'Arjun Kapoor (CA, US CPA)',
        scheduledDate: '2026-11-26',
        scheduledTime: '08:30 PM IST',
        durationMins: 60,
        attendance: 'attended',
        alignment: 'aligned',
        assignmentCompleted: true,
        notes: 'Completed ROU asset amortization table; re-check partial-year commencement trap.'
      },
      {
        id: 'lec-far-3',
        lectureNumber: 3,
        title: 'ASC 740 Deferred Tax Assets, Valuation Allowance & NOLs',
        chapter: 'US GAAP Leases & Deferred Taxes',
        expertName: 'Arjun Kapoor (CA, US CPA)',
        scheduledDate: '2026-12-03',
        scheduledTime: '07:00 PM IST',
        durationMins: 60,
        attendance: 'upcoming',
        alignment: 'aligned',
        assignmentCompleted: false,
        notes: 'Bring 2 Task-Based Simulations on temporary vs. permanent differences.'
      },
      {
        id: 'lec-far-4',
        lectureNumber: 4,
        title: 'Direct Method Reconciliation & Non-Cash Disclosures',
        chapter: 'Cash Flow Statements',
        expertName: 'Ananya Mehta (CA, US CPA)',
        scheduledDate: '2026-12-06',
        scheduledTime: '05:30 PM IST',
        durationMins: 60,
        attendance: 'upcoming',
        alignment: 'reschedule_needed',
        assignmentCompleted: false,
        notes: 'Confirm weekend slot shift to 11:00 AM IST if work audit overlaps.'
      }
    ]
  },
  {
    id: 'course-cfa-l2',
    title: 'CFA Level II — Derivatives & Fixed Income Clinic',
    certification: 'CFA',
    targetExamDate: '2027-02-15',
    cohortFormat: 'No-Arbitrage Concept Sessions',
    lectures: [
      {
        id: 'lec-cfa-1',
        lectureNumber: 1,
        title: 'Forward Commitments, FRAs & No-Arbitrage Pricing',
        chapter: 'Derivatives & Fixed Income',
        expertName: 'Priya Nair (CFA Charterholder)',
        scheduledDate: '2026-11-28',
        scheduledTime: '07:00 PM IST',
        durationMins: 60,
        attendance: 'attended',
        alignment: 'aligned',
        assignmentCompleted: true,
        notes: 'Derived synthetic forward replication tree.'
      },
      {
        id: 'lec-cfa-2',
        lectureNumber: 2,
        title: 'Interest Rate Swap Valuation & Off-Market Dates',
        chapter: 'Derivatives & Fixed Income',
        expertName: 'Priya Nair (CFA Charterholder)',
        scheduledDate: '2026-12-04',
        scheduledTime: '07:30 PM IST',
        durationMins: 60,
        attendance: 'upcoming',
        alignment: 'aligned',
        assignmentCompleted: false,
        notes: 'Practice 3 CFA Level II vignette items with BA II Plus shortcuts.'
      },
      {
        id: 'lec-cfa-3',
        lectureNumber: 3,
        title: 'Binomial Option Trees & Black-Scholes Intuition',
        chapter: 'Derivatives & Fixed Income',
        expertName: 'Priya Nair (CFA Charterholder)',
        scheduledDate: '2026-12-09',
        scheduledTime: '08:00 PM IST',
        durationMins: 60,
        attendance: 'upcoming',
        alignment: 'self_paced',
        assignmentCompleted: false,
        notes: 'Pre-watch 20-min concept primer before live drill.'
      }
    ]
  },
  {
    id: 'course-modeling-lab',
    title: 'Applied 3-Statement Modeling & Excel Readiness Lab',
    certification: 'US CMA',
    targetExamDate: '2027-01-18',
    cohortFormat: 'Weekend Practical Studio',
    lectures: [
      {
        id: 'lec-mod-1',
        lectureNumber: 1,
        title: '3-Way & 4-Way Overhead Variance Matrix Setup',
        chapter: 'Performance Management & Variance Analysis',
        expertName: 'Sneha Iyer (CA, US CMA)',
        scheduledDate: '2026-11-29',
        scheduledTime: '11:00 AM IST',
        durationMins: 60,
        attendance: 'missed',
        alignment: 'self_paced',
        assignmentCompleted: false,
        notes: 'Missed live slot due to month-end close; recording queued for Friday evening.'
      },
      {
        id: 'lec-mod-2',
        lectureNumber: 2,
        title: 'Working Capital Schedules & Cash Flow Interlinking',
        chapter: 'Financial Modeling & Excel',
        expertName: 'Sneha Iyer (CA, US CMA)',
        scheduledDate: '2026-12-05',
        scheduledTime: '11:00 AM IST',
        durationMins: 75,
        attendance: 'upcoming',
        alignment: 'aligned',
        assignmentCompleted: false,
        notes: 'Bring starter 10-K Excel workbook.'
      }
    ]
  }
];

export function usePersistentStudentCourses() {
  const [courses, setCourses] = useState<StudentCourseRecord[]>(() => {
    try {
      const stored = localStorage.getItem('fincraft_student_courses');
      if (stored) {
        return JSON.parse(stored) as StudentCourseRecord[];
      }
    } catch (e) {
      console.warn('Could not read student courses from localStorage', e);
    }
    return INITIAL_STUDENT_COURSES;
  });

  useEffect(() => {
    try {
      localStorage.setItem('fincraft_student_courses', JSON.stringify(courses));
    } catch (e) {
      console.warn('Could not write student courses to localStorage', e);
    }
  }, [courses]);

  const updateLecture = (
    courseId: string,
    lectureId: string,
    patch: Partial<Pick<StudentLectureItem, 'attendance' | 'alignment' | 'assignmentCompleted' | 'notes'>>
  ) => {
    setCourses((prev) =>
      prev.map((course) =>
        course.id !== courseId
          ? course
          : {
              ...course,
              lectures: course.lectures.map((lec) =>
                lec.id === lectureId ? { ...lec, ...patch } : lec
              )
            }
      )
    );
  };

  const addLectureToCourse = (
    courseId: string,
    newLecture: Omit<StudentLectureItem, 'id' | 'lectureNumber'>
  ) => {
    setCourses((prev) =>
      prev.map((course) => {
        if (course.id !== courseId) return course;
        const nextNumber =
          course.lectures.reduce((max, l) => Math.max(max, l.lectureNumber), 0) + 1;
        return {
          ...course,
          lectures: [
            ...course.lectures,
            {
              ...newLecture,
              id: `lec-${Date.now()}`,
              lectureNumber: nextNumber
            }
          ]
        };
      })
    );
  };

  const addCourse = (newCourse: Omit<StudentCourseRecord, 'id' | 'lectures'>) => {
    setCourses((prev) => [
      ...prev,
      {
        ...newCourse,
        id: `course-${Date.now()}`,
        lectures: []
      }
    ]);
  };

  const setLectureStatusesBulk = (
    courseId: string,
    lectureId: string,
    attendance: LectureAttendanceStatus,
    alignment: LectureAlignmentStatus
  ) => {
    updateLecture(courseId, lectureId, { attendance, alignment });
  };

  return {
    courses,
    updateLecture,
    addLectureToCourse,
    addCourse,
    setLectureStatusesBulk
  };
}
