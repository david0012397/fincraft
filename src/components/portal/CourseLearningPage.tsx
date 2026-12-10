import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Download,
  Lock,
  PlayCircle
} from 'lucide-react';
import { usePortalAuth } from '../../contexts/PortalAuthContext';
import {
  fetchCourseById,
  fetchCourseProgress,
  fetchStudentEnrollments,
  saveLessonProgress
} from '../../lib/portalService';
import type {
  EnrollmentRecord,
  LessonProgressRecord,
  PortalCourse,
  PortalLesson
} from '../../types/portal';

interface CourseLearningPageProps {
  courseId: string;
  onBackToPortal: () => void;
}

export const CourseLearningPage: React.FC<CourseLearningPageProps> = ({
  courseId,
  onBackToPortal
}) => {
  const { firebaseUser } = usePortalAuth();
  const [course, setCourse] = useState<PortalCourse | null>(null);
  const [enrollment, setEnrollment] = useState<EnrollmentRecord | null>(null);
  const [progressMap, setProgressMap] = useState<Record<string, LessonProgressRecord>>({});
  const [activeLessonId, setActiveLessonId] = useState<string>('');
  const [expandedChapters, setExpandedChapters] = useState<Record<string, boolean>>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!firebaseUser) {
      setLoading(false);
      return;
    }
    let active = true;
    setLoading(true);
    Promise.all([
      fetchCourseById(courseId),
      fetchStudentEnrollments(firebaseUser.uid),
      fetchCourseProgress(firebaseUser.uid, courseId)
    ])
      .then(([c, enrList, progList]) => {
        if (!active) return;
        setCourse(c);
        const activeEnr = enrList.find((e) => e.courseId === courseId && e.status === 'active') || null;
        setEnrollment(activeEnr);

        const pMap: Record<string, LessonProgressRecord> = {};
        for (const p of progList) pMap[p.lessonId] = p;
        setProgressMap(pMap);

        if (c) {
          const exp: Record<string, boolean> = {};
          c.chapters.forEach((ch, idx) => {
            exp[ch.chapterId] = idx === 0;
          });
          setExpandedChapters(exp);

          const allLessons = c.chapters.flatMap((ch) => ch.lessons);
          const resumeId =
            activeEnr?.lastLessonId && allLessons.some((l) => l.lessonId === activeEnr.lastLessonId)
              ? activeEnr.lastLessonId
              : allLessons[0]?.lessonId || '';
          setActiveLessonId(resumeId);
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [firebaseUser, courseId]);

  const allLessons: PortalLesson[] = useMemo(
    () => (course ? course.chapters.flatMap((ch) => ch.lessons) : []),
    [course]
  );

  const activeIndex = useMemo(
    () => allLessons.findIndex((l) => l.lessonId === activeLessonId),
    [allLessons, activeLessonId]
  );

  const activeLesson = activeIndex >= 0 ? allLessons[activeIndex] : allLessons[0] || null;

  const completedCount = useMemo(
    () => allLessons.filter((l) => progressMap[l.lessonId]?.completed).length,
    [allLessons, progressMap]
  );

  const completionPct = allLessons.length > 0 ? Math.round((completedCount / allLessons.length) * 100) : 0;

  const handleMarkCompleted = async () => {
    if (!firebaseUser || !course || !activeLesson) return;
    setSaving(true);
    try {
      const current = progressMap[activeLesson.lessonId];
      const nextCompleted = !current?.completed;
      await saveLessonProgress(
        firebaseUser.uid,
        course.courseId,
        activeLesson.lessonId,
        nextCompleted,
        current?.lastPosition || 0
      );
      setProgressMap((prev) => ({
        ...prev,
        [activeLesson.lessonId]: {
          id: `${firebaseUser.uid}_${course.courseId}_${activeLesson.lessonId}`,
          studentUid: firebaseUser.uid,
          courseId: course.courseId,
          lessonId: activeLesson.lessonId,
          completed: nextCompleted,
          lastPosition: current?.lastPosition || 0,
          updatedAt: new Date().toISOString()
        }
      }));
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-container mx-auto px-4 py-16 text-center text-sm text-slate-muted">
        Loading your learning workspace...
      </div>
    );
  }

  if (!firebaseUser || !enrollment || !course) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 text-center bg-white border border-divider rounded-2xl my-10">
        <Lock className="w-8 h-8 text-champagne-dark mx-auto mb-3" />
        <h1 className="text-xl font-bold text-midnight mb-2">Protected Course Content</h1>
        <p className="text-xs sm:text-sm text-slate-muted mb-6">
          Only students with an active enrollment can access this course&apos;s lessons and study
          materials.
        </p>
        <button
          type="button"
          onClick={onBackToPortal}
          className="px-5 py-2.5 rounded-xl bg-midnight text-white text-xs font-semibold"
        >
          &larr; Return to Student Portal
        </button>
      </div>
    );
  }

  return (
    <div className="bg-alabaster min-h-screen">
      {/* Top Bar */}
      <div className="bg-midnight text-white border-b border-midnight-soft px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBackToPortal}
            className="text-xs font-semibold text-slate-300 hover:text-champagne inline-flex items-center gap-1"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Portal
          </button>
          <span className="text-white/30">|</span>
          <h1 className="text-sm sm:text-base font-bold truncate max-w-md">{course.title}</h1>
        </div>
        <div className="flex items-center gap-3 text-xs">
          <span className="text-slate-300">
            {completedCount}/{allLessons.length} lessons completed ({completionPct}%)
          </span>
          <div className="w-28 h-2 bg-white/15 rounded-full overflow-hidden">
            <div className="h-full bg-champagne" style={{ width: `${completionPct}%` }} />
          </div>
        </div>
      </div>

      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 py-6 grid lg:grid-cols-12 gap-6">
        {/* Left Sidebar: Chapters & Lessons */}
        <aside className="lg:col-span-4 bg-white border border-divider rounded-2xl p-4 h-fit">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-muted mb-3">
            Course Curriculum
          </h2>
          <div className="space-y-2">
            {course.chapters.map((ch) => {
              const isOpen = !!expandedChapters[ch.chapterId];
              return (
                <div key={ch.chapterId} className="border border-divider rounded-xl overflow-hidden">
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedChapters((prev) => ({
                        ...prev,
                        [ch.chapterId]: !prev[ch.chapterId]
                      }))
                    }
                    className="w-full px-3.5 py-2.5 bg-alabaster flex items-center justify-between text-left"
                  >
                    <span className="text-xs font-bold text-midnight">{ch.title}</span>
                    {isOpen ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                  </button>
                  {isOpen && (
                    <div className="divide-y divide-divider">
                      {ch.lessons.map((l) => {
                        const isActive = activeLesson?.lessonId === l.lessonId;
                        const isDone = !!progressMap[l.lessonId]?.completed;
                        return (
                          <button
                            key={l.lessonId}
                            type="button"
                            onClick={() => setActiveLessonId(l.lessonId)}
                            className={`w-full px-3.5 py-2.5 text-left text-xs flex items-center justify-between gap-2 ${
                              isActive ? 'bg-champagne-light font-bold text-midnight' : 'bg-white text-slate hover:bg-alabaster'
                            }`}
                          >
                            <span className="flex items-center gap-2 min-w-0">
                              {isDone ? (
                                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                              ) : (
                                <PlayCircle className="w-3.5 h-3.5 text-slate-muted shrink-0" />
                              )}
                              <span className="truncate">{l.title}</span>
                            </span>
                            <span className="text-[11px] text-slate-muted shrink-0">{l.durationMins}m</span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </aside>

        {/* Main Content: Video Player + Notes + Resources */}
        <main className="lg:col-span-8 space-y-6">
          {activeLesson ? (
            <>
              <div className="bg-midnight rounded-2xl overflow-hidden aspect-video flex items-center justify-center border border-midnight-soft">
                {activeLesson.videoUrl ? (
                  <video
                    key={activeLesson.lessonId}
                    src={activeLesson.videoUrl}
                    controls
                    className="w-full h-full"
                    onEnded={() => {
                      if (!progressMap[activeLesson.lessonId]?.completed) {
                        void handleMarkCompleted();
                      }
                    }}
                  />
                ) : (
                  <div className="text-center text-slate-300 px-6">
                    <PlayCircle className="w-10 h-10 text-champagne mx-auto mb-2" />
                    <p className="text-sm font-semibold text-white">{activeLesson.title}</p>
                    <p className="text-xs text-slate-400 mt-1">
                      Video URL not attached to this lesson yet.
                    </p>
                  </div>
                )}
              </div>

              <div className="bg-white border border-divider rounded-2xl p-6">
                <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-divider">
                  <div>
                    <h2 className="text-xl font-bold text-midnight">{activeLesson.title}</h2>
                    <p className="text-xs text-slate-muted mt-1">{activeLesson.description}</p>
                  </div>
                  <button
                    type="button"
                    disabled={saving}
                    onClick={handleMarkCompleted}
                    className={`px-4 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 ${
                      progressMap[activeLesson.lessonId]?.completed
                        ? 'bg-emerald-600 text-white'
                        : 'bg-midnight text-white hover:bg-midnight-soft'
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    {progressMap[activeLesson.lessonId]?.completed
                      ? 'Completed'
                      : 'Mark as Completed'}
                  </button>
                </div>

                {activeLesson.studyNotes && (
                  <div className="mt-5">
                    <h3 className="text-sm font-bold text-midnight mb-2">Study Notes</h3>
                    <p className="text-xs sm:text-sm text-slate leading-relaxed whitespace-pre-line">
                      {activeLesson.studyNotes}
                    </p>
                  </div>
                )}

                {activeLesson.resources.length > 0 && (
                  <div className="mt-5 pt-4 border-t border-divider">
                    <h3 className="text-sm font-bold text-midnight mb-2">Downloadable Resources</h3>
                    <div className="flex flex-wrap gap-2">
                      {activeLesson.resources.map((res, idx) => (
                        <a
                          key={idx}
                          href={res.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-divider bg-alabaster hover:border-champagne text-xs font-semibold text-midnight"
                        >
                          <Download className="w-3.5 h-3.5 text-champagne-dark" />
                          {res.title}
                        </a>
                      ))}
                    </div>
                  </div>
                )}

                <div className="mt-6 pt-4 border-t border-divider flex items-center justify-between">
                  <button
                    type="button"
                    disabled={activeIndex <= 0}
                    onClick={() => setActiveLessonId(allLessons[activeIndex - 1].lessonId)}
                    className="px-4 py-2 rounded-xl border border-divider text-xs font-semibold text-midnight disabled:opacity-40 inline-flex items-center gap-1"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    Previous Lesson
                  </button>
                  <button
                    type="button"
                    disabled={activeIndex < 0 || activeIndex >= allLessons.length - 1}
                    onClick={() => setActiveLessonId(allLessons[activeIndex + 1].lessonId)}
                    className="px-4 py-2 rounded-xl bg-midnight text-white text-xs font-semibold disabled:opacity-40 inline-flex items-center gap-1"
                  >
                    Next Lesson
                    <ArrowRight className="w-3.5 h-3.5 text-champagne" />
                  </button>
                </div>
              </div>
            </>
          ) : (
            <div className="bg-white border border-divider rounded-2xl p-8 text-center text-sm text-slate-muted">
              No lessons added to this course yet.
            </div>
          )}
        </main>
      </div>
    </div>
  );
};
