import React, { useMemo, useState } from 'react';
import {
  GraduationCap,
  Clock,
  ShieldCheck,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Search
} from 'lucide-react';
import { FACULTY_ROLES, FACULTY_ROLE_CATEGORIES, type FacultyRole } from '../../data/facultyRoles';

interface EducatorSectionProps {
  onOpenApplication: (facultyRoleId?: string) => void;
}

export const EducatorSection: React.FC<EducatorSectionProps> = ({
  onOpenApplication
}) => {
  const [selectedCategory, setSelectedCategory] = useState<'All' | FacultyRole['category']>('All');
  const [roleSearch, setRoleSearch] = useState('');

  const filteredRoles = useMemo(() => {
    const q = roleSearch.trim().toLowerCase();
    return FACULTY_ROLES.filter((r) => {
      if (selectedCategory !== 'All' && r.category !== selectedCategory) return false;
      if (
        q &&
        !r.id.toLowerCase().includes(q) &&
        !r.role.toLowerCase().includes(q) &&
        !r.coreTopicOwnership.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [selectedCategory, roleSearch]);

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

      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">

          {/* Left Column: Editorial Value Proposition */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-midnight-soft border border-champagne/30 text-xs font-semibold text-champagne tracking-wider uppercase mb-6">
              <GraduationCap className="w-3.5 h-3.5 text-champagne" />
              <span>For Practicing Finance Experts &bull; 30 Faculty Roles (F01–F30)</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-tight mb-6">
              Your Best Two Chapters Deserve Their Own{' '}
              <span className="font-serif italic font-normal text-champagne">Classroom.</span>
            </h2>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl mb-8">
              Stop carrying an entire syllabus. Choose your exact specialisation from our 30 structured faculty roles (F01–F30), create your own schedule, and help serious finance candidates master difficult concepts.
            </p>

            {/* 4 Core Value Points */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full mb-10">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-champagne shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-xs font-bold text-white uppercase tracking-wider">30 Specialist Faculty Roles</h3>
                  <p className="text-xs text-slate-400 mt-0.5">Every teacher is classified into a clear F01–F30 role with defined core topic ownership.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-champagne shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-xs font-bold text-white uppercase tracking-wider">Independent Session Pricing</h3>
                  <p className="text-xs text-slate-400 mt-0.5">Flexible honorarium structure — Contact for details.</p>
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
                  <p className="text-xs text-slate-400 mt-0.5">Build a verified public profile celebrating your subject matter depth in accounting &amp; finance.</p>
                </div>
              </div>
            </div>

            {/* CTA Button */}
            <button
              type="button"
              onClick={() => onOpenApplication()}
              className="px-8 py-4 text-sm font-bold text-midnight bg-champagne hover:bg-champagne/90 active:scale-[0.99] rounded-xl transition-all shadow-glow-champagne flex items-center gap-2 group"
            >
              <span>Become a CRK1 Expert</span>
              <ArrowRight className="w-4 h-4 text-midnight transition-transform group-hover:translate-x-1" />
            </button>
            <span className="text-[11px] text-slate-400 mt-2">
              Selective onboarding &bull; Role-classified into F01–F30 on submission
            </span>
          </div>

          {/* Right Column: Standards Card */}
          <div className="lg:col-span-5">
            <div className="bg-midnight-soft rounded-2xl border border-midnight-muted p-6 sm:p-7 shadow-floating relative">
              <div className="flex items-center justify-between pb-4 border-b border-midnight-muted mb-4">
                <div className="text-xs font-bold uppercase tracking-wider text-champagne">
                  Founder-Checked Standards
                </div>
                <div className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-midnight border border-champagne/30 text-[11px] text-champagne font-bold">
                  <ShieldCheck className="w-3.5 h-3.5 text-champagne" />
                  <span>30 Faculty Tracks</span>
                </div>
              </div>

              <h3 className="text-lg font-bold text-white mb-2">
                Chapter-Focused Teaching Only
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed mb-4">
                CRK1 separates every incoming teacher profile into one of 30 structured faculty roles (F01–F30) based on their exact topic mastery, while our team assigns students to your available slots.
              </p>

              <div className="space-y-2.5 text-xs text-slate-300 mb-5">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-3.5 h-3.5 text-champagne shrink-0" />
                  <span>Teach only your strongest chapters with clear session structures</span>
                </div>
                <div className="flex items-center gap-2">
                  <Sparkles className="w-3.5 h-3.5 text-champagne shrink-0" />
                  <span>CRK1 assigns matched students based on chapter &amp; slot</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5 text-champagne shrink-0" />
                  <span>Flexible weekly slots for 60-min 1-on-1 &amp; 90-min group sessions</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onOpenApplication()}
                className="w-full py-2.5 text-xs font-bold text-midnight bg-white hover:bg-slate-100 rounded-lg transition-colors text-center"
              >
                Apply as a CRK1 Expert &rarr;
              </button>
            </div>
          </div>

        </div>

        {/* 30 Faculty Roles Directory (F01-F30) */}
        <div className="bg-midnight-soft/90 rounded-2xl border border-midnight-muted p-6 sm:p-8 space-y-5">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-champagne">
                Faculty Hiring Matrix &bull; F01 to F30
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-white mt-1">
                30 Specialist Faculty Roles &amp; Core Topic Ownership
              </h3>
            </div>

            <div className="relative w-full lg:w-72">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={roleSearch}
                onChange={(e) => setRoleSearch(e.target.value)}
                placeholder="Search F01–F30 or topic..."
                className="w-full pl-9 pr-3 py-2 text-xs bg-midnight border border-midnight-muted rounded-xl text-white placeholder:text-slate-400 focus:outline-none focus:border-champagne"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedCategory('All')}
              className={`px-3 py-1.5 rounded-full text-xs font-bold border transition-colors ${
                selectedCategory === 'All'
                  ? 'bg-champagne text-midnight border-champagne'
                  : 'bg-midnight text-slate-300 border-midnight-muted hover:text-white'
              }`}
            >
              All Roles ({FACULTY_ROLES.length})
            </button>
            {FACULTY_ROLE_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-full text-xs font-bold border transition-colors ${
                  selectedCategory === cat
                    ? 'bg-champagne text-midnight border-champagne'
                    : 'bg-midnight text-slate-300 border-midnight-muted hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 max-h-[420px] overflow-y-auto pr-1">
            {filteredRoles.map((fr) => (
              <div
                key={fr.id}
                className="p-4 rounded-xl bg-midnight border border-midnight-muted hover:border-champagne/60 transition-colors flex flex-col justify-between gap-3"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded bg-champagne/20 text-champagne border border-champagne/40">
                      {fr.id}
                    </span>
                    <span className="text-[10px] text-slate-400 font-medium truncate">
                      {fr.category}
                    </span>
                  </div>
                  <h4 className="text-sm font-bold text-white leading-snug">{fr.role}</h4>
                  <p className="text-[11px] text-slate-300 mt-1.5 leading-relaxed">
                    {fr.coreTopicOwnership}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenApplication(fr.id)}
                  className="text-left text-[11px] font-bold text-champagne hover:text-white inline-flex items-center gap-1 pt-2 border-t border-white/10"
                >
                  <span>Apply for {fr.id}</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
