import { useState, useEffect } from 'react';
import {
  Booking,
  ChapterMasteryRecord,
  EducatorApplication,
  DiagnosticResult,
  TrainingInquiry,
  PlacementSubmission,
  PartnershipInquiry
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
