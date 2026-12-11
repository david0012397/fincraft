import React, { useState, useEffect } from 'react';
import { 
  X, 
  ArrowLeft, 
  ArrowRight, 
  Check, 
  Briefcase, 
  Layers, 
  Target, 
  Eye, 
  Calendar, 
  Clock, 
  ShieldCheck, 
  Sparkles,
  BookOpen,
  Info,
  CheckCircle2
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { Specialist, LearningStyleId, Booking } from '../../types';
import { LEARNING_STYLES } from '../../data/learningStyles';
import { useCurrency } from '../../contexts/CurrencyContext';

interface BookingDrawerProps {
  specialist: Specialist | null;
  isOpen: boolean;
  onClose: () => void;
  onBookingConfirmed: (booking: Booking) => void;
  onOpenDashboard: () => void;
}

export const BookingDrawer: React.FC<BookingDrawerProps> = ({
  specialist,
  isOpen,
  onClose,
  onBookingConfirmed,
  onOpenDashboard
}) => {
  const [currentStep, setCurrentStep] = useState<1 | 2 | 3 | 4>(1);
  const [selectedStyle, setSelectedStyle] = useState<LearningStyleId>('real-world');
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string>('');
  const [studentNote, setStudentNote] = useState<string>('');
  const [confirmedBooking, setConfirmedBooking] = useState<Booking | null>(null);
  const { formatFromInr } = useCurrency();

  // Initialize slots when specialist is loaded
  useEffect(() => {
    if (specialist && specialist.availableSlots.length > 0) {
      setSelectedDate(specialist.availableSlots[0].date);
      if (specialist.availableSlots[0].slots.length > 0) {
        setSelectedTimeSlot(specialist.availableSlots[0].slots[0]);
      }
    }
    // Reset step
    setCurrentStep(1);
    setConfirmedBooking(null);
  }, [specialist, isOpen]);

  // Escape key handling
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || !specialist) return null;

  const currentSlotGroup = specialist.availableSlots.find((g) => g.date === selectedDate);

  const handleConfirmBooking = () => {
    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const newRef = `FC-2026-${randomSuffix}`;

    const newBooking: Booking = {
      id: `booking-${Date.now()}`,
      reference: newRef,
      specialistId: specialist.id,
      specialistName: specialist.name,
      specialistTitle: specialist.title,
      specialistCredentials: specialist.credentials,
      chapter: specialist.signatureChapter,
      certification: specialist.certifications[0],
      learningStyle: selectedStyle,
      date: selectedDate,
      timeSlot: selectedTimeSlot,
      timezone: 'Asia/Kolkata (IST)',
      durationMinutes: 60,
      feeAmount: specialist.feePerSession,
      status: 'confirmed',
      createdAt: new Date().toISOString(),
      studentNote: studentNote.trim() || undefined,
      meetingLinkPlaceholder: `https://meet.crk1.example/${newRef.toLowerCase()}`,
      isDemo: true
    };

    setConfirmedBooking(newBooking);
    onBookingConfirmed(newBooking);
    setCurrentStep(4);

    // Confetti celebration
    try {
      confetti({
        particleCount: 75,
        spread: 60,
        origin: { y: 0.6 }
      });
    } catch (e) {
      // safe fallback
    }
  };

  const getStyleData = (styleId: LearningStyleId) => {
    return LEARNING_STYLES.find((s) => s.id === styleId) || LEARNING_STYLES[0];
  };

  const activeStyle = getStyleData(selectedStyle);

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-midnight/40 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-0 md:pl-10">
        <div className="w-screen max-w-xl bg-white shadow-drawer flex flex-col justify-between">
          
          {/* Drawer Header */}
          <div className="p-6 border-b border-divider bg-alabaster flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-muted">
                  Smart Booking Experience
                </span>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-light text-[10px] font-bold text-emerald-800">
                  <ShieldCheck className="w-3 h-3 text-emerald" />
                  <span>Demo Flow</span>
                </span>
              </div>
              <h2 className="text-lg font-bold text-midnight mt-0.5">
                {currentStep === 4 ? 'Session Confirmed' : `Book with ${specialist.name}`}
              </h2>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="p-2 text-slate-muted hover:text-midnight rounded-lg hover:bg-slate-200 transition-colors"
              aria-label="Close booking drawer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Stepper Indicator */}
          {currentStep < 4 && (
            <div className="px-6 py-3 bg-white border-b border-divider">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-muted">
                <span className={currentStep === 1 ? 'text-midnight font-bold' : ''}>
                  01. Learning Style
                </span>
                <span>&bull;</span>
                <span className={currentStep === 2 ? 'text-midnight font-bold' : ''}>
                  02. Date & Time
                </span>
                <span>&bull;</span>
                <span className={currentStep === 3 ? 'text-midnight font-bold' : ''}>
                  03. Session Plan
                </span>
              </div>
              {/* Progress bar */}
              <div className="w-full bg-slate-100 h-1.5 rounded-full mt-2 overflow-hidden">
                <div 
                  className="bg-midnight h-full transition-all duration-300"
                  style={{ width: `${(currentStep / 3) * 100}%` }}
                />
              </div>
            </div>
          )}

          {/* Body Content */}
          <div className="p-6 overflow-y-auto flex-1 space-y-6">
            
            {/* STEP 1: Select Your Learning Style */}
            {currentStep === 1 && (
              <div className="space-y-4">
                <div>
                  <h3 className="text-xl font-bold text-midnight tracking-tight">
                    How Do You Learn Best?
                  </h3>
                  <p className="text-xs text-slate-muted mt-1">
                    Your specialist will adapt their pedagogy to your preferred cognitive approach.
                  </p>
                </div>

                <div className="space-y-3">
                  {/* Real-World Learner */}
                  <label
                    onClick={() => setSelectedStyle('real-world')}
                    className={`block p-4 rounded-xl border cursor-pointer transition-all ${
                      selectedStyle === 'real-world'
                        ? 'border-midnight bg-champagne-light/30 shadow-subtle'
                        : 'border-divider bg-white hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-start gap-3.5">
                      <div className={`p-2.5 rounded-lg shrink-0 ${selectedStyle === 'real-world' ? 'bg-midnight text-champagne' : 'bg-slate-100 text-slate'}`}>
                        <Briefcase className="w-5 h-5" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-sm text-midnight">Real-World Learner</span>
                          {selectedStyle === 'real-world' && (
                            <Check className="w-4 h-4 text-emerald" />
                          )}
                        </div>
                        <p className="text-xs text-slate-muted mt-1 leading-relaxed">
                          "I understand concepts better through practical business examples and real financial scenarios."
                        </p>
                      </div>
                    </div>
                  </label>

                  {/* Fundamentals First */}
                  <label
                    onClick={() => setSelectedStyle('fundamentals')}
                    className={`block p-4 rounded-xl border cursor-pointer transition-all ${
                      selectedStyle === 'fundamentals'
                        ? 'border-midnight bg-champagne-light/30 shadow-subtle'
                        : 'border-divider bg-white hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-start gap-3.5">
                      <div className={`p-2.5 rounded-lg shrink-0 ${selectedStyle === 'fundamentals' ? 'bg-midnight text-champagne' : 'bg-slate-100 text-slate'}`}>
                        <Layers className="w-5 h-5" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-sm text-midnight">Fundamentals First</span>
                          {selectedStyle === 'fundamentals' && (
                            <Check className="w-4 h-4 text-emerald" />
                          )}
                        </div>
                        <p className="text-xs text-slate-muted mt-1 leading-relaxed">
                          "I prefer slow, structured explanations that build understanding from the foundational definitions."
                        </p>
                      </div>
                    </div>
                  </label>

                  {/* Exam-Focused Learner */}
                  <label
                    onClick={() => setSelectedStyle('exam-focused')}
                    className={`block p-4 rounded-xl border cursor-pointer transition-all ${
                      selectedStyle === 'exam-focused'
                        ? 'border-midnight bg-champagne-light/30 shadow-subtle'
                        : 'border-divider bg-white hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-start gap-3.5">
                      <div className={`p-2.5 rounded-lg shrink-0 ${selectedStyle === 'exam-focused' ? 'bg-midnight text-champagne' : 'bg-slate-100 text-slate'}`}>
                        <Target className="w-5 h-5" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-sm text-midnight">Exam-Focused Learner</span>
                          {selectedStyle === 'exam-focused' && (
                            <Check className="w-4 h-4 text-emerald" />
                          )}
                        </div>
                        <p className="text-xs text-slate-muted mt-1 leading-relaxed">
                          "I understand the fundamentals and want to focus on exam simulations, time management, and problem solving."
                        </p>
                      </div>
                    </div>
                  </label>

                  {/* Visual & Intuitive */}
                  <label
                    onClick={() => setSelectedStyle('visual')}
                    className={`block p-4 rounded-xl border cursor-pointer transition-all ${
                      selectedStyle === 'visual'
                        ? 'border-midnight bg-champagne-light/30 shadow-subtle'
                        : 'border-divider bg-white hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-start gap-3.5">
                      <div className={`p-2.5 rounded-lg shrink-0 ${selectedStyle === 'visual' ? 'bg-midnight text-champagne' : 'bg-slate-100 text-slate'}`}>
                        <Eye className="w-5 h-5" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-sm text-midnight">Visual & Intuitive</span>
                          {selectedStyle === 'visual' && (
                            <Check className="w-4 h-4 text-emerald" />
                          )}
                        </div>
                        <p className="text-xs text-slate-muted mt-1 leading-relaxed">
                          "I need visual mental models, flowcharts, and color-coded transaction mechanics to retain complex rules."
                        </p>
                      </div>
                    </div>
                  </label>
                </div>
              </div>
            )}

            {/* STEP 2: Select Date & Time Slot */}
            {currentStep === 2 && (
              <div className="space-y-5">
                <div>
                  <h3 className="text-xl font-bold text-midnight tracking-tight">
                    Select Your Session Schedule
                  </h3>
                  <p className="text-xs text-slate-muted mt-1">
                    All times displayed in <strong className="text-midnight">Asia/Kolkata (IST)</strong>. Accommodates international candidates upon reservation.
                  </p>
                </div>

                {/* Specialist and Chapter Mini Banner */}
                <div className="p-3.5 rounded-xl bg-alabaster border border-divider flex items-center justify-between text-xs">
                  <div>
                    <div className="text-slate-muted">Focus Chapter</div>
                    <div className="font-bold text-midnight">{specialist.signatureChapter}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-slate-muted">Duration & Rate</div>
                    <div className="font-bold text-midnight">60 min &bull; Contact for details</div>
                  </div>
                </div>

                {/* Date Selection */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-muted mb-2">
                    Available Dates
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {specialist.availableSlots.map((g) => (
                      <button
                        key={g.date}
                        type="button"
                        onClick={() => {
                          setSelectedDate(g.date);
                          if (g.slots.length > 0) setSelectedTimeSlot(g.slots[0]);
                        }}
                        className={`p-3 rounded-xl border text-center transition-all ${
                          selectedDate === g.date
                            ? 'bg-midnight text-white border-midnight shadow-subtle'
                            : 'bg-white text-slate border-divider hover:border-slate-300'
                        }`}
                      >
                        <div className="text-[10px] text-slate-light font-medium">{g.dayLabel}</div>
                        <div className="text-xs font-bold mt-0.5">{g.date}</div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Slot Selection */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-muted mb-2">
                    Available Time Slots (IST)
                  </label>
                  {currentSlotGroup && currentSlotGroup.slots.length > 0 ? (
                    <div className="grid grid-cols-2 gap-2">
                      {currentSlotGroup.slots.map((slot) => (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setSelectedTimeSlot(slot)}
                          className={`p-3 rounded-xl border text-center font-bold text-xs transition-all ${
                            selectedTimeSlot === slot
                              ? 'bg-champagne-light text-midnight border-champagne-border shadow-subtle'
                              : 'bg-white text-slate border-divider hover:border-slate-300'
                          }`}
                        >
                          <div className="flex items-center justify-center gap-1.5">
                            <Clock className="w-3.5 h-3.5 text-champagne-dark" />
                            <span>{slot}</span>
                          </div>
                        </button>
                      ))}
                    </div>
                  ) : (
                    <p className="text-xs text-slate-muted">No open slots on this date.</p>
                  )}
                </div>

                {/* Optional Note */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-muted mb-1.5">
                    What specific question or simulation would you like to solve? (Optional)
                  </label>
                  <textarea
                    rows={2}
                    value={studentNote}
                    onChange={(e) => setStudentNote(e.target.value)}
                    placeholder="e.g., I keep messing up operating vs financing classification for leases, or need help on a tricky 10-K MCQ."
                    className="w-full bg-alabaster border border-divider rounded-xl p-3 text-xs text-midnight focus:bg-white focus:border-midnight focus:outline-none"
                  />
                </div>
              </div>
            )}

            {/* STEP 3: Personalized Session Plan Preview */}
            {currentStep === 3 && (
              <div className="space-y-5">
                <div>
                  <h3 className="text-xl font-bold text-midnight tracking-tight">
                    Your Personalized Session Plan
                  </h3>
                  <p className="text-xs text-slate-muted mt-1">
                    Review your tailored session blueprint before completing the reservation.
                  </p>
                </div>

                {/* Dynamic Adaptation Card */}
                <div className="p-4 rounded-xl bg-champagne-light/50 border border-champagne-border">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-champagne-dark mb-1 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-champagne-dark" />
                    <span>Specialist Adaptation Strategy</span>
                  </div>
                  <div className="text-sm font-bold text-midnight mb-2">
                    {specialist.signatureChapter} &times; {activeStyle.title}
                  </div>
                  <p className="text-xs text-slate leading-relaxed">
                    {activeStyle.sessionBenefit}
                  </p>
                </div>

                {/* Session Breakdown Details */}
                <div className="bg-white rounded-xl border border-divider p-4 space-y-3 text-xs">
                  <div className="flex justify-between pb-2 border-b border-divider">
                    <span className="text-slate-muted">Target Qualification:</span>
                    <strong className="text-midnight">{specialist.certifications[0]}</strong>
                  </div>
                  <div className="flex justify-between pb-2 border-b border-divider">
                    <span className="text-slate-muted">Selected Specialist:</span>
                    <strong className="text-midnight">{specialist.name} ({specialist.credentials.join(', ')})</strong>
                  </div>
                  <div className="flex justify-between pb-2 border-b border-divider">
                    <span className="text-slate-muted">Specific Chapter:</span>
                    <strong className="text-midnight">{specialist.signatureChapter}</strong>
                  </div>
                  <div className="flex justify-between pb-2 border-b border-divider">
                    <span className="text-slate-muted">Learning Style:</span>
                    <strong className="text-midnight">{activeStyle.title}</strong>
                  </div>
                  <div className="flex justify-between pb-2 border-b border-divider">
                    <span className="text-slate-muted">Scheduled Slot:</span>
                    <strong className="text-midnight">{selectedDate} at {selectedTimeSlot} (IST)</strong>
                  </div>
                  <div className="flex justify-between pb-2 border-b border-divider">
                    <span className="text-slate-muted">Duration:</span>
                    <strong className="text-midnight">60 Minutes Live 1-on-1</strong>
                  </div>
                  <div className="flex justify-between pt-1 text-sm">
                    <span className="text-slate font-semibold">Total Session Investment:</span>
                    <a
                      href="https://wa.me/919811400000?text=Hello%20CRK1%2C%20please%20share%20session%20pricing%20details."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-champagne-dark hover:text-midnight text-sm font-bold underline"
                    >
                      Contact for details
                    </a>
                  </div>
                </div>

                {studentNote && (
                  <div className="p-3 bg-alabaster rounded-xl border border-divider text-xs">
                    <span className="font-bold text-slate-muted block mb-0.5">Your Question Note:</span>
                    <p className="text-slate italic">"{studentNote}"</p>
                  </div>
                )}

                {/* Honest Prototype Limitation Notice */}
                <div className="p-3.5 rounded-xl bg-slate-50 border border-divider flex items-start gap-2.5 text-xs text-slate-muted">
                  <Info className="w-4 h-4 text-champagne-dark shrink-0 mt-0.5" />
                  <div>
                    This is an interactive demonstration booking. No actual payment is collected and no calendar event is broadcast to external servers. Your booking will be saved locally in your browser session.
                  </div>
                </div>
              </div>
            )}

            {/* STEP 4: Booking Confirmation Screen */}
            {currentStep === 4 && confirmedBooking && (
              <div className="space-y-6 text-center py-4">
                <div className="w-16 h-16 bg-emerald-light border-2 border-emerald rounded-full flex items-center justify-center mx-auto text-emerald">
                  <CheckCircle2 className="w-8 h-8" />
                </div>

                <div>
                  <span className="inline-block px-3 py-1 bg-champagne-light border border-champagne-border rounded-full text-xs font-bold text-midnight uppercase tracking-wider mb-2">
                    Booking Confirmed (Demo)
                  </span>
                  <h3 className="text-2xl font-bold text-midnight tracking-tight">
                    Your Concept Breakthrough Is Scheduled!
                  </h3>
                  <p className="text-xs text-slate-muted mt-1">
                    Booking Reference:{' '}
                    <strong className="text-midnight font-mono text-sm">
                      {confirmedBooking.reference}
                    </strong>
                  </p>
                </div>

                {/* Full Session Summary Box */}
                <div className="bg-alabaster p-5 rounded-2xl border border-divider text-left space-y-2.5 text-xs">
                  <div className="flex justify-between border-b border-divider pb-2">
                    <span className="text-slate-muted">Specialist:</span>
                    <span className="font-bold text-midnight">{confirmedBooking.specialistName}</span>
                  </div>
                  <div className="flex justify-between border-b border-divider pb-2">
                    <span className="text-slate-muted">Chapter:</span>
                    <span className="font-bold text-midnight">{confirmedBooking.chapter}</span>
                  </div>
                  <div className="flex justify-between border-b border-divider pb-2">
                    <span className="text-slate-muted">Exam Framework:</span>
                    <span className="font-bold text-midnight">{confirmedBooking.certification}</span>
                  </div>
                  <div className="flex justify-between border-b border-divider pb-2">
                    <span className="text-slate-muted">Date & Time:</span>
                    <span className="font-bold text-midnight">{confirmedBooking.date} &bull; {confirmedBooking.timeSlot} (IST)</span>
                  </div>
                  <div className="flex justify-between border-b border-divider pb-2">
                    <span className="text-slate-muted">Learning Style:</span>
                    <span className="font-bold text-midnight capitalize">{confirmedBooking.learningStyle.replace('-', ' ')}</span>
                  </div>
                  <div className="flex justify-between pt-1">
                    <span className="text-slate-muted">Session Status:</span>
                    <span className="font-bold text-emerald">Confirmed (Demo Active)</span>
                  </div>
                </div>

                <div className="p-3 bg-white border border-divider rounded-xl text-xs text-slate-muted">
                  Virtual session room:{' '}
                  <span className="font-mono text-midnight underline">
                    {confirmedBooking.meetingLinkPlaceholder}
                  </span>
                </div>

                <div className="flex flex-col gap-2.5 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenDashboard();
                    }}
                    className="w-full py-3 text-xs font-bold text-white bg-midnight hover:bg-midnight-soft rounded-xl transition-all shadow-subtle flex items-center justify-center gap-2"
                  >
                    <span>View in My Bookings & Dashboard</span>
                    <ArrowRight className="w-4 h-4 text-champagne" />
                  </button>

                  <button
                    type="button"
                    onClick={onClose}
                    className="w-full py-2.5 text-xs font-semibold text-slate-muted hover:text-midnight transition-colors"
                  >
                    Return to CRK1
                  </button>
                </div>
              </div>
            )}

          </div>

          {/* Drawer Footer Controls (Steps 1 to 3) */}
          {currentStep < 4 && (
            <div className="p-5 border-t border-divider bg-alabaster flex items-center justify-between">
              {currentStep > 1 ? (
                <button
                  type="button"
                  onClick={() => setCurrentStep((prev) => (prev - 1) as any)}
                  className="px-4 py-2 text-xs font-semibold text-slate-muted hover:text-midnight transition-colors flex items-center gap-1.5"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Back</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 text-xs font-semibold text-slate-muted hover:text-midnight transition-colors"
                >
                  Cancel
                </button>
              )}

              {currentStep < 3 ? (
                <button
                  type="button"
                  onClick={() => setCurrentStep((prev) => (prev + 1) as any)}
                  className="px-6 py-2.5 text-xs font-bold text-white bg-midnight hover:bg-midnight-soft active:scale-[0.99] rounded-xl transition-all shadow-subtle flex items-center gap-2"
                >
                  <span>Continue</span>
                  <ArrowRight className="w-4 h-4 text-champagne" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleConfirmBooking}
                  className="px-7 py-2.5 text-xs font-bold text-white bg-midnight hover:bg-midnight-soft active:scale-[0.99] rounded-xl transition-all shadow-elevated flex items-center gap-2"
                >
                  <Sparkles className="w-4 h-4 text-champagne" />
                  <span>Confirm Demo Booking</span>
                </button>
              )}
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
