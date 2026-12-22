import React from 'react';
import {
  ShieldCheck,
  Bookmark,
  ArrowRight,
  BookOpen,
  CheckCircle2
} from 'lucide-react';
import { Specialist } from '../../types';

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
  return (
    <div className="bg-white rounded-2xl border border-divider hover:border-champagne-border/80 transition-all duration-200 hover:shadow-floating flex flex-col justify-between p-6 group relative">

      {/* Top Meta Bar */}
      <div>
        <div className="flex items-center justify-between gap-2 mb-4">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-[10px] font-bold text-emerald-800">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald animate-pulse" />
              <span>{specialist.liveStatus || 'Live Now'}</span>
            </span>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-slate-100 text-[10px] font-semibold text-slate tracking-wide">
              <ShieldCheck className="w-3 h-3 text-champagne-dark" />
              <span>Founder-Checked</span>
            </span>
          </div>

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
            aria-label={isSaved ? 'Remove from saved' : 'Save rescuer'}
            title={isSaved ? 'Saved' : 'Save rescuer'}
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
            <h3 className="text-base font-bold text-midnight truncate">
              {specialist.name}
            </h3>
            <div className="text-xs font-semibold text-champagne-dark mt-0.5">
              {specialist.title}
            </div>
            <div className="text-[11px] text-slate-muted mt-0.5">
              {specialist.credentials[0]}
            </div>
          </div>
        </div>

        {/* Assigned Chapters */}
        <div className="mb-3.5">
          <div className="text-[10px] text-slate-muted uppercase font-bold tracking-wider mb-1.5">
            Assigned CA Foundation Chapters
          </div>
          <div className="space-y-1.5">
            {(specialist.assignedChapters || [specialist.signatureChapter]).map((ch) => (
              <div
                key={ch}
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-alabaster border border-divider text-xs font-semibold text-midnight"
              >
                <BookOpen className="w-3.5 h-3.5 text-champagne-dark shrink-0" />
                <span className="truncate">{ch}</span>
              </div>
            ))}
          </div>
        </div>

        <p className="text-xs text-slate leading-relaxed mb-4">
          {specialist.promise}
        </p>
      </div>

      {/* Card Footer */}
      <div className="pt-4 border-t border-divider space-y-3">
        <div className="flex items-center gap-1.5 text-[11px] font-medium text-slate-muted">
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald shrink-0" />
          <span>Assigned by CRK1 based on chapter &amp; slot</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onViewDetails(specialist)}
            className="flex-1 py-2.5 px-3 text-xs font-semibold text-midnight bg-white hover:bg-slate-50 border border-divider rounded-xl transition-colors text-center"
          >
            View Profile
          </button>
          <button
            type="button"
            onClick={() => onBook(specialist)}
            className="flex-1 py-2.5 px-3 text-xs font-bold text-white bg-midnight hover:bg-midnight-soft rounded-xl transition-colors flex items-center justify-center gap-1.5"
          >
            <span>Book Chapter</span>
            <ArrowRight className="w-3.5 h-3.5 text-champagne" />
          </button>
        </div>
      </div>
    </div>
  );
};
