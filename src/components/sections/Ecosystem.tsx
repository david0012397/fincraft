import React from 'react';
import { ArrowRight, CheckCircle2, Clock, Sparkles, Building2, GraduationCap, Briefcase } from 'lucide-react';
import { PageRoute } from '../../types';

interface EcosystemProps {
  onNavigate?: (page: PageRoute) => void;
}

export const Ecosystem: React.FC<EcosystemProps> = ({ onNavigate }) => {
  return (
    <section id="ecosystem" className="py-20 md:py-28 bg-alabaster border-b border-divider">
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white border border-divider text-xs font-semibold text-slate-muted uppercase tracking-wider mb-4 shadow-subtle">
            <Sparkles className="w-3.5 h-3.5 text-champagne-dark" />
            <span>Strategic Platform Roadmap</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-midnight tracking-tight mb-4">
            From Chapter Mastery to Career Opportunities.
          </h2>
          <p className="text-base sm:text-lg text-slate-muted max-w-2xl mx-auto">
            We're building a financial talent ecosystem that recognizes expertise at its source.
          </p>
        </div>

        {/* 3-Stage Timeline Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
          
          {/* Phase 01: CHAPTER-LEVEL EXAM MASTERY (Live Now) */}
          <div className="bg-white rounded-2xl border-2 border-midnight p-7 shadow-floating relative flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-xs font-black tracking-widest text-champagne-dark">
                  PHASE 01
                </span>
                <span className="px-2.5 py-1 rounded-full bg-emerald-light border border-emerald-border text-[10px] font-bold text-emerald-800 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald animate-pulse" />
                  <span>LIVE NOW</span>
                </span>
              </div>

              <div className="w-12 h-12 rounded-xl bg-midnight text-white flex items-center justify-center mb-4">
                <GraduationCap className="w-6 h-6 text-champagne" />
              </div>

              <h3 className="text-xl font-bold text-midnight mb-2">
                Chapter-Level Exam Mastery
              </h3>
              <p className="text-xs text-slate-muted leading-relaxed mb-4">
                Help international finance candidates crack their most difficult examination chapters through 1-on-1 sessions with verified practicing specialists.
              </p>

              <div className="space-y-2 text-xs text-slate pt-3 border-t border-divider">
                <div className="flex items-center gap-2 font-medium">
                  <CheckCircle2 className="w-4 h-4 text-emerald shrink-0" />
                  <span>1-on-1 on-demand chapter discovery</span>
                </div>
                <div className="flex items-center gap-2 font-medium">
                  <CheckCircle2 className="w-4 h-4 text-emerald shrink-0" />
                  <span>Personalized pedagogy matching</span>
                </div>
                <div className="flex items-center gap-2 font-medium">
                  <CheckCircle2 className="w-4 h-4 text-emerald shrink-0" />
                  <span>Transparent per-session pricing</span>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-divider flex items-center justify-between text-[11px]">
              <span className="font-bold text-midnight uppercase tracking-wider">Primary Active Focus</span>
              {onNavigate && (
                <button
                  type="button"
                  onClick={() => onNavigate('trainings')}
                  className="font-bold text-champagne-dark hover:text-midnight flex items-center gap-1"
                >
                  <span>Student Trainings</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              )}
            </div>
          </div>

          {/* Phase 02: DIRECT CORPORATE PLACEMENTS (Coming Next) */}
          <div className="bg-white/80 rounded-2xl border border-divider p-7 shadow-subtle flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-xs font-bold tracking-widest text-slate-muted">
                  PHASE 02
                </span>
                <span className="px-2.5 py-1 rounded-full bg-slate-100 text-[10px] font-bold text-slate-muted flex items-center gap-1">
                  <Clock className="w-3 h-3 text-slate-muted" />
                  <span>COMING NEXT</span>
                </span>
              </div>

              <div className="w-12 h-12 rounded-xl bg-alabaster border border-divider text-slate flex items-center justify-center mb-4">
                <Briefcase className="w-6 h-6 text-slate-muted" />
              </div>

              <h3 className="text-xl font-bold text-midnight mb-2">
                Direct Corporate Placements
              </h3>
              <p className="text-xs text-slate-muted leading-relaxed mb-4">
                Help leading audit firms, Big Four practices, and global MNCs discover outstanding finance professionals based on proven, verifiable subject-matter expertise.
              </p>

              <div className="space-y-2 text-xs text-slate-muted pt-3 border-t border-divider">
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
                  <span>Skill-based talent discovery</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
                  <span>Demonstrated technical excellence portfolio</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
                  <span>Direct recruiter introductions</span>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-divider flex items-center justify-between text-[11px]">
              <span className="font-medium text-slate-muted">Roadmap Feature &bull; Beta In Development</span>
              {onNavigate && (
                <button
                  type="button"
                  onClick={() => onNavigate('placements')}
                  className="font-bold text-midnight hover:text-champagne-dark flex items-center gap-1"
                >
                  <span>Placements</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              )}
            </div>
          </div>

          {/* Phase 03: CORPORATE FINANCE TRAINING (Future Vision) */}
          <div className="bg-white/80 rounded-2xl border border-divider p-7 shadow-subtle flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-xs font-bold tracking-widest text-slate-muted">
                  PHASE 03
                </span>
                <span className="px-2.5 py-1 rounded-full bg-slate-100 text-[10px] font-bold text-slate-muted flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-slate-muted" />
                  <span>FUTURE VISION</span>
                </span>
              </div>

              <div className="w-12 h-12 rounded-xl bg-alabaster border border-divider text-slate flex items-center justify-center mb-4">
                <Building2 className="w-6 h-6 text-slate-muted" />
              </div>

              <h3 className="text-xl font-bold text-midnight mb-2">
                Corporate Finance Academy
              </h3>
              <p className="text-xs text-slate-muted leading-relaxed mb-4">
                Deliver bespoke corporate finance training, US GAAP / IFRS convergence workshops, and technical upskilling modules for corporate finance teams.
              </p>

              <div className="space-y-2 text-xs text-slate-muted pt-3 border-t border-divider">
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
                  <span>Custom enterprise accounting workshops</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
                  <span>New accounting standard transitions</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
                  <span>Continuing Professional Education (CPE)</span>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-divider flex items-center justify-between text-[11px]">
              <span className="font-medium text-slate-muted">Long-Term Horizon &bull; Enterprise Architecture</span>
              {onNavigate && (
                <button
                  type="button"
                  onClick={() => onNavigate('partnerships')}
                  className="font-bold text-midnight hover:text-champagne-dark flex items-center gap-1"
                >
                  <span>Partnerships</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              )}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
