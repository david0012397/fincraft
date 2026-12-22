import React, { useEffect } from 'react';
import {
  X,
  ShieldCheck,
  BookOpen,
  Clock,
  CheckCircle2,
  ArrowRight,
  GraduationCap
} from 'lucide-react';
import { Specialist } from '../../types';

interface SpecialistDetailModalProps {
  specialist: Specialist | null;
  isOpen: boolean;
  onClose: () => void;
  onBook: (specialist: Specialist) => void;
}

export const SpecialistDetailModal: React.FC<SpecialistDetailModalProps> = ({
  specialist,
  isOpen,
  onClose,
  onBook
}) => {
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

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div
        className="fixed inset-0 bg-midnight/50 backdrop-blur-sm transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative min-h-screen flex items-center justify-center p-4">
        <div className="relative bg-white rounded-2xl max-w-2xl w-full shadow-drawer border border-divider overflow-hidden">

          <div className="p-6 sm:p-8 bg-midnight text-white relative">
            <button
              type="button"
              onClick={onClose}
              className="absolute top-5 right-5 p-2 text-slate-300 hover:text-white rounded-lg hover:bg-midnight-soft transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex flex-col sm:flex-row sm:items-center gap-5">
              <div className={`w-16 h-16 sm:w-20 sm:h-20 rounded-2xl flex items-center justify-center font-bold text-2xl border-2 shrink-0 ${specialist.avatarColor}`}>
                {specialist.avatarInitials}
              </div>

              <div>
                <div className="flex items-center gap-2 flex-wrap mb-1.5">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-900/60 border border-emerald-500 text-[10px] font-bold text-emerald-200">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span>{specialist.liveStatus || 'Live Now'}</span>
                  </span>
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-champagne/20 border border-champagne/40 text-[10px] font-bold text-champagne">
                    <ShieldCheck className="w-3 h-3" />
                    <span>Founder-Checked Rescuer</span>
                  </span>
                </div>

                <h2 className="text-2xl font-bold text-white leading-tight">
                  {specialist.name}
                </h2>
                <p className="text-xs sm:text-sm text-champagne font-medium mt-0.5">
                  {specialist.title}
                </p>
                <div className="flex flex-wrap items-center gap-2 mt-2.5">
                  {specialist.credentials.map((cred) => (
                    <span
                      key={cred}
                      className="text-[11px] font-semibold px-2.5 py-0.5 rounded-md bg-white/10 text-white border border-white/15"
                    >
                      {cred}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="p-6 sm:p-8 space-y-6 max-h-[65vh] overflow-y-auto">
            {specialist.introVideoUrl && (
              <div className="rounded-xl overflow-hidden border border-divider bg-midnight">
                <video
                  src={specialist.introVideoUrl}
                  autoPlay
                  loop
                  muted
                  controls
                  playsInline
                  preload="metadata"
                  aria-label={`${specialist.name} introduction video`}
                  className="w-full max-h-64 object-contain bg-midnight"
                />
              </div>
            )}

            <div className="p-4 rounded-xl bg-champagne-light/50 border border-champagne-border">
              <div className="text-xs font-bold text-midnight mb-1 flex items-center gap-1.5">
                <GraduationCap className="w-4 h-4 text-champagne-dark" />
                <span>How Assignment Works</span>
              </div>
              <p className="text-xs text-slate leading-relaxed">
                Students choose their level, subject, and chapter — not the teacher. The CRK1 team assigns the most suitable founder-checked rescuer based on your chapter and chosen slot.
              </p>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-muted mb-2">
                Profile &amp; Focus
              </h3>
              <p className="text-sm text-slate leading-relaxed mb-3">
                {specialist.bio}
              </p>
              <div className="p-3.5 rounded-xl bg-alabaster border border-divider text-xs text-midnight italic">
                &ldquo;{specialist.teachingPhilosophy}&rdquo;
              </div>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-muted mb-2.5">
                CA Foundation Accounting Chapters Supported
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {specialist.supportedCurriculum.map((topic, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs text-midnight bg-alabaster p-2.5 rounded-lg border border-divider font-medium">
                    <BookOpen className="w-3.5 h-3.5 text-champagne-dark shrink-0" />
                    <span>{topic}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-muted mb-3">
                How a Rescue Session Runs
              </h3>
              <div className="space-y-2.5">
                {specialist.lessonPlan.map((step) => (
                  <div key={step.step} className="flex items-start gap-3 p-3 rounded-xl border border-divider bg-white">
                    <div className="w-6 h-6 rounded-full bg-midnight text-champagne text-xs font-bold flex items-center justify-center shrink-0">
                      {step.step}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-midnight">{step.title}</span>
                        <span className="text-[10px] text-slate-muted font-medium flex items-center gap-1">
                          <Clock className="w-3 h-3" /> {step.duration}
                        </span>
                      </div>
                      <p className="text-xs text-slate-muted mt-0.5 leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="p-5 sm:px-8 border-t border-divider bg-alabaster flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-xs text-slate-muted flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald shrink-0" />
              <span>60 minutes = weak topic rescue. Full chapter = 3-session Mastery Pack.</span>
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 text-xs font-semibold text-slate bg-white border border-divider rounded-xl hover:bg-slate-50"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onBook(specialist);
                }}
                className="flex-1 sm:flex-none px-5 py-2.5 text-xs font-bold text-white bg-midnight hover:bg-midnight-soft rounded-xl transition-colors flex items-center justify-center gap-2"
              >
                <span>Choose Chapter &amp; Book</span>
                <ArrowRight className="w-4 h-4 text-champagne" />
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
