import React, { useState, useEffect, useRef } from 'react';
import { 
  X, 
  Calendar, 
  BookOpen, 
  CheckCircle2, 
  Clock, 
  Trash2, 
  Bookmark, 
  ExternalLink, 
  ShieldCheck, 
  Sparkles,
  TrendingUp,
  User,
  ArrowRight
} from 'lucide-react';
import { Booking, ChapterMasteryRecord, Specialist, MasteryStatus } from '../../types';
import { SPECIALISTS_DATA } from '../../data/specialists';
import { useCurrency } from '../../contexts/CurrencyContext';

interface StudentDashboardModalProps {
  isOpen: boolean;
  onClose: () => void;
  bookings: Booking[];
  onCancelBooking: (id: string) => void;
  savedSpecialistIds: string[];
  masteryRecords: ChapterMasteryRecord[];
  onUpdateMastery: (chapterId: string, status: MasteryStatus, confidence: number) => void;
  onBookSpecialist: (specialist: Specialist) => void;
  onOpenFullStudentsPortal?: () => void;
}

export const StudentDashboardModal: React.FC<StudentDashboardModalProps> = ({
  isOpen,
  onClose,
  bookings,
  onCancelBooking,
  savedSpecialistIds,
  masteryRecords,
  onUpdateMastery,
  onBookSpecialist,
  onOpenFullStudentsPortal
}) => {
  const { formatFromInr } = useCurrency();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [activeTab, setActiveTab] = useState<'overview' | 'bookings' | 'mastery'>('overview');

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
      if (!dialog.open) dialog.showModal();
    } else {
      if (dialog.open) dialog.close();
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const activeBookings = bookings.filter((b) => b.status === 'confirmed');
  const cancelledBookings = bookings.filter((b) => b.status === 'cancelled');
  const savedSpecialists = SPECIALISTS_DATA.filter((s) => savedSpecialistIds.includes(s.id));

  const averageConfidence = Math.round(
    masteryRecords.reduce((acc, m) => acc + m.confidencePercent, 0) / (masteryRecords.length || 1)
  );

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      aria-labelledby="dashboard-title"
      className="m-0 p-0 max-w-4xl w-full h-full max-h-none md:max-h-[92vh] md:h-auto md:my-auto md:mx-auto md:rounded-2xl bg-white border border-divider shadow-floating backdrop:bg-midnight/50 backdrop:backdrop-blur-sm overflow-hidden"
    >
      <div className="flex flex-col h-full max-h-[92vh]">
        
        {/* Header */}
        <div className="p-6 border-b border-divider bg-alabaster flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-midnight text-white flex items-center justify-center font-bold">
              <User className="w-5 h-5 text-champagne" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 id="dashboard-title" className="text-lg font-bold text-midnight">
                  Candidate Learning Command Center
                </h2>
                <span className="px-2 py-0.5 rounded bg-emerald-light border border-emerald-border text-[10px] font-bold text-emerald-800">
                  Student Portal
                </span>
              </div>
              <p className="text-xs text-slate-muted">
                Track your active 1-on-1 sessions, syllabus mastery confidence, and saved specialists.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-muted hover:text-midnight hover:bg-slate-200 transition-colors"
            aria-label="Close dashboard"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Strip */}
        <div className="flex items-center gap-6 px-6 border-b border-divider bg-white text-xs font-bold">
          <button
            onClick={() => setActiveTab('overview')}
            className={`py-3.5 border-b-2 transition-colors flex items-center gap-2 ${
              activeTab === 'overview'
                ? 'border-midnight text-midnight'
                : 'border-transparent text-slate-muted hover:text-midnight'
            }`}
          >
            <TrendingUp className="w-4 h-4 text-champagne-dark" />
            <span>Overview & Saved</span>
          </button>

          <button
            onClick={() => setActiveTab('bookings')}
            className={`py-3.5 border-b-2 transition-colors flex items-center gap-2 ${
              activeTab === 'bookings'
                ? 'border-midnight text-midnight'
                : 'border-transparent text-slate-muted hover:text-midnight'
            }`}
          >
            <Calendar className="w-4 h-4 text-champagne-dark" />
            <span>My Bookings ({activeBookings.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('mastery')}
            className={`py-3.5 border-b-2 transition-colors flex items-center gap-2 ${
              activeTab === 'mastery'
                ? 'border-midnight text-midnight'
                : 'border-transparent text-slate-muted hover:text-midnight'
            }`}
          >
            <BookOpen className="w-4 h-4 text-champagne-dark" />
            <span>Chapter Mastery Tracker</span>
          </button>
        </div>

        {/* Body Content */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6 text-slate text-xs">
          
          {/* TAB 1: OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              
              {/* Stat Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-4 rounded-xl bg-alabaster border border-divider">
                  <div className="text-slate-muted font-medium mb-1">Upcoming Demo Sessions</div>
                  <div className="text-2xl font-bold text-midnight">{activeBookings.length}</div>
                  <div className="text-[11px] text-emerald-700 font-semibold mt-1 flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    <span>Next: {activeBookings[0] ? `${activeBookings[0].date} at ${activeBookings[0].timeSlot}` : 'None scheduled'}</span>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-alabaster border border-divider">
                  <div className="text-slate-muted font-medium mb-1">Aggregate Concept Mastery</div>
                  <div className="text-2xl font-bold text-midnight">{averageConfidence}%</div>
                  <div className="text-[11px] text-slate-muted mt-1">Across {masteryRecords.length} tracked chapters</div>
                </div>

                <div className="p-4 rounded-xl bg-alabaster border border-divider">
                  <div className="text-slate-muted font-medium mb-1">Saved Faculty</div>
                  <div className="text-2xl font-bold text-midnight">{savedSpecialists.length}</div>
                  <div className="text-[11px] text-slate-muted mt-1">Bookmarked specialists</div>
                </div>
              </div>

              {/* Next Upcoming Booking Preview if available */}
              {activeBookings.length > 0 && (
                <div className="p-4 rounded-xl bg-champagne-light/50 border border-champagne-border">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-champagne-dark mb-1">
                    Next Immediate Breakthrough Session
                  </div>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <div className="text-sm font-bold text-midnight">
                        {activeBookings[0].chapter} &bull; {activeBookings[0].specialistName}
                      </div>
                      <div className="text-slate-muted mt-0.5">
                        {activeBookings[0].date} at {activeBookings[0].timeSlot} (IST) &bull; Reference:{' '}
                        <span className="font-mono text-midnight">{activeBookings[0].reference}</span>
                      </div>
                    </div>
                    <a
                      href={activeBookings[0].meetingLinkPlaceholder}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 rounded-lg bg-midnight text-white font-bold text-xs flex items-center gap-1.5 shrink-0 self-start sm:self-auto hover:bg-midnight-soft transition-colors"
                    >
                      <span>Join Room Link</span>
                      <ExternalLink className="w-3.5 h-3.5 text-champagne" />
                    </a>
                  </div>
                </div>
              )}

              {/* Saved Specialists */}
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-muted mb-3">
                  Your Bookmarked Specialists ({savedSpecialists.length})
                </h3>
                {savedSpecialists.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {savedSpecialists.map((s) => (
                      <div key={s.id} className="p-3.5 rounded-xl bg-alabaster border border-divider flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <div className={`w-10 h-10 rounded-lg flex items-center justify-center font-bold text-xs border ${s.avatarColor}`}>
                            {s.avatarInitials}
                          </div>
                          <div>
                            <div className="font-bold text-midnight">{s.name}</div>
                            <div className="text-[11px] text-slate-muted">{s.signatureChapter}</div>
                            <div className="text-[10px] text-emerald-700 font-semibold">Contact for details</div>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => {
                            onClose();
                            onBookSpecialist(s);
                          }}
                          className="px-3 py-1.5 rounded-lg bg-white border border-divider text-midnight font-bold hover:border-midnight transition-colors"
                        >
                          Book &rarr;
                        </button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-slate-muted">No specialists bookmarked yet. Click the bookmark icon on any card to save mentors.</p>
                )}
              </div>

            </div>
          )}

          {/* TAB 2: MY BOOKINGS */}
          {activeTab === 'bookings' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-muted">
                  All Scheduled Demonstration Sessions
                </h3>
                <span className="text-slate-muted text-[11px]">
                  Persisted locally in your browser storage
                </span>
              </div>

              {bookings.length > 0 ? (
                <div className="space-y-3">
                  {bookings.map((booking) => (
                    <div
                      key={booking.id}
                      className={`p-4 rounded-xl border transition-all ${
                        booking.status === 'confirmed'
                          ? 'bg-white border-divider shadow-subtle'
                          : 'bg-slate-50 border-dashed border-divider opacity-60'
                      }`}
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-divider mb-3">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-xs font-bold text-midnight bg-slate-100 px-2 py-0.5 rounded">
                              {booking.reference}
                            </span>
                            <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                              booking.status === 'confirmed' ? 'bg-emerald-light text-emerald-800' : 'bg-rose-100 text-rose-800'
                            }`}>
                              {booking.status === 'confirmed' ? 'Confirmed (Demo Active)' : 'Cancelled'}
                            </span>
                          </div>
                          <h4 className="text-sm font-bold text-midnight mt-1">
                            {booking.chapter}
                          </h4>
                          <div className="text-[11px] text-slate-muted">
                            Specialist: <strong className="text-midnight">{booking.specialistName}</strong> &bull; Framework: {booking.certification}
                          </div>
                        </div>

                        <div className="text-left sm:text-right">
                          <div className="text-xs font-bold text-midnight">{booking.date}</div>
                          <div className="text-[11px] text-slate-muted">{booking.timeSlot} (IST)</div>
                          <a
                            href="https://wa.me/919811400000?text=Hello%20CRK1%2C%20please%20share%20session%20pricing%20details."
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-xs font-semibold text-emerald-800 mt-0.5 underline inline-block"
                          >
                            Contact for details
                          </a>
                        </div>
                      </div>

                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px]">
                        <div className="text-slate-muted">
                          Learning Style:{' '}
                          <span className="font-semibold text-midnight capitalize">{booking.learningStyle.replace('-', ' ')}</span>
                          {booking.studentNote && (
                            <span className="italic ml-2">&bull; "{booking.studentNote}"</span>
                          )}
                        </div>

                        {booking.status === 'confirmed' && (
                          <div className="flex items-center gap-3">
                            <a
                              href={booking.meetingLinkPlaceholder}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-midnight hover:underline font-bold flex items-center gap-1"
                            >
                              <span>Demo Room</span>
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
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-8 text-center bg-alabaster rounded-xl border border-divider">
                  <Calendar className="w-6 h-6 text-slate-muted mx-auto mb-2" />
                  <p className="font-bold text-midnight">No bookings recorded yet</p>
                  <p className="text-slate-muted mt-1">Explore our specialists in the marketplace to book your first chapter session.</p>
                </div>
              )}
            </div>
          )}

          {/* TAB 3: CHAPTER MASTERY TRACKER */}
          {activeTab === 'mastery' && (
            <div className="space-y-5">
              <div>
                <h3 className="text-base font-bold text-midnight">
                  Interactive Chapter Confidence & Readiness Matrix
                </h3>
                <p className="text-slate-muted mt-0.5">
                  CRK1 is designed for chapter mastery, not just buying tutor hours. Click any chapter to update your current preparation state.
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
                            <span className="font-bold text-xs text-midnight">{item.chapterName}</span>
                            <span className="px-1.5 py-0.2 rounded bg-slate-200 text-[10px] font-semibold text-slate">
                              {item.certification}
                            </span>
                          </div>
                          <div className="text-[11px] text-slate-muted mt-0.5">
                            Last revised: {item.lastUpdated}
                          </div>
                        </div>

                        {/* Interactive Status Switcher */}
                        <div className="flex items-center gap-1.5 flex-wrap">
                          {(['not_started', 'learning', 'needs_revision', 'confident'] as MasteryStatus[]).map((st) => (
                            <button
                              key={st}
                              type="button"
                              onClick={() => {
                                const newConf = st === 'confident' ? 95 : st === 'learning' ? 60 : st === 'needs_revision' ? 35 : 15;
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
                          ))}
                        </div>
                      </div>

                      {/* Slider / Confidence Bar */}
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
                          onChange={(e) => onUpdateMastery(item.chapterId, item.status, Number(e.target.value))}
                          className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-midnight"
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="p-3 bg-white border border-divider rounded-xl text-[11px] text-slate-muted flex items-start gap-2">
                <Sparkles className="w-4 h-4 text-champagne-dark shrink-0 mt-0.5" />
                <span>
                  Tip: When you complete a 1-on-1 session with your specialist, update this tracker to celebrate your concept breakthrough.
                </span>
              </div>
            </div>
          )}

        </div>

        {/* Footer */}
        <div className="p-4 border-t border-divider bg-alabaster flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="text-slate-muted">CRK1 Continuous Mastery Architecture</span>
          <div className="flex items-center gap-2">
            {onOpenFullStudentsPortal && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenFullStudentsPortal();
                }}
                className="px-4 py-2 rounded-xl bg-champagne-light border border-champagne-border text-midnight font-bold hover:bg-champagne-light/80 transition-colors"
              >
                Open Course &amp; Lecture Tracker &rarr;
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2 rounded-xl bg-midnight text-white font-bold hover:bg-midnight-soft transition-colors"
            >
              Close Dashboard
            </button>
          </div>
        </div>

      </div>
    </dialog>
  );
};
