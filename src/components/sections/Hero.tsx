import React, { useState } from 'react';
import { 
  ArrowRight, 
  CheckCircle2, 
  Sparkles, 
  ShieldCheck, 
  Star, 
  Clock, 
  TrendingUp, 
  Calendar,
  Layers,
  BookOpen
} from 'lucide-react';
import { useCurrency } from '../../contexts/CurrencyContext';

interface HeroProps {
  onFindExpert: () => void;
  onExploreHowItWorks: () => void;
  onOpenEducator: () => void;
  onSelectSpecialistForBooking: (specialistId: string) => void;
}

export const Hero: React.FC<HeroProps> = ({
  onFindExpert,
  onExploreHowItWorks,
  onOpenEducator,
  onSelectSpecialistForBooking
}) => {
  const [selectedSlotIndex, setSelectedSlotIndex] = useState(1);
  const [activeTab, setActiveTab] = useState<'preview' | 'breakthrough'>('preview');
  const { formatFromInr, formatHeroAnchor } = useCurrency();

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
              <span>THE NEXT GENERATION OF FINANCE LEARNING</span>
            </div>

            {/* Editorial Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-midnight leading-[1.12] mb-6">
              Don't Pay Full-Course Fees for One Teacher to Teach{' '}
              <span className="font-serif italic font-normal text-midnight underline decoration-champagne decoration-2 underline-offset-8">
                Every Chapter.
              </span>
            </h1>

            {/* Supporting Statement */}
            <p className="text-base sm:text-lg text-slate-muted max-w-2xl leading-relaxed mb-8">
              Master <span className="text-midnight font-medium">US CPA</span>,{' '}
              <span className="text-midnight font-medium">Australian CPA</span>,{' '}
              <span className="text-midnight font-medium">Canadian CPA</span>,{' '}
              <span className="text-midnight font-medium">CFA</span>, and{' '}
              <span className="text-midnight font-medium">US CMA</span> through personalized 1-on-1 sessions 
              with India's top practicing finance specialists — each teaching only the chapters they've truly mastered.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 mb-10 w-full sm:w-auto">
              <button
                onClick={onFindExpert}
                className="w-full sm:w-auto px-7 py-3.5 text-sm font-semibold text-white bg-midnight hover:bg-midnight-soft active:scale-[0.99] rounded-xl transition-colors duration-150 shadow-elevated flex items-center justify-center gap-2 group"
              >
                <span>Find My Chapter Expert</span>
                <ArrowRight className="w-4 h-4 text-champagne transition-transform duration-150 group-hover:translate-x-1" />
              </button>

              <button
                onClick={onExploreHowItWorks}
                className="w-full sm:w-auto px-6 py-3.5 text-sm font-semibold text-midnight bg-white hover:bg-slate-50 border border-divider rounded-xl transition-colors duration-150 shadow-subtle flex items-center justify-center gap-2"
              >
                <span>Explore How It Works</span>
              </button>
            </div>

            {/* Tertiary Expert Link */}
            <div className="mb-10 text-xs text-slate-muted">
              Are you a practicing finance expert?{' '}
              <button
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
                <span className="text-xs font-semibold text-midnight">Chapter-Specific Experts</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald shrink-0" />
                <span className="text-xs font-semibold text-midnight">Personalized 1-on-1</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald shrink-0" />
                <span className="text-xs font-semibold text-midnight">Transparent Pricing</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald shrink-0" />
                <span className="text-xs font-semibold text-midnight">Flexible Learning</span>
              </div>
            </div>

          </div>

          {/* Right Column: Original Floating Specialist Discovery Composition */}
          <div className="lg:col-span-5 relative">
            {/* Background Layered Card */}
            <div className="relative mx-auto max-w-md w-full">
              
              {/* Back ambient accent box */}
              <div className="absolute -inset-2 bg-gradient-to-tr from-champagne-border/40 via-transparent to-divider/40 rounded-2xl transform rotate-1 -z-10" />

              {/* Main Specialist Discovery Card */}
              <div className="bg-white rounded-2xl p-6 border border-divider shadow-floating">
                {/* Card Top: Status & Qualification */}
                <div className="flex items-center justify-between pb-4 border-b border-divider mb-4">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-light border border-emerald-border text-[11px] font-semibold text-emerald-800">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald" />
                      <span>Demo Verified Profile</span>
                    </span>
                    <span className="px-2 py-0.5 rounded bg-slate-100 text-[10px] font-semibold text-slate tracking-wide">
                      US CPA
                    </span>
                  </div>
                  <div className="flex items-center gap-1 text-xs font-bold text-midnight">
                    <Star className="w-3.5 h-3.5 fill-champagne text-champagne" />
                    <span>4.9</span>
                    <span className="text-slate-muted font-normal text-[11px]">(320 sessions)</span>
                  </div>
                </div>

                {/* Profile Identity Block */}
                <div className="flex items-start gap-4 mb-4">
                  {/* Avatar Initials */}
                  <div className="w-14 h-14 rounded-xl bg-midnight text-champagne-light border border-champagne flex items-center justify-center text-lg font-bold shrink-0 shadow-subtle">
                    AM
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <h3 className="text-base font-bold text-midnight truncate">Ananya Mehta</h3>
                      <span className="text-[11px] font-medium text-slate-muted">CA, US CPA</span>
                    </div>
                    <p className="text-xs text-slate-muted line-clamp-1 mt-0.5">
                      Senior Manager, Technical Accounting (PwC Alum)
                    </p>
                    
                    {/* Chapter specialty pill */}
                    <div className="mt-2 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-champagne-light border border-champagne-border text-xs font-semibold text-midnight">
                      <BookOpen className="w-3 h-3 text-champagne-dark" />
                      <span>Cash Flow Statements (ASC 230)</span>
                    </div>
                  </div>
                </div>

                {/* Mastery Promise Quote */}
                <div className="p-3 bg-alabaster rounded-xl border border-divider text-xs text-slate italic mb-4">
                  "Make indirect cash flow adjustments intuitive. No rote formulas — pure balance sheet mechanics."
                </div>

                {/* Interactive Mode Tabs */}
                <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg mb-4 text-xs font-semibold">
                  <button
                    onClick={() => setActiveTab('preview')}
                    className={`flex-1 py-1.5 rounded-md transition-colors text-center ${
                      activeTab === 'preview'
                        ? 'bg-white text-midnight shadow-subtle'
                        : 'text-slate-muted hover:text-midnight'
                    }`}
                  >
                    Quick Availability
                  </button>
                  <button
                    onClick={() => setActiveTab('breakthrough')}
                    className={`flex-1 py-1.5 rounded-md transition-colors text-center ${
                      activeTab === 'breakthrough'
                        ? 'bg-white text-midnight shadow-subtle'
                        : 'text-slate-muted hover:text-midnight'
                    }`}
                  >
                    Concept Breakthrough
                  </button>
                </div>

                {/* Tab 1: Mini Availability Calendar */}
                {activeTab === 'preview' ? (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-slate flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-champagne-dark" />
                        Next Demo Slots (Asia/Kolkata)
                      </span>
                      <span className="text-emerald-700 font-semibold text-[11px]">Instant Confirmation</span>
                    </div>

                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { time: '09:30 AM', day: 'Tomorrow' },
                        { time: '05:30 PM', day: 'Tomorrow' },
                        { time: '08:00 PM', day: 'Tomorrow' },
                      ].map((slot, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setSelectedSlotIndex(idx)}
                          className={`p-2 rounded-lg text-center transition-all ${
                            selectedSlotIndex === idx
                              ? 'bg-midnight text-white border border-midnight shadow-subtle'
                              : 'bg-white text-slate border border-divider hover:border-slate-400'
                          }`}
                        >
                          <div className="text-[10px] text-slate-muted leading-none mb-1 font-medium">
                            {slot.day}
                          </div>
                          <div className="text-xs font-bold leading-tight">
                            {slot.time}
                          </div>
                        </button>
                      ))}
                    </div>

                    {/* Pricing and Action */}
                    <div className="pt-3 border-t border-divider flex items-center justify-between">
                      <div>
                        <div className="text-[10px] text-slate-muted uppercase tracking-wider font-semibold">
                          Session Fee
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
                          <span className="text-xs font-normal text-slate-muted">/ 60-min 1-on-1</span>
                        </div>
                      </div>

                      <button
                        onClick={() => onSelectSpecialistForBooking('ananya-mehta')}
                        className="px-4 py-2 text-xs font-bold text-midnight bg-champagne-light hover:bg-champagne-light/70 border border-champagne-border rounded-lg transition-colors flex items-center gap-1.5"
                      >
                        <span>Book Demo</span>
                        <ArrowRight className="w-3.5 h-3.5 text-midnight" />
                      </button>
                    </div>
                  </div>
                ) : (
                  /* Tab 2: Concept Breakthrough Visualization */
                  <div className="space-y-3 py-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-slate flex items-center gap-1.5">
                        <TrendingUp className="w-3.5 h-3.5 text-emerald" />
                        Typical 1-Session Transformation
                      </span>
                      <span className="text-[11px] font-bold text-slate-muted">FAR Exam Focus</span>
                    </div>

                    {/* Progress representation */}
                    <div className="space-y-2 bg-alabaster p-3 rounded-xl border border-divider">
                      <div>
                        <div className="flex justify-between text-[11px] mb-1 font-medium">
                          <span className="text-slate-muted">Before: Memorizing 34 Line Items</span>
                          <span className="text-slate-muted font-bold">42% Confidence</span>
                        </div>
                        <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                          <div className="bg-slate-400 h-2 rounded-full w-[42%]" />
                        </div>
                      </div>

                      <div className="pt-2">
                        <div className="flex justify-between text-[11px] mb-1 font-semibold">
                          <span className="text-midnight">After 60-min: Operating Plumbing Logic</span>
                          <span className="text-emerald font-bold">96% Concept Mastery</span>
                        </div>
                        <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                          <div className="bg-emerald h-2 rounded-full w-[96%]" />
                        </div>
                      </div>
                    </div>

                    <div className="text-[11px] text-slate-muted flex items-center gap-2">
                      <Clock className="w-3.5 h-3.5 text-champagne-dark" />
                      <span>Average score increase: +28 points on Task-Based Simulations</span>
                    </div>
                  </div>
                )}

              </div>

              {/* Floating Badge Bottom Left: Matching Guarantee */}
              <div className="absolute -bottom-4 -left-4 sm:-bottom-5 sm:-left-5 bg-midnight text-white px-3.5 py-2 rounded-xl text-xs font-semibold shadow-floating border border-midnight-soft flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-champagne" />
                <span>Zero Full-Course Lock-in</span>
              </div>

              {/* Floating Badge Top Right: Chapter Specificity */}
              <div className="hidden sm:flex absolute -top-4 -right-4 bg-white text-midnight px-3.5 py-1.5 rounded-xl text-xs font-semibold shadow-elevated border border-divider items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald" />
                <span>Exact Chapter Matching</span>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
