import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Sparkles,
  UserCheck,
  X
} from 'lucide-react';
import { DIAGNOSTIC_TRACKS, type DiagnosticSubject, type DiagnosticTrack } from '../../data/diagnostics';
import { logToGoogleSheet } from '../../lib/googleSheetLogger';

interface DiagnosticPopupModalProps {
  isOpen: boolean;
  onClose: () => void;
  onBookChapter?: (chapterName: string) => void;
}

function toEmbedUrl(url: string): string {
  if (!url) return '';
  if (url.includes('embedded=true')) return url;
  return url.includes('?') ? `${url}&embedded=true` : `${url}?embedded=true`;
}

function toAccountChooserUrl(url: string): string {
  if (!url) return '';
  return `https://accounts.google.com/AccountChooser?continue=${encodeURIComponent(url)}`;
}

export const DiagnosticPopupModal: React.FC<DiagnosticPopupModalProps> = ({
  isOpen,
  onClose,
}) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [selectedTrack, setSelectedTrack] = useState<DiagnosticTrack | null>(null);
  const [selectedSubject, setSelectedSubject] = useState<DiagnosticSubject | null>(null);

  // Waitlist quick state for January 2027 courses
  const [waitlistTrack, setWaitlistTrack] = useState<DiagnosticTrack | null>(null);
  const [wlName, setWlName] = useState('');
  const [wlMobile, setWlMobile] = useState('');
  const [wlSubmitted, setWlSubmitted] = useState<string | null>(null);

  const handleSelectTrack = (track: DiagnosticTrack) => {
    setSelectedTrack(track);
    setSelectedSubject(track.subjects && track.subjects.length > 0 ? track.subjects[0] : null);
    setWaitlistTrack(null);
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const liveTracks = DIAGNOSTIC_TRACKS.filter((t) => !t.comingSoon);
  const comingSoonTracks = DIAGNOSTIC_TRACKS.filter((t) => t.comingSoon);

  const handleWaitlistSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!waitlistTrack || !wlName.trim() || !wlMobile.trim()) return;
    const ref = `WL-${Math.floor(10000 + Math.random() * 90000)}`;
    try {
      const existing = JSON.parse(localStorage.getItem('crk1_waitlist') || '[]');
      localStorage.setItem(
        'crk1_waitlist',
        JSON.stringify([
          {
            ref,
            name: wlName.trim(),
            whatsapp: wlMobile.trim(),
            course: waitlistTrack.name,
            opening: 'January 2027',
            createdAt: new Date().toISOString(),
          },
          ...existing,
        ])
      );
    } catch {
      // ignore
    }
    setWlSubmitted(ref);
    void logToGoogleSheet('waitlist', {
      reference: ref,
      name: wlName.trim(),
      whatsapp: wlMobile.trim(),
      course: waitlistTrack.name,
      opening: 'January 2027',
    });
  };

  const activeFormUrl = selectedSubject?.googleFormUrl || selectedTrack?.googleFormUrl || '';

  return (
    <dialog
      ref={dialogRef}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      aria-labelledby="crk1-diagnostic-title"
      className="m-auto w-[min(95vw,820px)] max-h-[92vh] rounded-2xl border border-divider bg-white p-0 shadow-floating backdrop:bg-midnight/60 backdrop:backdrop-blur-xs overflow-hidden"
    >
      <div className="flex flex-col max-h-[92vh]">
        {/* Header */}
        <div className="px-6 py-5 bg-midnight text-white flex items-start justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-champagne">
              <Sparkles className="w-3.5 h-3.5" />
              Free Chapter Diagnostic
            </span>
            <h2 id="crk1-diagnostic-title" className="text-xl sm:text-2xl font-bold mt-1">
              Find Exact Mistakes Before You Study
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 mt-1">
              Take a free chapter diagnostic, get your mistake report, and learn only the chapter where you are weak.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close diagnostic popup"
            className="p-2 rounded-lg text-white/70 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-5 bg-alabaster">
          {selectedTrack ? (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedTrack(null);
                    setSelectedSubject(null);
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-midnight hover:text-champagne-dark"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  Back to Levels
                </button>
                <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">
                  {selectedTrack.name} Diagnostic
                </span>
              </div>

              {selectedTrack.subjects && selectedTrack.subjects.length > 0 && (
                <div className="bg-white border border-divider rounded-xl p-4 space-y-2.5">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-muted">
                    Select CA Foundation Accounting Chapter ({selectedTrack.subjects.length} Live)
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {selectedTrack.subjects.map((subject) => {
                      const isActive = selectedSubject?.id === subject.id;
                      return (
                        <button
                          key={subject.id}
                          type="button"
                          onClick={() => setSelectedSubject(subject)}
                          className={`px-3 py-2 rounded-lg text-xs font-semibold transition-all border ${
                            isActive
                              ? 'bg-midnight text-white border-midnight shadow-sm'
                              : 'bg-alabaster text-midnight border-divider hover:border-champagne-dark'
                          }`}
                        >
                          {subject.name}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {activeFormUrl && (
                <div className="bg-white border border-divider rounded-xl overflow-hidden">
                  <div className="px-4 py-3 border-b border-divider flex flex-wrap items-center justify-between gap-2 bg-alabaster/70">
                    <span className="text-xs font-bold text-midnight">
                      {selectedSubject
                        ? `${selectedTrack.name} — ${selectedSubject.name}`
                        : `${selectedTrack.name} — Google Form Diagnostic`}
                    </span>
                    <div className="flex flex-wrap items-center gap-3">
                      <a
                        href={toAccountChooserUrl(activeFormUrl)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-midnight text-white text-xs font-semibold hover:bg-midnight/90 transition-colors"
                      >
                        <UserCheck className="w-3.5 h-3.5 text-champagne" />
                        Choose Google Account
                      </a>
                      <a
                        href={activeFormUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-bold text-champagne-dark hover:text-midnight underline"
                      >
                        Open in New Tab
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                  <div className="px-4 py-2 bg-amber-50/70 border-b border-divider text-[11px] text-slate-700">
                    Want to use a different Gmail? Click <strong>Choose Google Account</strong> to select or add your own Google account before submitting.
                  </div>
                  <iframe
                    key={activeFormUrl}
                    src={toEmbedUrl(activeFormUrl)}
                    title={
                      selectedSubject
                        ? `${selectedTrack.name} - ${selectedSubject.name} Diagnostic Google Form`
                        : `${selectedTrack.name} Diagnostic Google Form`
                    }
                    className="w-full h-[460px] border-0"
                  >
                    Loading Google Form...
                  </iframe>
                </div>
              )}
            </div>
          ) : (
            <>
              {/* Live Diagnostics: CA Foundation */}
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-slate-muted mb-3">
                  Live Now — Start Your Free Chapter Diagnostic
                </div>
                <div className="grid gap-4">
                  {liveTracks.map((track) => (
                    <button
                      key={track.id}
                      type="button"
                      onClick={() => handleSelectTrack(track)}
                      className="p-5 rounded-xl bg-white border-2 border-champagne text-left hover:shadow-elevated transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-base font-bold text-midnight">{track.name}</span>
                          <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">
                            Live Now
                          </span>
                        </div>
                        <p className="text-xs text-slate-muted leading-relaxed">
                          Paper 1: Accounting — 5 Live Chapters
                        </p>
                      </div>
                      <span className="px-4 py-2.5 rounded-xl bg-midnight text-white text-xs font-bold shrink-0 inline-flex items-center gap-1.5">
                        <span>Start Free Diagnostic</span>
                        <ArrowRight className="w-3.5 h-3.5 text-champagne" />
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Coming Soon Courses: Opening January 2027 — Join Waitlist */}
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-slate-muted mb-3">
                  Other Subjects &amp; Qualifications — Opening January 2027
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2.5">
                  {comingSoonTracks.map((track) => (
                    <button
                      key={track.id}
                      type="button"
                      onClick={() => {
                        setWaitlistTrack(track);
                        setWlSubmitted(null);
                      }}
                      className="p-3 rounded-xl bg-white border border-divider hover:border-champagne-dark text-left transition-colors"
                    >
                      <div className="text-xs font-bold text-midnight">{track.name}</div>
                      <div className="text-[10px] font-semibold text-champagne-dark mt-1">
                        Opening January 2027 — Join Waitlist
                      </div>
                    </button>
                  ))}
                </div>

                {waitlistTrack && (
                  <div className="mt-4 p-4 rounded-xl bg-white border border-champagne-border space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-midnight">
                        Join Waitlist: {waitlistTrack.name} (Opening January 2027)
                      </span>
                      <button
                        type="button"
                        onClick={() => setWaitlistTrack(null)}
                        className="text-xs text-slate-muted hover:text-midnight"
                      >
                        Close
                      </button>
                    </div>
                    {wlSubmitted ? (
                      <div className="text-xs text-emerald-800 font-semibold bg-emerald-50 border border-emerald-200 rounded-lg p-3">
                        Added to waitlist ({wlSubmitted}) for {waitlistTrack.name} — Opening January 2027.
                      </div>
                    ) : (
                      <form onSubmit={handleWaitlistSubmit} className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                        <input
                          type="text"
                          required
                          value={wlName}
                          onChange={(e) => setWlName(e.target.value)}
                          placeholder="Full Name *"
                          className="px-3 py-2 text-xs bg-alabaster border border-divider rounded-lg text-midnight"
                        />
                        <input
                          type="tel"
                          required
                          value={wlMobile}
                          onChange={(e) => setWlMobile(e.target.value)}
                          placeholder="WhatsApp Number *"
                          className="px-3 py-2 text-xs bg-alabaster border border-divider rounded-lg text-midnight"
                        />
                        <button
                          type="submit"
                          className="px-4 py-2 rounded-lg bg-midnight text-white text-xs font-bold hover:bg-midnight-soft"
                        >
                          Join Waitlist
                        </button>
                      </form>
                    )}
                  </div>
                )}
              </div>
            </>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-3.5 bg-white border-t border-divider flex items-center justify-between text-xs">
          <span className="text-slate-muted">
            CA Foundation Accounting is Live Now &bull; Other subjects open January 2027
          </span>
          <button
            type="button"
            onClick={onClose}
            className="font-semibold text-midnight hover:text-champagne-dark underline"
          >
            Close
          </button>
        </div>
      </div>
    </dialog>
  );
};
