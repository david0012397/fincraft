import React from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Sparkles,
  BookOpen,
  Clock,
  FileCheck2
} from 'lucide-react';
import { CA_FOUNDATION_CHAPTERS, RESCUE_PACKS } from '../../data/specialists';

interface HeroProps {
  onFindExpert: () => void;
  onExploreHowItWorks: () => void;
  onOpenEducator: () => void;
  onSelectSpecialistForBooking?: (specialistId: string) => void;
  onBookChapter?: (chapterName?: string) => void;
}

export const Hero: React.FC<HeroProps> = ({
  onFindExpert,
  onExploreHowItWorks,
  onOpenEducator,
  onBookChapter
}) => {
  return (
    <section className="relative pt-8 pb-16 md:pt-14 md:pb-24 overflow-hidden border-b border-divider/60">
      {/* Subtle ambient luxury background accents */}
      <div
        aria-hidden="true"
        className="absolute top-0 right-1/4 w-96 h-96 bg-champagne-light/50 rounded-full blur-3xl pointer-events-none -z-10"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-10 left-1/10 w-80 h-80 bg-slate-100/60 rounded-full blur-3xl pointer-events-none -z-10"
      />

      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">

          {/* Left Column: Editorial Headline & Value Prop */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            {/* Eyebrow badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-divider text-[11px] font-semibold text-slate-muted uppercase tracking-wider mb-6 shadow-subtle">
              <span className="w-2 h-2 rounded-full bg-emerald" />
              <span>CA FOUNDATION ACCOUNTING — LIVE NOW</span>
            </div>

            {/* Editorial Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-midnight leading-[1.12] mb-6">
              Don’t buy the full course.{' '}
              <span className="font-serif italic font-normal text-midnight underline decoration-champagne decoration-2 underline-offset-8">
                Rescue the chapter.
              </span>
            </h1>

            {/* Supporting Statement */}
            <p className="text-base sm:text-lg text-slate-muted max-w-2xl leading-relaxed mb-8">
              Take a free chapter diagnostic, get your mistake report, and learn only the chapter where you are weak.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 mb-8 w-full sm:w-auto">
              <button
                type="button"
                onClick={onFindExpert}
                className="w-full sm:w-auto px-7 py-3.5 text-sm font-semibold text-white bg-midnight hover:bg-midnight-soft active:scale-[0.99] rounded-xl transition-colors duration-150 shadow-elevated flex items-center justify-center gap-2 group"
              >
                <span>Start Free Diagnostic</span>
                <ArrowRight className="w-4 h-4 text-champagne transition-transform duration-150 group-hover:translate-x-1" />
              </button>

              <button
                type="button"
                onClick={onExploreHowItWorks}
                className="w-full sm:w-auto px-6 py-3.5 text-sm font-semibold text-midnight bg-white hover:bg-slate-50 border border-divider rounded-xl transition-colors duration-150 shadow-subtle flex items-center justify-center gap-2"
              >
                <span>See Rescuers &amp; Pricing</span>
              </button>
            </div>

            {/* Tertiary Expert Link */}
            <div className="mb-8 text-xs text-slate-muted">
              Are you a practicing finance expert?{' '}
              <button
                type="button"
                onClick={onOpenEducator}
                className="font-semibold text-midnight hover:text-champagne-dark underline decoration-champagne underline-offset-4 transition-colors"
              >
                Join CRK1 as an Expert &rarr;
              </button>
            </div>

            {/* Four Trust Indicators */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full pt-6 border-t border-divider">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald shrink-0" />
                <span className="text-xs font-semibold text-midnight">Free Mistake Report</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald shrink-0" />
                <span className="text-xs font-semibold text-midnight">Founder-Checked Rescuers</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald shrink-0" />
                <span className="text-xs font-semibold text-midnight">Clear Per-Chapter Pricing</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald shrink-0" />
                <span className="text-xs font-semibold text-midnight">WhatsApp Follow-Up</span>
              </div>
            </div>
          </div>

          {/* Right Column: Live CA Foundation Chapters & Rescue Packs Card */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md w-full">
              <div className="absolute -inset-2 bg-gradient-to-tr from-champagne-border/40 via-transparent to-divider/40 rounded-2xl transform rotate-1 -z-10" />

              <div className="bg-white rounded-2xl p-6 border border-divider shadow-floating space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-divider">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-[11px] font-bold text-emerald-800">
                      <span className="w-2 h-2 rounded-full bg-emerald animate-pulse" />
                      <span>Live Now</span>
                    </span>
                    <span className="px-2 py-0.5 rounded bg-slate-100 text-[10px] font-bold text-slate uppercase tracking-wider">
                      CA Foundation Accounting
                    </span>
                  </div>
                </div>

                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-muted mb-2 flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5 text-champagne-dark" />
                    <span>5 Chapters Open for Rescue</span>
                  </div>
                  <ul className="space-y-1.5">
                    {CA_FOUNDATION_CHAPTERS.map((chapter) => (
                      <li
                        key={chapter}
                        className="flex items-center justify-between px-3 py-2 rounded-lg bg-alabaster border border-divider text-xs font-semibold text-midnight"
                      >
                        <span className="truncate">{chapter}</span>
                        {onBookChapter && (
                          <button
                            type="button"
                            onClick={() => onBookChapter(chapter)}
                            className="text-[11px] font-bold text-champagne-dark hover:text-midnight shrink-0 ml-2"
                          >
                            Book &rarr;
                          </button>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Clear Rescue Pricing Strip */}
                <div className="pt-3 border-t border-divider space-y-2">
                  <div className="grid grid-cols-3 gap-2 text-center">
                    {RESCUE_PACKS.map((pack) => (
                      <div key={pack.id} className="p-2 rounded-xl bg-alabaster border border-divider">
                        <div className="text-[10px] font-bold text-slate-muted leading-tight">
                          {pack.id === 'group-rescue'
                            ? 'Group Rescue'
                            : pack.id === 'one-on-one-rescue'
                              ? '1-on-1 Rescue'
                              : '3-Session Pack'}
                        </div>
                        <div className="text-sm font-bold text-midnight mt-0.5">
                          {pack.id === 'group-rescue'
                            ? '₹499'
                            : pack.id === 'one-on-one-rescue'
                              ? '₹1,499'
                              : '₹1,299'}
                        </div>
                        <div className="text-[10px] text-slate-muted">
                          {pack.id === 'mastery-pack' ? 'Group • 90m each • min. 4' : pack.durationLabel}
                        </div>
                      </div>
                    ))}
                  </div>

                  <p className="text-[11px] font-semibold text-midnight bg-champagne-light/60 border border-champagne-border rounded-lg px-3 py-2 flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-champagne-dark shrink-0" />
                    <span>60 minutes = weak topic rescue. Full chapter = 3-session Mastery Pack.</span>
                  </p>
                  <p className="text-[11px] text-slate-muted px-1">
                    <strong>Founder-checked teachers. Assigned by CRK1.</strong> Minimum group rule: Foundation group 3 students, Mastery Pack 4 students.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={onFindExpert}
                  className="w-full py-3 px-4 rounded-xl bg-midnight hover:bg-midnight-soft text-white text-xs font-bold flex items-center justify-center gap-2 transition-colors"
                >
                  <FileCheck2 className="w-4 h-4 text-champagne" />
                  <span>Start Free Diagnostic</span>
                </button>
              </div>

              <div className="hidden sm:flex absolute -top-4 -right-4 bg-white text-midnight px-3.5 py-1.5 rounded-xl text-xs font-semibold shadow-elevated border border-divider items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-champagne-dark" />
                <span>Chapter-Only Rescue</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
