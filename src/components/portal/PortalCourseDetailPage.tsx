import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  PlayCircle,
  ShieldCheck
} from 'lucide-react';
import { usePortalAuth } from '../../contexts/PortalAuthContext';
import { useCurrency } from '../../contexts/CurrencyContext';
import {
  fetchCourseById,
  fetchStudentEnrollments,
  portalApiFetch
} from '../../lib/portalService';
import type { EnrollmentRecord, PortalCourse } from '../../types/portal';

interface PortalCourseDetailPageProps {
  courseId: string;
  onBack: () => void;
  onRequireLogin: (courseId: string) => void;
  onStartLearning: (courseId: string) => void;
  onGoToPurchases: () => void;
}

export const PortalCourseDetailPage: React.FC<PortalCourseDetailPageProps> = ({
  courseId,
  onBack,
  onRequireLogin,
  onStartLearning,
  onGoToPurchases
}) => {
  const { firebaseUser, getIdToken } = usePortalAuth();
  const { formatCoursePrice } = useCurrency();
  const [course, setCourse] = useState<PortalCourse | null>(null);
  const [enrollment, setEnrollment] = useState<EnrollmentRecord | null>(null);
  const [loading, setLoading] = useState(true);
  const [openChapters, setOpenChapters] = useState<Record<string, boolean>>({});
  const [purchasing, setPurchasing] = useState(false);
  const [orderNotice, setOrderNotice] = useState<{
    orderId: string;
    message: string;
  } | null>(null);
  const [purchaseError, setPurchaseError] = useState('');

  useEffect(() => {
    let active = true;
    setLoading(true);
    Promise.all([
      fetchCourseById(courseId),
      firebaseUser ? fetchStudentEnrollments(firebaseUser.uid) : Promise.resolve([])
    ])
      .then(([c, enr]) => {
        if (!active) return;
        setCourse(c);
        const match = enr.find((e) => e.courseId === courseId && e.status === 'active') || null;
        setEnrollment(match);
        if (c?.chapters[0]) {
          setOpenChapters({ [c.chapters[0].chapterId]: true });
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [courseId, firebaseUser]);

  const handleBuyNow = async () => {
    if (!course) return;
    setPurchaseError('');
    setOrderNotice(null);

    if (!firebaseUser) {
      onRequireLogin(course.courseId);
      return;
    }

    setPurchasing(true);
    try {
      const token = await getIdToken();
      const res = await portalApiFetch<{
        orderId: string;
        amount: number;
        currency: string;
        paymentStatus: string;
        providerConfigured: boolean;
        message: string;
      }>('/orders/create', token, {
        method: 'POST',
        body: JSON.stringify({ courseId: course.courseId })
      });
      setOrderNotice({
        orderId: res.orderId,
        message: res.message
      });
    } catch (err) {
      setPurchaseError(err instanceof Error ? err.message : 'Unable to initiate order.');
    } finally {
      setPurchasing(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-container mx-auto px-4 py-16 text-center text-sm text-slate-muted">
        Loading course details...
      </div>
    );
  }

  if (!course) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-midnight mb-2">Course Not Found</h1>
        <p className="text-sm text-slate-muted mb-6">
          This course is unavailable or has not been published yet.
        </p>
        <button type="button" onClick={onBack} className="px-5 py-2.5 rounded-xl bg-midnight text-white text-xs font-semibold">
          &larr; Back to Explore Courses
        </button>
      </div>
    );
  }

  const totalLessons = course.chapters.reduce((sum, ch) => sum + ch.lessons.length, 0);
  const hasDiscount = Boolean(course.discountPrice && course.discountPrice > 0 && course.discountPrice < course.price);

  return (
    <div className="bg-alabaster min-h-screen pb-16">
      <section className="bg-midnight text-white py-12 md:py-16 border-b border-midnight-soft">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-300 hover:text-champagne mb-5"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to Explore Courses
            </button>
            <span className="block text-[11px] font-bold uppercase tracking-widest text-champagne mb-2">
              {course.category}
            </span>
            <h1 className="text-3xl sm:text-4xl font-bold leading-tight mb-3">{course.title}</h1>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-5">
              {course.shortDescription}
            </p>
            <div className="flex flex-wrap gap-5 text-xs text-slate-300">
              <span>Instructor: <strong className="text-white">{course.instructor}</strong></span>
              <span className="inline-flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-champagne" />
                {course.duration}
              </span>
              <span className="inline-flex items-center gap-1">
                <BookOpen className="w-3.5 h-3.5 text-champagne" />
                {totalLessons} lessons
              </span>
            </div>
          </div>

          <div className="lg:col-span-5 bg-white text-midnight rounded-2xl p-6 shadow-floating border border-divider">
            {course.thumbnail && (
              <img
                src={course.thumbnail}
                alt={course.title}
                className="w-full aspect-video object-cover rounded-xl mb-4"
              />
            )}

            <div className="mb-4">
              {hasDiscount ? (
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-bold text-midnight">
                    {formatCoursePrice(course.discountPrice || 0, course.currency)}
                  </span>
                  <span className="text-sm text-slate-muted line-through">
                    {formatCoursePrice(course.price, course.currency)}
                  </span>
                </div>
              ) : (
                <span className="text-2xl font-bold text-midnight">
                  {formatCoursePrice(course.price, course.currency)}
                </span>
              )}
            </div>

            {purchaseError && (
              <div className="mb-3 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-start gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{purchaseError}</span>
              </div>
            )}

            {orderNotice && (
              <div className="mb-3 p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs space-y-1.5">
                <p className="font-bold">Order Created: {orderNotice.orderId} (Pending)</p>
                <p>{orderNotice.message}</p>
                <button
                  type="button"
                  onClick={onGoToPurchases}
                  className="font-bold underline text-midnight"
                >
                  View in My Purchases &rarr;
                </button>
              </div>
            )}

            {enrollment ? (
              <button
                type="button"
                onClick={() => onStartLearning(course.courseId)}
                className="w-full py-3.5 px-5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold flex items-center justify-center gap-2"
              >
                <PlayCircle className="w-4 h-4" />
                {enrollment.progress > 0 ? 'Continue Learning' : 'Start Learning'}
              </button>
            ) : (
              <button
                type="button"
                disabled={purchasing}
                onClick={handleBuyNow}
                className="w-full py-3.5 px-5 rounded-xl bg-midnight hover:bg-midnight-soft text-white text-sm font-bold flex items-center justify-center gap-2"
              >
                <span>{purchasing ? 'Creating Order...' : 'Buy Now'}</span>
                <ArrowRight className="w-4 h-4 text-champagne" />
              </button>
            )}

            <p className="text-[11px] text-slate-muted mt-3 flex items-center gap-1.5 justify-center">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              Backend-verified enrollment upon confirmed payment
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 pt-10 grid lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 space-y-8">
          {/* Full Description */}
          <div className="bg-white border border-divider rounded-2xl p-6">
            <h2 className="text-xl font-bold text-midnight mb-3">Course Overview</h2>
            <p className="text-sm text-slate leading-relaxed whitespace-pre-line">
              {course.description}
            </p>
          </div>

          {/* What Students Will Learn */}
          {course.whatYouWillLearn.length > 0 && (
            <div className="bg-white border border-divider rounded-2xl p-6">
              <h2 className="text-xl font-bold text-midnight mb-4">What You Will Learn</h2>
              <div className="grid sm:grid-cols-2 gap-3">
                {course.whatYouWillLearn.map((item, i) => (
                  <div key={i} className="flex items-start gap-2 text-xs sm:text-sm text-slate">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Curriculum */}
          <div className="bg-white border border-divider rounded-2xl p-6">
            <h2 className="text-xl font-bold text-midnight mb-4">Course Curriculum</h2>
            <div className="space-y-3">
              {course.chapters.map((ch) => {
                const isOpen = !!openChapters[ch.chapterId];
                return (
                  <div key={ch.chapterId} className="border border-divider rounded-xl overflow-hidden">
                    <button
                      type="button"
                      onClick={() =>
                        setOpenChapters((prev) => ({ ...prev, [ch.chapterId]: !prev[ch.chapterId] }))
                      }
                      className="w-full px-4 py-3 bg-alabaster flex items-center justify-between text-left"
                    >
                      <span className="text-sm font-bold text-midnight">{ch.title}</span>
                      <span className="flex items-center gap-2 text-xs text-slate-muted">
                        {ch.lessons.length} lessons
                        {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                      </span>
                    </button>
                    {isOpen && (
                      <ul className="divide-y divide-divider bg-white">
                        {ch.lessons.map((l) => (
                          <li key={l.lessonId} className="px-4 py-3 flex items-center justify-between text-xs">
                            <span className="flex items-center gap-2 text-midnight font-medium">
                              <PlayCircle className="w-3.5 h-3.5 text-champagne-dark" />
                              {l.title}
                            </span>
                            <span className="text-slate-muted">{l.durationMins} min</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* FAQs */}
          {course.faqs.length > 0 && (
            <div className="bg-white border border-divider rounded-2xl p-6">
              <h2 className="text-xl font-bold text-midnight mb-4">Frequently Asked Questions</h2>
              <div className="space-y-4">
                {course.faqs.map((faq, idx) => (
                  <div key={idx} className="border-b border-divider pb-3 last:border-b-0">
                    <h3 className="text-sm font-bold text-midnight mb-1">{faq.question}</h3>
                    <p className="text-xs text-slate leading-relaxed">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Instructor Sidebar */}
        <aside className="lg:col-span-4">
          <div className="bg-white border border-divider rounded-2xl p-6">
            <h2 className="text-base font-bold text-midnight mb-2">Instructor</h2>
            <p className="text-sm font-semibold text-champagne-dark mb-2">{course.instructor}</p>
            <p className="text-xs text-slate leading-relaxed">
              {course.instructorBio || 'Practicing finance specialist at CRK1 Education.'}
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
};
