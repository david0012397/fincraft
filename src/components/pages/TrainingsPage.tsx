import React, { useState, useMemo, useRef, useEffect } from 'react';
import {
  BookOpen,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  Clock,
  Layers,
  Award,
  BarChart3,
  FileSpreadsheet,
  ShieldCheck,
  X,
  Info
} from 'lucide-react';
import {
  CORPORATE_READINESS_PHASES,
  TRAINING_TRACKS,
  READINESS_CHECKLIST_ITEMS
} from '../../data/programs';
import { TrainingCategory, TrainingInquiry, TrainingTrack } from '../../types';
import { useCurrency } from '../../contexts/CurrencyContext';

interface TrainingsPageProps {
  inquiries: TrainingInquiry[];
  onSubmitInquiry: (inquiry: TrainingInquiry) => void;
  onOpenDiagnostic: () => void;
  onNavigateHomeMarketplace: () => void;
}

const CATEGORIES: TrainingCategory[] = [
  'All',
  'Financial Modeling & Excel',
  'Audit & Tax Practice',
  'Tech & Analytics',
  'Certification Mastery'
];

export const TrainingsPage: React.FC<TrainingsPageProps> = ({
  inquiries,
  onSubmitInquiry,
  onOpenDiagnostic,
  onNavigateHomeMarketplace
}) => {
  const [selectedCategory, setSelectedCategory] = useState<TrainingCategory>('All');
  const { formatFromInr } = useCurrency();

  const formatFeeEstimate = (estimate: string) => {
    const match = estimate.match(/₹([\d,]+)(.*)/);
    if (!match) return estimate;
    const amt = Number(match[1].replace(/,/g, ''));
    return `${formatFromInr(amt)}${match[2] || ''}`;
  };
  const [checkedSkills, setCheckedSkills] = useState<string[]>(['rc-2']);
  const [activeTrack, setActiveTrack] = useState<TrainingTrack | null>(null);

  // Enrollment inquiry modal state
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [studentName, setStudentName] = useState('');
  const [email, setEmail] = useState('');
  const [certGoal, setCertGoal] = useState('US CPA Candidate');
  const [preferredFormat, setPreferredFormat] = useState('Weekend Live Cohort Lab');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (activeTrack) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [activeTrack]);

  const filteredTracks = useMemo(() => {
    if (selectedCategory === 'All') return TRAINING_TRACKS;
    return TRAINING_TRACKS.filter((t) => t.category === selectedCategory);
  }, [selectedCategory]);

  const toggleSkill = (id: string) => {
    setCheckedSkills((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const readinessPercent = Math.round(
    (checkedSkills.length / READINESS_CHECKLIST_ITEMS.length) * 100
  );

  const recommendedCategory = useMemo(() => {
    if (!checkedSkills.includes('rc-1')) return 'Financial Modeling & Excel';
    if (!checkedSkills.includes('rc-4')) return 'Tech & Analytics';
    if (!checkedSkills.includes('rc-5')) return 'Audit & Tax Practice';
    return 'Certification Mastery';
  }, [checkedSkills]);

  const handleOpenEnrollment = (track: TrainingTrack) => {
    setSubmittedRef(null);
    setActiveTrack(track);
  };

  const handleCloseEnrollment = () => {
    setActiveTrack(null);
    setSubmittedRef(null);
  };

  const handleSubmitEnrollment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeTrack) return;
    const ref = `FC-TRN-${Math.floor(1000 + Math.random() * 9000)}`;
    const newInquiry: TrainingInquiry = {
      id: `trn-${Date.now()}`,
      reference: ref,
      trackId: activeTrack.id,
      trackTitle: activeTrack.title,
      studentName: studentName.trim() || 'Finance Candidate',
      email: email.trim() || 'candidate@example.com',
      certificationGoal: certGoal,
      preferredFormat,
      submittedAt: new Date().toLocaleDateString(),
      isDemo: true
    };
    onSubmitInquiry(newInquiry);
    setSubmittedRef(ref);
  };

  return (
    <div className="bg-alabaster min-h-screen">
      {/* Page Hero */}
      <section className="pt-12 pb-16 md:pt-16 md:pb-20 bg-white border-b border-divider">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-alabaster border border-divider text-[11px] font-semibold text-slate-muted uppercase tracking-wider mb-5">
                <span className="w-2 h-2 rounded-full bg-emerald" />
                <span>Trainings for Students • Corporate Readiness Labs</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-bold text-midnight tracking-tight leading-[1.14] mb-5">
                Bridge the Gap Between Passing Exams and{' '}
                <span className="font-serif italic font-normal underline decoration-champagne decoration-2 underline-offset-8">
                  Desk Readiness.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-slate-muted leading-relaxed max-w-2xl mb-8">
                Global credentials like US CPA, CFA, and US CMA test theoretical knowledge—but Big Four teams,
                FP&A desks, and investment banks hire for execution. Master 3-statement financial modeling,
                audit workpapers, Power BI/SQL, and executive variance storytelling.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => {
                    document.getElementById('training-catalog')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="px-6 py-3 text-xs sm:text-sm font-bold text-white bg-midnight hover:bg-midnight-soft rounded-xl transition-colors shadow-subtle flex items-center gap-2"
                >
                  <span>Explore Training Labs</span>
                  <ArrowRight className="w-4 h-4 text-champagne" />
                </button>
                <button
                  type="button"
                  onClick={onOpenDiagnostic}
                  className="px-6 py-3 text-xs sm:text-sm font-semibold text-midnight bg-champagne-light hover:bg-champagne-light/80 border border-champagne-border rounded-xl transition-colors"
                >
                  Take Free Learning Diagnostic
                </button>
              </div>
            </div>

            {/* Interactive Readiness Self-Assessment Card */}
            <div className="lg:col-span-5">
              <div className="bg-alabaster rounded-2xl border border-divider p-6 shadow-elevated">
                <div className="flex items-center justify-between pb-4 border-b border-divider mb-4">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-champagne-dark">
                      Interactive Readiness Check
                    </span>
                    <h2 className="text-base font-bold text-midnight">
                      Corporate Execution Scorecard
                    </h2>
                  </div>
                  <div className="text-right">
                    <span className="text-2xl font-bold font-serif text-midnight">{readinessPercent}%</span>
                    <span className="block text-[10px] text-slate-muted">Desk-Ready</span>
                  </div>
                </div>

                <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden mb-4">
                  <div
                    className="h-full bg-emerald transition-all duration-300"
                    style={{ width: `${readinessPercent}%` }}
                  />
                </div>

                <p className="text-xs text-slate-muted mb-3">
                  Check the practical workflows you can already execute independently:
                </p>

                <div className="space-y-2 mb-4">
                  {READINESS_CHECKLIST_ITEMS.map((item) => {
                    const checked = checkedSkills.includes(item.id);
                    return (
                      <label
                        key={item.id}
                        className={`flex items-start gap-2.5 p-2.5 rounded-xl border cursor-pointer text-xs transition-colors ${
                          checked
                            ? 'bg-white border-emerald-border text-midnight'
                            : 'bg-white/70 border-divider text-slate-muted hover:border-slate-300'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleSkill(item.id)}
                          className="mt-0.5 accent-midnight rounded"
                        />
                        <span className="flex-1 leading-snug">{item.label}</span>
                        <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-slate-100 text-slate shrink-0">
                          {item.area}
                        </span>
                      </label>
                    );
                  })}
                </div>

                <div className="p-3 rounded-xl bg-champagne-light/50 border border-champagne-border flex items-center justify-between gap-3 text-xs">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-champagne-dark block">
                      Recommended Focus
                    </span>
                    <span className="font-bold text-midnight">{recommendedCategory}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedCategory(recommendedCategory);
                      document.getElementById('training-catalog')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="px-3 py-1.5 rounded-lg bg-midnight text-white font-bold text-[11px] hover:bg-midnight-soft transition-colors shrink-0"
                  >
                    Filter Labs &rarr;
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4-Phase Corporate Readiness Framework */}
      <section className="py-16 md:py-20 bg-alabaster border-b border-divider">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-divider text-xs font-bold text-midnight uppercase tracking-wider mb-3">
              <Layers className="w-3.5 h-3.5 text-champagne-dark" />
              <span>4-Phase Student Training Architecture</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold text-midnight tracking-tight mb-3">
              What Modern Finance Employers Screen For Beyond the Exam.
            </h2>
            <p className="text-sm sm:text-base text-slate-muted">
              Every CRK1 training program pairs technical accounting rules with tangible workplace deliverables.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {CORPORATE_READINESS_PHASES.map((p) => (
              <div
                key={p.phase}
                className="bg-white rounded-2xl border border-divider p-6 shadow-subtle flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-mono text-xs font-bold text-champagne-dark">{p.phase}</span>
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-alabaster border border-divider text-slate-muted">
                      {p.alignedBase}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-midnight mb-2">{p.title}</h3>
                  <ul className="space-y-1.5 text-xs text-slate-muted mb-4">
                    {p.skills.map((skill, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald shrink-0 mt-0.5" />
                        <span>{skill}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-3 border-t border-divider text-[11px]">
                  <span className="font-bold text-midnight block mb-0.5">Corporate Deliverable:</span>
                  <span className="text-slate-muted">{p.deliverable}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Training Tracks Catalogue */}
      <section id="training-catalog" className="py-16 md:py-24 bg-white border-b border-divider">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="text-2xl sm:text-4xl font-bold text-midnight tracking-tight mb-2">
                Practical Training Labs & Intensives
              </h2>
              <p className="text-sm text-slate-muted">
                Led by practicing CAs, CPAs, CFAs, and FP&A Directors—focused on real working papers, models, and exam simulations.
              </p>
            </div>
            <button
              type="button"
              onClick={onNavigateHomeMarketplace}
              className="text-xs font-bold text-midnight hover:text-champagne-dark underline decoration-champagne underline-offset-4 self-start md:self-auto"
            >
              Need 1-on-1 help on a single chapter? Browse Experts &rarr;
            </button>
          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 border-b border-divider">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 text-xs font-bold rounded-full shrink-0 transition-colors ${
                  selectedCategory === cat
                    ? 'bg-midnight text-white shadow-subtle'
                    : 'bg-alabaster text-slate-muted hover:text-midnight border border-divider'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Track Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTracks.map((track) => (
              <article
                key={track.id}
                className="bg-alabaster-pure rounded-2xl border border-divider p-6 flex flex-col justify-between hover:border-champagne-border transition-colors shadow-subtle"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="px-2.5 py-0.5 rounded-full bg-champagne-light border border-champagne-border text-[10px] font-bold text-midnight">
                      {track.category}
                    </span>
                    <span className="text-[11px] font-semibold text-slate-muted">{track.level}</span>
                  </div>

                  <h3 className="text-lg font-bold text-midnight mb-2 leading-snug">
                    {track.title}
                  </h3>

                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {track.alignedCertifications.map((cert) => (
                      <span
                        key={cert}
                        className="px-2 py-0.5 rounded bg-white border border-divider text-[10px] font-bold text-slate"
                      >
                        {cert}
                      </span>
                    ))}
                  </div>

                  <p className="text-xs text-slate-muted leading-relaxed mb-4">
                    {track.summary}
                  </p>

                  {/* Tangible Deliverables */}
                  <div className="bg-white rounded-xl border border-divider p-3.5 mb-4">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-slate-muted mb-2 flex items-center gap-1.5">
                      <FileSpreadsheet className="w-3.5 h-3.5 text-champagne-dark" />
                      <span>Tangible Portfolio Deliverables</span>
                    </div>
                    <ul className="space-y-1.5 text-xs text-slate">
                      {track.deliverables.map((del, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald shrink-0 mt-0.5" />
                          <span>{del}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-4 border-t border-divider">
                  <div className="flex items-center justify-between text-xs mb-3">
                    <div className="flex items-center gap-1.5 text-slate-muted">
                      <Clock className="w-3.5 h-3.5 text-champagne-dark" />
                      <span>{track.duration}</span>
                    </div>
                    <div className="font-bold text-midnight">{formatFeeEstimate(track.feeEstimate)}</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleOpenEnrollment(track)}
                    className="w-full py-2.5 px-4 text-xs font-bold text-white bg-midnight hover:bg-midnight-soft rounded-xl transition-colors flex items-center justify-center gap-2"
                  >
                    <span>Request Syllabus & Seat (Demo)</span>
                    <ArrowRight className="w-3.5 h-3.5 text-champagne" />
                  </button>
                </div>
              </article>
            ))}
          </div>

          {/* Saved Inquiries Summary if any */}
          {inquiries.length > 0 && (
            <div className="mt-10 p-5 rounded-2xl bg-emerald-light/40 border border-emerald-border">
              <div className="text-xs font-bold text-midnight mb-2 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald" />
                <span>Your Saved Demo Training Inquiries ({inquiries.length})</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                {inquiries.slice(0, 4).map((inq) => (
                  <div key={inq.id} className="bg-white p-3 rounded-xl border border-divider flex justify-between items-center">
                    <div>
                      <div className="font-bold text-midnight">{inq.trackTitle}</div>
                      <div className="text-[11px] text-slate-muted">
                        {inq.studentName} &bull; {inq.certificationGoal}
                      </div>
                    </div>
                    <span className="font-mono text-[11px] font-bold text-emerald-800 bg-emerald-light px-2 py-0.5 rounded">
                      {inq.reference}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Demo Enrollment / Syllabus Request Modal */}
      <dialog
        ref={dialogRef}
        onClose={handleCloseEnrollment}
        aria-labelledby="training-enroll-title"
        className="m-0 p-0 max-w-lg w-full md:my-auto md:mx-auto md:rounded-2xl bg-white border border-divider shadow-floating backdrop:bg-midnight/50 backdrop:backdrop-blur-sm overflow-hidden"
      >
        {activeTrack && (
          <div className="flex flex-col">
            <div className="p-5 border-b border-divider bg-alabaster flex items-center justify-between">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-champagne-dark">
                  Student Training Lab &bull; Prototype
                </span>
                <h3 id="training-enroll-title" className="text-base font-bold text-midnight">
                  {activeTrack.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={handleCloseEnrollment}
                className="p-1.5 rounded-lg text-slate-muted hover:text-midnight hover:bg-slate-200"
                aria-label="Close syllabus request modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {!submittedRef ? (
              <form onSubmit={handleSubmitEnrollment} className="p-6 space-y-4 text-xs text-slate">
                <div className="p-3.5 rounded-xl bg-alabaster border border-divider">
                  <div className="font-bold text-midnight mb-1.5">Included Core Modules:</div>
                  <ul className="space-y-1 text-slate-muted">
                    {activeTrack.modules.map((m, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="font-mono text-champagne-dark font-bold">0{idx + 1}.</span>
                        <span>{m}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <label className="font-bold text-midnight block mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    placeholder="e.g., Siddharth Menon"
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
                    placeholder="siddharth@example.com"
                    className="w-full bg-alabaster border border-divider rounded-xl p-2.5 text-midnight focus:bg-white focus:border-midnight"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="font-bold text-midnight block mb-1">Qualification Track</label>
                    <select
                      value={certGoal}
                      onChange={(e) => setCertGoal(e.target.value)}
                      className="w-full bg-alabaster border border-divider rounded-xl p-2.5 text-midnight"
                    >
                      <option>US CPA Candidate</option>
                      <option>CFA Candidate</option>
                      <option>US CMA Candidate</option>
                      <option>Australian / Canadian CPA</option>
                      <option>B.Com / MBA Finance Student</option>
                    </select>
                  </div>
                  <div>
                    <label className="font-bold text-midnight block mb-1">Preferred Format</label>
                    <select
                      value={preferredFormat}
                      onChange={(e) => setPreferredFormat(e.target.value)}
                      className="w-full bg-alabaster border border-divider rounded-xl p-2.5 text-midnight"
                    >
                      <option>Weekend Live Cohort Lab</option>
                      <option>1-on-1 Accelerated Track</option>
                      <option>Syllabus PDF Preview Only</option>
                    </select>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-slate-50 border border-divider flex items-start gap-2 text-[11px] text-slate-muted">
                  <Info className="w-4 h-4 text-champagne-dark shrink-0 mt-0.5" />
                  <span>
                    Demonstration prototype: saving your request locally without processing payment or live batch registration.
                  </span>
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={handleCloseEnrollment}
                    className="px-4 py-2 font-semibold text-slate-muted hover:text-midnight"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2.5 font-bold text-white bg-midnight hover:bg-midnight-soft rounded-xl"
                  >
                    Confirm Demo Inquiry
                  </button>
                </div>
              </form>
            ) : (
              <div className="p-6 text-center space-y-4 text-xs">
                <div className="w-12 h-12 rounded-full bg-emerald-light border border-emerald text-emerald flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-midnight">Training Request Saved (Demo)</h4>
                  <p className="text-slate-muted mt-1">
                    Reference: <strong className="font-mono text-midnight">{submittedRef}</strong>
                  </p>
                </div>
                <p className="text-slate-muted">
                  Your interest in <strong>{activeTrack.title}</strong> has been stored locally for this demonstration.
                </p>
                <button
                  type="button"
                  onClick={handleCloseEnrollment}
                  className="px-6 py-2.5 font-bold text-white bg-midnight hover:bg-midnight-soft rounded-xl"
                >
                  Done
                </button>
              </div>
            )}
          </div>
        )}
      </dialog>
    </div>
  );
};
