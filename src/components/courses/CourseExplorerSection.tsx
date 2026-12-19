import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Compass,
  Layers,
  Search,
  Sparkles,
  X
} from 'lucide-react';
import {
  MASTER_CATALOGUE,
  getAvailableQualifications,
  searchCatalogue,
  type CatalogueSearchHit
} from '../../data/courses';

interface CourseExplorerSectionProps {
  onSelectQualification: (slug: string, prefillSubjectId?: string) => void;
  onOpenLearningPlan: (prefill?: { qualificationSlug?: string; formatId?: string }) => void;
  onRequestGuidance: () => void;
}

export const CourseExplorerSection: React.FC<CourseExplorerSectionProps> = ({
  onSelectQualification,
  onOpenLearningPlan,
  onRequestGuidance
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const qualifications = useMemo(() => getAvailableQualifications(), []);
  const formats = useMemo(
    () => MASTER_CATALOGUE.learningFormats.filter((f) => f.available),
    []
  );

  const searchHits: CatalogueSearchHit[] = useMemo(
    () => searchCatalogue(searchQuery, 12),
    [searchQuery]
  );

  return (
    <section id="courses-catalogue" className="py-16 md:py-24 bg-white border-y border-divider">
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Intro */}
        <div className="max-w-3xl mb-10">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-champagne-dark bg-champagne-light border border-champagne-border px-3 py-1 rounded-full mb-4">
            <BookOpen className="w-3.5 h-3.5" />
            Seven Global Finance Qualifications
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-midnight tracking-tight leading-tight">
            {MASTER_CATALOGUE.copy.headline}
          </h2>
          <p className="text-base sm:text-lg text-slate mt-3 leading-relaxed">
            {MASTER_CATALOGUE.copy.subline}
          </p>
          <div className="mt-4 inline-flex items-start sm:items-center gap-2.5 px-4 py-2.5 rounded-xl bg-alabaster border border-divider text-xs sm:text-sm font-semibold text-midnight">
            <Sparkles className="w-4 h-4 text-champagne-dark shrink-0 mt-0.5 sm:mt-0" />
            <span>{MASTER_CATALOGUE.copy.highlight}</span>
          </div>
        </div>

        {/* Global Search Across Subjects & Chapters */}
        <div className="mb-12">
          <label htmlFor="global-course-search" className="block text-xs font-bold uppercase tracking-wider text-slate-muted mb-2">
            Search Across All Subjects, Chapters &amp; Subtopics
          </label>
          <div className="relative max-w-2xl">
            <Search className="w-4 h-4 text-slate-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              id="global-course-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search e.g. Leases, Derivatives, Material Cost, SPOM, BAR, Taxation..."
              className="w-full pl-10 pr-10 py-3 text-sm bg-alabaster border border-divider rounded-xl text-midnight placeholder:text-slate-muted focus:outline-none focus:ring-2 focus:ring-midnight"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-muted hover:text-midnight"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {searchQuery.trim() && (
            <div className="mt-3 max-w-2xl bg-white border border-divider rounded-xl shadow-elevated divide-y divide-divider overflow-hidden">
              {searchHits.length === 0 ? (
                <div className="p-4 text-xs text-slate-muted">
                  No matching subjects, chapters, or subtopics found for &ldquo;{searchQuery}&rdquo;.
                </div>
              ) : (
                searchHits.map((hit, idx) => (
                  <button
                    key={`${hit.qualificationSlug}-${hit.subjectId}-${hit.chapterId || idx}-${idx}`}
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      onSelectQualification(hit.qualificationSlug, hit.subjectId);
                    }}
                    className="w-full text-left px-4 py-3 hover:bg-alabaster transition-colors flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-midnight text-white">
                          {hit.qualificationCode}
                        </span>
                        <span className="text-[11px] font-medium text-slate-muted truncate">
                          {hit.levelName}
                        </span>
                      </div>
                      <p className="text-sm font-semibold text-midnight mt-1 truncate">
                        {hit.matchText}
                      </p>
                      {hit.type !== 'subject' && (
                        <p className="text-xs text-slate-muted truncate">
                          {hit.subjectName}
                          {hit.chapterName && hit.type === 'subtopic' ? ` • ${hit.chapterName}` : ''}
                        </p>
                      )}
                    </div>
                    <ArrowRight className="w-4 h-4 text-champagne-dark shrink-0" />
                  </button>
                ))
              )}
            </div>
          )}
        </div>

        {/* 7 Qualification Cards ("What do you want to learn?") */}
        <div className="mb-16">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
            <div>
              <h3 className="text-2xl font-bold text-midnight">What do you want to learn?</h3>
              <p className="text-sm text-slate-muted mt-1">
                Choose your qualification to explore every level, paper, chapter, and subtopic.
              </p>
            </div>
            <button
              type="button"
              onClick={onRequestGuidance}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-midnight hover:text-champagne-dark underline decoration-champagne"
            >
              <Compass className="w-4 h-4 text-champagne-dark" />
              Not sure where to start? Request academic guidance
            </button>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {qualifications.map((qual) => (
              <div
                key={qual.id}
                className={`group border rounded-2xl p-6 flex flex-col justify-between transition-all duration-200 ${
                  qual.comingSoon
                    ? 'bg-alabaster/40 border-divider opacity-90'
                    : 'bg-white border-champagne shadow-subtle hover:-translate-y-0.5 hover:shadow-elevated'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span
                      className="inline-flex items-center justify-center px-2.5 py-1 rounded-lg text-xs font-bold tracking-wide text-white"
                      style={{ backgroundColor: qual.accentColor }}
                    >
                      {qual.monogram}
                    </span>
                    {qual.comingSoon ? (
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-slate-200 text-slate-700 border border-slate-300">
                        Coming Soon
                      </span>
                    ) : (
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">
                        Available Now
                      </span>
                    )}
                  </div>

                  <h4 className="text-lg font-bold text-midnight leading-snug mb-2">
                    {qual.code}
                  </h4>
                  <p className="text-xs text-slate leading-relaxed mb-4">
                    {qual.tagline}
                  </p>
                </div>

                <div className="pt-4 border-t border-divider/80">
                  <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-muted mb-3">
                    <Layers className="w-3.5 h-3.5 text-champagne-dark shrink-0" />
                    <span>{qual.levelsSummaryLabel}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelectQualification(qual.slug)}
                    className={`w-full py-2.5 px-4 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-colors ${
                      qual.comingSoon
                        ? 'bg-white text-slate border border-divider hover:border-midnight hover:text-midnight'
                        : 'bg-midnight hover:bg-midnight-soft text-white'
                    }`}
                  >
                    <span>{qual.comingSoon ? 'Coming Soon • Preview' : 'Explore classes'}</span>
                    <ArrowRight
                      className={`w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 ${
                        qual.comingSoon ? 'text-slate-muted' : 'text-champagne'
                      }`}
                    />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* One to One Complete Learning & Small Group Learning (only 5 students) */}
        <div className="mb-12 grid md:grid-cols-2 gap-6">
          <div className="bg-alabaster border border-divider rounded-2xl p-6 flex flex-col justify-between">
            <div>
              <span className="inline-block text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-midnight text-white mb-3">
                Personalised Format
              </span>
              <h3 className="text-xl font-bold text-midnight mb-3">
                One to One Complete Learning
              </h3>
              <ul className="space-y-2 text-sm text-slate mb-5">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-champagne-dark shrink-0" />
                  <span>One to one complete learning</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-champagne-dark shrink-0" />
                  <span>Chapter specific mastery</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-champagne-dark shrink-0" />
                  <span>Small group learning (only 5 students)</span>
                </li>
              </ul>
            </div>
            <div className="pt-4 border-t border-divider flex items-center justify-between gap-3">
              <a
                href="https://wa.me/919811400000?text=Hello%20CRK1%2C%20I%20would%20like%20details%20about%20One%20to%20One%20Complete%20Learning."
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-bold text-champagne-dark hover:text-midnight underline"
              >
                Contact for details
              </a>
              <button
                type="button"
                onClick={() => onOpenLearningPlan({ formatId: 'complete-course-programme' })}
                className="px-4 py-2 rounded-xl bg-midnight text-white text-xs font-semibold hover:bg-midnight-soft transition-colors"
              >
                Next &rarr;
              </button>
            </div>
          </div>

          <div className="bg-alabaster border border-divider rounded-2xl p-6 flex flex-col justify-between">
            <div>
              <span className="inline-block text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-champagne-light text-midnight border border-champagne-border mb-3">
                Max Limit: Only 5 Students
              </span>
              <h3 className="text-xl font-bold text-midnight mb-3">
                Small Group Learning (only 5 students)
              </h3>
              <ul className="space-y-2 text-sm text-slate mb-5">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-champagne-dark shrink-0" />
                  <span>One to one complete learning</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-champagne-dark shrink-0" />
                  <span>Chapter specific mastery</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-champagne-dark shrink-0" />
                  <span>Small group learning (only 5 students)</span>
                </li>
              </ul>
            </div>
            <div className="pt-4 border-t border-divider flex items-center justify-between gap-3">
              <a
                href="https://wa.me/919811400000?text=Hello%20CRK1%2C%20I%20would%20like%20details%20about%20Small%20Group%20Learning%20(only%205%20students)."
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-bold text-champagne-dark hover:text-midnight underline"
              >
                Contact for details
              </a>
              <button
                type="button"
                onClick={() => onOpenLearningPlan({ formatId: 'chapter-mastery' })}
                className="px-4 py-2 rounded-xl bg-midnight text-white text-xs font-semibold hover:bg-midnight-soft transition-colors"
              >
                Next &rarr;
              </button>
            </div>
          </div>
        </div>

        {/* 6 Learning Format Cards */}
        <div>
          <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
            <div>
              <h3 className="text-2xl font-bold text-midnight">
                Learn Exactly What You Need. Nothing More.
              </h3>
              <p className="text-sm text-slate-muted mt-1">
                Six flexible 1-to-1 learning formats. {MASTER_CATALOGUE.copy.pricingDisclaimer}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpenLearningPlan()}
              className="px-4 py-2.5 rounded-xl bg-champagne hover:bg-champagne-dark text-midnight text-xs font-bold transition-colors"
            >
              Build Your Learning Plan &rarr;
            </button>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {formats.map((fmt) => (
              <div
                key={fmt.id}
                className="bg-alabaster/50 border border-divider rounded-xl p-5 flex flex-col justify-between hover:border-champagne transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-[11px] font-bold text-champagne-dark">
                      0{fmt.number}
                    </span>
                    {fmt.durationNote && (
                      <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-white border border-divider text-slate-muted">
                        {fmt.durationNote}
                      </span>
                    )}
                  </div>
                  <h4 className="text-base font-bold text-midnight mb-1.5">{fmt.name}</h4>
                  <p className="text-xs text-slate leading-relaxed mb-4">{fmt.description}</p>
                </div>

                <div className="pt-3 border-t border-divider/70 flex items-center justify-between gap-2">
                  <span className="text-[11px] text-slate-muted">
                    {MASTER_CATALOGUE.copy.pricingDisclaimer}
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpenLearningPlan({ formatId: fmt.id })}
                    className="text-xs font-bold text-midnight hover:text-champagne-dark whitespace-nowrap"
                  >
                    Select &rarr;
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
