import React, { useState, useEffect } from 'react';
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

// Dedicated Pages
import { StudentsPage } from './components/pages/StudentsPage';
import { TrainingsPage } from './components/pages/TrainingsPage';
import { PlacementsPage } from './components/pages/PlacementsPage';
import { PartnershipsPage } from './components/pages/PartnershipsPage';
import { LoginPage } from './components/pages/LoginPage';

// Modals and Drawers
import { BookingDrawer } from './components/booking/BookingDrawer';
import { DiagnosticModal } from './components/diagnostic/DiagnosticModal';
import { EducatorApplicationModal } from './components/educator/EducatorApplicationModal';
import { StudentDashboardModal } from './components/dashboard/StudentDashboardModal';

// Hooks & Data
import {
  usePersistentBookings,
  usePersistentMastery,
  usePersistentSavedSpecialists,
  usePersistentEducatorApplications,
  usePersistentDiagnostic,
  usePersistentTrainingInquiries,
  usePersistentPlacementSubmissions,
  usePersistentPartnershipInquiries,
  usePersistentStudentCourses
} from './hooks/usePersistentState';
import { SPECIALISTS_DATA } from './data/specialists';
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
import { Sparkles } from 'lucide-react';

function resolveRouteFromHash(): PageRoute {
  const hash = window.location.hash.replace(/^#\/?/, '').toLowerCase();
  if (hash.startsWith('students')) return 'students';
  if (hash.startsWith('trainings')) return 'trainings';
  if (hash.startsWith('placements')) return 'placements';
  if (hash.startsWith('partnerships')) return 'partnerships';
  if (hash.startsWith('login')) return 'login';
  return 'home';
}

export function App() {
  const [activePage, setActivePage] = useState<PageRoute>(() => resolveRouteFromHash());

  // Persistent stores
  const { bookings, addBooking, cancelBooking } = usePersistentBookings();
  const { mastery, updateMasteryStatus } = usePersistentMastery();
  const { savedIds, toggleSave } = usePersistentSavedSpecialists();
  const { addApplication } = usePersistentEducatorApplications();
  const { lastResult, setLastResult } = usePersistentDiagnostic();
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
  const [isDiagnosticOpen, setIsDiagnosticOpen] = useState(false);
  const [isExpertModalOpen, setIsExpertModalOpen] = useState(false);
  const [isDashboardOpen, setIsDashboardOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState<AuthUser | null>(() => {
    try {
      const raw = localStorage.getItem('crk1_auth_user');
      return raw ? (JSON.parse(raw) as AuthUser) : null;
    } catch {
      return null;
    }
  });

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
      setActivePage(resolveRouteFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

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
    showToast('Demo booking cancelled.');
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
    showToast(`Expert Application submitted (Ref: ${app.reference})! Pending verification.`);
  };

  const handleMasteryUpdated = (chapterId: string, status: MasteryStatus, confidence: number) => {
    updateMasteryStatus(chapterId, status, confidence);
    showToast(`Mastery confidence updated to ${confidence}%`);
  };

  const handleTrainingInquiry = (inq: TrainingInquiry) => {
    addTrainingInquiry(inq);
    showToast(`Training inquiry saved (Ref: ${inq.reference})`);
  };

  const handlePlacementSubmit = (sub: PlacementSubmission) => {
    addPlacementSubmission(sub);
    showToast(`Placement entry saved (Ref: ${sub.reference})`);
  };

  const handlePartnershipInquiry = (inq: PartnershipInquiry) => {
    addPartnershipInquiry(inq);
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
        {activePage === 'home' && (
          <>
            <Hero
              onFindExpert={() => {
                const el = document.getElementById('instant-match');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              onExploreHowItWorks={() => {
                const el = document.getElementById('how-it-works');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              onOpenEducator={() => setIsExpertModalOpen(true)}
              onSelectSpecialistForBooking={handleSelectSpecialistForBooking}
            />

            <TrustStrip />

            <InstantMatch
              onFilterChange={(filters) => setMarketplaceFilters(filters)}
              onOpenDiagnostic={() => setIsDiagnosticOpen(true)}
              onSelectSpecialist={handleSelectSpecialistForBooking}
            />

            <Comparison />

            <Marketplace
              initialCertification={marketplaceFilters.certification}
              initialChapter={marketplaceFilters.chapter}
              initialLearningStyle={marketplaceFilters.learningStyle}
              savedSpecialistIds={savedIds}
              onToggleSaveSpecialist={handleToggleSaveSpecialist}
              onBookSpecialist={(spec) => setBookingSpecialist(spec)}
            />

            <EducatorSection onOpenApplication={() => setIsExpertModalOpen(true)} />

            <Ecosystem onNavigate={(page) => handleNavigate(page)} />

            <FounderSection />

            <TrustAndSafety />

            <FAQ />
          </>
        )}

        {activePage === 'login' && (
          <LoginPage
            currentUser={currentUser}
            onLoginSuccess={handleLoginSuccess}
            onLogout={handleLogout}
            onNavigate={handleNavigate}
            onOpenExpertModal={() => setIsExpertModalOpen(true)}
            onOpenDashboard={() => setIsDashboardOpen(true)}
          />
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
            onOpenDiagnostic={() => setIsDiagnosticOpen(true)}
            onNavigateMarketplace={() => handleNavigate('home', 'marketplace')}
            onNavigateTrainings={() => handleNavigate('trainings')}
          />
        )}

        {activePage === 'trainings' && (
          <TrainingsPage
            inquiries={trainingInquiries}
            onSubmitInquiry={handleTrainingInquiry}
            onOpenDiagnostic={() => setIsDiagnosticOpen(true)}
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
      </main>

      {/* Footer Experience */}
      <Footer
        onNavigate={handleNavigate}
        onOpenDiagnostic={() => setIsDiagnosticOpen(true)}
        onOpenExpertModal={() => setIsExpertModalOpen(true)}
        onOpenDashboard={() => setIsDashboardOpen(true)}
        onSelectCertification={(cert) => {
          setMarketplaceFilters({ certification: cert });
        }}
      />

      {/* Modals & Drawers */}
      <BookingDrawer
        specialist={bookingSpecialist}
        isOpen={Boolean(bookingSpecialist)}
        onClose={() => setBookingSpecialist(null)}
        onBookingConfirmed={handleBookingConfirmed}
        onOpenDashboard={() => {
          setBookingSpecialist(null);
          setIsDashboardOpen(true);
        }}
      />

      <DiagnosticModal
        isOpen={isDiagnosticOpen}
        onClose={() => setIsDiagnosticOpen(false)}
        onBookSpecialist={(spec) => {
          setIsDiagnosticOpen(false);
          setBookingSpecialist(spec);
        }}
        savedResult={lastResult}
        onSaveResult={(res) => setLastResult(res)}
      />

      <EducatorApplicationModal
        isOpen={isExpertModalOpen}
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
