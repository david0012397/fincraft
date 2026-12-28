import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Compass,
  Layers,
  MessageCircle,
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
import { logToGoogleSheet } from '../../lib/googleSheetLogger';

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
  const [waitlistOpen, setWaitlistOpen] = useState(false);
  const [wlName, setWlName] = useState('');
  const [wlEmail, setWlEmail] = useState('');
  const [wlWhatsapp, setWlWhatsapp] = useState('');
  const [wlCourse, setWlCourse] = useState('US CPA');
  const [wlSubmittedRef, setWlSubmittedRef] = useState<string | null>(null);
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
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200">
                        Opening Jan 2027
                      </span>
                    ) : (
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">
                        Live Now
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
                    onClick={() => {
                      if (qual.comingSoon) {
                        setWlCourse(qual.code);
                        setWaitlistOpen(true);
                        setWlSubmittedRef(null);
                      } else {
                        onSelectQualification(qual.slug);
                      }
                    }}
                    className={`w-full py-2.5 px-4 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-colors ${
                      qual.comingSoon
                        ? 'bg-white text-midnight border border-divider hover:border-champagne-dark'
                        : 'bg-midnight hover:bg-midnight-soft text-white'
                    }`}
                  >
                    <span>{qual.comingSoon ? 'Opening January 2027 — Join Waitlist' : 'Explore classes'}</span>
                    <ArrowRight
                      className={`w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 ${
                        qual.comingSoon ? 'text-champagne-dark' : 'text-champagne'
                      }`}
                    />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Priority Waitlist Callout */}
          <div className="mt-8 bg-midnight text-white rounded-2xl p-6 sm:p-8 border border-midnight-soft shadow-elevated relative overflow-hidden">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-champagne mb-2.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  Priority Enrollment Access
                </span>
                <h3 className="text-xl sm:text-2xl font-bold leading-snug">
                  Reserve Your Spot Before Slots Fill
                </h3>
                <p className="text-sm text-slate-300 mt-2 leading-relaxed">
                  We are opening one subject at a time with hand-picked teachers. Join the waitlist — first students get first slots
                </p>
              </div>
              <div className="shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    setWaitlistOpen((prev) => !prev);
                    setWlSubmittedRef(null);
                  }}
                  className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-champagne hover:bg-champagne-dark text-midnight text-xs sm:text-sm font-bold tracking-wider uppercase inline-flex items-center justify-center gap-2 shadow-subtle transition-all hover:scale-[1.02]"
                >
                  <span>JOIN WAITLIST</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {waitlistOpen && (
              <div className="mt-6 pt-6 border-t border-white/15">
                {wlSubmittedRef ? (
                  <div className="bg-white/10 border border-champagne/40 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-champagne shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm font-bold text-white">
                          You&apos;re on the Priority Waitlist ({wlSubmittedRef})
                        </p>
                        <p className="text-xs text-slate-300 mt-0.5">
                          We&apos;ll notify {wlName} ({wlEmail}) as soon as {wlCourse} opens.
                        </p>
                      </div>
                    </div>
                    <a
                      href={`https://wa.me/917889100266?text=${encodeURIComponent(`Hello CRK1, I joined the waitlist (${wlSubmittedRef}) for ${wlCourse}. Name: ${wlName}, Email: ${wlEmail}`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 shrink-0"
                    >
                      <MessageCircle className="w-4 h-4" />
                      Confirm on WhatsApp
                    </a>
                  </div>
                ) : (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (!wlName.trim() || !wlEmail.trim() || !wlWhatsapp.trim()) return;
                      const ref = `WL-${Math.floor(10000 + Math.random() * 90000)}`;
                      try {
                        const existing = JSON.parse(localStorage.getItem('crk1_waitlist') || '[]');
                        localStorage.setItem(
                          'crk1_waitlist',
                          JSON.stringify([
                            {
                              ref,
                              name: wlName.trim(),
                              email: wlEmail.trim(),
                              whatsapp: wlWhatsapp.trim(),
                              course: wlCourse,
                              createdAt: new Date().toISOString()
                            },
                            ...existing
                          ])
                        );
                      } catch {
                        // ignore storage error
                      }
                      setWlSubmittedRef(ref);
                      void logToGoogleSheet('waitlist', {
                        reference: ref,
                        name: wlName.trim(),
                        email: wlEmail.trim(),
                        whatsapp: wlWhatsapp.trim(),
                        course: wlCourse,
                      });
                    }}
                    className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3"
                  >
                    <input
                      type="text"
                      required
                      placeholder="Full Name *"
                      value={wlName}
                      onChange={(e) => setWlName(e.target.value)}
                      className="px-3.5 py-2.5 rounded-xl bg-white text-midnight text-xs sm:text-sm border border-white/20 focus:outline-none focus:ring-2 focus:ring-champagne"
                    />
                    <input
                      type="email"
                      required
                      placeholder="Email Address *"
                      value={wlEmail}
                      onChange={(e) => setWlEmail(e.target.value)}
                      className="px-3.5 py-2.5 rounded-xl bg-white text-midnight text-xs sm:text-sm border border-white/20 focus:outline-none focus:ring-2 focus:ring-champagne"
                    />
                    <input
                      type="tel"
                      required
                      placeholder="WhatsApp Number *"
                      value={wlWhatsapp}
                      onChange={(e) => setWlWhatsapp(e.target.value)}
                      className="px-3.5 py-2.5 rounded-xl bg-white text-midnight text-xs sm:text-sm border border-white/20 focus:outline-none focus:ring-2 focus:ring-champagne"
                    />
                    <select
                      aria-label="Waitlist course"
                      value={wlCourse}
                      onChange={(e) => setWlCourse(e.target.value)}
                      className="px-3.5 py-2.5 rounded-xl bg-white text-midnight text-xs sm:text-sm border border-white/20 focus:outline-none focus:ring-2 focus:ring-champagne"
                    >
                      <option value="CA Final">CA Final</option>
                      <option value="US CPA">US CPA</option>
                      <option value="US CMA">US CMA</option>
                      <option value="CPA Australia">CPA Australia</option>
                      <option value="Canada CPA">Canada CPA</option>
                      <option value="CFA">CFA</option>
                      <option value="ACCA">ACCA</option>
                      <option value="CA Foundation / Intermediate">CA Foundation / Intermediate</option>
                    </select>
                    <button
                      type="submit"
                      className="px-4 py-2.5 rounded-xl bg-champagne hover:bg-champagne-dark text-midnight text-xs sm:text-sm font-bold transition-colors"
                    >
                      Reserve First Slot
                    </button>
                  </form>
                )}
              </div>
            )}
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
                href="https://wa.me/917889100266?text=Hello%20CRK1%2C%20I%20would%20like%20details%20about%20One%20to%20One%20Complete%20Learning."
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
                href="https://wa.me/917889100266?text=Hello%20CRK1%2C%20I%20would%20like%20details%20about%20Small%20Group%20Learning%20(only%205%20students)."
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
