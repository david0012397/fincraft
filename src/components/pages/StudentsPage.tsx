import React, { useState, useMemo } from 'react';
import {
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  Sparkles,
  Plus,
  ExternalLink,
  Trash2,
  Bookmark,
  GraduationCap,
  AlertCircle,
  CheckSquare,
  Square,
  SlidersHorizontal,
  ArrowRight
} from 'lucide-react';
import {
  Booking,
  CertificationId,
  ChapterMasteryRecord,
  LectureAlignmentStatus,
  LectureAttendanceStatus,
  MasteryStatus,
  Specialist,
  StudentCourseRecord,
  StudentLectureItem
} from '../../types';
import { SPECIALISTS_DATA } from '../../data/specialists';
import { CERTIFICATIONS } from '../../data/certifications';
import { useCurrency } from '../../contexts/CurrencyContext';

interface StudentsPageProps {
  courses: StudentCourseRecord[];
  onUpdateLecture: (
    courseId: string,
    lectureId: string,
    patch: Partial<Pick<StudentLectureItem, 'attendance' | 'alignment' | 'assignmentCompleted' | 'notes'>>
  ) => void;
  onAddLecture: (
    courseId: string,
    newLecture: Omit<StudentLectureItem, 'id' | 'lectureNumber'>
  ) => void;
  onAddCourse: (newCourse: Omit<StudentCourseRecord, 'id' | 'lectures'>) => void;
  bookings: Booking[];
  onCancelBooking: (id: string) => void;
  savedSpecialistIds: string[];
  masteryRecords: ChapterMasteryRecord[];
  onUpdateMastery: (chapterId: string, status: MasteryStatus, confidence: number) => void;
  onBookSpecialist: (specialist: Specialist) => void;
  onNavigateMarketplace: () => void;
  onNavigateTrainings: () => void;
}

type StudentTab = 'lectures' | 'schedule' | 'mastery' | 'bookings';

export const StudentsPage: React.FC<StudentsPageProps> = ({
  courses,
  onUpdateLecture,
  onAddLecture,
  onAddCourse,
  bookings,
  onCancelBooking,
  savedSpecialistIds,
  masteryRecords,
  onUpdateMastery,
  onBookSpecialist,
  onNavigateMarketplace,
  onNavigateTrainings
}) => {
  const [activeTab, setActiveTab] = useState<StudentTab>('lectures');
  const { formatFromInr } = useCurrency();
  const [selectedCourseId, setSelectedCourseId] = useState<string>('all');
  const [attendanceFilter, setAttendanceFilter] = useState<'all' | LectureAttendanceStatus>('all');
  const [alignmentFilter, setAlignmentFilter] = useState<'all' | LectureAlignmentStatus>('all');

  // Add Lecture form toggle & state
  const [showAddLecture, setShowAddLecture] = useState(false);
  const [targetCourseForAdd, setTargetCourseForAdd] = useState<string>(courses[0]?.id ?? '');
  const [newLecTitle, setNewLecTitle] = useState('');
  const [newLecChapter, setNewLecChapter] = useState('');
  const [newLecExpert, setNewLecExpert] = useState('CRK1 Assigned Rescuer');
  const [newLecDate, setNewLecDate] = useState('2026-12-10');
  const [newLecTime, setNewLecTime] = useState('07:00 PM IST');
  const [newLecAlignment, setNewLecAlignment] = useState<LectureAlignmentStatus>('aligned');

  // Add Course form toggle & state
  const [showAddCourse, setShowAddCourse] = useState(false);
  const [newCourseTitle, setNewCourseTitle] = useState('');
  const [newCourseCert, setNewCourseCert] = useState<CertificationId>('US CPA');
  const [newCourseExamDate, setNewCourseExamDate] = useState('2027-03-15');
  const [newCourseFormat, setNewCourseFormat] = useState('1-on-1 Expert Sessions + Practice Lab');

  // Flatten lectures with course metadata for aggregate stats
  const allLectures = useMemo(() => {
    return courses.flatMap((course) =>
      course.lectures.map((lec) => ({
        ...lec,
        courseId: course.id,
        courseTitle: course.title,
        certification: course.certification
      }))
    );
  }, [courses]);

  const totalLectures = allLectures.length;
  const attendedCount = allLectures.filter((l) => l.attendance === 'attended').length;
  const missedCount = allLectures.filter((l) => l.attendance === 'missed').length;
  const alignedUpcomingCount = allLectures.filter(
    (l) => l.attendance === 'upcoming' && l.alignment === 'aligned'
  ).length;
  const rescheduleCount = allLectures.filter((l) => l.alignment === 'reschedule_needed').length;
  const assignmentsDone = allLectures.filter((l) => l.assignmentCompleted).length;

  const attendancePct = totalLectures > 0 ? Math.round((attendedCount / totalLectures) * 100) : 0;
  const avgMastery = useMemo(() => {
    if (!masteryRecords.length) return 0;
    return Math.round(
      masteryRecords.reduce((acc, m) => acc + m.confidencePercent, 0) / masteryRecords.length
    );
  }, [masteryRecords]);

  const activeBookings = bookings.filter((b) => b.status === 'confirmed');
  const savedSpecialists = SPECIALISTS_DATA.filter((s) => savedSpecialistIds.includes(s.id));

  const visibleCourses = useMemo(() => {
    if (selectedCourseId === 'all') return courses;
    return courses.filter((c) => c.id === selectedCourseId);
  }, [courses, selectedCourseId]);

  const alignedScheduleItems = useMemo(() => {
    const lectureEvents = allLectures
      .filter((l) => l.attendance !== 'attended')
      .map((l) => ({
        id: l.id,
        kind: 'Course Lecture' as const,
        title: l.title,
        subtitle: `${l.courseTitle} • ${l.expertName}`,
        date: l.scheduledDate,
        time: l.scheduledTime,
        alignment: l.alignment,
        attendance: l.attendance
      }));

    const bookingEvents = activeBookings.map((b) => ({
      id: b.id,
      kind: '1-on-1 Expert Session' as const,
      title: b.chapter,
      subtitle: `${b.certification} • ${b.specialistName}`,
      date: b.date,
      time: b.timeSlot,
      alignment: 'aligned' as LectureAlignmentStatus,
      attendance: 'upcoming' as LectureAttendanceStatus
    }));

    return [...lectureEvents, ...bookingEvents].sort((a, b) => a.date.localeCompare(b.date));
  }, [allLectures, activeBookings]);

  const handleCreateLecture = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLecTitle.trim()) return;
    let courseId = targetCourseForAdd || courses[0]?.id;
    if (!courseId) {
      onAddCourse({
        title: 'CA Foundation — Paper 1: Accounting',
        certification: 'CA Foundation',
        targetExamDate: newCourseExamDate,
        cohortFormat: 'Chapter Rescue'
      });
      setShowAddLecture(false);
      setShowAddCourse(true);
      return;
    }
    onAddLecture(courseId, {
      title: newLecTitle.trim(),
      chapter: newLecChapter.trim() || 'Core Syllabus Revision',
      expertName: newLecExpert.trim() || 'CRK1 Chapter Expert',
      scheduledDate: newLecDate,
      scheduledTime: newLecTime,
      durationMins: 60,
      attendance: 'upcoming',
      alignment: newLecAlignment,
      assignmentCompleted: false,
      notes: ''
    });
    setNewLecTitle('');
    setNewLecChapter('');
    setShowAddLecture(false);
  };

  const handleCreateCourse = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCourseTitle.trim()) return;
    onAddCourse({
      title: newCourseTitle.trim(),
      certification: newCourseCert,
      targetExamDate: newCourseExamDate,
      cohortFormat: newCourseFormat.trim() || 'Self-Aligned Track'
    });
    setNewCourseTitle('');
    setShowAddCourse(false);
  };

  return (
    <div className="bg-alabaster min-h-screen">
      {/* Header & Live Metrics Overview */}
      <section className="pt-10 pb-12 md:pt-14 md:pb-16 bg-white border-b border-divider">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-champagne-light border border-champagne-border text-[11px] font-bold text-midnight uppercase tracking-wider mb-4">
                <GraduationCap className="w-3.5 h-3.5 text-champagne-dark" />
                <span>Students Section &bull; Academic & Lecture Command Center</span>
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-midnight tracking-tight leading-[1.15] mb-3">
                Track Your Courses, Lectures Attended &amp;{' '}
                <span className="font-serif italic font-normal underline decoration-champagne decoration-2 underline-offset-8">
                  Aligned Sessions.
                </span>
              </h1>
              <p className="text-sm sm:text-base text-slate-muted leading-relaxed">
                A dedicated workspace for candidates to log lecture attendance, verify aligned upcoming classes,
                track practice assignments, monitor chapter mastery confidence, and manage 1-on-1 expert sessions.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setActiveTab('lectures');
                  setShowAddLecture((v) => !v);
                  setShowAddCourse(false);
                }}
                className="px-4 py-2.5 text-xs font-bold text-white bg-midnight hover:bg-midnight-soft rounded-xl transition-colors shadow-subtle flex items-center gap-1.5"
              >
                <Plus className="w-3.5 h-3.5 text-champagne" />
                <span>Add Lecture</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveTab('lectures');
                  setShowAddCourse((v) => !v);
                  setShowAddLecture(false);
                }}
                className="px-4 py-2.5 text-xs font-semibold text-midnight bg-alabaster hover:bg-slate-100 border border-divider rounded-xl transition-colors flex items-center gap-1.5"
              >
                <Plus className="w-3.5 h-3.5 text-champagne-dark" />
                <span>Add Course</span>
              </button>
            </div>
          </div>

          {/* 4 Key Student KPI Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-5 rounded-2xl bg-alabaster border border-divider">
              <div className="flex items-center justify-between text-xs text-slate-muted font-medium mb-1">
                <span>Lectures Attended</span>
                <span className="font-bold text-emerald-700">{attendancePct}%</span>
              </div>
              <div className="text-2xl font-bold text-midnight font-serif">
                {attendedCount} <span className="text-sm font-sans font-normal text-slate-muted">/ {totalLectures} lectures</span>
              </div>
              <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden mt-3">
                <div className="h-full bg-emerald transition-all duration-300" style={{ width: `${attendancePct}%` }} />
              </div>
              {missedCount > 0 && (
                <div className="text-[11px] text-rose-700 font-semibold mt-2">
                  {missedCount} missed &bull; recording queued
                </div>
              )}
            </div>

            <div className="p-5 rounded-2xl bg-alabaster border border-divider">
              <div className="flex items-center justify-between text-xs text-slate-muted font-medium mb-1">
                <span>Lectures Aligned</span>
                <Calendar className="w-4 h-4 text-champagne-dark" />
              </div>
              <div className="text-2xl font-bold text-midnight font-serif">
                {alignedUpcomingCount} <span className="text-sm font-sans font-normal text-slate-muted">aligned upcoming</span>
              </div>
              <div className="text-[11px] text-slate-muted mt-3">
                {rescheduleCount > 0 ? (
                  <span className="text-amber-800 font-semibold">{rescheduleCount} needing re-alignment</span>
                ) : (
                  <span className="text-emerald-700 font-semibold">All upcoming lectures aligned</span>
                )}
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-alabaster border border-divider">
              <div className="flex items-center justify-between text-xs text-slate-muted font-medium mb-1">
                <span>Practice &amp; Assignments</span>
                <CheckSquare className="w-4 h-4 text-champagne-dark" />
              </div>
              <div className="text-2xl font-bold text-midnight font-serif">
                {assignmentsDone} <span className="text-sm font-sans font-normal text-slate-muted">/ {totalLectures} completed</span>
              </div>
              <div className="text-[11px] text-slate-muted mt-3">
                Workpapers &amp; TBS drills synced per lecture
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-midnight text-white border border-midnight-soft">
              <div className="flex items-center justify-between text-xs text-slate-300 font-medium mb-1">
                <span>Chapter Mastery &amp; 1-on-1s</span>
                <Sparkles className="w-4 h-4 text-champagne" />
              </div>
              <div className="text-2xl font-bold text-white font-serif">
                {avgMastery}% <span className="text-sm font-sans font-normal text-slate-300">avg confidence</span>
              </div>
              <div className="text-[11px] text-champagne font-semibold mt-3">
                {activeBookings.length} active 1-on-1 booking{activeBookings.length === 1 ? '' : 's'}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Interactive Workspace Tabs */}
      <section className="py-10 md:py-14">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Tab Switcher */}
          <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 border-b border-divider">
            {[
              { id: 'lectures' as const, label: `Courses & Lecture Tracker (${courses.length})` },
              { id: 'schedule' as const, label: `Aligned Schedule (${alignedScheduleItems.length})` },
              { id: 'mastery' as const, label: `Chapter Mastery Matrix (${masteryRecords.length})` },
              { id: 'bookings' as const, label: `1-on-1 Bookings & Saved (${activeBookings.length})` }
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 text-xs font-bold rounded-full shrink-0 transition-colors ${
                  activeTab === tab.id
                    ? 'bg-midnight text-white shadow-subtle'
                    : 'bg-white text-slate-muted hover:text-midnight border border-divider'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Add Course Inline Panel */}
          {showAddCourse && (
            <form
              onSubmit={handleCreateCourse}
              className="mb-8 p-6 rounded-2xl bg-white border-2 border-midnight shadow-elevated space-y-4 text-xs"
            >
              <div className="flex items-center justify-between">
                <h2 className="text-base font-bold text-midnight">Add a New Course to Track</h2>
                <button
                  type="button"
                  onClick={() => setShowAddCourse(false)}
                  className="text-slate-muted hover:text-midnight font-semibold"
                >
                  Cancel
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                <div>
                  <label className="font-bold text-midnight block mb-1">Course Name *</label>
                  <input
                    type="text"
                    required
                    value={newCourseTitle}
                    onChange={(e) => setNewCourseTitle(e.target.value)}
                    placeholder="e.g., Australian CPA — Financial Reporting"
                    className="w-full bg-alabaster border border-divider rounded-xl p-2.5 text-midnight"
                  />
                </div>
                <div>
                  <label className="font-bold text-midnight block mb-1">Certification</label>
                  <select
                    value={newCourseCert}
                    onChange={(e) => setNewCourseCert(e.target.value as CertificationId)}
                    className="w-full bg-alabaster border border-divider rounded-xl p-2.5 text-midnight"
                  >
                    {CERTIFICATIONS.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.id}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="font-bold text-midnight block mb-1">Target Exam Date</label>
                  <input
                    type="date"
                    value={newCourseExamDate}
                    onChange={(e) => setNewCourseExamDate(e.target.value)}
                    className="w-full bg-alabaster border border-divider rounded-xl p-2.5 text-midnight"
                  />
                </div>
                <div>
                  <label className="font-bold text-midnight block mb-1">Study Format</label>
                  <input
                    type="text"
                    value={newCourseFormat}
                    onChange={(e) => setNewCourseFormat(e.target.value)}
                    className="w-full bg-alabaster border border-divider rounded-xl p-2.5 text-midnight"
                  />
                </div>
              </div>
              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl bg-midnight text-white font-bold hover:bg-midnight-soft"
              >
                Save Course
              </button>
            </form>
          )}

          {/* Add Lecture Inline Panel */}
          {showAddLecture && (
            <form
              onSubmit={handleCreateLecture}
              className="mb-8 p-6 rounded-2xl bg-white border-2 border-champagne shadow-elevated space-y-4 text-xs"
            >
              <div className="flex items-center justify-between">
                <h2 className="text-base font-bold text-midnight">Align a New Lecture / Session</h2>
                <button
                  type="button"
                  onClick={() => setShowAddLecture(false)}
                  className="text-slate-muted hover:text-midnight font-semibold"
                >
                  Cancel
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                <div>
                  <label className="font-bold text-midnight block mb-1">Course *</label>
                  <select
                    value={targetCourseForAdd}
                    onChange={(e) => setTargetCourseForAdd(e.target.value)}
                    className="w-full bg-alabaster border border-divider rounded-xl p-2.5 text-midnight"
                  >
                    {courses.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.title}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="font-bold text-midnight block mb-1">Lecture / Topic Title *</label>
                  <input
                    type="text"
                    required
                    value={newLecTitle}
                    onChange={(e) => setNewLecTitle(e.target.value)}
                    placeholder="e.g., Consolidation Eliminations & NCI"
                    className="w-full bg-alabaster border border-divider rounded-xl p-2.5 text-midnight"
                  />
                </div>
                <div>
                  <label className="font-bold text-midnight block mb-1">Chapter</label>
                  <input
                    type="text"
                    value={newLecChapter}
                    onChange={(e) => setNewLecChapter(e.target.value)}
                    placeholder="e.g., Group Accounting"
                    className="w-full bg-alabaster border border-divider rounded-xl p-2.5 text-midnight"
                  />
                </div>
                <div>
                  <label className="font-bold text-midnight block mb-1">Chapter Expert / Instructor</label>
                  <input
                    type="text"
                    value={newLecExpert}
                    onChange={(e) => setNewLecExpert(e.target.value)}
                    className="w-full bg-alabaster border border-divider rounded-xl p-2.5 text-midnight"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="font-bold text-midnight block mb-1">Date</label>
                    <input
                      type="date"
                      value={newLecDate}
                      onChange={(e) => setNewLecDate(e.target.value)}
                      className="w-full bg-alabaster border border-divider rounded-xl p-2.5 text-midnight"
                    />
                  </div>
                  <div>
                    <label className="font-bold text-midnight block mb-1">Time</label>
                    <input
                      type="text"
                      value={newLecTime}
                      onChange={(e) => setNewLecTime(e.target.value)}
                      className="w-full bg-alabaster border border-divider rounded-xl p-2.5 text-midnight"
                    />
                  </div>
                </div>
                <div>
                  <label className="font-bold text-midnight block mb-1">Alignment Status</label>
                  <select
                    value={newLecAlignment}
                    onChange={(e) => setNewLecAlignment(e.target.value as LectureAlignmentStatus)}
                    className="w-full bg-alabaster border border-divider rounded-xl p-2.5 text-midnight"
                  >
                    <option value="aligned">Aligned with Schedule</option>
                    <option value="reschedule_needed">Reschedule Needed</option>
                    <option value="self_paced">Self-Paced Recording</option>
                  </select>
                </div>
              </div>
              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl bg-midnight text-white font-bold hover:bg-midnight-soft"
              >
                Add Aligned Lecture
              </button>
            </form>
          )}

          {/* TAB 1: COURSE & LECTURE TRACKER */}
          {activeTab === 'lectures' && (
            <div className="space-y-6">
              {/* Filter Bar */}
              <div className="bg-white p-4 rounded-2xl border border-divider flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs">
                <div className="flex items-center gap-2 text-slate-muted font-semibold">
                  <SlidersHorizontal className="w-4 h-4 text-champagne-dark" />
                  <span>Filter Lectures:</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 flex-1 max-w-2xl">
                  <select
                    value={selectedCourseId}
                    onChange={(e) => setSelectedCourseId(e.target.value)}
                    className="bg-alabaster border border-divider rounded-xl px-3 py-2 font-medium text-midnight"
                    aria-label="Filter by course"
                  >
                    <option value="all">All Enrolled Courses ({courses.length})</option>
                    {courses.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.title}
                      </option>
                    ))}
                  </select>

                  <select
                    value={attendanceFilter}
                    onChange={(e) => setAttendanceFilter(e.target.value as 'all' | LectureAttendanceStatus)}
                    className="bg-alabaster border border-divider rounded-xl px-3 py-2 font-medium text-midnight"
                    aria-label="Filter by attendance"
                  >
                    <option value="all">All Attendance States</option>
                    <option value="attended">Attended</option>
                    <option value="upcoming">Upcoming</option>
                    <option value="missed">Missed (Catch-Up)</option>
                  </select>

                  <select
                    value={alignmentFilter}
                    onChange={(e) => setAlignmentFilter(e.target.value as 'all' | LectureAlignmentStatus)}
                    className="bg-alabaster border border-divider rounded-xl px-3 py-2 font-medium text-midnight"
                    aria-label="Filter by alignment"
                  >
                    <option value="all">All Alignment States</option>
                    <option value="aligned">Aligned</option>
                    <option value="reschedule_needed">Reschedule Needed</option>
                    <option value="self_paced">Self-Paced Recording</option>
                  </select>
                </div>
              </div>

              {/* Course Blocks */}
              <div className="space-y-6">
                {visibleCourses.map((course) => {
                  const courseAttended = course.lectures.filter((l) => l.attendance === 'attended').length;
                  const courseTotal = course.lectures.length;
                  const coursePct = courseTotal > 0 ? Math.round((courseAttended / courseTotal) * 100) : 0;
                  const courseAligned = course.lectures.filter(
                    (l) => l.attendance === 'upcoming' && l.alignment === 'aligned'
                  ).length;

                  const filteredLectures = course.lectures.filter((lec) => {
                    if (attendanceFilter !== 'all' && lec.attendance !== attendanceFilter) return false;
                    if (alignmentFilter !== 'all' && lec.alignment !== alignmentFilter) return false;
                    return true;
                  });

                  return (
                    <div
                      key={course.id}
                      className="bg-white rounded-2xl border border-divider shadow-subtle overflow-hidden"
                    >
                      {/* Course Header */}
                      <div className="p-5 sm:p-6 bg-alabaster-pure border-b border-divider flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                        <div>
                          <div className="flex flex-wrap items-center gap-2 mb-1">
                            <span className="px-2.5 py-0.5 rounded bg-midnight text-white text-[10px] font-bold">
                              {course.certification}
                            </span>
                            <span className="text-[11px] font-semibold text-slate-muted">
                              {course.cohortFormat}
                            </span>
                            <span className="text-[11px] font-semibold text-champagne-dark">
                              Target Exam: {course.targetExamDate}
                            </span>
                          </div>
                          <h2 className="text-lg sm:text-xl font-bold text-midnight">{course.title}</h2>
                        </div>

                        <div className="flex flex-wrap items-center gap-4 text-xs">
                          <div className="bg-white px-3.5 py-2 rounded-xl border border-divider">
                            <span className="text-slate-muted block text-[10px]">Attendance</span>
                            <span className="font-bold text-midnight">
                              {courseAttended}/{courseTotal} ({coursePct}%)
                            </span>
                          </div>
                          <div className="bg-white px-3.5 py-2 rounded-xl border border-divider">
                            <span className="text-slate-muted block text-[10px]">Aligned Upcoming</span>
                            <span className="font-bold text-emerald-700">{courseAligned} scheduled</span>
                          </div>
                        </div>
                      </div>

                      {/* Lecture Rows */}
                      {filteredLectures.length > 0 ? (
                        <div className="divide-y divide-divider">
                          {filteredLectures.map((lec) => (
                            <div
                              key={lec.id}
                              className="p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 hover:bg-alabaster/50 transition-colors"
                            >
                              <div className="space-y-1.5 flex-1 min-w-0">
                                <div className="flex flex-wrap items-center gap-2">
                                  <span className="font-mono text-[11px] font-bold px-2 py-0.5 rounded bg-slate-100 text-midnight">
                                    Lecture #{lec.lectureNumber}
                                  </span>
                                  <span className="text-xs font-bold text-champagne-dark">
                                    {lec.chapter}
                                  </span>
                                  <span className="text-[11px] text-slate-muted">
                                    &bull; {lec.scheduledDate} at {lec.scheduledTime} ({lec.durationMins} min)
                                  </span>
                                </div>

                                <h3 className="text-sm font-bold text-midnight">{lec.title}</h3>
                                <div className="text-xs text-slate-muted">
                                  Expert: <strong className="text-slate">{lec.expertName}</strong>
                                </div>

                                {/* Inline editable study note */}
                                <div className="pt-1">
                                  <input
                                    type="text"
                                    value={lec.notes}
                                    onChange={(e) =>
                                      onUpdateLecture(course.id, lec.id, { notes: e.target.value })
                                    }
                                    placeholder="Add personal study note, formula reminder, or doubt to ask..."
                                    aria-label={`Study notes for ${lec.title}`}
                                    className="w-full max-w-xl bg-alabaster border border-divider rounded-lg px-2.5 py-1.5 text-[11px] text-slate focus:bg-white focus:border-midnight"
                                  />
                                </div>
                              </div>

                              {/* Interactive Controls: Attendance, Alignment, Assignment */}
                              <div className="flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-end gap-2.5 shrink-0 text-[11px]">
                                {/* Attendance Pill Group */}
                                <div className="flex items-center gap-1 bg-alabaster p-1 rounded-xl border border-divider">
                                  {(
                                    [
                                      { id: 'attended', label: 'Attended' },
                                      { id: 'upcoming', label: 'Upcoming' },
                                      { id: 'missed', label: 'Missed' }
                                    ] as const
                                  ).map((st) => {
                                    const active = lec.attendance === st.id;
                                    const activeStyle =
                                      st.id === 'attended'
                                        ? 'bg-emerald text-white'
                                        : st.id === 'missed'
                                        ? 'bg-rose-600 text-white'
                                        : 'bg-midnight text-white';
                                    return (
                                      <button
                                        key={st.id}
                                        type="button"
                                        onClick={() =>
                                          onUpdateLecture(course.id, lec.id, { attendance: st.id })
                                        }
                                        className={`px-2.5 py-1 rounded-lg font-bold transition-colors ${
                                          active
                                            ? activeStyle
                                            : 'text-slate-muted hover:text-midnight'
                                        }`}
                                      >
                                        {st.label}
                                      </button>
                                    );
                                  })}
                                </div>

                                <div className="flex flex-wrap items-center gap-2">
                                  {/* Alignment Selector */}
                                  <select
                                    value={lec.alignment}
                                    onChange={(e) =>
                                      onUpdateLecture(course.id, lec.id, {
                                        alignment: e.target.value as LectureAlignmentStatus
                                      })
                                    }
                                    aria-label={`Alignment status for ${lec.title}`}
                                    className={`px-2.5 py-1 rounded-lg border font-bold text-[11px] ${
                                      lec.alignment === 'aligned'
                                        ? 'bg-emerald-light border-emerald-border text-emerald-800'
                                        : lec.alignment === 'reschedule_needed'
                                        ? 'bg-amber-50 border-amber-300 text-amber-900'
                                        : 'bg-slate-100 border-divider text-slate'
                                    }`}
                                  >
                                    <option value="aligned">Aligned</option>
                                    <option value="reschedule_needed">Reschedule Needed</option>
                                    <option value="self_paced">Self-Paced</option>
                                  </select>

                                  {/* Assignment Checkbox */}
                                  <button
                                    type="button"
                                    onClick={() =>
                                      onUpdateLecture(course.id, lec.id, {
                                        assignmentCompleted: !lec.assignmentCompleted
                                      })
                                    }
                                    className={`px-2.5 py-1 rounded-lg border font-bold flex items-center gap-1 transition-colors ${
                                      lec.assignmentCompleted
                                        ? 'bg-champagne-light border-champagne-border text-midnight'
                                        : 'bg-white border-divider text-slate-muted hover:text-midnight'
                                    }`}
                                  >
                                    {lec.assignmentCompleted ? (
                                      <CheckSquare className="w-3.5 h-3.5 text-emerald" />
                                    ) : (
                                      <Square className="w-3.5 h-3.5" />
                                    )}
                                    <span>Assignment</span>
                                  </button>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="p-6 text-center text-xs text-slate-muted">
                          No lectures match the selected attendance/alignment filter in this course.
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 2: ALIGNED SCHEDULE */}
          {activeTab === 'schedule' && (
            <div className="bg-white rounded-2xl border border-divider p-6 shadow-subtle space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-divider">
                <div>
                  <h2 className="text-lg font-bold text-midnight">
                    Unified Aligned Schedule (Lectures + 1-on-1 Sessions)
                  </h2>
                  <p className="text-xs text-slate-muted">
                    Chronological view of your upcoming course lectures and live chapter-expert sessions.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onNavigateTrainings}
                  className="text-xs font-bold text-midnight hover:text-champagne-dark flex items-center gap-1 self-start sm:self-auto"
                >
                  <span>Explore Student Trainings</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {alignedScheduleItems.length > 0 ? (
                <div className="space-y-3">
                  {alignedScheduleItems.map((item) => (
                    <div
                      key={item.id}
                      className="p-4 rounded-xl bg-alabaster border border-divider flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span
                            className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                              item.kind === '1-on-1 Expert Session'
                                ? 'bg-midnight text-champagne'
                                : 'bg-white border border-divider text-midnight'
                            }`}
                          >
                            {item.kind}
                          </span>
                          <span
                            className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                              item.alignment === 'aligned'
                                ? 'bg-emerald-light text-emerald-800'
                                : item.alignment === 'reschedule_needed'
                                ? 'bg-amber-100 text-amber-900'
                                : 'bg-slate-200 text-slate'
                            }`}
                          >
                            {item.alignment === 'aligned'
                              ? 'Aligned'
                              : item.alignment === 'reschedule_needed'
                              ? 'Needs Re-alignment'
                              : 'Self-Paced'}
                          </span>
                        </div>
                        <div className="text-sm font-bold text-midnight">{item.title}</div>
                        <div className="text-slate-muted">{item.subtitle}</div>
                      </div>

                      <div className="sm:text-right shrink-0">
                        <div className="font-bold text-midnight">{item.date}</div>
                        <div className="text-slate-muted">{item.time}</div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-8 text-center text-xs text-slate-muted">
                  No upcoming aligned sessions scheduled. Add a lecture or book a chapter expert.
                </div>
              )}
            </div>
          )}

          {/* TAB 3: CHAPTER MASTERY MATRIX */}
          {activeTab === 'mastery' && (
            <div className="bg-white rounded-2xl border border-divider p-6 shadow-subtle space-y-5 text-xs">
              <div>
                <h2 className="text-lg font-bold text-midnight">
                  Interactive Chapter Confidence &amp; Readiness Matrix
                </h2>
                <p className="text-slate-muted mt-0.5">
                  Update your confidence level after attending lectures or 1-on-1 expert breakthroughs. Changes persist automatically.
                </p>
              </div>

              <div className="space-y-3">
                {masteryRecords.map((item) => {
                  const statusColors: Record<MasteryStatus, { bg: string; text: string; label: string }> = {
                    not_started: { bg: 'bg-slate-100', text: 'text-slate-700', label: 'Not Started' },
                    learning: { bg: 'bg-amber-100', text: 'text-amber-800', label: 'Learning' },
                    needs_revision: { bg: 'bg-rose-100', text: 'text-rose-800', label: 'Needs Revision' },
                    confident: { bg: 'bg-emerald-100', text: 'text-emerald-800', label: 'Confident & Exam Ready' }
                  };
                  const currentMeta = statusColors[item.status];

                  return (
                    <div
                      key={item.chapterId}
                      className="p-4 rounded-xl bg-alabaster border border-divider space-y-3"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-midnight">{item.chapterName}</span>
                            <span className="px-1.5 py-0.5 rounded bg-slate-200 text-[10px] font-semibold text-slate">
                              {item.certification}
                            </span>
                          </div>
                          <div className="text-[11px] text-slate-muted mt-0.5">
                            Last revised: {item.lastUpdated}
                          </div>
                        </div>

                        <div className="flex items-center gap-1.5 flex-wrap">
                          {(['not_started', 'learning', 'needs_revision', 'confident'] as MasteryStatus[]).map(
                            (st) => (
                              <button
                                key={st}
                                type="button"
                                onClick={() => {
                                  const newConf =
                                    st === 'confident'
                                      ? 95
                                      : st === 'learning'
                                      ? 60
                                      : st === 'needs_revision'
                                      ? 35
                                      : 15;
                                  onUpdateMastery(item.chapterId, st, newConf);
                                }}
                                className={`px-2.5 py-1 rounded-md text-[10px] font-bold transition-all ${
                                  item.status === st
                                    ? `${currentMeta.bg} ${currentMeta.text} shadow-subtle ring-1 ring-midnight/20`
                                    : 'bg-white text-slate-muted border border-divider hover:text-midnight'
                                }`}
                              >
                                {statusColors[st].label}
                              </button>
                            )
                          )}
                        </div>
                      </div>

                      <div>
                        <div className="flex justify-between text-[11px] mb-1 font-semibold">
                          <span className="text-slate-muted">Self-Assessed Concept Confidence:</span>
                          <span className="text-midnight">{item.confidencePercent}%</span>
                        </div>
                        <input
                          type="range"
                          min="0"
                          max="100"
                          value={item.confidencePercent}
                          onChange={(e) =>
                            onUpdateMastery(item.chapterId, item.status, Number(e.target.value))
                          }
                          aria-label={`Confidence percentage for ${item.chapterName}`}
                          className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-midnight"
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 4: 1-ON-1 BOOKINGS & SAVED EXPERTS */}
          {activeTab === 'bookings' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 text-xs">
              <div className="lg:col-span-7 bg-white rounded-2xl border border-divider p-6 shadow-subtle space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-divider">
                  <h2 className="text-base font-bold text-midnight">
                    Your 1-on-1 Expert Bookings ({bookings.length})
                  </h2>
                  <button
                    type="button"
                    onClick={onNavigateMarketplace}
                    className="text-xs font-bold text-champagne-dark hover:text-midnight"
                  >
                    Book Another Expert &rarr;
                  </button>
                </div>

                {bookings.length > 0 ? (
                  <div className="space-y-3">
                    {bookings.map((booking) => (
                      <div
                        key={booking.id}
                        className={`p-4 rounded-xl border ${
                          booking.status === 'confirmed'
                            ? 'bg-alabaster border-divider'
                            : 'bg-slate-50 border-dashed border-divider opacity-60'
                        }`}
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-divider mb-2">
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-mono font-bold text-midnight bg-white px-2 py-0.5 rounded border border-divider">
                                {booking.reference}
                              </span>
                              <span
                                className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                                  booking.status === 'confirmed'
                                    ? 'bg-emerald-light text-emerald-800'
                                    : 'bg-rose-100 text-rose-800'
                                }`}
                              >
                                {booking.status === 'confirmed' ? 'Confirmed' : 'Cancelled'}
                              </span>
                            </div>
                            <div className="font-bold text-sm text-midnight mt-1">{booking.chapter}</div>
                            <div className="text-slate-muted">
                              {booking.specialistName} &bull; {booking.certification}
                            </div>
                          </div>
                          <div className="sm:text-right">
                            <div className="font-bold text-midnight">{booking.date}</div>
                            <div className="text-slate-muted">{booking.timeSlot}</div>
                            <a
                              href="https://wa.me/917889100266?text=Hello%20CRK1%2C%20please%20share%20session%20pricing%20details."
                              target="_blank"
                              rel="noopener noreferrer"
                              className="font-semibold text-emerald-800 underline"
                            >
                              Contact for details
                            </a>
                          </div>
                        </div>

                        {booking.status === 'confirmed' && (
                          <div className="flex items-center justify-end gap-3 pt-1">
                            <a
                              href={booking.meetingLinkPlaceholder}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-midnight font-bold hover:underline flex items-center gap-1"
                            >
                              <span>Session Room</span>
                              <ExternalLink className="w-3 h-3" />
                            </a>
                            <button
                              type="button"
                              onClick={() => {
                                if (confirm(`Cancel session reference ${booking.reference}?`)) {
                                  onCancelBooking(booking.id);
                                }
                              }}
                              className="text-rose-600 hover:text-rose-800 font-semibold flex items-center gap-1"
                            >
                              <Trash2 className="w-3 h-3" />
                              <span>Cancel</span>
                            </button>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-slate-muted">No bookings recorded yet.</p>
                )}
              </div>

              <div className="lg:col-span-5 bg-white rounded-2xl border border-divider p-6 shadow-subtle space-y-4">
                <div className="pb-3 border-b border-divider flex items-center gap-2">
                  <Bookmark className="w-4 h-4 text-champagne-dark" />
                  <h2 className="text-base font-bold text-midnight">
                    Saved Chapter Experts ({savedSpecialists.length})
                  </h2>
                </div>
                {savedSpecialists.length > 0 ? (
                  <div className="space-y-3">
                    {savedSpecialists.map((s) => (
                      <div
                        key={s.id}
                        className="p-3.5 rounded-xl bg-alabaster border border-divider flex items-center justify-between gap-3"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div
                            className={`w-10 h-10 rounded-lg flex items-center justify-center font-bold border shrink-0 ${s.avatarColor}`}
                          >
                            {s.avatarInitials}
                          </div>
                          <div className="min-w-0">
                            <div className="font-bold text-midnight truncate">{s.name}</div>
                            <div className="text-[11px] text-slate-muted truncate">
                              {s.signatureChapter}
                            </div>
                            <div className="text-[10px] font-semibold text-emerald-700">
                              Contact for details
                            </div>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => onBookSpecialist(s)}
                          className="px-3 py-1.5 rounded-lg bg-midnight text-white font-bold shrink-0 hover:bg-midnight-soft"
                        >
                          Book
                        </button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-slate-muted">
                    No experts bookmarked yet. Save experts from the marketplace for quick scheduling.
                  </p>
                )}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
