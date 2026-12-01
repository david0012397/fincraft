import React, { useState, useMemo } from 'react';
import {
  Briefcase,
  Building2,
  CheckCircle2,
  ArrowRight,
  Target,
  Sparkles,
  FileCheck2,
  Calculator,
  ChevronDown,
  ChevronUp,
  Info,
  ShieldCheck
} from 'lucide-react';
import {
  HIRING_ECOSYSTEMS,
  INTERVIEW_SAMPLE_QUESTIONS
} from '../../data/programs';
import { ChapterMasteryRecord, PlacementSubmission } from '../../types';

interface PlacementsPageProps {
  masteryRecords: ChapterMasteryRecord[];
  submissions: PlacementSubmission[];
  onSubmitPlacement: (sub: PlacementSubmission) => void;
  onNavigateToTrainings: () => void;
}

export const PlacementsPage: React.FC<PlacementsPageProps> = ({
  masteryRecords,
  submissions,
  onSubmitPlacement,
  onNavigateToTrainings
}) => {
  const [activeTrack, setActiveTrack] = useState<string>('Technical Accounting');
  const [revealedAnswers, setRevealedAnswers] = useState<string[]>([]);
  const [submissionMode, setSubmissionMode] = useState<'candidate' | 'recruiter'>('candidate');

  // Form fields
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [orgOrExam, setOrgOrExam] = useState('US CPA FAR & AUD Passed');
  const [targetRole, setTargetRole] = useState('Technical Accounting / Statutory Audit Associate');
  const [notes, setNotes] = useState('');
  const [lastRef, setLastRef] = useState<string | null>(null);

  // Readiness index calculated from the student's live Chapter Mastery Tracker!
  const avgMastery = useMemo(() => {
    if (!masteryRecords.length) return 50;
    return Math.round(
      masteryRecords.reduce((acc, r) => acc + r.confidencePercent, 0) / masteryRecords.length
    );
  }, [masteryRecords]);

  const confidentChaptersCount = masteryRecords.filter((m) => m.status === 'confident').length;

  const toggleAnswer = (id: string) => {
    setRevealedAnswers((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const filteredQuestions = useMemo(() => {
    return INTERVIEW_SAMPLE_QUESTIONS.filter((q) => q.track === activeTrack);
  }, [activeTrack]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const ref = `FC-PLC-${Math.floor(1000 + Math.random() * 9000)}`;
    const newSub: PlacementSubmission = {
      id: `plc-${Date.now()}`,
      reference: ref,
      submissionType: submissionMode,
      fullName: fullName.trim() || (submissionMode === 'candidate' ? 'Candidate Applicant' : 'Hiring Lead'),
      email: email.trim() || 'contact@example.com',
      organizationOrExam: orgOrExam,
      targetRole,
      notes: notes.trim(),
      submittedAt: new Date().toLocaleDateString(),
      isDemo: true
    };
    onSubmitPlacement(newSub);
    setLastRef(ref);
    setNotes('');
  };

  return (
    <div className="bg-alabaster min-h-screen">
      {/* Placements Hero */}
      <section className="pt-12 pb-16 md:pt-16 md:pb-20 bg-white border-b border-divider">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-champagne-light border border-champagne-border text-[11px] font-bold text-midnight uppercase tracking-wider mb-5">
                <Briefcase className="w-3.5 h-3.5 text-champagne-dark" />
                <span>Phase 02 Career Architecture • Prototype Preview</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-bold text-midnight tracking-tight leading-[1.14] mb-5">
                From Verified Chapter Mastery to{' '}
                <span className="font-serif italic font-normal underline decoration-champagne decoration-2 underline-offset-8">
                  Finance Careers.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-slate-muted leading-relaxed max-w-2xl mb-8">
                Resumes alone don't prove whether a candidate truly understands ASC 842 leases, multi-tier
                consolidation, or 3-statement linkages. FinCraft's Placement Cell bridges verified chapter mastery,
                technical interview simulations, and hiring pipelines across Big Four GCCs, IB desks, and FP&A teams.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => {
                    document.getElementById('interview-drills')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="px-6 py-3 text-xs sm:text-sm font-bold text-white bg-midnight hover:bg-midnight-soft rounded-xl transition-colors shadow-subtle flex items-center gap-2"
                >
                  <span>Try Technical Interview Drills</span>
                  <ArrowRight className="w-4 h-4 text-champagne" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    document.getElementById('placement-intake')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="px-6 py-3 text-xs sm:text-sm font-semibold text-midnight bg-white hover:bg-slate-50 border border-divider rounded-xl transition-colors"
                >
                  Join Talent Pool / Recruiter Drive
                </button>
              </div>
            </div>

            {/* Live Candidate Job Readiness Snapshot */}
            <div className="lg:col-span-5">
              <div className="bg-midnight text-white rounded-2xl border border-midnight-soft p-6 sm:p-7 shadow-floating">
                <div className="flex items-center justify-between pb-4 border-b border-midnight-muted mb-4">
                  <span className="text-xs font-bold uppercase tracking-wider text-champagne">
                    Live Readiness Profile Preview
                  </span>
                  <span className="px-2.5 py-0.5 rounded bg-emerald-900/70 border border-emerald-500 text-[10px] font-bold text-emerald-200">
                    Synced With Your Tracker
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3 mb-5">
                  <div className="p-3.5 rounded-xl bg-midnight-soft border border-midnight-muted">
                    <div className="text-[11px] text-slate-400">Chapter Mastery Index</div>
                    <div className="text-2xl font-bold text-white font-serif mt-0.5">{avgMastery}%</div>
                    <div className="text-[10px] text-champagne mt-1">
                      {confidentChaptersCount} of {masteryRecords.length} chapters exam-ready
                    </div>
                  </div>
                  <div className="p-3.5 rounded-xl bg-midnight-soft border border-midnight-muted">
                    <div className="text-[11px] text-slate-400">Eligibility Mapping</div>
                    <div className="text-sm font-bold text-white mt-1.5">Audit • FP&A • Advisory</div>
                    <div className="text-[10px] text-slate-300 mt-1">
                      Matched to verified domain competencies
                    </div>
                  </div>
                </div>

                <div className="space-y-2.5 text-xs text-slate-300 mb-5">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-champagne shrink-0" />
                    <span>Chapter-by-chapter competency ledger instead of generic grades</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-champagne shrink-0" />
                    <span>Timed Excel reconciliation & 3-statement diagnostic verified</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-champagne shrink-0" />
                    <span>Practitioner-assessed behavioral & variance defense readiness</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={onNavigateToTrainings}
                  className="w-full py-2.5 px-4 rounded-xl bg-white text-midnight font-bold text-xs hover:bg-slate-100 transition-colors"
                >
                  Close Skill Gaps in Student Trainings &rarr;
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4 Hiring Ecosystems */}
      <section className="py-16 md:py-20 bg-alabaster border-b border-divider">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-divider text-xs font-bold text-midnight uppercase tracking-wider mb-3">
              <Building2 className="w-3.5 h-3.5 text-champagne-dark" />
              <span>Target Finance Hiring Ecosystems</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold text-midnight tracking-tight mb-3">
              Structured Pipelines Mapped to Real Finance Desks.
            </h2>
            <p className="text-sm text-slate-muted">
              Note: FinCraft does not fabricate active corporate employer endorsements or guaranteed placement percentages. Below are the target domain pipelines our Phase 02 placement architecture is engineered to serve.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {HIRING_ECOSYSTEMS.map((eco) => (
              <div
                key={eco.id}
                className="bg-white rounded-2xl border border-divider p-6 shadow-subtle flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <h3 className="text-lg font-bold text-midnight">{eco.sector}</h3>
                    <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-[10px] font-bold text-slate-muted shrink-0">
                      {eco.timelineStatus}
                    </span>
                  </div>
                  <p className="text-xs text-slate-muted mb-4">{eco.partnerExamples}</p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-divider text-xs">
                    <div>
                      <div className="text-[10px] font-bold uppercase tracking-wider text-champagne-dark mb-2">
                        Target Roles
                      </div>
                      <ul className="space-y-1.5 text-slate">
                        {eco.targetRoles.map((role, idx) => (
                          <li key={idx} className="flex items-start gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-midnight mt-1.5 shrink-0" />
                            <span>{role}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 mb-2">
                        Verified Competencies Screened
                      </div>
                      <ul className="space-y-1.5 text-slate-muted">
                        {eco.coreCompetencies.map((comp, idx) => (
                          <li key={idx} className="flex items-start gap-1.5">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald shrink-0 mt-0.5" />
                            <span>{comp}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Domain-Specific Interview Prep Modules */}
      <section id="interview-drills" className="py-16 md:py-20 bg-white border-b border-divider">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-8">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-champagne-light border border-champagne-border text-xs font-bold text-midnight uppercase tracking-wider mb-3">
              <Target className="w-3.5 h-3.5 text-champagne-dark" />
              <span>Domain-Specific Interview Preparation</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold text-midnight tracking-tight mb-2">
              Practice Real Desk Interview Questions.
            </h2>
            <p className="text-sm text-slate-muted">
              Select a technical track to test your intuition on real-world audit, modeling, credit, and FP&A interview scenarios.
            </p>
          </div>

          {/* Track Switcher */}
          <div className="flex flex-wrap gap-2 mb-6">
            {(['Technical Accounting', 'Excel & Modeling', 'Case & Credit', 'FP&A Defense'] as const).map(
              (track) => (
                <button
                  key={track}
                  type="button"
                  onClick={() => setActiveTrack(track)}
                  className={`px-4 py-2 text-xs font-bold rounded-full transition-colors ${
                    activeTrack === track
                      ? 'bg-midnight text-white shadow-subtle'
                      : 'bg-alabaster text-slate-muted hover:text-midnight border border-divider'
                  }`}
                >
                  {track}
                </button>
              )
            )}
          </div>

          {/* Question Cards */}
          <div className="space-y-4 max-w-4xl">
            {filteredQuestions.map((q) => {
              const isRevealed = revealedAnswers.includes(q.id);
              return (
                <div
                  key={q.id}
                  className="p-6 rounded-2xl bg-alabaster border border-divider space-y-4"
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-champagne-dark uppercase tracking-wider">
                      {q.track}
                    </span>
                    <span className="px-2.5 py-0.5 rounded bg-white border border-divider font-semibold text-slate">
                      Level: {q.difficulty}
                    </span>
                  </div>

                  <p className="text-sm sm:text-base font-bold text-midnight leading-relaxed">
                    {q.prompt}
                  </p>

                  <div className="text-xs text-slate-muted bg-white p-3 rounded-xl border border-divider">
                    <strong className="text-midnight">Interviewer Hint:</strong> {q.hint}
                  </div>

                  <div>
                    <button
                      type="button"
                      onClick={() => toggleAnswer(q.id)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-midnight text-white text-xs font-bold hover:bg-midnight-soft transition-colors"
                    >
                      <span>{isRevealed ? 'Hide Model Answer' : 'Reveal Specialist Model Answer'}</span>
                      {isRevealed ? (
                        <ChevronUp className="w-3.5 h-3.5 text-champagne" />
                      ) : (
                        <ChevronDown className="w-3.5 h-3.5 text-champagne" />
                      )}
                    </button>

                    {isRevealed && (
                      <div className="mt-4 p-4 rounded-xl bg-emerald-light/40 border border-emerald-border text-xs text-slate leading-relaxed">
                        <strong className="text-emerald-900 block mb-1">
                          High-Scoring Candidate Response:
                        </strong>
                        {q.modelAnswer}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Candidate Talent Pool & Recruiter Intake */}
      <section id="placement-intake" className="py-16 md:py-20 bg-alabaster border-b border-divider">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl border border-divider p-6 sm:p-8 shadow-elevated">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-divider mb-6">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-champagne-dark">
                  Placement Cell Intake (Demo)
                </span>
                <h2 className="text-xl font-bold text-midnight mt-0.5">
                  Register for Phase 02 Talent Discovery
                </h2>
              </div>
              <div className="flex p-1 bg-alabaster rounded-xl border border-divider text-xs font-bold shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    setSubmissionMode('candidate');
                    setOrgOrExam('US CPA Candidate');
                    setTargetRole('Statutory Audit / Technical Accounting');
                    setLastRef(null);
                  }}
                  className={`px-3 py-1.5 rounded-lg transition-colors ${
                    submissionMode === 'candidate'
                      ? 'bg-midnight text-white'
                      : 'text-slate-muted hover:text-midnight'
                  }`}
                >
                  Candidate
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSubmissionMode('recruiter');
                    setOrgOrExam('Audit / Corporate Finance Team');
                    setTargetRole('Hiring FP&A / GAAP Specialists');
                    setLastRef(null);
                  }}
                  className={`px-3 py-1.5 rounded-lg transition-colors ${
                    submissionMode === 'recruiter'
                      ? 'bg-midnight text-white'
                      : 'text-slate-muted hover:text-midnight'
                  }`}
                >
                  Recruiter / Employer
                </button>
              </div>
            </div>

            {!lastRef ? (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs text-slate">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="font-bold text-midnight block mb-1">
                      {submissionMode === 'candidate' ? 'Candidate Full Name *' : 'Recruiter / Hiring Lead Name *'}
                    </label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder={submissionMode === 'candidate' ? 'e.g., Neha Sharma' : 'e.g., Vikram Rao'}
                      className="w-full bg-alabaster border border-divider rounded-xl p-2.5 text-midnight focus:bg-white focus:border-midnight"
                    />
                  </div>
                  <div>
                    <label className="font-bold text-midnight block mb-1">Email Address *</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@example.com"
                      className="w-full bg-alabaster border border-divider rounded-xl p-2.5 text-midnight focus:bg-white focus:border-midnight"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="font-bold text-midnight block mb-1">
                      {submissionMode === 'candidate' ? 'Certification Status' : 'Firm / Company Name'}
                    </label>
                    <input
                      type="text"
                      value={orgOrExam}
                      onChange={(e) => setOrgOrExam(e.target.value)}
                      className="w-full bg-alabaster border border-divider rounded-xl p-2.5 text-midnight focus:bg-white focus:border-midnight"
                    />
                  </div>
                  <div>
                    <label className="font-bold text-midnight block mb-1">
                      {submissionMode === 'candidate' ? 'Target Role / Function' : 'Roles Hiring For'}
                    </label>
                    <input
                      type="text"
                      value={targetRole}
                      onChange={(e) => setTargetRole(e.target.value)}
                      className="w-full bg-alabaster border border-divider rounded-xl p-2.5 text-midnight focus:bg-white focus:border-midnight"
                    />
                  </div>
                </div>

                <div>
                  <label className="font-bold text-midnight block mb-1">
                    {submissionMode === 'candidate'
                      ? 'Key Chapters / Practical Tools Mastered'
                      : 'Competencies & Hiring Timeline'}
                  </label>
                  <textarea
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder={
                      submissionMode === 'candidate'
                        ? 'e.g., ASC 842 Leases, Cash Flow Statements, 3-Statement Excel modeling'
                        : 'e.g., Seeking 4 associates with strong IFRS consolidation & Power BI proficiency'
                    }
                    className="w-full bg-alabaster border border-divider rounded-xl p-2.5 text-midnight focus:bg-white focus:border-midnight"
                  />
                </div>

                <div className="p-3 rounded-xl bg-slate-50 border border-divider flex items-start gap-2 text-[11px] text-slate-muted">
                  <Info className="w-4 h-4 text-champagne-dark shrink-0 mt-0.5" />
                  <span>
                    Prototype boundary: Submissions are persisted locally to showcase the placement intake workflow; no external employer dispatch is active yet.
                  </span>
                </div>

                <button
                  type="submit"
                  className="w-full sm:w-auto px-6 py-3 rounded-xl bg-midnight text-white font-bold hover:bg-midnight-soft transition-colors"
                >
                  {submissionMode === 'candidate'
                    ? 'Submit Candidate Profile (Demo)'
                    : 'Submit Recruiter Drive Inquiry (Demo)'}
                </button>
              </form>
            ) : (
              <div className="text-center py-4 space-y-3 text-xs">
                <CheckCircle2 className="w-10 h-10 text-emerald mx-auto" />
                <h3 className="text-lg font-bold text-midnight">Placement Registration Recorded (Demo)</h3>
                <p className="text-slate-muted">
                  Reference: <strong className="font-mono text-midnight">{lastRef}</strong>
                </p>
                <button
                  type="button"
                  onClick={() => setLastRef(null)}
                  className="px-5 py-2 rounded-xl bg-alabaster border border-divider font-bold text-midnight hover:border-midnight"
                >
                  Submit Another Entry
                </button>
              </div>
            )}

            {submissions.length > 0 && (
              <div className="mt-6 pt-5 border-t border-divider">
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-muted mb-2 flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald" />
                  <span>Saved Demo Submissions ({submissions.length})</span>
                </div>
                <div className="space-y-2 text-xs">
                  {submissions.slice(0, 3).map((s) => (
                    <div key={s.id} className="p-2.5 rounded-xl bg-alabaster border border-divider flex justify-between items-center">
                      <div>
                        <span className="font-bold text-midnight">{s.fullName}</span>{' '}
                        <span className="text-slate-muted">({s.submissionType}) &bull; {s.targetRole}</span>
                      </div>
                      <span className="font-mono text-[11px] font-bold text-midnight">{s.reference}</span>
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
