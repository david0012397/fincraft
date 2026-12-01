import React, { useState } from 'react';
import {
  Building2,
  GraduationCap,
  Handshake,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Layers,
  BarChart3,
  Globe,
  Info
} from 'lucide-react';
import { PARTNERSHIP_PROGRAMS } from '../../data/programs';
import { PartnershipInquiry } from '../../types';

interface PartnershipsPageProps {
  inquiries: PartnershipInquiry[];
  onSubmitInquiry: (inq: PartnershipInquiry) => void;
}

export const PartnershipsPage: React.FC<PartnershipsPageProps> = ({
  inquiries,
  onSubmitInquiry
}) => {
  const [selectedProgram, setSelectedProgram] = useState<'university' | 'corporate' | 'institutional'>('university');
  const [organizationName, setOrganizationName] = useState('');
  const [contactName, setContactName] = useState('');
  const [email, setEmail] = useState('');
  const [cohortSize, setCohortSize] = useState('50–150 learners / year');
  const [goals, setGoals] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const activeProgramData =
    PARTNERSHIP_PROGRAMS.find((p) => p.id === selectedProgram) || PARTNERSHIP_PROGRAMS[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const ref = `FC-PRT-${Math.floor(1000 + Math.random() * 9000)}`;
    const newInquiry: PartnershipInquiry = {
      id: `prt-${Date.now()}`,
      reference: ref,
      programType: selectedProgram,
      organizationName: organizationName.trim() || 'Partner Institution',
      contactName: contactName.trim() || 'Program Lead',
      email: email.trim() || 'partner@example.com',
      cohortSize,
      goals: goals.trim() || 'Co-creating chapter-level readiness and corporate finance workshops.',
      submittedAt: new Date().toLocaleDateString(),
      isDemo: true
    };
    onSubmitInquiry(newInquiry);
    setSubmittedRef(ref);
  };

  return (
    <div className="bg-alabaster min-h-screen">
      {/* Partnerships Hero */}
      <section className="pt-12 pb-16 md:pt-16 md:pb-20 bg-white border-b border-divider">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-champagne-light border border-champagne-border text-[11px] font-bold text-midnight uppercase tracking-wider mb-5">
              <Handshake className="w-3.5 h-3.5 text-champagne-dark" />
              <span>Institutional & Enterprise Collaboration</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-bold text-midnight tracking-tight leading-[1.14] mb-5">
              Partner With FinCraft Across Academia,{' '}
              <span className="font-serif italic font-normal underline decoration-champagne decoration-2 underline-offset-8">
                Enterprises & Institutes.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-muted leading-relaxed max-w-2xl mb-8">
              Embed practicing finance expertise directly into university degrees, corporate L&D academies,
              and study centers—supported by diagnostic readiness analytics, LMS interoperability, and
              strict governance standards.
            </p>

            <div className="flex flex-wrap gap-3">
              {PARTNERSHIP_PROGRAMS.map((prog) => (
                <button
                  key={prog.id}
                  type="button"
                  onClick={() => {
                    setSelectedProgram(prog.id);
                    setSubmittedRef(null);
                    document.getElementById('partnership-blueprint')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-colors ${
                    selectedProgram === prog.id
                      ? 'bg-midnight text-white shadow-subtle'
                      : 'bg-alabaster text-midnight border border-divider hover:border-midnight'
                  }`}
                >
                  {prog.title}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3 Partnership Pillars Overview */}
      <section className="py-16 md:py-20 bg-alabaster border-b border-divider">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
            {PARTNERSHIP_PROGRAMS.map((prog, index) => {
              const isActive = selectedProgram === prog.id;
              return (
                <div
                  key={prog.id}
                  className={`rounded-2xl p-6 sm:p-7 flex flex-col justify-between transition-all ${
                    isActive
                      ? 'bg-white border-2 border-midnight shadow-floating'
                      : 'bg-white/90 border border-divider shadow-subtle'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="font-mono text-xs font-bold text-champagne-dark">
                        TRACK 0{index + 1}
                      </span>
                      <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-alabaster border border-divider text-slate-muted">
                        {prog.id === 'university'
                          ? 'Academia'
                          : prog.id === 'corporate'
                          ? 'Enterprise L&D'
                          : 'Study Centers'}
                      </span>
                    </div>

                    <h2 className="text-xl font-bold text-midnight mb-1.5">{prog.title}</h2>
                    <p className="text-xs font-semibold text-champagne-dark mb-3">{prog.audience}</p>
                    <p className="text-xs text-slate-muted leading-relaxed mb-5">{prog.summary}</p>

                    <div className="space-y-2 border-t border-divider pt-4 text-xs text-slate">
                      {prog.keyDeliverables.map((del, i) => (
                        <div key={i} className="flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald shrink-0 mt-0.5" />
                          <span>{del}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setSelectedProgram(prog.id);
                      setSubmittedRef(null);
                      document.getElementById('partnership-inquiry')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className={`mt-6 w-full py-2.5 px-4 rounded-xl text-xs font-bold transition-colors flex items-center justify-center gap-2 ${
                      isActive
                        ? 'bg-midnight text-white hover:bg-midnight-soft'
                        : 'bg-alabaster text-midnight border border-divider hover:border-midnight'
                    }`}
                  >
                    <span>Select {prog.id === 'university' ? 'University' : prog.id === 'corporate' ? 'Corporate' : 'Institute'} Track</span>
                    <ArrowRight className="w-3.5 h-3.5 text-champagne" />
                  </button>
                </div>
              );
            })}
          </div>

          {/* Systemic Architecture & Interoperability Pillars */}
          <div id="partnership-blueprint" className="bg-white rounded-2xl border border-divider p-6 sm:p-8 shadow-subtle">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5">
                <span className="text-[10px] font-bold uppercase tracking-wider text-champagne-dark block mb-2">
                  Platform Infrastructure Blueprint
                </span>
                <h3 className="text-2xl font-bold text-midnight mb-3">
                  Enterprise & Campus-Grade Collaboration Stack.
                </h3>
                <p className="text-xs text-slate-muted leading-relaxed">
                  Built to integrate smoothly with institutional LMS portals, corporate learning experience platforms,
                  and cross-border billing requirements without compromising compliance or academic integrity.
                </p>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="p-4 rounded-xl bg-alabaster border border-divider">
                  <div className="font-bold text-midnight mb-1 flex items-center gap-1.5">
                    <Layers className="w-4 h-4 text-champagne-dark" />
                    <span>LMS / LXP & SSO Readiness</span>
                  </div>
                  <p className="text-slate-muted">
                    Planned LTI 1.3 and SSO compatibility with university portals (Canvas, Moodle) and corporate LXPs.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-alabaster border border-divider">
                  <div className="font-bold text-midnight mb-1 flex items-center gap-1.5">
                    <BarChart3 className="w-4 h-4 text-champagne-dark" />
                    <span>Cohort Mastery & ROI Analytics</span>
                  </div>
                  <p className="text-slate-muted">
                    Granular reporting on chapter diagnostic gaps, attendance, and competency progression.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-alabaster border border-divider">
                  <div className="font-bold text-midnight mb-1 flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-emerald" />
                    <span>Regulatory & Privacy Guardrails</span>
                  </div>
                  <p className="text-slate-muted">
                    Respects university accreditation boundaries and data privacy norms across student cohorts.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-alabaster border border-divider">
                  <div className="font-bold text-midnight mb-1 flex items-center gap-1.5">
                    <Globe className="w-4 h-4 text-emerald" />
                    <span>Cross-Border Cohort Flexibility</span>
                  </div>
                  <p className="text-slate-muted">
                    Timezone-adaptive scheduling and transparent per-seat or per-chapter institutional billing.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Partnership Proposal Inquiry Form */}
      <section id="partnership-inquiry" className="py-16 md:py-20 bg-white border-b border-divider">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-alabaster rounded-2xl border border-divider p-6 sm:p-8 shadow-elevated">
            <div className="pb-5 border-b border-divider mb-6">
              <span className="text-[10px] font-bold uppercase tracking-wider text-champagne-dark">
                Selected Track: {activeProgramData.title}
              </span>
              <h2 className="text-xl font-bold text-midnight mt-0.5">
                Request an Institutional Partnership Proposal (Demo)
              </h2>
              <p className="text-xs text-slate-muted mt-1">
                Architecture highlights: {activeProgramData.platformArchitecture.join(' • ')}
              </p>
            </div>

            {!submittedRef ? (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs text-slate">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="font-bold text-midnight block mb-1">Partnership Track</label>
                    <select
                      value={selectedProgram}
                      onChange={(e) => setSelectedProgram(e.target.value as any)}
                      className="w-full bg-white border border-divider rounded-xl p-2.5 text-midnight font-semibold"
                    >
                      <option value="university">Universities & Commerce Colleges</option>
                      <option value="corporate">Corporate L&D & Finance Teams</option>
                      <option value="institutional">Finance Institutes & Coaching Centers</option>
                    </select>
                  </div>

                  <div>
                    <label className="font-bold text-midnight block mb-1">Estimated Cohort Size</label>
                    <select
                      value={cohortSize}
                      onChange={(e) => setCohortSize(e.target.value)}
                      className="w-full bg-white border border-divider rounded-xl p-2.5 text-midnight font-semibold"
                    >
                      <option>20–50 learners / year</option>
                      <option>50–150 learners / year</option>
                      <option>150–500 learners / year</option>
                      <option>500+ enterprise or campus rollout</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="font-bold text-midnight block mb-1">Institution / Company Name *</label>
                    <input
                      type="text"
                      required
                      value={organizationName}
                      onChange={(e) => setOrganizationName(e.target.value)}
                      placeholder="e.g., Horizon School of Commerce / FinCorp GCC"
                      className="w-full bg-white border border-divider rounded-xl p-2.5 text-midnight focus:border-midnight"
                    />
                  </div>
                  <div>
                    <label className="font-bold text-midnight block mb-1">Contact Person & Role *</label>
                    <input
                      type="text"
                      required
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder="e.g., Dr. Meera Nair, Dean / L&D Head"
                      className="w-full bg-white border border-divider rounded-xl p-2.5 text-midnight focus:border-midnight"
                    />
                  </div>
                </div>

                <div>
                  <label className="font-bold text-midnight block mb-1">Official Email Address *</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="dean@institution.example"
                    className="w-full bg-white border border-divider rounded-xl p-2.5 text-midnight focus:border-midnight"
                  />
                </div>

                <div>
                  <label className="font-bold text-midnight block mb-1">Program Objectives & Target Chapters</label>
                  <textarea
                    rows={3}
                    value={goals}
                    onChange={(e) => setGoals(e.target.value)}
                    placeholder="Describe your curriculum goals (e.g., US GAAP / IFRS practical workshops, campus placement readiness, or 1-on-1 chapter augmentation)."
                    className="w-full bg-white border border-divider rounded-xl p-2.5 text-midnight focus:border-midnight"
                  />
                </div>

                <div className="p-3 rounded-xl bg-white border border-divider flex items-start gap-2 text-[11px] text-slate-muted">
                  <Info className="w-4 h-4 text-champagne-dark shrink-0 mt-0.5" />
                  <span>
                    Prototype boundary: This inquiry is stored locally in your browser to demonstrate partner onboarding.
                  </span>
                </div>

                <button
                  type="submit"
                  className="px-6 py-3 rounded-xl bg-midnight text-white font-bold hover:bg-midnight-soft transition-colors"
                >
                  Submit Partnership Proposal (Demo)
                </button>
              </form>
            ) : (
              <div className="text-center py-6 space-y-3 text-xs">
                <CheckCircle2 className="w-10 h-10 text-emerald mx-auto" />
                <h3 className="text-lg font-bold text-midnight">Partnership Proposal Logged (Demo)</h3>
                <p className="text-slate-muted">
                  Reference: <strong className="font-mono text-midnight">{submittedRef}</strong>
                </p>
                <p className="text-slate-muted max-w-md mx-auto">
                  Your inquiry for <strong>{activeProgramData.title}</strong> has been saved locally.
                </p>
                <button
                  type="button"
                  onClick={() => setLastRefReset(setSubmittedRef)}
                  className="px-5 py-2 rounded-xl bg-white border border-divider font-bold text-midnight hover:border-midnight"
                >
                  Submit Another Proposal
                </button>
              </div>
            )}

            {inquiries.length > 0 && (
              <div className="mt-6 pt-5 border-t border-divider">
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-muted mb-2">
                  Saved Partnership Proposals ({inquiries.length})
                </div>
                <div className="space-y-2 text-xs">
                  {inquiries.slice(0, 3).map((inq) => (
                    <div key={inq.id} className="p-3 rounded-xl bg-white border border-divider flex justify-between items-center">
                      <div>
                        <span className="font-bold text-midnight">{inq.organizationName}</span>{' '}
                        <span className="text-slate-muted">({inq.programType}) &bull; {inq.cohortSize}</span>
                      </div>
                      <span className="font-mono text-[11px] font-bold text-midnight">{inq.reference}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

function setLastRefReset(setter: React.Dispatch<React.SetStateAction<string | null>>) {
  setter(null);
}
