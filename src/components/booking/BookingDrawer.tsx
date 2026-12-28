import React, { useState, useEffect, useMemo } from 'react';
import {
  X,
  ArrowLeft,
  ArrowRight,
  Clock,
  ShieldCheck,
  BookOpen,
  CheckCircle2,
  MessageCircle,
  UserCheck
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { Specialist, Booking, PageRoute } from '../../types';
import { useCurrency } from '../../contexts/CurrencyContext';
import {
  CA_FOUNDATION_CHAPTERS,
  RESCUE_PACKS,
  assignRescuerForChapter,
  getUpcomingBookingSlots
} from '../../data/specialists';

interface BookingDrawerProps {
  specialist: Specialist | null;
  initialChapter?: string;
  initialPackId?: string;
  isOpen: boolean;
  onClose: () => void;
  onBookingConfirmed: (booking: Booking) => void;
  onOpenDashboard: () => void;
  onNavigatePolicy?: (page: PageRoute) => void;
}

const WHATSAPP_NUMBER = '917889100266';

export const BookingDrawer: React.FC<BookingDrawerProps> = ({
  specialist,
  initialChapter,
  initialPackId,
  isOpen,
  onClose,
  onBookingConfirmed,
  onOpenDashboard,
  onNavigatePolicy
}) => {
  const { formatFromInr } = useCurrency();
  const [currentStep, setCurrentStep] = useState<1 | 2 | 3 | 4>(1);
  const [selectedChapter, setSelectedChapter] = useState<string>(CA_FOUNDATION_CHAPTERS[0]);
  const [selectedPackId, setSelectedPackId] = useState<string>('one-on-one-rescue');
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string>('');
  const [studentName, setStudentName] = useState<string>('');
  const [studentMobile, setStudentMobile] = useState<string>('');
  const [studentEmail, setStudentEmail] = useState<string>('');
  const [studentNote, setStudentNote] = useState<string>('');
  const [acceptedPolicies, setAcceptedPolicies] = useState<boolean>(false);
  const [validationError, setValidationError] = useState<string>('');
  const [confirmedBooking, setConfirmedBooking] = useState<Booking | null>(null);

  const selectedPack = useMemo(
    () => RESCUE_PACKS.find((p) => p.id === selectedPackId) || RESCUE_PACKS[1],
    [selectedPackId]
  );

  // Assigned rescuer determined by CRK1 based on chosen chapter & slot (shown BEFORE name/mobile & payment)
  const assignedRescuer = useMemo(() => {
    const slotHash = selectedTimeSlot ? selectedTimeSlot.length : 0;
    return assignRescuerForChapter(selectedChapter, slotHash);
  }, [selectedChapter, selectedTimeSlot]);

  const upcomingSlots = useMemo(() => {
    if (assignedRescuer.availableSlots && assignedRescuer.availableSlots.length > 0) {
      return assignedRescuer.availableSlots;
    }
    return getUpcomingBookingSlots(5);
  }, [assignedRescuer]);

  useEffect(() => {
    if (!isOpen) return;
    const ch =
      initialChapter && CA_FOUNDATION_CHAPTERS.includes(initialChapter as (typeof CA_FOUNDATION_CHAPTERS)[number])
        ? initialChapter
        : CA_FOUNDATION_CHAPTERS[0];
    setSelectedChapter(ch);
    if (initialPackId) {
      setSelectedPackId(initialPackId);
    }
    const baseSlots = (specialist?.availableSlots && specialist.availableSlots.length > 0)
      ? specialist.availableSlots
      : getUpcomingBookingSlots(5);
    setSelectedDate(baseSlots[0].date);
    setSelectedTimeSlot(baseSlots[0].slots[0] || '04:00 PM IST');
    setCurrentStep(1);
    setAcceptedPolicies(false);
    setValidationError('');
    setConfirmedBooking(null);
  }, [isOpen, specialist, initialChapter, initialPackId]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const currentSlotGroup =
    upcomingSlots.find((g) => g.date === selectedDate) || upcomingSlots[0];

  const handleConfirmBooking = () => {
    if (!studentName.trim() || !studentMobile.trim()) {
      setValidationError('Please enter your name and mobile / WhatsApp number.');
      return;
    }
    if (!acceptedPolicies) {
      setValidationError('Please accept the Privacy Policy, Terms & Conditions, and Refund Policy before payment.');
      return;
    }
    setValidationError('');

    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const newRef = `CRK1-${new Date().getFullYear()}-${randomSuffix}`;

    const newBooking: Booking = {
      id: `booking-${Date.now()}`,
      reference: newRef,
      specialistId: assignedRescuer.id,
      specialistName: assignedRescuer.name,
      specialistTitle: assignedRescuer.title,
      specialistCredentials: assignedRescuer.credentials,
      chapter: selectedChapter,
      certification: 'CA Foundation',
      learningStyle: 'fundamentals',
      date: selectedDate,
      timeSlot: selectedTimeSlot,
      timezone: 'Asia/Kolkata (IST)',
      durationMinutes: selectedPack.durationMinutes,
      feeAmount: selectedPack.priceInr,
      status: 'confirmed',
      createdAt: new Date().toISOString(),
      studentNote: [
        studentName ? `Student: ${studentName}` : '',
        studentMobile ? `Mobile: ${studentMobile}` : '',
        studentEmail ? `Email: ${studentEmail}` : '',
        studentNote.trim(),
      ]
        .filter(Boolean)
        .join(' | '),
      meetingLinkPlaceholder: `https://crk1.com/#/portal`,
      isDemo: true,
    };

    setConfirmedBooking(newBooking);
    onBookingConfirmed(newBooking);
    setCurrentStep(4);

    try {
      confetti({ particleCount: 65, spread: 55, origin: { y: 0.6 } });
    } catch {
      // safe fallback
    }
  };

  const whatsappBookingLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Hello CRK1 Team, I want to confirm my chapter rescue booking (${confirmedBooking?.reference || 'Pre-Booking'}).\n` +
      `Student: ${studentName || 'Student'}\n` +
      `Mobile: ${studentMobile || 'N/A'}\n` +
      `Level: CA Foundation\n` +
      `Subject: Paper 1 - Accounting\n` +
      `Chapter: ${selectedChapter}\n` +
      `Pack: ${selectedPack.name} (${selectedPack.priceLabel}, ${selectedPack.durationLabel})\n` +
      `Date & Time: ${selectedDate} at ${selectedTimeSlot}\n` +
      `Assigned Rescuer: ${assignedRescuer.name} (${assignedRescuer.title})`
  )}`;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div
        className="fixed inset-0 bg-midnight/40 backdrop-blur-sm transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-0 md:pl-10">
        <div className="w-screen max-w-xl bg-white shadow-drawer flex flex-col justify-between">

          {/* Header */}
          <div className="p-5 sm:p-6 border-b border-divider bg-alabaster flex items-center justify-between">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-champagne-dark">
                Founder-Checked Teachers &bull; Assigned by CRK1
              </span>
              <h2 className="text-lg font-bold text-midnight mt-0.5">
                {currentStep === 4
                  ? 'Rescue Slot Confirmed'
                  : currentStep === 3
                    ? 'Enter Details & Confirm Before Payment'
                    : currentStep === 2
                      ? 'Select Date, Time & View Assigned Teacher'
                      : 'Choose Chapter & Rescue Pack'}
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

          {/* Progress Bar */}
          {currentStep < 4 && (
            <div className="px-6 py-3 bg-white border-b border-divider flex items-center justify-between text-xs font-bold">
              {[
                { step: 1, label: 'Chapter & Pack' },
                { step: 2, label: 'Slot & Teacher' },
                { step: 3, label: 'Details & Pay' },
              ].map((item) => (
                <div
                  key={item.step}
                  className={`flex items-center gap-1.5 ${
                    currentStep >= item.step ? 'text-midnight' : 'text-slate-400'
                  }`}
                >
                  <span
                    className={`w-5 h-5 rounded-full text-[11px] flex items-center justify-center ${
                      currentStep >= item.step ? 'bg-midnight text-champagne' : 'bg-slate-200 text-slate-500'
                    }`}
                  >
                    {item.step}
                  </span>
                  <span>{item.label}</span>
                </div>
              ))}
            </div>
          )}

          {/* Body */}
          <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-5">
            {currentStep === 1 && (
              <div className="space-y-5">
                <div className="p-3.5 rounded-xl bg-alabaster border border-divider text-xs text-slate-muted">
                  <strong className="text-midnight">Level &amp; Subject:</strong> CA Foundation &rarr; Paper 1: Accounting.{' '}
                  <span className="text-champagne-dark font-semibold">Other subjects: Opening January 2027 — Join Waitlist.</span>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-muted mb-2">
                    1. Choose CA Foundation Accounting Chapter
                  </label>
                  <div className="space-y-2">
                    {CA_FOUNDATION_CHAPTERS.map((chapter) => {
                      const active = selectedChapter === chapter;
                      return (
                        <button
                          key={chapter}
                          type="button"
                          onClick={() => setSelectedChapter(chapter)}
                          className={`w-full text-left px-4 py-3 rounded-xl border text-xs font-semibold flex items-center justify-between transition-all ${
                            active
                              ? 'bg-midnight text-white border-midnight shadow-sm'
                              : 'bg-white text-midnight border-divider hover:border-champagne-dark'
                          }`}
                        >
                          <span className="flex items-center gap-2">
                            <BookOpen className={`w-4 h-4 ${active ? 'text-champagne' : 'text-champagne-dark'}`} />
                            <span>{chapter}</span>
                          </span>
                          {active && <CheckCircle2 className="w-4 h-4 text-champagne" />}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-muted mb-2">
                    2. Choose Rescue Format &amp; Clear Price
                  </label>
                  <div className="space-y-2.5">
                    {RESCUE_PACKS.map((pack) => {
                      const active = selectedPackId === pack.id;
                      return (
                        <button
                          key={pack.id}
                          type="button"
                          onClick={() => setSelectedPackId(pack.id)}
                          className={`w-full text-left p-4 rounded-xl border transition-all ${
                            active
                              ? 'border-2 border-champagne bg-champagne-light/40 shadow-subtle'
                              : 'border-divider bg-white hover:border-champagne-dark'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-sm font-bold text-midnight">{pack.name}</span>
                            <span className="text-sm font-bold text-midnight">
                              {formatFromInr(pack.priceInr)}
                              {pack.id !== 'one-on-one-rescue' ? ' / student' : ''}
                            </span>
                          </div>
                          <div className="text-[11px] font-semibold text-champagne-dark mt-0.5">
                            {pack.durationLabel}
                          </div>
                          <p className="text-xs text-slate-muted mt-1">{pack.description}</p>
                        </button>
                      );
                    })}
                  </div>
                  <div className="mt-3 p-3.5 rounded-xl bg-alabaster border border-divider text-xs space-y-1.5">
                    <p className="font-semibold text-midnight flex items-center gap-2">
                      <Clock className="w-4 h-4 text-champagne-dark shrink-0" />
                      <span>60 minutes = weak topic rescue. Full chapter = 3-session Mastery Pack.</span>
                    </p>
                    <p className="text-slate-muted">
                      <strong>Minimum group rule:</strong> Foundation group 3 students, Mastery Pack 4 students.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {currentStep === 2 && (
              <div className="space-y-5">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-muted mb-2">
                    1. Select Upcoming Date (Asia/Kolkata IST)
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {upcomingSlots.map((group) => (
                      <button
                        key={group.date}
                        type="button"
                        onClick={() => {
                          setSelectedDate(group.date);
                          if (group.slots.length > 0) setSelectedTimeSlot(group.slots[0]);
                        }}
                        className={`p-3 rounded-xl border text-center transition-all ${
                          selectedDate === group.date
                            ? 'bg-midnight text-white border-midnight'
                            : 'bg-white text-midnight border-divider hover:border-champagne-dark'
                        }`}
                      >
                        <div className="text-[11px] font-bold">{group.dayLabel}</div>
                        <div className="text-[10px] opacity-80 mt-0.5">{group.date}</div>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-muted mb-2">
                    2. Select Time Slot
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {(currentSlotGroup?.slots || []).map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setSelectedTimeSlot(slot)}
                        className={`py-2.5 px-2 rounded-xl border text-xs font-bold transition-all ${
                          selectedTimeSlot === slot
                            ? 'bg-midnight text-white border-midnight'
                            : 'bg-white text-midnight border-divider hover:border-champagne-dark'
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Assigned Teacher Shown BEFORE Asking Personal Data */}
                <div className="p-4 rounded-2xl bg-emerald-50 border-2 border-emerald-200 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-emerald-800">
                      <UserCheck className="w-4 h-4 text-emerald-700" />
                      <span>Assigned Rescuer (Founder-Checked • Assigned by CRK1)</span>
                    </span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-700 text-white">
                      Live Now
                    </span>
                  </div>
                  <div className="text-base font-bold text-midnight">
                    {assignedRescuer.name}
                  </div>
                  <div className="text-xs font-semibold text-champagne-dark">
                    {assignedRescuer.title}
                  </div>
                  <p className="text-[11px] text-slate-700">
                    You see your assigned teacher above before sharing your name, mobile number, or making payment.
                  </p>
                </div>
              </div>
            )}

            {currentStep === 3 && (
              <div className="space-y-4">
                {/* Summary Shown Clearly Before Payment */}
                <div className="bg-alabaster rounded-2xl border border-divider p-4 sm:p-5 space-y-2.5 text-xs">
                  <div className="flex justify-between gap-2 pb-2 border-b border-divider">
                    <span className="text-slate-muted">Chapter</span>
                    <span className="font-bold text-midnight text-right">{selectedChapter}</span>
                  </div>
                  <div className="flex justify-between gap-2 pb-2 border-b border-divider">
                    <span className="text-slate-muted">Date &amp; Time</span>
                    <span className="font-bold text-midnight">{selectedDate} &bull; {selectedTimeSlot}</span>
                  </div>
                  <div className="flex justify-between gap-2 pb-2 border-b border-divider">
                    <span className="text-slate-muted">Assigned Teacher (CRK1 Assigned)</span>
                    <span className="font-bold text-midnight text-right">
                      {assignedRescuer.name}
                      <span className="block text-[11px] font-medium text-champagne-dark">
                        {assignedRescuer.title}
                      </span>
                    </span>
                  </div>
                  <div className="flex justify-between gap-2 pb-2 border-b border-divider">
                    <span className="text-slate-muted">Selected Pack</span>
                    <span className="font-bold text-midnight text-right">
                      {selectedPack.name} ({selectedPack.durationLabel})
                    </span>
                  </div>
                  <div className="flex justify-between items-center pt-1">
                    <span className="font-bold text-midnight text-sm">Total Price</span>
                    <span className="text-xl font-bold text-midnight">
                      {formatFromInr(selectedPack.priceInr)}
                      {selectedPack.id !== 'one-on-one-rescue' ? ' per student' : ''}
                    </span>
                  </div>
                </div>

                {/* Simple Refund & Reschedule Rule */}
                <div className="p-3.5 rounded-xl bg-champagne-light/40 border border-champagne-border text-xs text-midnight">
                  <strong className="font-bold">Simple Refund &amp; Reschedule Rule:</strong>{' '}
                  <span className="text-slate-700">
                    Cancel 24+ hours before class for a 100% refund, or reschedule free at least 12 hours before your slot. If CRK1 cancels, you get a 100% refund or instant replacement slot.
                  </span>
                </div>

                {/* Student Contact Details (After Knowing Assigned Teacher) */}
                <div className="space-y-2.5 pt-2 border-t border-divider">
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-muted">
                    Student Contact Details
                  </div>
                  <input
                    type="text"
                    required
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    placeholder="Student Full Name *"
                    className="w-full px-3.5 py-2.5 text-xs bg-alabaster border border-divider rounded-xl text-midnight"
                  />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <input
                      type="tel"
                      required
                      value={studentMobile}
                      onChange={(e) => setStudentMobile(e.target.value)}
                      placeholder="Mobile / WhatsApp Number *"
                      className="w-full px-3.5 py-2.5 text-xs bg-alabaster border border-divider rounded-xl text-midnight"
                    />
                    <input
                      type="email"
                      value={studentEmail}
                      onChange={(e) => setStudentEmail(e.target.value)}
                      placeholder="Email Address (Optional)"
                      className="w-full px-3.5 py-2.5 text-xs bg-alabaster border border-divider rounded-xl text-midnight"
                    />
                  </div>
                  <textarea
                    rows={2}
                    value={studentNote}
                    onChange={(e) => setStudentNote(e.target.value)}
                    placeholder="Specific weak topic or diagnostic mistake you want rescued (Optional)"
                    className="w-full px-3.5 py-2.5 text-xs bg-alabaster border border-divider rounded-xl text-midnight"
                  />
                </div>

                {/* Mandatory Policy Links before Payment */}
                <label className="flex items-start gap-2.5 p-3.5 rounded-xl bg-white border border-divider cursor-pointer text-xs text-slate">
                  <input
                    type="checkbox"
                    checked={acceptedPolicies}
                    onChange={(e) => setAcceptedPolicies(e.target.checked)}
                    className="mt-0.5 rounded border-divider text-midnight focus:ring-midnight"
                  />
                  <span>
                    I have reviewed the chapter, date, time, price, and assigned teacher, and agree to CRK1’s{' '}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.preventDefault();
                        onClose();
                        onNavigatePolicy?.('privacy-policy');
                      }}
                      className="font-bold text-midnight underline decoration-champagne"
                    >
                      Privacy Policy
                    </button>
                    ,{' '}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.preventDefault();
                        onClose();
                        onNavigatePolicy?.('terms');
                      }}
                      className="font-bold text-midnight underline decoration-champagne"
                    >
                      Terms &amp; Conditions
                    </button>
                    , and{' '}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.preventDefault();
                        onClose();
                        onNavigatePolicy?.('refund-policy');
                      }}
                      className="font-bold text-midnight underline decoration-champagne"
                    >
                      Refund Policy
                    </button>
                    .
                  </span>
                </label>

                {validationError && (
                  <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 font-medium">
                    {validationError}
                  </div>
                )}
              </div>
            )}

            {currentStep === 4 && confirmedBooking && (
              <div className="space-y-5 text-center py-2">
                <div className="w-14 h-14 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8 text-emerald" />
                </div>
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-champagne-dark">
                    Reference: {confirmedBooking.reference}
                  </span>
                  <h3 className="text-xl font-bold text-midnight mt-1">
                    Your Rescue Slot Request is Saved
                  </h3>
                  <p className="text-xs text-slate-muted mt-1">
                    Complete your payment link or confirm immediately on WhatsApp with our academic coordinator.
                  </p>
                </div>

                <div className="bg-alabaster rounded-2xl border border-divider p-4 text-left text-xs space-y-2">
                  <div><strong>Chapter:</strong> {confirmedBooking.chapter}</div>
                  <div><strong>Assigned Rescuer:</strong> {confirmedBooking.specialistName} ({confirmedBooking.specialistTitle})</div>
                  <div><strong>Slot:</strong> {confirmedBooking.date} &bull; {confirmedBooking.timeSlot}</div>
                  <div><strong>Price:</strong> {formatFromInr(confirmedBooking.feeAmount)} ({confirmedBooking.durationMinutes} min)</div>
                </div>

                <div className="flex flex-col gap-2.5">
                  <a
                    href={whatsappBookingLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Confirm &amp; Pay via WhatsApp Coordinator</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenDashboard();
                    }}
                    className="w-full py-3 px-4 rounded-xl bg-midnight text-white text-xs font-bold hover:bg-midnight-soft"
                  >
                    View My Bookings
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Footer Controls */}
          {currentStep < 4 && (
            <div className="p-5 border-t border-divider bg-alabaster flex items-center justify-between gap-3">
              {currentStep > 1 ? (
                <button
                  type="button"
                  onClick={() => {
                    setValidationError('');
                    setCurrentStep((prev) => (prev - 1) as 1 | 2 | 3);
                  }}
                  className="px-4 py-2.5 rounded-xl bg-white border border-divider text-xs font-semibold text-midnight inline-flex items-center gap-1.5"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  Back
                </button>
              ) : (
                <div className="text-xs font-bold text-midnight">
                  {formatFromInr(selectedPack.priceInr)}
                  {selectedPack.id !== 'one-on-one-rescue' ? ' / student' : ''}
                </div>
              )}

              {currentStep === 1 && (
                <button
                  type="button"
                  onClick={() => setCurrentStep(2)}
                  className="px-5 py-2.5 rounded-xl bg-midnight hover:bg-midnight-soft text-white text-xs font-bold inline-flex items-center gap-1.5"
                >
                  <span>Select Slot &amp; See Assigned Teacher</span>
                  <ArrowRight className="w-3.5 h-3.5 text-champagne" />
                </button>
              )}

              {currentStep === 2 && (
                <button
                  type="button"
                  onClick={() => setCurrentStep(3)}
                  className="px-5 py-2.5 rounded-xl bg-midnight hover:bg-midnight-soft text-white text-xs font-bold inline-flex items-center gap-1.5"
                >
                  <span>Continue to Details &amp; Payment</span>
                  <ArrowRight className="w-3.5 h-3.5 text-champagne" />
                </button>
              )}

              {currentStep === 3 && (
                <button
                  type="button"
                  onClick={handleConfirmBooking}
                  className="px-5 py-2.5 rounded-xl bg-midnight hover:bg-midnight-soft text-white text-xs font-bold inline-flex items-center gap-1.5"
                >
                  <ShieldCheck className="w-4 h-4 text-champagne" />
                  <span>Proceed to Payment / Confirm</span>
                </button>
              )}
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
