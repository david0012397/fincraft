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

const INITIAL_BOOKINGS: Booking[] = [];

const INITIAL_MASTERY: ChapterMasteryRecord[] = [];

export function usePersistentBookings() {
  const [bookings, setBookings] = useState<Booking[]>(() => {
    try {
      const stored = localStorage.getItem('crk1_bookings_v2');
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
      localStorage.setItem('crk1_bookings_v2', JSON.stringify(bookings));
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
      const stored = localStorage.getItem('crk1_chapter_mastery_v2');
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
    return [];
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

const INITIAL_STUDENT_COURSES: StudentCourseRecord[] = [];

export function usePersistentStudentCourses() {
  const [courses, setCourses] = useState<StudentCourseRecord[]>(() => {
    try {
      const stored = localStorage.getItem('crk1_student_courses_v3');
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
      localStorage.setItem('crk1_student_courses_v3', JSON.stringify(courses));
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
