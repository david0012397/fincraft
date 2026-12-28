import React, { useState } from 'react';
import {
  Sparkles,
  BookOpen,
  Clock,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  FileCheck2
} from 'lucide-react';
import { CertificationId, Specialist } from '../../types';
import {
  CA_FOUNDATION_CHAPTERS,
  RESCUE_PACKS,
  SPECIALISTS_DATA,
  assignRescuerForChapter
} from '../../data/specialists';
import { useCurrency } from '../../contexts/CurrencyContext';
import { SpecialistCard } from '../marketplace/SpecialistCard';
import { SpecialistDetailModal } from '../marketplace/SpecialistDetailModal';

interface MarketplaceProps {
  initialCertification?: CertificationId | 'all';
  initialChapter?: string;
  initialLearningStyle?: string;
  savedSpecialistIds: string[];
  onToggleSaveSpecialist: (id: string) => void;
  onBookSpecialist: (specialist: Specialist, prefillChapter?: string, prefillPackId?: string) => void;
  onOpenDiagnostic?: () => void;
}

export const Marketplace: React.FC<MarketplaceProps> = ({
  savedSpecialistIds,
  onToggleSaveSpecialist,
  onBookSpecialist,
  onOpenDiagnostic
}) => {
  const { formatFromInr } = useCurrency();
  const [selectedChapter, setSelectedChapter] = useState<string>(CA_FOUNDATION_CHAPTERS[0]);
  const [activeDetailSpecialist, setActiveDetailSpecialist] = useState<Specialist | null>(null);

  const handleBookChapter = (chapterName?: string, packId?: string) => {
    const ch = chapterName || selectedChapter || CA_FOUNDATION_CHAPTERS[0];
    const assigned = assignRescuerForChapter(ch, 0);
    onBookSpecialist(assigned, ch, packId);
  };

  return (
    <section id="marketplace" className="py-20 md:py-28 bg-white border-b border-divider">
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-champagne-light border border-champagne-border text-xs font-bold text-midnight uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-champagne-dark" />
            <span>CA Foundation Accounting • Live Now</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-midnight tracking-tight mb-4">
            Meet Your Chapter Rescuers
          </h2>
          <p className="text-base sm:text-lg text-slate-muted">
            Founder-checked rescuers. You choose the chapter, we assign the right rescuer.
          </p>
        </div>

        {/* How Assignment Works Notice */}
        <div className="mb-10 p-4 sm:p-5 rounded-2xl bg-alabaster border border-divider flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-champagne-dark shrink-0 mt-0.5" />
            <div className="text-xs sm:text-sm text-midnight">
              <strong className="font-bold">Founder-checked teachers. Assigned by CRK1.</strong>{' '}
              <span className="text-slate-muted">
                You choose your level, subject, chapter, and time slot — CRK1 assigns the right rescuer and shows their exact name before you enter personal details or pay.
              </span>
            </div>
          </div>
          {onOpenDiagnostic && (
            <button
              type="button"
              onClick={onOpenDiagnostic}
              className="px-4 py-2.5 rounded-xl bg-midnight hover:bg-midnight-soft text-white text-xs font-bold shrink-0 inline-flex items-center justify-center gap-1.5"
            >
              <FileCheck2 className="w-4 h-4 text-champagne" />
              <span>Start Free Diagnostic</span>
            </button>
          )}
        </div>

        {/* 3 Live Now Rescuers */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {SPECIALISTS_DATA.map((specialist) => (
            <SpecialistCard
              key={specialist.id}
              specialist={specialist}
              isSaved={savedSpecialistIds.includes(specialist.id)}
              onToggleSave={onToggleSaveSpecialist}
              onBook={(spec) => onBookSpecialist(spec, selectedChapter)}
              onViewDetails={(spec) => setActiveDetailSpecialist(spec)}
            />
          ))}
        </div>

        {/* 5 CA Foundation Accounting Chapters */}
        <div className="mb-16 bg-alabaster rounded-2xl border border-divider p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-champagne-dark">
                CA Foundation • Paper 1: Accounting
              </span>
              <h3 className="text-2xl font-bold text-midnight mt-1">
                Choose Your Weak Chapter
              </h3>
            </div>
            <span className="text-xs text-slate-muted">
              5 chapters currently live for immediate diagnostic &amp; rescue booking
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {CA_FOUNDATION_CHAPTERS.map((chapter) => {
              const isSelected = selectedChapter === chapter;
              return (
                <button
                  key={chapter}
                  type="button"
                  onClick={() => setSelectedChapter(chapter)}
                  className={`text-left p-4 rounded-xl border transition-all flex flex-col justify-between gap-3 ${
                    isSelected
                      ? 'bg-midnight text-white border-midnight shadow-elevated'
                      : 'bg-white text-midnight border-divider hover:border-champagne-dark'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <BookOpen className={`w-4 h-4 ${isSelected ? 'text-champagne' : 'text-champagne-dark'}`} />
                    <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${
                      isSelected ? 'bg-emerald-500/20 text-emerald-200' : 'bg-emerald-50 text-emerald-800'
                    }`}>
                      Live Now
                    </span>
                  </div>
                  <div className="text-xs sm:text-sm font-bold leading-snug">
                    {chapter}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Clear Pricing Section */}
        <div id="pricing" className="rounded-2xl border border-divider bg-white p-6 sm:p-8 shadow-subtle">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-champagne-dark">
                Transparent CA Foundation Rescue Pricing
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold text-midnight mt-1">
                Pay Only For The Chapter You Need
              </h3>
            </div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-champagne-light/70 border border-champagne-border text-xs font-bold text-midnight">
              <Clock className="w-4 h-4 text-champagne-dark shrink-0" />
              <span>60 minutes = weak topic rescue. Full chapter = 3-session Mastery Pack.</span>
            </div>
          </div>

          <div className="mb-6 grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            <div className="p-3.5 rounded-xl bg-alabaster border border-divider text-midnight">
              <strong>Minimum group rule:</strong> Foundation group 3 students, Mastery Pack 4 students.
            </div>
            <div className="p-3.5 rounded-xl bg-alabaster border border-divider text-midnight">
              <strong>Refund &amp; reschedule rule:</strong> Cancel 24+ hrs before class for 100% refund, or reschedule free 12+ hrs before your slot.
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {RESCUE_PACKS.map((pack) => (
              <div
                key={pack.id}
                className={`rounded-2xl p-6 border flex flex-col justify-between ${
                  pack.id === 'mastery-pack'
                    ? 'border-2 border-champagne bg-alabaster/60 shadow-elevated'
                    : 'border-divider bg-white'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-muted">
                      {pack.durationLabel}
                    </span>
                    {pack.badge && (
                      <span className="text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full bg-midnight text-champagne">
                        {pack.badge}
                      </span>
                    )}
                  </div>
                  <h4 className="text-lg font-bold text-midnight">{pack.name}</h4>
                  <div className="text-2xl sm:text-3xl font-bold text-midnight mt-3">
                    {formatFromInr(pack.priceInr)}
                    {pack.id !== 'one-on-one-rescue' ? (
                      <span className="text-sm font-semibold text-slate-muted"> per student</span>
                    ) : null}
                    <span className="block text-xs font-medium text-slate-muted mt-0.5">
                      {pack.durationLabel}
                    </span>
                  </div>
                  <p className="text-xs text-slate-muted leading-relaxed mt-3 mb-5">
                    {pack.description}
                  </p>
                </div>

                <div className="space-y-2 pt-4 border-t border-divider">
                  <div className="flex items-center gap-1.5 text-[11px] text-midnight font-medium">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald shrink-0" />
                    <span>Selected chapter: {selectedChapter}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleBookChapter(selectedChapter, pack.id)}
                    className="w-full py-2.5 px-4 rounded-xl bg-midnight hover:bg-midnight-soft text-white text-xs font-bold flex items-center justify-center gap-2 transition-colors"
                  >
                    <span>Book {pack.name.replace('CA Foundation ', '')}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-champagne" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Rescuer Detail Modal */}
      <SpecialistDetailModal
        specialist={activeDetailSpecialist}
        isOpen={Boolean(activeDetailSpecialist)}
        onClose={() => setActiveDetailSpecialist(null)}
        onBook={(spec) => onBookSpecialist(spec, selectedChapter)}
      />
    </section>
  );
};
