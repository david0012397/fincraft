import React, { useState, useMemo } from 'react';
import { 
  Search, 
  RotateCcw, 
  Sparkles, 
  BookOpen, 
  Award, 
  Sliders, 
  ArrowRight,
  HelpCircle,
  CheckCircle,
  AlertCircle
} from 'lucide-react';
import { CertificationId, Chapter, Specialist } from '../../types';
import { CERTIFICATIONS, CHAPTERS_DATA } from '../../data/certifications';
import { LEARNING_STYLES } from '../../data/learningStyles';
import { SPECIALISTS_DATA } from '../../data/specialists';

interface InstantMatchProps {
  onFilterChange: (filters: {
    certification?: CertificationId | 'all';
    chapter?: string;
    learningStyle?: string;
  }) => void;
  onOpenDiagnostic: () => void;
  onSelectSpecialist: (specialistId: string) => void;
}

export const InstantMatch: React.FC<InstantMatchProps> = ({
  onFilterChange,
  onOpenDiagnostic,
  onSelectSpecialist
}) => {
  const [selectedCert, setSelectedCert] = useState<CertificationId | ''>('US CPA');
  const [selectedChapter, setSelectedChapter] = useState<string>('Cash Flow Statements');
  const [selectedStyle, setSelectedStyle] = useState<string>('visual');
  const [hasSearched, setHasSearched] = useState<boolean>(true);

  // Dynamic chapters based on certification
  const availableChapters = useMemo(() => {
    if (!selectedCert) return CHAPTERS_DATA;
    return CHAPTERS_DATA.filter((ch) => ch.certification === selectedCert);
  }, [selectedCert]);

  // Handle cert change with auto-adjustment of selected chapter
  const handleCertChange = (cert: CertificationId) => {
    setSelectedCert(cert);
    const relatedChapters = CHAPTERS_DATA.filter((c) => c.certification === cert);
    if (relatedChapters.length > 0) {
      setSelectedChapter(relatedChapters[0].name);
    } else {
      setSelectedChapter('');
    }
  };

  // Find matches
  const matchingSpecialists = useMemo(() => {
    return SPECIALISTS_DATA.filter((spec) => {
      const matchCert = !selectedCert || spec.certifications.includes(selectedCert);
      const matchChap = !selectedChapter || spec.signatureChapter.toLowerCase().includes(selectedChapter.toLowerCase()) || selectedChapter.toLowerCase().includes(spec.signatureChapter.toLowerCase());
      const matchStyle = !selectedStyle || spec.learningStyles.includes(selectedStyle);
      return matchCert && (matchChap || matchStyle);
    });
  }, [selectedCert, selectedChapter, selectedStyle]);

  // Nearest recommendations if no exact match
  const nearestRecommendations = useMemo(() => {
    if (matchingSpecialists.length > 0) return [];
    return SPECIALISTS_DATA.filter((s) => !selectedCert || s.certifications.includes(selectedCert)).slice(0, 2);
  }, [matchingSpecialists, selectedCert]);

  const handleSearch = () => {
    setHasSearched(true);
    onFilterChange({
      certification: selectedCert || 'all',
      chapter: selectedChapter,
      learningStyle: selectedStyle
    });

    const target = document.getElementById('marketplace');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleReset = () => {
    setSelectedCert('');
    setSelectedChapter('');
    setSelectedStyle('');
    setHasSearched(false);
    onFilterChange({
      certification: 'all',
      chapter: '',
      learningStyle: ''
    });
  };

  return (
    <section id="instant-match" className="py-16 md:py-20 bg-alabaster-pure border-b border-divider">
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-champagne-light border border-champagne-border text-xs font-bold text-midnight uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-champagne-dark" />
            <span>Instant Concept Match Engine</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-midnight tracking-tight mb-3">
            Pinpoint Your Challenging Chapter.
          </h2>
          <p className="text-sm sm:text-base text-slate-muted">
            Tell us your target exam, the chapter where concepts feel blurry, and how your brain learns best. 
            We match you with the exact practicing specialist.
          </p>
        </div>

        {/* The Match Console Box */}
        <div className="bg-white rounded-2xl border border-divider shadow-elevated p-6 md:p-8 max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Field 1: Certification */}
            <div className="flex flex-col">
              <label className="text-xs font-bold uppercase tracking-wider text-slate mb-2 flex items-center justify-between">
                <span>01. Qualification</span>
                <span className="text-[11px] text-slate-light font-normal">Select Exam</span>
              </label>
              <div className="relative">
                <select
                  value={selectedCert}
                  onChange={(e) => handleCertChange(e.target.value as CertificationId)}
                  className="w-full bg-alabaster border border-divider rounded-xl px-4 py-3 text-sm font-semibold text-midnight focus:bg-white focus:border-midnight transition-colors appearance-none cursor-pointer"
                >
                  <option value="">All Supported Qualifications</option>
                  {CERTIFICATIONS.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name} ({c.badge})
                    </option>
                  ))}
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-muted">
                  <Award className="w-4 h-4 text-champagne-dark" />
                </div>
              </div>
            </div>

            {/* Field 2: Challenging Chapter */}
            <div className="flex flex-col">
              <label className="text-xs font-bold uppercase tracking-wider text-slate mb-2 flex items-center justify-between">
                <span>02. Weakest Chapter</span>
                <span className="text-[11px] text-slate-light font-normal">Syllabus Breakdown</span>
              </label>
              <div className="relative">
                <select
                  value={selectedChapter}
                  onChange={(e) => setSelectedChapter(e.target.value)}
                  className="w-full bg-alabaster border border-divider rounded-xl px-4 py-3 text-sm font-semibold text-midnight focus:bg-white focus:border-midnight transition-colors appearance-none cursor-pointer"
                >
                  <option value="">Any Chapter / Overview</option>
                  {availableChapters.map((ch) => (
                    <option key={ch.id} value={ch.name}>
                      {ch.name} ({ch.difficulty})
                    </option>
                  ))}
                  <option value="Cash Flow Statements">Cash Flow Statements (ASC 230)</option>
                  <option value="Deferred Taxes & Leases">Deferred Taxes & Leases (ASC 740/842)</option>
                  <option value="Consolidation & Group Accounting">Consolidation & Group Accounting</option>
                  <option value="Derivatives & Fixed Income">Derivatives & Fixed Income Valuation</option>
                  <option value="Audit Risk & Sampling">Audit Risk & Sampling (CAS 315)</option>
                  <option value="Performance Management & Variance Analysis">Performance & Variance Analysis</option>
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-muted">
                  <BookOpen className="w-4 h-4 text-champagne-dark" />
                </div>
              </div>
            </div>

            {/* Field 3: Learning Style */}
            <div className="flex flex-col">
              <label className="text-xs font-bold uppercase tracking-wider text-slate mb-2 flex items-center justify-between">
                <span>03. Learning Preference</span>
                <span className="text-[11px] text-slate-light font-normal">Pedagogy</span>
              </label>
              <div className="relative">
                <select
                  value={selectedStyle}
                  onChange={(e) => setSelectedStyle(e.target.value)}
                  className="w-full bg-alabaster border border-divider rounded-xl px-4 py-3 text-sm font-semibold text-midnight focus:bg-white focus:border-midnight transition-colors appearance-none cursor-pointer"
                >
                  <option value="">Any Verified Teaching Style</option>
                  {LEARNING_STYLES.map((ls) => (
                    <option key={ls.id} value={ls.id}>
                      {ls.title}
                    </option>
                  ))}
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-muted">
                  <Sliders className="w-4 h-4 text-champagne-dark" />
                </div>
              </div>
            </div>

          </div>

          {/* Action Row */}
          <div className="mt-6 pt-6 border-t border-divider flex flex-col sm:flex-row items-center justify-between gap-4">
            
            {/* Status Summary & Message */}
            <div className="flex items-center gap-3">
              <div className="w-2.5 h-2.5 rounded-full bg-emerald shrink-0" />
              <div className="text-xs text-slate-muted">
                {matchingSpecialists.length > 0 ? (
                  <span>
                    Found <strong className="text-midnight font-bold">{matchingSpecialists.length}</strong> matching chapter specialist{matchingSpecialists.length > 1 ? 's' : ''} available this week.
                  </span>
                ) : (
                  <span>No exact single-chapter match for this combination. Showing nearest verified mentors below.</span>
                )}
              </div>
            </div>

            {/* Buttons */}
            <div className="flex items-center gap-3 w-full sm:w-auto">
              <button
                type="button"
                onClick={handleReset}
                className="px-4 py-2.5 text-xs font-semibold text-slate-muted hover:text-midnight transition-colors flex items-center gap-1.5"
                title="Reset Filters"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>

              <button
                type="button"
                onClick={handleSearch}
                className="flex-1 sm:flex-initial px-6 py-2.5 text-xs font-bold text-white bg-midnight hover:bg-midnight-soft active:scale-[0.99] rounded-xl transition-all shadow-subtle flex items-center justify-center gap-2"
              >
                <Search className="w-3.5 h-3.5 text-champagne" />
                <span>Find My Specialist</span>
              </button>
            </div>

          </div>

          {/* Empty State Graceful Handling if zero exact match */}
          {matchingSpecialists.length === 0 && (
            <div className="mt-5 p-4 rounded-xl bg-slate-50 border border-divider text-xs text-slate">
              <div className="flex items-start gap-2.5">
                <AlertCircle className="w-4 h-4 text-champagne-dark shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-midnight">
                    No specialist is currently teaching this exact combination of chapter and learning style.
                  </p>
                  <p className="text-slate-muted mt-1">
                    We do not falsely show mismatched tutors as exact hits. You can broaden your learning preference or choose from our top verified {selectedCert || 'finance'} faculty:
                  </p>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {nearestRecommendations.map((spec) => (
                      <button
                        key={spec.id}
                        onClick={() => onSelectSpecialist(spec.id)}
                        className="px-2.5 py-1 rounded bg-white border border-divider text-xs font-semibold text-midnight hover:border-midnight transition-colors"
                      >
                        {spec.name} ({spec.signatureChapter}) &rarr;
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Subtle diagnostic discovery banner link */}
          <div className="mt-5 pt-4 border-t border-divider/60 text-center text-xs text-slate-muted flex items-center justify-center gap-1.5">
            <HelpCircle className="w-3.5 h-3.5 text-champagne-dark" />
            <span>Not sure which chapter is holding back your aggregate score?</span>
            <button
              onClick={onOpenDiagnostic}
              className="font-bold text-midnight hover:text-champagne-dark underline decoration-champagne underline-offset-4 transition-colors"
            >
              Take our free 3-minute learning diagnostic &rarr;
            </button>
          </div>

        </div>

      </div>
    </section>
  );
};
