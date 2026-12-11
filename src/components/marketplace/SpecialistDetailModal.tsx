import React, { useEffect, useRef } from 'react';
import { 
  X, 
  ShieldCheck, 
  Star, 
  Calendar, 
  Clock, 
  CheckCircle2, 
  Award, 
  BookOpen, 
  Briefcase, 
  GraduationCap, 
  ArrowRight,
  Sparkles
} from 'lucide-react';
import { Specialist } from '../../types';
import { useCurrency } from '../../contexts/CurrencyContext';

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
  const { formatFromInr } = useCurrency();
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else {
      if (dialog.open) {
        dialog.close();
      }
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!specialist) return null;

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      aria-labelledby="specialist-detail-title"
      className="m-0 p-0 max-w-2xl w-full h-full max-h-none md:max-h-[92vh] md:h-auto md:my-auto md:mx-auto md:rounded-2xl bg-white border border-divider shadow-floating backdrop:bg-midnight/50 backdrop:backdrop-blur-sm overflow-hidden"
    >
      <div className="flex flex-col h-full max-h-[92vh]">
        
        {/* Header */}
        <div className="p-6 border-b border-divider flex items-start justify-between bg-alabaster-pure">
          <div className="flex items-start gap-4">
            <div className={`w-14 h-14 rounded-xl flex items-center justify-center font-bold text-lg border ${specialist.avatarColor}`}>
              {specialist.avatarInitials}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 id="specialist-detail-title" className="text-xl font-bold text-midnight">
                  {specialist.name}
                </h2>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-light border border-emerald-border text-[10px] font-bold text-emerald-800">
                  <ShieldCheck className="w-3 h-3 text-emerald" />
                  <span>Demo Verified</span>
                </span>
              </div>
              <div className="text-xs font-semibold text-slate-muted mt-0.5">
                {specialist.credentials.join(' • ')} &bull; {specialist.experienceYears}+ Years Practical Experience
              </div>
              <div className="text-xs text-slate-light mt-0.5">
                {specialist.firmBackground}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-slate-muted hover:text-midnight hover:bg-slate-100 transition-colors"
            aria-label="Close dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 text-sm text-slate">
          
          {/* Signature Chapter Highlight Box */}
          <div className="p-4 rounded-xl bg-champagne-light/50 border border-champagne-border">
            <div className="text-[11px] font-bold uppercase tracking-wider text-champagne-dark mb-1">
              Signature Chapter Specialty
            </div>
            <div className="text-base font-bold text-midnight flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-champagne-dark" />
              <span>{specialist.signatureChapter}</span>
            </div>
            <p className="text-xs text-slate-muted italic mt-2">
              "{specialist.promise}"
            </p>
          </div>

          {/* Bio & Teaching Philosophy */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-muted mb-2">
              Teaching Philosophy & Practical Approach
            </h3>
            <p className="text-slate leading-relaxed mb-3">
              {specialist.teachingPhilosophy}
            </p>
            <p className="text-xs text-slate-muted leading-relaxed">
              {specialist.bio}
            </p>
          </div>

          {/* 5-Step Sample Lesson Breakdown */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-muted mb-3 flex items-center justify-between">
              <span>Standard 60-Minute Session Breakdown</span>
              <span className="text-[10px] text-emerald-700 font-semibold">Concept-First Pedagogy</span>
            </h3>
            <div className="space-y-2.5">
              {specialist.lessonPlan.map((step) => (
                <div
                  key={step.step}
                  className="p-3 rounded-xl bg-alabaster border border-divider flex items-start gap-3"
                >
                  <div className="w-6 h-6 rounded-full bg-midnight text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                    {step.step}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between text-xs font-bold text-midnight">
                      <span>{step.title}</span>
                      <span className="text-slate-muted font-normal text-[11px]">{step.duration}</span>
                    </div>
                    <p className="text-xs text-slate-muted mt-1 leading-normal">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Curriculum Checklist */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-muted mb-2">
              Curriculum Topics Covered in This Chapter
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {specialist.supportedCurriculum.map((item, idx) => (
                <div key={idx} className="flex items-center gap-2 text-xs text-slate">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Demo Student Reviews */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-muted mb-3 flex items-center justify-between">
              <span>Recent Feedback (Demonstration Prototype)</span>
              <span className="text-[10px] text-slate-light">Sample Data</span>
            </h3>
            <div className="space-y-3">
              {specialist.reviews.map((rev) => (
                <div key={rev.id} className="p-3.5 rounded-xl bg-slate-50 border border-divider">
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <div className="font-bold text-midnight">{rev.studentName}</div>
                    <div className="flex items-center gap-1 text-champagne-dark font-bold">
                      <Star className="w-3 h-3 fill-champagne text-champagne" />
                      <span>{rev.rating}.0</span>
                    </div>
                  </div>
                  <p className="text-xs text-slate-muted leading-relaxed">
                    "{rev.comment}"
                  </p>
                  {rev.scoreImprovement && (
                    <div className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-800 bg-emerald-light px-2 py-0.5 rounded">
                      <Sparkles className="w-3 h-3 text-emerald" />
                      <span>{rev.scoreImprovement}</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Footer Action Bar */}
        <div className="p-5 border-t border-divider bg-alabaster flex items-center justify-between">
          <div>
            <div className="text-[10px] text-slate-muted uppercase font-bold tracking-wider">
              1-on-1 Session Investment
            </div>
            <div className="text-sm font-bold text-midnight">
              <a
                href="https://wa.me/919811400000?text=Hello%20CRK1%2C%20please%20share%201-on-1%20session%20pricing%20details."
                target="_blank"
                rel="noopener noreferrer"
                className="text-champagne-dark hover:text-midnight underline"
              >
                Contact for details
              </a>{' '}
              <span className="text-xs font-normal text-slate-muted">/ 60 minutes</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 text-xs font-semibold text-slate-muted hover:text-midnight transition-colors"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onBook(specialist);
              }}
              className="px-6 py-2.5 text-xs font-bold text-white bg-midnight hover:bg-midnight-soft active:scale-[0.99] rounded-xl transition-all shadow-subtle flex items-center gap-2"
            >
              <span>Book 1-on-1 Session</span>
              <ArrowRight className="w-4 h-4 text-champagne" />
            </button>
          </div>
        </div>

      </div>
    </dialog>
  );
};
