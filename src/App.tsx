import React, { useState } from 'react';
import { 
  Navbar 
} from './components/layout/Navbar';
import { 
  Hero 
} from './components/sections/Hero';
import { 
  TrustStrip 
} from './components/sections/TrustStrip';
import { 
  InstantMatch 
} from './components/sections/InstantMatch';
import { 
  Comparison 
} from './components/sections/Comparison';
import { 
  Marketplace 
} from './components/sections/Marketplace';
import { 
  EducatorSection 
} from './components/educator/EducatorSection';
import { 
  Ecosystem 
} from './components/sections/Ecosystem';
import { 
  FounderSection 
} from './components/sections/FounderSection';
import { 
  TrustAndSafety 
} from './components/sections/TrustAndSafety';
import { 
  FAQ 
} from './components/sections/FAQ';
import { 
  Footer 
} from './components/layout/Footer';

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
  usePersistentDiagnostic 
} from './hooks/usePersistentState';
import { SPECIALISTS_DATA } from './data/specialists';
import { CertificationId, Specialist, Booking, EducatorApplication, DiagnosticResult, MasteryStatus } from './types';
import { CheckCircle2, Bookmark, Calendar, Sparkles } from 'lucide-react';

export function App() {
  // Persistent stores
  const { bookings, addBooking, cancelBooking } = usePersistentBookings();
  const { mastery, updateMasteryStatus } = usePersistentMastery();
  const { savedIds, toggleSave } = usePersistentSavedSpecialists();
  const { applications, addApplication } = usePersistentEducatorApplications();
  const { lastResult, setLastResult } = usePersistentDiagnostic();

  // Active UI modal & drawer state
  const [bookingSpecialist, setBookingSpecialist] = useState<Specialist | null>(null);
  const [isDiagnosticOpen, setIsDiagnosticOpen] = useState(false);
  const [isEducatorModalOpen, setIsEducatorModalOpen] = useState(false);
  const [isDashboardOpen, setIsDashboardOpen] = useState(false);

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

  const handleSelectSpecialistForBooking = (specialistId: string) => {
    const spec = SPECIALISTS_DATA.find((s) => s.id === specialistId);
    if (spec) {
      setBookingSpecialist(spec);
    }
  };

  const handleBookingConfirmed = (booking: Booking) => {
    addBooking(booking);
    showToast(`Session with ${booking.specialistName} successfully scheduled! (Ref: ${booking.reference})`);
  };

  const handleCancelBooking = (bookingId: string) => {
    cancelBooking(bookingId);
    showToast('Demo booking cancelled.');
  };

  const handleToggleSaveSpecialist = (id: string) => {
    const isCurrentlySaved = savedIds.includes(id);
    toggleSave(id);
    const spec = SPECIALISTS_DATA.find((s) => s.id === id);
    const name = spec ? spec.name : 'Specialist';
    showToast(isCurrentlySaved ? `${name} removed from saved` : `${name} saved to your dashboard`);
  };

  const handleEducatorApplicationSubmitted = (app: EducatorApplication) => {
    addApplication(app);
    showToast(`Educator Application submitted (Ref: ${app.reference})! Pending verification.`);
  };

  const handleMasteryUpdated = (chapterId: string, status: MasteryStatus, confidence: number) => {
    updateMasteryStatus(chapterId, status, confidence);
    showToast(`Mastery confidence updated to ${confidence}%`);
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
        onOpenDiagnostic={() => setIsDiagnosticOpen(true)}
        onOpenEducator={() => setIsEducatorModalOpen(true)}
        onOpenDashboard={() => setIsDashboardOpen(true)}
        bookingCount={bookings.filter((b) => b.status === 'confirmed').length}
      />

      <main className="flex-1">
        {/* Editorial Split Hero */}
        <Hero
          onFindExpert={() => {
            const el = document.getElementById('instant-match');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}
          onExploreHowItWorks={() => {
            const el = document.getElementById('how-it-works');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}
          onOpenEducator={() => setIsEducatorModalOpen(true)}
          onSelectSpecialistForBooking={handleSelectSpecialistForBooking}
        />

        {/* Typographic Social Proof / Certifications Strip */}
        <TrustStrip />

        {/* Instant Concept Match Engine */}
        <InstantMatch
          onFilterChange={(filters) => setMarketplaceFilters(filters)}
          onOpenDiagnostic={() => setIsDiagnosticOpen(true)}
          onSelectSpecialist={handleSelectSpecialistForBooking}
        />

        {/* Problem vs. The New Way Comparison */}
        <Comparison />

        {/* The Hero Product: Specialist Marketplace */}
        <Marketplace
          initialCertification={marketplaceFilters.certification}
          initialChapter={marketplaceFilters.chapter}
          initialLearningStyle={marketplaceFilters.learningStyle}
          savedSpecialistIds={savedIds}
          onToggleSaveSpecialist={handleToggleSaveSpecialist}
          onBookSpecialist={(spec) => setBookingSpecialist(spec)}
        />

        {/* Supply-Side Educator Experience */}
        <EducatorSection
          onOpenApplication={() => setIsEducatorModalOpen(true)}
        />

        {/* Ecosystem & Strategic 3-Stage Roadmap */}
        <Ecosystem />

        {/* Academic Authority & Founder Trust */}
        <FounderSection />

        {/* Credibility, Trust & Safety */}
        <TrustAndSafety />

        {/* FAQ Accordions */}
        <FAQ />
      </main>

      {/* Footer Experience */}
      <Footer
        onOpenDiagnostic={() => setIsDiagnosticOpen(true)}
        onOpenEducator={() => setIsEducatorModalOpen(true)}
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
        isOpen={isEducatorModalOpen}
        onClose={() => setIsEducatorModalOpen(false)}
        onSubmitApplication={handleEducatorApplicationSubmitted}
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
      />

    </div>
  );
}

export default App;
