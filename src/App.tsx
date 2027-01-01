import React, { useState, useEffect, Suspense, lazy } from 'react';
import { Navbar } from './components/layout/Navbar';
import { Hero } from './components/sections/Hero';
import { TrustStrip } from './components/sections/TrustStrip';
import { InstantMatch } from './components/sections/InstantMatch';
import { Comparison } from './components/sections/Comparison';
import { Marketplace } from './components/sections/Marketplace';
import { EducatorSection } from './components/educator/EducatorSection';
import { Ecosystem } from './components/sections/Ecosystem';
import { FounderSection } from './components/sections/FounderSection';
import { TrustAndSafety } from './components/sections/TrustAndSafety';
import { FAQ } from './components/sections/FAQ';
import { Footer } from './components/layout/Footer';

// Dedicated Pages (Lazy-loaded for fast mobile startup)
const StudentsPage = lazy(() => import('./components/pages/StudentsPage').then((m) => ({ default: m.StudentsPage })));
const TrainingsPage = lazy(() => import('./components/pages/TrainingsPage').then((m) => ({ default: m.TrainingsPage })));
const PlacementsPage = lazy(() => import('./components/pages/PlacementsPage').then((m) => ({ default: m.PlacementsPage })));
const PartnershipsPage = lazy(() => import('./components/pages/PartnershipsPage').then((m) => ({ default: m.PartnershipsPage })));
const CourseExplorerSection = lazy(() => import('./components/courses/CourseExplorerSection').then((m) => ({ default: m.CourseExplorerSection })));
const QualificationDetailPage = lazy(() => import('./components/pages/QualificationDetailPage').then((m) => ({ default: m.QualificationDetailPage })));
const LearningPlanBuilder = lazy(() => import('./components/courses/LearningPlanBuilder').then((m) => ({ default: m.LearningPlanBuilder })));
import type { LearningPlanPrefill } from './components/courses/LearningPlanBuilder';
import { PortalAuthProvider, usePortalAuth } from './contexts/PortalAuthContext';
import { CurrencyProvider } from './contexts/CurrencyContext';
const PortalAuthPage = lazy(() => import('./components/portal/PortalAuthPage').then((m) => ({ default: m.PortalAuthPage })));
const ExploreCoursesPage = lazy(() => import('./components/portal/ExploreCoursesPage').then((m) => ({ default: m.ExploreCoursesPage })));
const PortalCourseDetailPage = lazy(() => import('./components/portal/PortalCourseDetailPage').then((m) => ({ default: m.PortalCourseDetailPage })));
const CourseLearningPage = lazy(() => import('./components/portal/CourseLearningPage').then((m) => ({ default: m.CourseLearningPage })));
const StudentPortalPage = lazy(() => import('./components/portal/StudentPortalPage').then((m) => ({ default: m.StudentPortalPage })));
const AdminPortalPage = lazy(() => import('./components/portal/AdminPortalPage').then((m) => ({ default: m.AdminPortalPage })));
const TeacherPortalPage = lazy(() => import('./components/portal/TeacherPortalPage').then((m) => ({ default: m.TeacherPortalPage })));
const PolicyPage = lazy(() => import('./components/pages/PolicyPage').then((m) => ({ default: m.PolicyPage })));
const ApplyToTeachPage = lazy(() => import('./components/pages/ApplyToTeachPage').then((m) => ({ default: m.ApplyToTeachPage })));
import { logToGoogleSheet } from './lib/googleSheetLogger';

// Modals and Drawers
import { BookingDrawer } from './components/booking/BookingDrawer';
import { DiagnosticPopupModal } from './components/diagnostic/DiagnosticPopupModal';
import { EducatorApplicationModal } from './components/educator/EducatorApplicationModal';
import { StudentDashboardModal } from './components/dashboard/StudentDashboardModal';

// Hooks & Data
import {
  usePersistentBookings,
  usePersistentMastery,
  usePersistentSavedSpecialists,
  usePersistentEducatorApplications,
  usePersistentTrainingInquiries,
  usePersistentPlacementSubmissions,
  usePersistentPartnershipInquiries,
  usePersistentStudentCourses
} from './hooks/usePersistentState';
import { SPECIALISTS_DATA, assignRescuerForChapter } from './data/specialists';
import {
  CertificationId,
  Specialist,
  Booking,
  EducatorApplication,
  MasteryStatus,
  PageRoute,
  TrainingInquiry,
  PlacementSubmission,
  PartnershipInquiry,
  AuthUser
} from './types';
import { MessageCircle, Sparkles } from 'lucide-react';

function resolveRouteFromHash(): { page: PageRoute; qualSlug?: string; portalCourseId?: string } {
  const rawHash = window.location.hash.replace(/^#\/?/, '');
  const hash = rawHash.toLowerCase();
  if (hash.startsWith('portal/course/')) {
    const id = rawHash.slice('portal/course/'.length).split('?')[0].replace(/\/$/, '');
    if (id) return { page: 'portal-course', portalCourseId: id };
  }
  if (hash.startsWith('portal/learn/')) {
    const id = rawHash.slice('portal/learn/'.length).split('?')[0].replace(/\/$/, '');
    if (id) return { page: 'portal-learn', portalCourseId: id };
  }
  if (hash === 'portal' || hash.startsWith('portal?')) return { page: 'portal' };
  if (hash.startsWith('portal-login')) return { page: 'portal-login' };
  if (hash.startsWith('explore-courses')) return { page: 'explore-courses' };
  if (hash.startsWith('portal-admin')) return { page: 'portal-admin' };
  if (hash.startsWith('teacher')) return { page: 'teacher' };
  if (hash.startsWith('courses/')) {
    const slug = hash.slice('courses/'.length).split('?')[0].replace(/\/$/, '');
    if (slug) return { page: 'qualification', qualSlug: slug };
  }
  if (hash === 'courses' || hash.startsWith('courses?')) return { page: 'courses' };
  if (hash.startsWith('learning-plan')) return { page: 'learning-plan' };
  if (hash.startsWith('students')) return { page: 'students' };
  if (hash.startsWith('trainings')) return { page: 'trainings' };
  if (hash.startsWith('placements')) return { page: 'placements' };
  if (hash.startsWith('partnerships')) return { page: 'partnerships' };
  if (hash.startsWith('privacy-policy')) return { page: 'privacy-policy' };
  if (hash.startsWith('terms')) return { page: 'terms' };
  if (hash.startsWith('refund-policy')) return { page: 'refund-policy' };
  if (hash.startsWith('apply-to-teach')) return { page: 'apply-to-teach' };
  if (hash.startsWith('login')) return { page: 'login' };
  return { page: 'home' };
}

export function App() {
  return (
    <CurrencyProvider>
      <PortalAuthProvider>
        <AppInner />
      </PortalAuthProvider>
    </CurrencyProvider>
  );
}

function AppInner() {
  const { setPendingCourseRedirect, firebaseUser } = usePortalAuth();
  const initialRoute = resolveRouteFromHash();
  const [activePage, setActivePage] = useState<PageRoute>(initialRoute.page);
  const [activeQualSlug, setActiveQualSlug] = useState<string>(initialRoute.qualSlug || 'us-cpa');
  const [activePortalCourseId, setActivePortalCourseId] = useState<string>(initialRoute.portalCourseId || '');
  const [portalInitialTab, setPortalInitialTab] = useState<'overview' | 'courses' | 'purchases' | 'notifications' | 'profile'>('overview');
  const [qualSubjectPrefill, setQualSubjectPrefill] = useState<string | undefined>(undefined);
  const [learningPlanPrefill, setLearningPlanPrefill] = useState<LearningPlanPrefill | null>(null);

  // Persistent stores
  const { bookings, addBooking, cancelBooking } = usePersistentBookings();
  const { mastery, updateMasteryStatus } = usePersistentMastery();
  const { savedIds, toggleSave } = usePersistentSavedSpecialists();
  const { addApplication } = usePersistentEducatorApplications();
  const { inquiries: trainingInquiries, addInquiry: addTrainingInquiry } = usePersistentTrainingInquiries();
  const { submissions: placementSubmissions, addSubmission: addPlacementSubmission } = usePersistentPlacementSubmissions();
  const { inquiries: partnershipInquiries, addInquiry: addPartnershipInquiry } = usePersistentPartnershipInquiries();
  const {
    courses: studentCourses,
    updateLecture: updateStudentLecture,
    addLectureToCourse: addStudentLecture,
    addCourse: addStudentCourse
  } = usePersistentStudentCourses();

  // Active UI modal & drawer state
  const [bookingSpecialist, setBookingSpecialist] = useState<Specialist | null>(null);
  const [bookingPrefill, setBookingPrefill] = useState<{ chapter?: string; packId?: string }>({});
  const [isDiagnosticOpen, setIsDiagnosticOpen] = useState(false);
  const [isExpertModalOpen, setIsExpertModalOpen] = useState(false);
  const [preselectedFacultyRoleId, setPreselectedFacultyRoleId] = useState<string>('F01');
  const [isDashboardOpen, setIsDashboardOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState<AuthUser | null>(() => {
    try {
      const raw = localStorage.getItem('crk1_auth_user');
      return raw ? (JSON.parse(raw) as AuthUser) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    const routeMeta: Record<PageRoute, { title: string; desc: string }> = {
      home: {
        title: 'CRK1 — Personalised 1-on-1 Finance & Accounting Coaching | US CPA, CFA, CMA, ACCA, CA',
        desc: 'Master US CPA, US CMA, CPA Australia, Canada CPA, India CA, CFA, and ACCA through personalised 1-on-1 sessions with practicing chapter specialists.'
      },
      courses: {
        title: '7 Global Finance Qualifications & Chapter Catalogue | CRK1',
        desc: 'Explore US CPA, US CMA, CPA Australia, India CA, Canada CPA, CFA, and ACCA levels, papers, chapters, and 2027 syllabus updates.'
      },
      qualification: {
        title: `${activeQualSlug.toUpperCase()} Syllabus, Chapters & 1-on-1 Classes | CRK1`,
        desc: `Detailed ${activeQualSlug.toUpperCase()} levels, papers, chapters, and personalised 1-on-1 learning formats at CRK1.`
      },
      'learning-plan': {
        title: 'Build Your Personalised Learning Plan | CRK1',
        desc: 'Select your qualification, exact chapter, and preferred learning format for a custom 1-on-1 study plan at CRK1.'
      },
      'explore-courses': {
        title: 'Explore Video & Study Courses | CRK1',
        desc: 'Browse structured finance and accounting courses on CRK1.'
      },
      'portal-course': {
        title: 'Course Details & Curriculum | CRK1',
        desc: 'View full course curriculum, instructor profile, and enrollment options at CRK1.'
      },
      'portal-learn': {
        title: 'Course Learning Workspace | CRK1',
        desc: 'Watch lessons, download study notes, and track your chapter completion.'
      },
      portal: {
        title: 'Student Portal & Dashboard | CRK1',
        desc: 'Track your enrolled courses, order history, notifications, and profile at CRK1.'
      },
      'portal-login': {
        title: 'Sign In or Create Account | CRK1',
        desc: 'Sign in or register as a Student or Teacher on CRK1.'
      },
      login: {
        title: 'Sign In or Create Account | CRK1',
        desc: 'Sign in or register as a Student or Teacher on CRK1.'
      },
      teacher: {
        title: 'Teacher & Chapter Specialist Portal | CRK1',
        desc: 'Manage assigned courses and teaching specialization on CRK1.'
      },
      'portal-admin': {
        title: 'Administrator Dashboard | CRK1',
        desc: 'CRK1 platform administration.'
      },
      students: {
        title: 'Students Lecture & Chapter Mastery Tracker | CRK1',
        desc: 'Track course lectures, attendance, and chapter mastery confidence.'
      },
      trainings: {
        title: 'Practical Finance Training Labs | CRK1',
        desc: 'Hands-on finance and accounting training labs for global exam candidates.'
      },
      placements: {
        title: 'Corporate Finance Placements Pipeline | CRK1',
        desc: 'Connecting concept-masters with finance and accounting employers.'
      },
      partnerships: {
        title: 'Institutional & Academic Partnerships | CRK1',
        desc: 'Partner with CRK1 for chapter-specialist finance instruction.'
      },
      'privacy-policy': {
        title: 'Privacy Policy | CRK1 Education',
        desc: 'How CRK1 Education collects, protects, and uses student diagnostic and booking information.'
      },
      terms: {
        title: 'Terms & Conditions | CRK1 Education',
        desc: 'Terms and conditions for CRK1 chapter diagnostic and rescue sessions.'
      },
      'refund-policy': {
        title: 'Refund & Cancellation Policy | CRK1 Education',
        desc: 'Clear cancellation and refund policy for CRK1 Education chapter rescue bookings.'
      },
      'apply-to-teach': {
        title: 'Become a CRK1 Expert — Apply to Teach | CRK1 Education',
        desc: 'Apply to teach on CRK1 Education. Submit your profile, subjects, availability, and CV.'
      }
    };
    const meta = routeMeta[activePage] || routeMeta.home;
    document.title = meta.title;
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', meta.desc);
  }, [activePage, activeQualSlug]);

  const handleLoginSuccess = (user: AuthUser) => {
    setCurrentUser(user);
    try {
      localStorage.setItem('crk1_auth_user', JSON.stringify(user));
    } catch {
      // ignore storage errors
    }
    showToast(`Signed in as ${user.name} (${user.role === 'teacher' ? 'Teacher' : 'Student'})`);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    try {
      localStorage.removeItem('crk1_auth_user');
    } catch {
      // ignore
    }
    showToast('Signed out of CRK1.');
  };

  // Instant match filters passed to Marketplace
  const [marketplaceFilters, setMarketplaceFilters] = useState<{
    certification?: CertificationId | 'all';
    chapter?: string;
    learningStyle?: string;
  }>({
    certification: 'all',
    chapter: '',
    learningStyle: ''
  });

  // Micro Toast notification system
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage(null);
    }, 3800);
  };

  useEffect(() => {
    const onHashChange = () => {
      const next = resolveRouteFromHash();
      setActivePage(next.page);
      if (next.qualSlug) setActiveQualSlug(next.qualSlug);
      if (next.portalCourseId) setActivePortalCourseId(next.portalCourseId);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const openQualificationPage = (slug: string, subjectId?: string) => {
    setActiveQualSlug(slug);
    setQualSubjectPrefill(subjectId);
    setActivePage('qualification');
    window.location.hash = `#/courses/${slug}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openLearningPlanPage = (prefill?: LearningPlanPrefill) => {
    setLearningPlanPrefill(prefill || null);
    setActivePage('learning-plan');
    window.location.hash = '#/learning-plan';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigate = (page: PageRoute, sectionId?: string) => {
    setActivePage(page);
    const targetHash = page === 'home' ? '#/' : `#/${page}`;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }

    if (page === 'home' && sectionId) {
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSelectSpecialistForBooking = (specialistId: string) => {
    const spec = SPECIALISTS_DATA.find((s) => s.id === specialistId);
    if (spec) {
      setBookingSpecialist(spec);
    }
  };

  const handleBookingConfirmed = (booking: Booking) => {
    addBooking(booking);
    showToast(`Session with ${booking.specialistName} scheduled! (Ref: ${booking.reference})`);
  };

  const handleCancelBooking = (bookingId: string) => {
    cancelBooking(bookingId);
    showToast('Booking cancelled.');
  };

  const handleToggleSaveSpecialist = (id: string) => {
    const isCurrentlySaved = savedIds.includes(id);
    toggleSave(id);
    const spec = SPECIALISTS_DATA.find((s) => s.id === id);
    const name = spec ? spec.name : 'Expert';
    showToast(isCurrentlySaved ? `${name} removed from saved` : `${name} saved to your dashboard`);
  };

  const handleExpertApplicationSubmitted = (app: EducatorApplication) => {
    addApplication(app);
    void logToGoogleSheet('expert_application', {
      reference: app.reference,
      facultyRoleId: app.facultyRoleId || '',
      facultyRoleName: app.facultyRoleName || '',
      coreTopicOwnership: app.coreTopicOwnership || '',
      fullName: app.fullName,
      phone: app.phone,
      email: app.email,
      city: app.city,
      qualification: app.qualification,
      subjects: app.strongestChapters.join(', '),
      teachingExperience: `${app.yearsExperience} years (${app.professionalRole})`,
      availableHours: `${app.preferredDays.join(', ')} • ${app.preferredHours}`,
      cvFileName: app.linkedinUrl || 'Not provided',
    });
    showToast(`Expert Application submitted (Ref: ${app.reference})! Pending verification.`);
  };

  const handleMasteryUpdated = (chapterId: string, status: MasteryStatus, confidence: number) => {
    updateMasteryStatus(chapterId, status, confidence);
    showToast(`Mastery confidence updated to ${confidence}%`);
  };

  const handleTrainingInquiry = (inq: TrainingInquiry) => {
    addTrainingInquiry(inq);
    void logToGoogleSheet('training_inquiry', { ...inq });
    showToast(`Training inquiry saved (Ref: ${inq.reference})`);
  };

  const handlePlacementSubmit = (sub: PlacementSubmission) => {
    addPlacementSubmission(sub);
    void logToGoogleSheet('placement_submission', { ...sub });
    showToast(`Placement entry saved (Ref: ${sub.reference})`);
  };

  const handlePartnershipInquiry = (inq: PartnershipInquiry) => {
    addPartnershipInquiry(inq);
    void logToGoogleSheet('partnership_inquiry', { ...inq });
    showToast(`Partnership proposal logged (Ref: ${inq.reference})`);
  };

  return (
    <div className="min-h-screen bg-alabaster text-slate flex flex-col font-sans selection:bg-champagne-light selection:text-midnight">
      {/* Toast Notification Banner */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 right-6 z-50 bg-midnight text-white px-4 py-3 rounded-xl shadow-floating border border-midnight-soft flex items-center gap-2.5 text-xs font-semibold animate-bounce"
        >
          <Sparkles className="w-4 h-4 text-champagne shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Global Sticky Navigation */}
      <Navbar
        activePage={activePage}
        onNavigate={handleNavigate}
        onOpenDiagnostic={() => setIsDiagnosticOpen(true)}
        onOpenExpertModal={() => setIsExpertModalOpen(true)}
        onOpenDashboard={() => setIsDashboardOpen(true)}
        bookingCount={bookings.filter((b) => b.status === 'confirmed').length}
        currentUser={currentUser}
      />

      <main className="flex-1">
        <Suspense
          fallback={
            <div className="py-24 text-center text-xs font-semibold text-slate-muted">
              Loading CRK1...
            </div>
          }
        >
        {activePage === 'home' && (
          <>
            <Hero
              onFindExpert={() => setIsDiagnosticOpen(true)}
              onExploreHowItWorks={() => {
                const el = document.getElementById('marketplace');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              onOpenEducator={() => setIsExpertModalOpen(true)}
              onSelectSpecialistForBooking={handleSelectSpecialistForBooking}
              onBookChapter={(chapterName) => {
                setBookingPrefill({ chapter: chapterName });
                setBookingSpecialist(assignRescuerForChapter(chapterName || 'Partnership and LLP Accounts'));
              }}
            />

            <TrustStrip />

            <CourseExplorerSection
              onSelectQualification={openQualificationPage}
              onOpenLearningPlan={openLearningPlanPage}
              onRequestGuidance={() => openLearningPlanPage({ guidanceMode: true })}
            />

            <InstantMatch
              onFilterChange={(filters) => setMarketplaceFilters(filters)}
              onSelectSpecialist={handleSelectSpecialistForBooking}
              onOpenDiagnostic={() => setIsDiagnosticOpen(true)}
            />

            <Comparison />

            <Marketplace
              initialCertification={marketplaceFilters.certification}
              initialChapter={marketplaceFilters.chapter}
              initialLearningStyle={marketplaceFilters.learningStyle}
              savedSpecialistIds={savedIds}
              onToggleSaveSpecialist={handleToggleSaveSpecialist}
              onBookSpecialist={(spec, prefillChapter, prefillPackId) => {
                setBookingPrefill({ chapter: prefillChapter, packId: prefillPackId });
                setBookingSpecialist(spec);
              }}
              onOpenDiagnostic={() => setIsDiagnosticOpen(true)}
            />

            <EducatorSection
              onOpenApplication={(roleId) => {
                if (roleId) setPreselectedFacultyRoleId(roleId);
                setIsExpertModalOpen(true);
              }}
            />

            <Ecosystem onNavigate={(page) => handleNavigate(page)} />

            <FounderSection />

            <TrustAndSafety />

            <FAQ />
          </>
        )}

        {activePage === 'courses' && (
          <CourseExplorerSection
            onSelectQualification={openQualificationPage}
            onOpenLearningPlan={openLearningPlanPage}
            onRequestGuidance={() => openLearningPlanPage({ guidanceMode: true })}
          />
        )}

        {activePage === 'qualification' && (
          <QualificationDetailPage
            slug={activeQualSlug}
            initialSubjectId={qualSubjectPrefill}
            onBackToCourses={() => handleNavigate('courses')}
            onBookClass={(prefill) => openLearningPlanPage(prefill)}
          />
        )}

        {activePage === 'learning-plan' && (
          <section className="bg-alabaster min-h-[75vh]">
            <LearningPlanBuilder
              prefill={learningPlanPrefill}
              onBack={() => handleNavigate('courses')}
              onEnquirySaved={(ref) => showToast(`Learning Plan Enquiry saved (Ref: ${ref})`)}
            />
          </section>
        )}

        {(activePage === 'portal-login' || activePage === 'login') && (
          <PortalAuthPage
            onSuccessRedirect={(prof, courseId) => {
              if (courseId) {
                setActivePortalCourseId(courseId);
                setActivePage('portal-course');
                window.location.hash = `#/portal/course/${courseId}`;
              } else if (prof.role === 'admin') {
                handleNavigate('portal-admin');
              } else if (prof.role === 'teacher') {
                handleNavigate('teacher');
              } else {
                setPortalInitialTab('overview');
                handleNavigate('portal');
              }
            }}
          />
        )}

        {activePage === 'teacher' && (
          <TeacherPortalPage
            onRequireLogin={() => handleNavigate('login')}
            onBackHome={() => handleNavigate('home')}
          />
        )}

        {activePage === 'explore-courses' && (
          <ExploreCoursesPage
            onViewCourse={(courseId) => {
              setActivePortalCourseId(courseId);
              setActivePage('portal-course');
              window.location.hash = `#/portal/course/${courseId}`;
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onStartLearning={(courseId) => {
              setActivePortalCourseId(courseId);
              setActivePage('portal-learn');
              window.location.hash = `#/portal/learn/${courseId}`;
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onBuyNow={(course) => {
              if (course.courseId.startsWith('ca-foundation-')) {
                const chapterTitle = course.chapters[0]?.title || 'Partnership and LLP Accounts';
                setBookingPrefill({ chapter: chapterTitle });
                setBookingSpecialist(assignRescuerForChapter(chapterTitle));
                return;
              }
              if (!firebaseUser) {
                setPendingCourseRedirect(course.courseId);
                handleNavigate('portal-login');
                return;
              }
              setActivePortalCourseId(course.courseId);
              setActivePage('portal-course');
              window.location.hash = `#/portal/course/${course.courseId}`;
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {activePage === 'portal-course' && (
          <PortalCourseDetailPage
            courseId={activePortalCourseId}
            onBack={() => handleNavigate('explore-courses')}
            onRequireLogin={(courseId) => {
              setPendingCourseRedirect(courseId);
              handleNavigate('portal-login');
            }}
            onStartLearning={(courseId) => {
              setActivePortalCourseId(courseId);
              setActivePage('portal-learn');
              window.location.hash = `#/portal/learn/${courseId}`;
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onGoToPurchases={() => {
              setPortalInitialTab('purchases');
              handleNavigate('portal');
            }}
          />
        )}

        {activePage === 'portal-learn' && (
          <CourseLearningPage
            courseId={activePortalCourseId}
            onBackToPortal={() => handleNavigate('portal')}
          />
        )}

        {activePage === 'portal' && (
          <StudentPortalPage
            initialTab={portalInitialTab}
            onExploreCourses={() => handleNavigate('explore-courses')}
            onViewCourse={(courseId) => {
              setActivePortalCourseId(courseId);
              setActivePage('portal-course');
              window.location.hash = `#/portal/course/${courseId}`;
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onStartLearning={(courseId) => {
              setActivePortalCourseId(courseId);
              setActivePage('portal-learn');
              window.location.hash = `#/portal/learn/${courseId}`;
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenAdmin={() => handleNavigate('portal-admin')}
            onRequireLogin={() => handleNavigate('portal-login')}
            onBookChapter={(chapterName) => {
              setBookingPrefill({ chapter: chapterName });
              setBookingSpecialist(assignRescuerForChapter(chapterName || 'Partnership and LLP Accounts'));
            }}
            onOpenDiagnostic={() => setIsDiagnosticOpen(true)}
          />
        )}

        {activePage === 'portal-admin' && (
          <AdminPortalPage onBackToPortal={() => handleNavigate('portal')} />
        )}

        {activePage === 'students' && (
          <StudentsPage
            courses={studentCourses}
            onUpdateLecture={updateStudentLecture}
            onAddLecture={addStudentLecture}
            onAddCourse={addStudentCourse}
            bookings={bookings}
            onCancelBooking={handleCancelBooking}
            savedSpecialistIds={savedIds}
            masteryRecords={mastery}
            onUpdateMastery={handleMasteryUpdated}
            onBookSpecialist={(spec) => setBookingSpecialist(spec)}
            onNavigateMarketplace={() => handleNavigate('home', 'marketplace')}
            onNavigateTrainings={() => handleNavigate('trainings')}
          />
        )}

        {activePage === 'trainings' && (
          <TrainingsPage
            inquiries={trainingInquiries}
            onSubmitInquiry={handleTrainingInquiry}
            onNavigateHomeMarketplace={() => handleNavigate('home', 'marketplace')}
          />
        )}

        {activePage === 'placements' && (
          <PlacementsPage
            masteryRecords={mastery}
            submissions={placementSubmissions}
            onSubmitPlacement={handlePlacementSubmit}
            onNavigateToTrainings={() => handleNavigate('trainings')}
          />
        )}

        {activePage === 'partnerships' && (
          <PartnershipsPage
            inquiries={partnershipInquiries}
            onSubmitInquiry={handlePartnershipInquiry}
          />
        )}

        {(activePage === 'privacy-policy' || activePage === 'terms' || activePage === 'refund-policy') && (
          <PolicyPage
            type={activePage}
            onBackHome={() => handleNavigate('home')}
            onNavigatePolicy={(page) => handleNavigate(page)}
          />
        )}

        {activePage === 'apply-to-teach' && (
          <ApplyToTeachPage onBackHome={() => handleNavigate('home')} />
        )}
        </Suspense>
      </main>

      {/* Persistent Floating WhatsApp Button (Visible on Mobile & Desktop, bottom-left so it never covers booking buttons) */}
      <a
        href={`https://wa.me/917889100266?text=${encodeURIComponent("Hello CRK1 Team, I'm contacting you from CRK1.com. I'd like help with:\nCourse:\nChapter:")}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-5 left-5 z-40 inline-flex items-center gap-2 px-4 py-3 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-floating border border-emerald-500 transition-transform hover:scale-105"
      >
        <MessageCircle className="w-4 h-4 shrink-0" />
        <span className="hidden sm:inline">WhatsApp Us</span>
      </a>

      {/* Footer Experience */}
      <Footer
        onNavigate={handleNavigate}
        onOpenExpertModal={() => setIsExpertModalOpen(true)}
        onOpenDashboard={() => setIsDashboardOpen(true)}
        onSelectCertification={(cert) => {
          setMarketplaceFilters({ certification: cert });
        }}
      />

      {/* Modals & Drawers */}
      <BookingDrawer
        specialist={bookingSpecialist}
        initialChapter={bookingPrefill.chapter}
        initialPackId={bookingPrefill.packId}
        isOpen={Boolean(bookingSpecialist)}
        onClose={() => {
          setBookingSpecialist(null);
          setBookingPrefill({});
        }}
        onBookingConfirmed={handleBookingConfirmed}
        onOpenDashboard={() => {
          setBookingSpecialist(null);
          setBookingPrefill({});
          setIsDashboardOpen(true);
        }}
        onNavigatePolicy={(page) => handleNavigate(page)}
      />

      <DiagnosticPopupModal
        isOpen={isDiagnosticOpen}
        onClose={() => setIsDiagnosticOpen(false)}
        onBookChapter={(chapterName) => {
          setBookingPrefill({ chapter: chapterName });
          setBookingSpecialist(assignRescuerForChapter(chapterName));
        }}
      />

      <EducatorApplicationModal
        isOpen={isExpertModalOpen}
        initialFacultyRoleId={preselectedFacultyRoleId}
        onClose={() => setIsExpertModalOpen(false)}
        onSubmitApplication={handleExpertApplicationSubmitted}
      />

      <StudentDashboardModal
        isOpen={isDashboardOpen}
        onClose={() => setIsDashboardOpen(false)}
        bookings={bookings}
        onCancelBooking={handleCancelBooking}
        savedSpecialistIds={savedIds}
        masteryRecords={mastery}
        onUpdateMastery={handleMasteryUpdated}
        onBookSpecialist={(spec) => {
          setIsDashboardOpen(false);
          setBookingSpecialist(spec);
        }}
        onOpenFullStudentsPortal={() => handleNavigate('students')}
      />
    </div>
  );
}

export default App;
