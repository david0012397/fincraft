import React, { useState } from 'react';
import {
  Sparkles,
  BookOpen,
  ArrowRight,
  Clock,
  FileCheck2
} from 'lucide-react';
import { CertificationId } from '../../types';
import { CA_FOUNDATION_CHAPTERS, RESCUE_PACKS } from '../../data/specialists';

interface InstantMatchProps {
  onFilterChange: (filters: {
    certification?: CertificationId | 'all';
    chapter?: string;
    learningStyle?: string;
  }) => void;
  onSelectSpecialist?: (specialistId: string) => void;
  onOpenDiagnostic?: () => void;
}

const LEVELS = [
  { id: 'CA Foundation', label: 'CA Foundation (Live Now)', live: true },
  { id: 'CA Intermediate', label: 'CA Intermediate — Opening January 2027', live: false },
  { id: 'CA Final', label: 'CA Final — Opening January 2027', live: false },
  { id: 'US CPA', label: 'US CPA — Opening January 2027', live: false },
  { id: 'US CMA', label: 'US CMA — Opening January 2027', live: false },
  { id: 'CFA', label: 'CFA — Opening January 2027', live: false },
  { id: 'ACCA', label: 'ACCA — Opening January 2027', live: false },
];

export const InstantMatch: React.FC<InstantMatchProps> = ({
  onFilterChange,
  onOpenDiagnostic
}) => {
  const [selectedLevel, setSelectedLevel] = useState<string>('CA Foundation');
  const [selectedChapter, setSelectedChapter] = useState<string>(CA_FOUNDATION_CHAPTERS[0]);
  const [selectedPack, setSelectedPack] = useState<string>(RESCUE_PACKS[1].id);

  const isLive = selectedLevel === 'CA Foundation';

  const handleGoToRescuers = () => {
    onFilterChange({
      certification: 'CA Foundation',
      chapter: selectedChapter,
      learningStyle: '',
    });
    const el = document.getElementById('marketplace');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="instant-match" className="py-16 md:py-20 bg-alabaster-pure border-b border-divider">
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-champagne-light border border-champagne-border text-xs font-bold text-midnight uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-champagne-dark" />
            <span>Chapter Selection</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-midnight tracking-tight mb-3">
            Choose Your Level, Subject &amp; Chapter.
          </h2>
          <p className="text-sm sm:text-base text-slate-muted">
            Students do not pick a teacher. Select where you are stuck and CRK1 assigns the right founder-checked rescuer for your chapter and slot.
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-divider shadow-elevated p-6 md:p-8 max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

            {/* Field 1: Level */}
            <div className="flex flex-col">
              <label className="text-xs font-bold uppercase tracking-wider text-slate mb-2">
                01. Qualification Level
              </label>
              <select
                value={selectedLevel}
                onChange={(e) => setSelectedLevel(e.target.value)}
                className="w-full bg-alabaster border border-divider rounded-xl px-4 py-3 text-sm font-semibold text-midnight focus:bg-white focus:border-midnight"
              >
                {LEVELS.map((lvl) => (
                  <option key={lvl.id} value={lvl.id}>
                    {lvl.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Field 2: Chapter */}
            <div className="flex flex-col">
              <label className="text-xs font-bold uppercase tracking-wider text-slate mb-2">
                02. Subject &amp; Chapter
              </label>
              {isLive ? (
                <div className="relative">
                  <select
                    value={selectedChapter}
                    onChange={(e) => setSelectedChapter(e.target.value)}
                    className="w-full bg-alabaster border border-divider rounded-xl px-4 py-3 text-sm font-semibold text-midnight focus:bg-white focus:border-midnight appearance-none cursor-pointer"
                  >
                    {CA_FOUNDATION_CHAPTERS.map((ch) => (
                      <option key={ch} value={ch}>
                        Accounting — {ch}
                      </option>
                    ))}
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-muted">
                    <BookOpen className="w-4 h-4 text-champagne-dark" />
                  </div>
                </div>
              ) : (
                <div className="w-full bg-amber-50/70 border border-amber-200 rounded-xl px-4 py-3 text-xs font-bold text-amber-900">
                  Opening January 2027 — Join Waitlist
                </div>
              )}
            </div>

            {/* Field 3: Rescue Format */}
            <div className="flex flex-col">
              <label className="text-xs font-bold uppercase tracking-wider text-slate mb-2">
                03. Rescue Format
              </label>
              {isLive ? (
                <select
                  value={selectedPack}
                  onChange={(e) => setSelectedPack(e.target.value)}
                  className="w-full bg-alabaster border border-divider rounded-xl px-4 py-3 text-sm font-semibold text-midnight focus:bg-white focus:border-midnight"
                >
                  {RESCUE_PACKS.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name.replace('CA Foundation ', '')} — {p.priceLabel} ({p.durationLabel})
                    </option>
                  ))}
                </select>
              ) : (
                <div className="w-full bg-alabaster border border-divider rounded-xl px-4 py-3 text-xs text-slate-muted">
                  Pricing &amp; slots open January 2027
                </div>
              )}
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-divider flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs text-slate-muted">
              <Clock className="w-4 h-4 text-champagne-dark shrink-0" />
              <span>60 minutes = weak topic rescue. Full chapter = 3-session Mastery Pack.</span>
            </div>

            <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
              {isLive ? (
                <>
                  <button
                    type="button"
                    onClick={onOpenDiagnostic}
                    className="flex-1 sm:flex-initial px-5 py-2.5 text-xs font-bold text-white bg-midnight hover:bg-midnight-soft rounded-xl transition-all flex items-center justify-center gap-2"
                  >
                    <FileCheck2 className="w-4 h-4 text-champagne" />
                    <span>Start Free Diagnostic</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleGoToRescuers}
                    className="flex-1 sm:flex-initial px-5 py-2.5 text-xs font-bold text-midnight bg-white border border-divider hover:border-midnight rounded-xl transition-all flex items-center justify-center gap-1.5"
                  >
                    <span>See Rescuers &amp; Book</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </>
              ) : (
                <a
                  href="#courses-catalogue"
                  className="px-5 py-2.5 text-xs font-bold text-midnight bg-champagne hover:bg-champagne-dark rounded-xl transition-colors"
                >
                  Opening January 2027 — Join Waitlist
                </a>
              )}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
