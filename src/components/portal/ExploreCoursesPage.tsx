import React, { useEffect, useMemo, useState } from 'react';
import { ArrowRight, BookOpen, Clock, Search, Sparkles } from 'lucide-react';
import { usePortalAuth } from '../../contexts/PortalAuthContext';
import { useCurrency } from '../../contexts/CurrencyContext';
import {
  fetchPublishedCourses,
  fetchStudentEnrollments
} from '../../lib/portalService';
import { CA_FOUNDATION_CHAPTERS } from '../../data/specialists';
import type { EnrollmentRecord, PortalCourse } from '../../types/portal';

export const FALLBACK_CATALOG_COURSES: PortalCourse[] = CA_FOUNDATION_CHAPTERS.map((chapter, idx) => ({
  courseId: `ca-foundation-${idx + 1}`,
  title: `CA Foundation Accounting: ${chapter}`,
  shortDescription: `Chapter-focused rescue and concept mastery for ${chapter} (60-min 1-on-1 or 90-min group rescue).`,
  description: `Targeted CA Foundation Paper 1 Accounting rescue for ${chapter}. Assigned by CRK1 to a founder-checked rescuer based on your chapter and time slot.`,
  fullDescription: `Targeted CA Foundation Paper 1 Accounting rescue for ${chapter}. Assigned by CRK1 to a founder-checked rescuer based on your chapter and time slot.`,
  currency: 'INR',
  whatYouWillLearn: [
    `Core conceptual mechanics of ${chapter}`,
    'ICAI examination adjustments & presentation',
    'Common error patterns & exam traps'
  ],
  thumbnail: '',
  instructor: 'Founder-Checked CRK1 Rescuer (Assigned by CRK1)',
  price: 1499,
  discountPrice: 499,
  category: 'CA Foundation',
  duration: '60–90 mins',
  published: true,
  featured: idx < 3,
  popular: idx < 2,
  createdAt: `2026-12-${String(20 + idx).padStart(2, '0')}T00:00:00Z`,
  faqs: [
    {
      question: 'Who will teach this chapter?',
      answer: 'Students choose the chapter and slot; CRK1 assigns the suitable founder-checked rescuer and shows their name before payment.'
    }
  ],
  chapters: [
    {
      chapterId: `ch-${idx + 1}`,
      title: chapter,
      lessons: [
        {
          lessonId: `l-${idx + 1}-1`,
          title: 'Diagnostic Mistake Review',
          description: 'Review your chapter diagnostic mistakes and weak areas.',
          durationMins: 15,
          videoUrl: '',
          studyNotes: 'Bring your chapter diagnostic results.',
          resources: []
        },
        {
          lessonId: `l-${idx + 1}-2`,
          title: 'Core Concept & Working Notes',
          description: 'Step-by-step conceptual rebuild and journal/ledger mechanics.',
          durationMins: 30,
          videoUrl: '',
          studyNotes: 'Structured working-note templates included.',
          resources: []
        },
        {
          lessonId: `l-${idx + 1}-3`,
          title: 'ICAI Exam Practice',
          description: 'Exam-style problem solving and common trap checklist.',
          durationMins: 30,
          videoUrl: '',
          studyNotes: 'ICAI-pattern practice questions.',
          resources: []
        }
      ]
    }
  ]
}));

interface ExploreCoursesPageProps {
  onViewCourse: (courseId: string) => void;
  onStartLearning: (courseId: string) => void;
  onBuyNow: (course: PortalCourse) => void;
}

export const ExploreCoursesPage: React.FC<ExploreCoursesPageProps> = ({
  onViewCourse,
  onStartLearning,
  onBuyNow
}) => {
  const { firebaseUser, isConfigured } = usePortalAuth();
  const { formatCoursePrice } = useCurrency();
  const [courses, setCourses] = useState<PortalCourse[]>([]);
  const [enrollments, setEnrollments] = useState<EnrollmentRecord[]>([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [priceFilter, setPriceFilter] = useState<'all' | 'under5000' | '5000plus'>('all');
  const [sortBy, setSortBy] = useState<'featured' | 'popular' | 'recent' | 'price-asc' | 'price-desc'>('featured');

  useEffect(() => {
    let active = true;
    setLoading(true);
    Promise.all([
      fetchPublishedCourses(),
      firebaseUser ? fetchStudentEnrollments(firebaseUser.uid) : Promise.resolve([])
    ])
      .then(([c, e]) => {
        if (!active) return;
        setCourses(c.length > 0 ? c : FALLBACK_CATALOG_COURSES);
        setEnrollments(e);
      })
      .catch(() => {
        if (!active) return;
        setCourses(FALLBACK_CATALOG_COURSES);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [firebaseUser]);

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(courses.map((c) => c.category).filter(Boolean)))],
    [courses]
  );

  const activeCourseIds = useMemo(
    () => new Set(enrollments.filter((e) => e.status === 'active').map((e) => e.courseId)),
    [enrollments]
  );

  const filteredCourses = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = courses.filter((c) => {
      if (category !== 'All' && c.category !== category) return false;
      const effectivePrice = c.discountPrice && c.discountPrice > 0 ? c.discountPrice : c.price;
      if (priceFilter === 'under5000' && effectivePrice >= 5000) return false;
      if (priceFilter === '5000plus' && effectivePrice < 5000) return false;
      if (
        q &&
        !c.title.toLowerCase().includes(q) &&
        !c.shortDescription.toLowerCase().includes(q) &&
        !c.instructor.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      const pa = a.discountPrice && a.discountPrice > 0 ? a.discountPrice : a.price;
      const pb = b.discountPrice && b.discountPrice > 0 ? b.discountPrice : b.price;
      if (sortBy === 'featured') return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
      if (sortBy === 'popular') return (b.popular ? 1 : 0) - (a.popular ? 1 : 0);
      if (sortBy === 'recent') return b.createdAt.localeCompare(a.createdAt);
      if (sortBy === 'price-asc') return pa - pb;
      if (sortBy === 'price-desc') return pb - pa;
      return 0;
    });
  }, [courses, category, priceFilter, search, sortBy]);

  return (
    <section className="py-12 md:py-16 bg-alabaster min-h-[70vh]">
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-8">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-champagne-dark bg-champagne-light border border-champagne-border px-3 py-1 rounded-full mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            CRK1 Course Marketplace
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold text-midnight">Explore Courses</h1>
          <p className="text-sm sm:text-base text-slate-muted mt-2">
            Browse structured video &amp; study programmes published in Cloud Firestore. Sign in to
            purchase and unlock your personal learning workspace.
          </p>
        </div>

        {/* Filters */}
        <div className="bg-white border border-divider rounded-2xl p-4 mb-8 flex flex-wrap gap-3 items-center shadow-subtle">
          <div className="relative flex-1 min-w-[220px]">
            <Search className="w-4 h-4 text-slate-muted absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search courses or instructors..."
              className="w-full pl-9 pr-3 py-2 text-sm border border-divider rounded-xl"
            />
          </div>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            aria-label="Filter by category"
            className="px-3 py-2 text-sm border border-divider rounded-xl bg-white"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                Category: {cat}
              </option>
            ))}
          </select>
          <select
            value={priceFilter}
            onChange={(e) => setPriceFilter(e.target.value as 'all' | 'under5000' | '5000plus')}
            aria-label="Filter by price"
            className="px-3 py-2 text-sm border border-divider rounded-xl bg-white"
          >
            <option value="all">All Prices</option>
            <option value="under5000">Under 5,000</option>
            <option value="5000plus">5,000 &amp; above</option>
          </select>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
            aria-label="Sort courses"
            className="px-3 py-2 text-sm border border-divider rounded-xl bg-white"
          >
            <option value="featured">Featured Courses</option>
            <option value="popular">Popular Courses</option>
            <option value="recent">Recently Added</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>

        {loading ? (
          <div className="bg-white border border-divider rounded-2xl p-10 text-center text-sm text-slate-muted">
            Loading courses from Firestore...
          </div>
        ) : filteredCourses.length === 0 ? (
          <div className="bg-white border border-divider rounded-2xl p-10 text-center">
            <BookOpen className="w-8 h-8 text-champagne-dark mx-auto mb-3" />
            <h2 className="text-lg font-bold text-midnight mb-1">
              {isConfigured ? 'No Published Courses Found' : 'Firestore Courses Not Connected Yet'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-muted max-w-md mx-auto">
              {isConfigured
                ? 'No published courses match your filters. Administrators can publish courses in the Admin Dashboard.'
                : 'Connect your Firebase project in .env to browse and purchase Firestore-hosted courses.'}
            </p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCourses.map((course) => {
              const lessonCount = course.chapters.reduce((acc, ch) => acc + ch.lessons.length, 0);
              const isEnrolled = activeCourseIds.has(course.courseId);
              const hasDiscount = Boolean(course.discountPrice && course.discountPrice > 0 && course.discountPrice < course.price);

              return (
                <div
                  key={course.courseId}
                  className="bg-white border border-divider rounded-2xl overflow-hidden shadow-subtle flex flex-col justify-between hover:border-champagne transition-colors"
                >
                  <div>
                    <div className="aspect-video bg-midnight/10 relative overflow-hidden">
                      {course.thumbnail ? (
                        <img
                          src={course.thumbnail}
                          alt={course.title}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full bg-midnight flex items-center justify-center text-champagne font-serif italic text-xl">
                          CRK1
                        </div>
                      )}
                      <span className="absolute top-3 left-3 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-midnight/90 text-white">
                        {course.category}
                      </span>
                    </div>

                    <div className="p-5">
                      <h2 className="text-lg font-bold text-midnight leading-snug mb-1.5">
                        {course.title}
                      </h2>
                      <p className="text-xs text-slate-muted mb-3">By {course.instructor}</p>
                      <p className="text-xs text-slate leading-relaxed line-clamp-2 mb-4">
                        {course.shortDescription}
                      </p>

                      <div className="flex items-center gap-4 text-[11px] text-slate-muted">
                        <span className="inline-flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-champagne-dark" />
                          {course.duration}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <BookOpen className="w-3.5 h-3.5 text-champagne-dark" />
                          {lessonCount} lessons
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="px-5 pb-5 pt-3 border-t border-divider/70 flex items-center justify-between gap-2">
                    <div>
                      <div className="text-sm font-bold text-midnight">
                        {formatCoursePrice(course.discountPrice || course.price, 'INR')}
                      </div>
                      {hasDiscount && (
                        <div className="text-[11px] text-slate-muted line-through">
                          {formatCoursePrice(course.price, 'INR')}
                        </div>
                      )}
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onViewCourse(course.courseId)}
                        className="px-3 py-2 rounded-lg border border-divider text-xs font-semibold text-midnight hover:bg-alabaster"
                      >
                        View Details
                      </button>
                      {isEnrolled ? (
                        <button
                          type="button"
                          onClick={() => onStartLearning(course.courseId)}
                          className="px-3.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold inline-flex items-center gap-1"
                        >
                          Continue
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => onBuyNow(course)}
                          className="px-3.5 py-2 rounded-lg bg-midnight hover:bg-midnight-soft text-white text-xs font-bold"
                        >
                          Buy Now
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
