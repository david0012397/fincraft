import React from 'react';
import { 
  Star, 
  ShieldCheck, 
  Clock, 
  Calendar, 
  Bookmark, 
  ArrowRight, 
  BookOpen, 
  Layers, 
  Briefcase,
  CheckCircle2
} from 'lucide-react';
import { Specialist } from '../../types';
import { useCurrency } from '../../contexts/CurrencyContext';

interface SpecialistCardProps {
  specialist: Specialist;
  isSaved: boolean;
  onToggleSave: (id: string) => void;
  onBook: (specialist: Specialist) => void;
  onViewDetails: (specialist: Specialist) => void;
}

export const SpecialistCard: React.FC<SpecialistCardProps> = ({
  specialist,
  isSaved,
  onToggleSave,
  onBook,
  onViewDetails
}) => {
  const { formatFromInr } = useCurrency();
  return (
    <div className="bg-white rounded-2xl border border-divider hover:border-champagne-border/80 transition-all duration-200 hover:shadow-floating flex flex-col justify-between p-6 group relative">
      
      {/* Top Meta Bar */}
      <div>
        <div className="flex items-center justify-between gap-2 mb-4">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-light border border-emerald-border text-[10px] font-bold text-emerald-800">
              <ShieldCheck className="w-3 h-3 text-emerald" />
              <span>Demo Verified</span>
            </span>
            <span className="px-2 py-0.5 rounded-md bg-slate-100 text-[10px] font-semibold text-slate tracking-wide">
              {specialist.certifications[0]}
            </span>
          </div>

          {/* Bookmark Button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleSave(specialist.id);
            }}
            className={`p-1.5 rounded-lg border transition-colors ${
              isSaved
                ? 'bg-champagne-light text-champagne-dark border-champagne-border'
                : 'text-slate-muted hover:text-midnight border-divider hover:bg-slate-50'
            }`}
            aria-label={isSaved ? 'Remove from saved' : 'Save specialist'}
            title={isSaved ? 'Saved to your dashboard' : 'Save specialist'}
          >
            <Bookmark className={`w-3.5 h-3.5 ${isSaved ? 'fill-champagne-dark' : ''}`} />
          </button>
        </div>

        {/* Profile Header */}
        <div className="flex items-start gap-3.5 mb-4">
          <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-bold text-base border shrink-0 ${specialist.avatarColor}`}>
            {specialist.avatarInitials}
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5">
              <h3 className="text-base font-bold text-midnight truncate group-hover:text-midnight-soft">
                {specialist.name}
              </h3>
            </div>
            <div className="text-xs text-slate-muted font-medium truncate mt-0.5">
              {specialist.credentials.join(' • ')}
            </div>
            <div className="text-[11px] text-slate-light truncate mt-0.5">
              {specialist.currentRole}
            </div>
          </div>
        </div>

        {/* Signature Chapter Badge */}
        <div className="mb-3.5">
          <div className="text-[10px] text-slate-muted uppercase font-bold tracking-wider mb-1">
            Mastery Chapter
          </div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-champagne-light/60 border border-champagne-border/80 text-xs font-bold text-midnight w-full">
            <BookOpen className="w-3.5 h-3.5 text-champagne-dark shrink-0" />
            <span className="truncate">{specialist.signatureChapter}</span>
          </div>
        </div>

        {/* Mastery Promise */}
        <p className="text-xs text-slate italic mb-4 leading-relaxed line-clamp-2">
          "{specialist.promise}"
        </p>

        {/* Pedagogy / Styles supported */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {specialist.learningStyles.map((style) => (
            <span
              key={style}
              className="text-[10px] px-2 py-0.5 rounded bg-slate-50 border border-divider text-slate-muted font-medium capitalize"
            >
              {style.replace('-', ' ')}
            </span>
          ))}
        </div>
      </div>

      {/* Card Footer: Rating, Next Slot & Actions */}
      <div className="pt-4 border-t border-divider">
        {/* Statistics and Price */}
        <div className="flex items-center justify-between mb-4">
          <div>
            <div className="flex items-center gap-1 text-xs font-bold text-midnight">
              <Star className="w-3.5 h-3.5 fill-champagne text-champagne" />
              <span>{specialist.rating.toFixed(1)}</span>
              <span className="text-slate-muted text-[11px] font-normal">
                ({specialist.completedSessions} sessions)
              </span>
            </div>
            <div className="text-[11px] text-emerald-700 font-medium flex items-center gap-1 mt-0.5">
              <Clock className="w-3 h-3 text-emerald" />
              <span>{specialist.nextAvailableSlot}</span>
            </div>
          </div>

          <div className="text-right">
            <div className="text-xs text-slate-muted font-normal">Per Session</div>
            <div className="text-xs font-bold text-midnight">
              <a
                href="https://wa.me/919811400000?text=Hello%20CRK1%2C%20please%20share%20session%20details."
                target="_blank"
                rel="noopener noreferrer"
                className="text-champagne-dark hover:text-midnight underline"
              >
                Contact for details
              </a>
            </div>
          </div>
        </div>

        {/* Buttons */}
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => onViewDetails(specialist)}
            className="px-3 py-2 text-xs font-semibold text-midnight bg-white hover:bg-slate-50 border border-divider rounded-xl transition-colors text-center"
          >
            Methodology
          </button>

          <button
            type="button"
            onClick={() => onBook(specialist)}
            className="px-3 py-2 text-xs font-bold text-white bg-midnight hover:bg-midnight-soft active:scale-[0.99] rounded-xl transition-all text-center flex items-center justify-center gap-1.5 shadow-subtle"
          >
            <span>Book 1-on-1</span>
            <ArrowRight className="w-3.5 h-3.5 text-champagne" />
          </button>
        </div>
      </div>

    </div>
  );
};
