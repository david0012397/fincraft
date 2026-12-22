import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ExternalLink, FileSpreadsheet, Sparkles, UserCheck, X } from 'lucide-react';
import { DIAGNOSTIC_TRACKS, type DiagnosticSubject, type DiagnosticTrack } from '../../data/diagnostics';

interface DiagnosticPopupModalProps {
  isOpen: boolean;
  onClose: () => void;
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
  onClose
}) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [selectedTrack, setSelectedTrack] = useState<DiagnosticTrack | null>(null);
  const [selectedSubject, setSelectedSubject] = useState<DiagnosticSubject | null>(null);

  const handleSelectTrack = (track: DiagnosticTrack) => {
    setSelectedTrack(track);
    setSelectedSubject(track.subjects && track.subjects.length > 0 ? track.subjects[0] : null);
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
      setSelectedTrack(null);
      setSelectedSubject(null);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const liveTracks = DIAGNOSTIC_TRACKS.filter((t) => !t.comingSoon);
  const comingSoonTracks = DIAGNOSTIC_TRACKS.filter((t) => t.comingSoon);

  return (
    <dialog
      ref={dialogRef}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      aria-labelledby="crk1-diagnostic-title"
      className="m-auto w-[min(94vw,760px)] max-h-[90vh] rounded-2xl border border-divider bg-white p-0 shadow-floating backdrop:bg-midnight/60 backdrop:backdrop-blur-xs overflow-hidden"
    >
      <div className="flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="px-6 py-5 bg-midnight text-white flex items-start justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-champagne">
              <Sparkles className="w-3.5 h-3.5" />
              Student Diagnostic
            </span>
            <h2 id="crk1-diagnostic-title" className="text-xl sm:text-2xl font-bold mt-1">
              Help Us Understand Your Preparation Better
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 mt-1">
              Take a quick diagnostic so we can understand your strengths, challenging chapters, and learning goals.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close diagnostic popup"
            className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto space-y-6 bg-alabaster">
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
                  Back to Diagnostic Options
                </button>
                <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">
                  {selectedTrack.name} Diagnostic
                </span>
              </div>

              {selectedTrack.subjects && selectedTrack.subjects.length > 0 && (
                <div className="bg-white border border-divider rounded-xl p-4 space-y-2.5">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-muted">
                    Select Subject ({selectedTrack.subjects.length} Available)
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {selectedTrack.subjects.map((subject) => {
                      const isActive = selectedSubject?.id === subject.id;
                      return (
                        <button
                          key={subject.id}
                          type="button"
                          onClick={() => setSelectedSubject(subject)}
                          className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-all border ${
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

              {(selectedSubject?.googleFormUrl || selectedTrack.googleFormUrl) ? (
                <div className="bg-white border border-divider rounded-xl overflow-hidden">
                  <div className="px-4 py-3 border-b border-divider flex flex-wrap items-center justify-between gap-2 bg-alabaster/70">
                    <span className="text-xs font-bold text-midnight">
                      {selectedSubject
                        ? `${selectedTrack.name} — ${selectedSubject.name}`
                        : `${selectedTrack.name} — Google Form Diagnostic`}
                    </span>
                    <div className="flex flex-wrap items-center gap-3">
                      <a
                        href={toAccountChooserUrl(selectedSubject?.googleFormUrl || selectedTrack.googleFormUrl)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-midnight text-white text-xs font-semibold hover:bg-midnight/90 transition-colors"
                      >
                        <UserCheck className="w-3.5 h-3.5 text-champagne" />
                        Choose Google Account
                      </a>
                      <a
                        href={selectedSubject?.googleFormUrl || selectedTrack.googleFormUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-bold text-champagne-dark hover:text-midnight underline"
                      >
                        Open in New Tab
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                  <div className="px-4 py-2 bg-amber-50/70 border-b border-divider text-[11px] text-slate-700 flex flex-wrap items-center justify-between gap-2">
                    <span>
                      Using a different Gmail? Click <strong>Choose Google Account</strong> to select or add your own Google account before submitting.
                    </span>
                  </div>
                  <iframe
                    key={selectedSubject?.googleFormUrl || selectedTrack.googleFormUrl}
                    src={toEmbedUrl(selectedSubject?.googleFormUrl || selectedTrack.googleFormUrl)}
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
              ) : (
                <div className="bg-white border border-divider rounded-xl p-6 text-center space-y-3">
                  <FileSpreadsheet className="w-8 h-8 text-champagne-dark mx-auto" />
                  <h3 className="text-base font-bold text-midnight">
                    {selectedTrack.name} Diagnostic — Google Form Ready to Connect
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-muted max-w-md mx-auto">
                    The Google Form link for <strong>{selectedTrack.name}</strong> has not been added yet. Once configured in <code>src/data/diagnostics.ts</code>, the student diagnostic form will load directly here.
                  </p>
                </div>
              )}
            </div>
          ) : (
            <>
              {/* Live Diagnostics: CA Foundation & CA Intermediate */}
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-slate-muted mb-3">
                  Available Now — Select Your Course Diagnostic
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  {liveTracks.map((track) => (
                    <button
                      key={track.id}
                      type="button"
                      onClick={() => handleSelectTrack(track)}
                      className="p-5 rounded-xl bg-white border-2 border-champagne text-left hover:shadow-elevated transition-all flex flex-col justify-between gap-3"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-1.5">
                          <span className="text-base font-bold text-midnight">{track.name}</span>
                          <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">
                            Available Now
                          </span>
                        </div>
                        <p className="text-xs text-slate-muted leading-relaxed">{track.subtitle}</p>
                      </div>
                      <span className="text-xs font-bold text-champagne-dark">
                        Start Google Form Diagnostic &rarr;
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Coming Soon Courses */}
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-slate-muted mb-3">
                  Other Courses — Coming Soon
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {comingSoonTracks.map((track) => (
                    <div
                      key={track.id}
                      className="p-3 rounded-xl bg-white/70 border border-divider opacity-75"
                    >
                      <div className="flex items-center justify-between gap-1.5">
                        <span className="text-xs font-bold text-midnight">{track.name}</span>
                        <span className="text-[9px] font-bold uppercase px-2 py-0.5 rounded-full bg-slate-200 text-slate-700">
                          Coming Soon
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-muted mt-1 line-clamp-1">
                        {track.subtitle}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-3.5 bg-white border-t border-divider flex items-center justify-between text-xs">
          <span className="text-slate-muted">Takes ~2 minutes • Helps us personalise your sessions</span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg border border-divider font-semibold text-midnight hover:bg-alabaster"
          >
            Skip for now
          </button>
        </div>
      </div>
    </dialog>
  );
};
