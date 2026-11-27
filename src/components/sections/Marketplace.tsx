import React, { useState, useMemo } from 'react';
import { 
  Search, 
  Filter, 
  RotateCcw, 
  SlidersHorizontal, 
  Sparkles,
  Info
} from 'lucide-react';
import { CertificationId, Specialist } from '../../types';
import { SPECIALISTS_DATA } from '../../data/specialists';
import { CERTIFICATIONS } from '../../data/certifications';
import { LEARNING_STYLES } from '../../data/learningStyles';
import { SpecialistCard } from '../marketplace/SpecialistCard';
import { SpecialistDetailModal } from '../marketplace/SpecialistDetailModal';

interface MarketplaceProps {
  initialCertification?: CertificationId | 'all';
  initialChapter?: string;
  initialLearningStyle?: string;
  savedSpecialistIds: string[];
  onToggleSaveSpecialist: (id: string) => void;
  onBookSpecialist: (specialist: Specialist) => void;
}

export const Marketplace: React.FC<MarketplaceProps> = ({
  initialCertification = 'all',
  initialChapter = '',
  initialLearningStyle = '',
  savedSpecialistIds,
  onToggleSaveSpecialist,
  onBookSpecialist
}) => {
  const [selectedCert, setSelectedCert] = useState<CertificationId | 'all'>(initialCertification);
  const [selectedChapter, setSelectedChapter] = useState<string>(initialChapter);
  const [selectedStyle, setSelectedStyle] = useState<string>(initialLearningStyle);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<'rating' | 'sessions' | 'price-asc' | 'price-desc'>('rating');
  const [activeDetailSpecialist, setActiveDetailSpecialist] = useState<Specialist | null>(null);

  // Sync when initial props change from instant match
  React.useEffect(() => {
    if (initialCertification) setSelectedCert(initialCertification);
  }, [initialCertification]);

  React.useEffect(() => {
    if (initialChapter !== undefined) setSelectedChapter(initialChapter);
  }, [initialChapter]);

  React.useEffect(() => {
    if (initialLearningStyle !== undefined) setSelectedStyle(initialLearningStyle);
  }, [initialLearningStyle]);

  // Unique chapters from specialists
  const uniqueChapters = useMemo(() => {
    const set = new Set<string>();
    SPECIALISTS_DATA.forEach((s) => set.add(s.signatureChapter));
    return Array.from(set);
  }, []);

  // Filtered & sorted specialists
  const filteredSpecialists = useMemo(() => {
    return SPECIALISTS_DATA.filter((s) => {
      // Certification
      if (selectedCert !== 'all' && !s.certifications.includes(selectedCert)) {
        return false;
      }
      // Chapter
      if (selectedChapter && !s.signatureChapter.toLowerCase().includes(selectedChapter.toLowerCase())) {
        return false;
      }
      // Style
      if (selectedStyle && !s.learningStyles.includes(selectedStyle)) {
        return false;
      }
      // Search query
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchesName = s.name.toLowerCase().includes(query);
        const matchesChapter = s.signatureChapter.toLowerCase().includes(query);
        const matchesCreds = s.credentials.some((c) => c.toLowerCase().includes(query));
        const matchesTopic = s.supportedCurriculum.some((t) => t.toLowerCase().includes(query));
        if (!matchesName && !matchesChapter && !matchesCreds && !matchesTopic) {
          return false;
        }
      }
      return true;
    }).sort((a, b) => {
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'sessions') return b.completedSessions - a.completedSessions;
      if (sortBy === 'price-asc') return a.feePerSession - b.feePerSession;
      if (sortBy === 'price-desc') return b.feePerSession - a.feePerSession;
      return 0;
    });
  }, [selectedCert, selectedChapter, selectedStyle, searchQuery, sortBy]);

  const handleClearFilters = () => {
    setSelectedCert('all');
    setSelectedChapter('');
    setSelectedStyle('');
    setSearchQuery('');
    setSortBy('rating');
  };

  const hasActiveFilters =
    selectedCert !== 'all' ||
    selectedChapter !== '' ||
    selectedStyle !== '' ||
    searchQuery.trim() !== '' ||
    sortBy !== 'rating';

  return (
    <section id="marketplace" className="py-20 md:py-28 bg-white border-b border-divider">
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-champagne-light border border-champagne-border text-xs font-bold text-midnight uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-champagne-dark" />
            <span>Curated Specialist Directory</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-midnight tracking-tight mb-4">
            Meet Your Chapter Specialist.
          </h2>
          <p className="text-base sm:text-lg text-slate-muted">
            Exceptional professionals. Specific expertise. Learning that finally makes sense.
          </p>
        </div>

        {/* Certification Tab Navigation */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 border-b border-divider scrollbar-none">
          <button
            onClick={() => setSelectedCert('all')}
            className={`px-4 py-2 text-xs font-bold rounded-full transition-all shrink-0 ${
              selectedCert === 'all'
                ? 'bg-midnight text-white shadow-subtle'
                : 'bg-alabaster text-slate-muted hover:text-midnight hover:bg-slate-100 border border-divider'
            }`}
          >
            All Specialists ({SPECIALISTS_DATA.length})
          </button>
          {CERTIFICATIONS.map((cert) => {
            const count = SPECIALISTS_DATA.filter((s) => s.certifications.includes(cert.id)).length;
            const isSelected = selectedCert === cert.id;
            return (
              <button
                key={cert.id}
                onClick={() => setSelectedCert(cert.id)}
                className={`px-4 py-2 text-xs font-bold rounded-full transition-all shrink-0 flex items-center gap-1.5 ${
                  isSelected
                    ? 'bg-midnight text-white shadow-subtle'
                    : 'bg-alabaster text-slate-muted hover:text-midnight hover:bg-slate-100 border border-divider'
                }`}
              >
                <span>{cert.id}</span>
                <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${isSelected ? 'bg-champagne text-midnight font-black' : 'bg-slate-200 text-slate-muted'}`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Filters and Search Bar Row */}
        <div className="bg-alabaster p-4 rounded-2xl border border-divider mb-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            
            {/* Search Input */}
            <div className="relative">
              <Search className="w-4 h-4 text-slate-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search specialist, chapter, topic..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white border border-divider rounded-xl pl-9 pr-3 py-2 text-xs font-medium text-midnight focus:border-midnight focus:outline-none transition-colors"
              />
            </div>

            {/* Chapter Filter */}
            <div>
              <select
                value={selectedChapter}
                onChange={(e) => setSelectedChapter(e.target.value)}
                className="w-full bg-white border border-divider rounded-xl px-3 py-2 text-xs font-medium text-midnight focus:border-midnight focus:outline-none transition-colors"
              >
                <option value="">All Chapters</option>
                {uniqueChapters.map((ch) => (
                  <option key={ch} value={ch}>
                    {ch}
                  </option>
                ))}
              </select>
            </div>

            {/* Teaching Style Filter */}
            <div>
              <select
                value={selectedStyle}
                onChange={(e) => setSelectedStyle(e.target.value)}
                className="w-full bg-white border border-divider rounded-xl px-3 py-2 text-xs font-medium text-midnight focus:border-midnight focus:outline-none transition-colors"
              >
                <option value="">All Teaching Styles</option>
                {LEARNING_STYLES.map((ls) => (
                  <option key={ls.id} value={ls.id}>
                    {ls.title}
                  </option>
                ))}
              </select>
            </div>

            {/* Sorting Dropdown */}
            <div>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="w-full bg-white border border-divider rounded-xl px-3 py-2 text-xs font-medium text-midnight focus:border-midnight focus:outline-none transition-colors"
              >
                <option value="rating">Sort: Highest Rated</option>
                <option value="sessions">Sort: Most Completed Sessions</option>
                <option value="price-asc">Sort: Price (Low to High)</option>
                <option value="price-desc">Sort: Price (High to Low)</option>
              </select>
            </div>

          </div>

          {/* Active Filter Indicators & Reset Button */}
          {hasActiveFilters && (
            <div className="mt-3 pt-3 border-t border-divider flex items-center justify-between text-xs">
              <span className="text-slate-muted">
                Showing <strong className="text-midnight font-bold">{filteredSpecialists.length}</strong> of {SPECIALISTS_DATA.length} specialists
              </span>
              <button
                type="button"
                onClick={handleClearFilters}
                className="flex items-center gap-1.5 text-slate-muted hover:text-midnight font-semibold transition-colors"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Clear All Filters</span>
              </button>
            </div>
          )}
        </div>

        {/* Specialists Cards Grid */}
        {filteredSpecialists.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredSpecialists.map((specialist) => (
              <SpecialistCard
                key={specialist.id}
                specialist={specialist}
                isSaved={savedSpecialistIds.includes(specialist.id)}
                onToggleSave={onToggleSaveSpecialist}
                onBook={onBookSpecialist}
                onViewDetails={(s) => setActiveDetailSpecialist(s)}
              />
            ))}
          </div>
        ) : (
          /* Empty State */
          <div className="p-12 text-center bg-alabaster rounded-2xl border border-divider max-w-lg mx-auto">
            <SlidersHorizontal className="w-8 h-8 text-slate-muted mx-auto mb-3" />
            <h3 className="text-base font-bold text-midnight mb-1">
              No matching chapter specialist found
            </h3>
            <p className="text-xs text-slate-muted mb-4">
              Try relaxing your chapter or teaching style filters to discover other verified finance professionals.
            </p>
            <button
              onClick={handleClearFilters}
              className="px-4 py-2 text-xs font-bold text-white bg-midnight hover:bg-midnight-soft rounded-lg transition-colors"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* Honest Demonstration Data Transparency Notice */}
        <div className="mt-12 p-4 rounded-xl bg-alabaster border border-divider flex items-start gap-3 max-w-4xl mx-auto text-xs text-slate-muted">
          <Info className="w-4 h-4 text-champagne-dark shrink-0 mt-0.5" />
          <div>
            <span className="font-semibold text-midnight">Prototype Demonstration Notice:</span>{' '}
            All six profiles are illustrative demonstration models created to showcase FinCraft's chapter-specialist marketplace architecture. 
            No live bookings or financial transactions are executed in this demonstration prototype.
          </div>
        </div>

      </div>

      {/* Specialist Detail Modal */}
      <SpecialistDetailModal
        specialist={activeDetailSpecialist}
        isOpen={Boolean(activeDetailSpecialist)}
        onClose={() => setActiveDetailSpecialist(null)}
        onBook={(s) => {
          setActiveDetailSpecialist(null);
          onBookSpecialist(s);
        }}
      />
    </section>
  );
};
