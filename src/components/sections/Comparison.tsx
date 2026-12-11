import React from 'react';
import { XCircle, CheckCircle2, ArrowRight, UserX, UserCheck, ShieldAlert, Zap } from 'lucide-react';
import { useCurrency } from '../../contexts/CurrencyContext';

export const Comparison: React.FC = () => {
  const { formatInrRange } = useCurrency();
  return (
    <section id="how-it-works" className="py-20 md:py-28 bg-alabaster border-b border-divider">
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-divider text-xs font-semibold text-slate-muted uppercase tracking-wider mb-4 shadow-subtle">
            <span className="w-2 h-2 rounded-full bg-champagne" />
            <span>Structural Shift In Finance Education</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-midnight tracking-tight mb-4">
            Stop Paying for What You Don't Need.
          </h2>
          <p className="text-base sm:text-lg text-slate-muted max-w-2xl mx-auto">
            Your weak chapters deserve stronger teachers, not longer batches.
          </p>
        </div>

        {/* Side-by-Side Comparison Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch mb-16 max-w-5xl mx-auto">
          
          {/* Left Card: Legacy Coaching (Muted Neutral Card) */}
          <div className="bg-white/80 rounded-2xl border border-divider p-8 sm:p-10 flex flex-col justify-between shadow-subtle relative overflow-hidden">
            <div>
              {/* Header */}
              <div className="flex items-center justify-between pb-6 border-b border-divider mb-6">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-muted">
                    Legacy Coaching Model
                  </span>
                  <h3 className="text-2xl font-bold text-slate mt-1">
                    One Teacher. An Entire Syllabus.
                  </h3>
                </div>
                <div className="text-right">
                  <div className="text-xs text-slate-muted">Cost per batch</div>
                  <div className="text-sm font-bold text-slate">
                    Full-batch fees
                  </div>
                </div>
              </div>

              {/* Problems list */}
              <ul className="space-y-4 text-sm text-slate-muted">
                <li className="flex items-start gap-3">
                  <XCircle className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-slate font-semibold">Full-course commitment:</strong>{' '}
                    Forced to buy 400+ hours of lecture videos when you only need help with 2 difficult chapters.
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <XCircle className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-slate font-semibold">Fixed batch schedules:</strong>{' '}
                     rigid 7:00 AM or weekend classes that clash with your full-time accounting or audit work.
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <XCircle className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-slate font-semibold">Generic teaching pace:</strong>{' '}
                    Speed is dictated by the middle of a 100-student room; complex standards get rushed to finish syllabus on time.
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <XCircle className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-slate font-semibold">Uneven chapter expertise:</strong>{' '}
                    A taxation guru is expected to teach complex multi-tier group consolidation and quantitative derivatives.
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <XCircle className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-slate font-semibold">Zero personal diagnosis:</strong>{' '}
                    Doubt clearance is relegated to junior coordinators who haven't practiced in the field.
                  </div>
                </li>
              </ul>
            </div>

            {/* Bottom visual indicator */}
            <div className="mt-8 pt-6 border-t border-divider bg-slate-50 -mx-8 sm:-mx-10 -mb-8 sm:-mb-10 p-6 rounded-b-2xl">
              <div className="text-xs font-semibold text-slate-muted mb-2 uppercase tracking-wide">
                Structural Flow
              </div>
              <div className="flex items-center gap-2 text-xs font-medium text-slate">
                <span className="px-2.5 py-1 bg-white border border-divider rounded-md">1 General Instructor</span>
                <span className="text-slate-muted">&rarr;</span>
                <span className="px-2.5 py-1 bg-white border border-divider rounded-md">16 Chapters (Uneven Depth)</span>
              </div>
            </div>
          </div>

          {/* Right Card: CRK1 (Elevated Champagne & Midnight Accents) */}
          <div className="bg-white rounded-2xl border-2 border-champagne/40 p-8 sm:p-10 flex flex-col justify-between shadow-floating relative overflow-hidden">
            {/* Top highlight ribbon */}
            <div className="absolute top-0 right-0 bg-midnight text-white text-[11px] font-bold px-4 py-1 rounded-bl-xl tracking-wider uppercase flex items-center gap-1.5">
              <Zap className="w-3 h-3 text-champagne" />
              <span>The CRK1 Way</span>
            </div>

            <div>
              {/* Header */}
              <div className="flex items-center justify-between pb-6 border-b border-divider mb-6">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-champagne-dark">
                    Chapter-Level Marketplace
                  </span>
                  <h3 className="text-2xl font-bold text-midnight mt-1">
                    One Specialist. One Chapter. Complete Focus.
                  </h3>
                </div>
                <div className="text-right">
                  <div className="text-xs text-slate-muted">Pay per session</div>
                  <div className="text-sm font-bold text-emerald">
                    <a
                      href="https://wa.me/919811400000?text=Hello%20CRK1%2C%20I%20would%20like%20to%20know%20per-session%20pricing%20details."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline hover:text-midnight"
                    >
                      Contact for details
                    </a>
                  </div>
                </div>
              </div>

              {/* Benefits list */}
              <ul className="space-y-4 text-sm text-slate">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-midnight font-bold">Select the exact chapter:</strong>{' '}
                    Book only the specific standards causing you anxiety (e.g., ASC 230 Cash Flows or IFRS 10 Consolidation).
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-midnight font-bold">Practicing subject masters:</strong>{' '}
                    Learn from Big Four directors and CFA charterholders who deal with those specific standards in daily corporate practice.
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-midnight font-bold">Personalized 1-on-1 pacing:</strong>{' '}
                    The session moves at your exact cognitive rhythm, targeting your specific misunderstandings and traps.
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-midnight font-bold">Flexible on-demand slots:</strong>{' '}
                    Pick early mornings, late evenings, or weekend slots that fit your busy schedule.
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-midnight font-bold">Tailored to your learning style:</strong>{' '}
                    Choose visual flowcharts, step-by-step fundamental derivations, or rapid exam simulation drills.
                  </div>
                </li>
              </ul>
            </div>

            {/* Bottom visual indicator */}
            <div className="mt-8 pt-6 border-t border-divider bg-champagne-light/50 -mx-8 sm:-mx-10 -mb-8 sm:-mb-10 p-6 rounded-b-2xl">
              <div className="text-xs font-semibold text-champagne-dark mb-2 uppercase tracking-wide">
                Structural Flow
              </div>
              <div className="flex flex-wrap items-center gap-1.5 text-xs font-semibold text-midnight">
                <span className="px-2.5 py-1 bg-white border border-champagne-border rounded-md">Chapter Specialist A</span>
                <span className="text-slate-muted">&rarr;</span>
                <span className="px-2.5 py-1 bg-white border border-champagne-border rounded-md">Targeted Chapter</span>
                <span className="text-slate-muted">&rarr;</span>
                <span className="px-2.5 py-1 bg-emerald text-white rounded-md">Concept Breakthrough</span>
              </div>
            </div>
          </div>

        </div>

        {/* Closing Editorial Statement */}
        <div className="text-center max-w-2xl mx-auto pt-4">
          <blockquote className="text-base sm:text-lg font-serif italic text-midnight leading-relaxed">
            "Because being a great finance professional doesn't automatically make someone the best teacher for every chapter."
          </blockquote>
          <p className="text-xs text-slate-muted mt-2 uppercase tracking-wider font-semibold">
            The Philosophy of Disaggregated Professional Education
          </p>
        </div>

      </div>
    </section>
  );
};
