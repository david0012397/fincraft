import React from 'react';
import { 
  GraduationCap, 
  Calendar, 
  Clock, 
  TrendingUp, 
  ShieldCheck, 
  ArrowRight, 
  CheckCircle2, 
  Sparkles,
  BookOpen,
  DollarSign
} from 'lucide-react';
import { useCurrency } from '../../contexts/CurrencyContext';

interface EducatorSectionProps {
  onOpenApplication: () => void;
}

export const EducatorSection: React.FC<EducatorSectionProps> = ({
  onOpenApplication
}) => {
  const { formatInrRange } = useCurrency();
  return (
    <section id="experts" className="py-20 md:py-28 bg-midnight text-white relative overflow-hidden">
      {/* Ambient background glows */}
      <div 
        aria-hidden="true" 
        className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-champagne/10 rounded-full blur-3xl pointer-events-none" 
      />
      <div 
        aria-hidden="true" 
        className="absolute bottom-0 left-10 w-[400px] h-[400px] bg-midnight-soft rounded-full blur-3xl pointer-events-none" 
      />

      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Editorial Value Proposition */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-midnight-soft border border-champagne/30 text-xs font-semibold text-champagne tracking-wider uppercase mb-6">
              <GraduationCap className="w-3.5 h-3.5 text-champagne" />
              <span>For Practicing Finance Experts</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-tight mb-6">
              Your Best Two Chapters Deserve Their Own{' '}
              <span className="font-serif italic font-normal text-champagne">Classroom.</span>
            </h2>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl mb-8">
              Stop carrying an entire syllabus. Teach the chapters you're genuinely exceptional at, 
              create your own schedule, and help serious international finance candidates master difficult concepts.
            </p>

            {/* 6 Core Value Points */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full mb-10">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-champagne shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-xs font-bold text-white uppercase tracking-wider">No Full-Syllabus Burden</h3>
                  <p className="text-xs text-slate-400 mt-0.5">Focus exclusively on the 1 or 2 chapters you deal with in your day-to-day practice.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-champagne shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-xs font-bold text-white uppercase tracking-wider">Independent Session Pricing</h3>
                  <p className="text-xs text-slate-400 mt-0.5">Set your own hourly honorarium (typically {formatInrRange(1299, 2499)} per 60-minute session).</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-champagne shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-xs font-bold text-white uppercase tracking-wider">Total Schedule Autonomy</h3>
                  <p className="text-xs text-slate-400 mt-0.5">Open slots only when it fits your corporate calendar — weekday nights or weekends.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-champagne shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-xs font-bold text-white uppercase tracking-wider">Professional Reputation</h3>
                  <p className="text-xs text-slate-400 mt-0.5">Build a verified public profile celebrating your subject matter depth in global accounting.</p>
                </div>
              </div>
            </div>

            {/* CTA Button */}
            <button
              onClick={onOpenApplication}
              className="px-8 py-4 text-sm font-bold text-midnight bg-champagne hover:bg-champagne/90 active:scale-[0.99] rounded-xl transition-all shadow-glow-champagne flex items-center gap-2 group"
            >
              <span>Become a CRK1 Expert</span>
              <ArrowRight className="w-4 h-4 text-midnight transition-transform group-hover:translate-x-1" />
            </button>
            <span className="text-[11px] text-slate-400 mt-2">
              Selective onboarding &bull; Rigorous qualification & pedagogical review
            </span>
          </div>

          {/* Right Column: Visual Specialist Profile Card Preview */}
          <div className="lg:col-span-5">
            <div className="bg-midnight-soft rounded-2xl border border-midnight-muted p-6 sm:p-7 shadow-floating relative">
              <div className="flex items-center justify-between pb-4 border-b border-midnight-muted mb-4">
                <div className="text-xs font-bold uppercase tracking-wider text-champagne">
                  Chapter Expert Snapshot
                </div>
                <div className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-midnight border border-champagne/30 text-[11px] text-champagne font-bold">
                  <ShieldCheck className="w-3.5 h-3.5 text-champagne" />
                  <span>Verified Expert Status</span>
                </div>
              </div>

              {/* Profile Card Header */}
              <div className="flex items-center gap-4 mb-4">
                <div className="w-14 h-14 rounded-xl bg-champagne/20 border border-champagne text-champagne font-bold text-lg flex items-center justify-center shrink-0">
                  RK
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">Rohan K. (CA, CPA)</h3>
                  <p className="text-xs text-slate-400">Senior Audit Director &bull; 9 Years Exp.</p>
                  <p className="text-[11px] text-champagne font-medium mt-0.5">Focus: CAS 315 & Monetary Unit Sampling</p>
                </div>
              </div>

              {/* Monthly Honorarium Estimate Calculator Box */}
              <div className="p-4 rounded-xl bg-midnight border border-midnight-muted mb-4">
                <div className="text-[11px] text-slate-400 uppercase font-semibold mb-1">
                  Estimated Part-Time Earnings
                </div>
                <div className="text-2xl font-bold text-white">
                  {formatInrRange(58000, 95000)}{' '}
                  <span className="text-xs font-normal text-slate-400">/ month</span>
                </div>
                <div className="text-[11px] text-slate-400 mt-1 flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5 text-champagne" />
                  <span>Based on just 8–12 weekend 1-on-1 hours</span>
                </div>
              </div>

              {/* Instructor Feature Perks */}
              <div className="space-y-2 text-xs text-slate-300">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-3.5 h-3.5 text-champagne shrink-0" />
                  <span>No course curriculum creation required; teach student-brought questions</span>
                </div>
                <div className="flex items-center gap-2">
                  <Sparkles className="w-3.5 h-3.5 text-champagne shrink-0" />
                  <span>Direct corporate exposure to recruiters searching for topic masters</span>
                </div>
              </div>

              {/* Quick apply trigger */}
              <button
                type="button"
                onClick={onOpenApplication}
                className="mt-6 w-full py-2.5 text-xs font-bold text-midnight bg-white hover:bg-slate-100 rounded-lg transition-colors text-center"
              >
                Apply as a CRK1 Expert &rarr;
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
