import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Compass,
  MessageCircle,
  Sparkles
} from 'lucide-react';
import { MASTER_CATALOGUE, getAvailableQualifications } from '../../data/courses';
import { CourseGroupNode, CourseSubjectNode } from '../../types/courses';

export interface LearningPlanPrefill {
  qualificationSlug?: string;
  versionId?: string;
  levelId?: string;
  subjectId?: string;
  chapterId?: string;
  formatId?: string;
  guidanceMode?: boolean;
}

interface LearningPlanBuilderProps {
  prefill?: LearningPlanPrefill | null;
  onBack?: () => void;
  onEnquirySaved?: (reference: string) => void;
}

const CLASS_STRUCTURES = [
  'Single focused session',
  'Multiple sessions',
  'Complete structured programme',
  'Personalised learning plan'
];

const PREP_STATUSES = [
  'starting fresh',
  'revising',
  'attended elsewhere'
];

const TIMEZONES = [
  'India (IST, UTC+5:30)',
  'UAE / Gulf (GST, UTC+4:00)',
  'UK / Europe (GMT/BST)',
  'USA / Canada East (EST/EDT)',
  'Australia East (AEST/AEDT)',
  'Singapore (SGT, UTC+8:00)'
];

const ENQUIRY_STORAGE_KEY = 'crk1_course_enquiries';
const WHATSAPP_NUMBER = '919646200266';

export const LearningPlanBuilder: React.FC<LearningPlanBuilderProps> = ({
  prefill,
  onBack,
  onEnquirySaved
}) => {
  const qualifications = useMemo(() => getAvailableQualifications(), []);
  const formats = useMemo(
    () => MASTER_CATALOGUE.learningFormats.filter((f) => f.available),
    []
  );

  const [guidanceMode, setGuidanceMode] = useState<boolean>(!!prefill?.guidanceMode);
  const [step, setStep] = useState<number>(1);

  const [qualSlug, setQualSlug] = useState<string>(prefill?.qualificationSlug || 'india-ca');
  const [versionId, setVersionId] = useState<string>(prefill?.versionId || '');
  const [levelId, setLevelId] = useState<string>(prefill?.levelId || '');
  const [selectedSubjectIds, setSelectedSubjectIds] = useState<string[]>(
    prefill?.subjectId ? [prefill.subjectId] : []
  );
  const [entireSubject, setEntireSubject] = useState<boolean>(false);
  const [selectedChapterIds, setSelectedChapterIds] = useState<string[]>(
    prefill?.chapterId ? [prefill.chapterId] : []
  );
  const [selectedSubtopics, setSelectedSubtopics] = useState<string[]>([]);
  const [formatId, setFormatId] = useState<string>(prefill?.formatId || formats[2]?.id || formats[0]?.id || '');
  const [classStructure, setClassStructure] = useState<string>(CLASS_STRUCTURES[1]);

  // Enquiry Form
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [countryTimezone, setCountryTimezone] = useState(TIMEZONES[0]);
  const [prepStatus, setPrepStatus] = useState(PREP_STATUSES[0]);
  const [preferredSchedule, setPreferredSchedule] = useState('Weekends / Evenings');
  const [examDate, setExamDate] = useState('');
  const [notes, setNotes] = useState('');

  // Guidance specific
  const [guidanceDifficulty, setGuidanceDifficulty] = useState('');

  const [error, setError] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (!prefill) return;
    if (prefill.guidanceMode !== undefined) setGuidanceMode(prefill.guidanceMode);
    if (prefill.qualificationSlug) setQualSlug(prefill.qualificationSlug);
    if (prefill.versionId) setVersionId(prefill.versionId);
    if (prefill.levelId) setLevelId(prefill.levelId);
    if (prefill.subjectId) setSelectedSubjectIds([prefill.subjectId]);
    if (prefill.chapterId) {
      setSelectedChapterIds([prefill.chapterId]);
      setEntireSubject(false);
    }
    if (prefill.formatId) setFormatId(prefill.formatId);
  }, [prefill]);

  const activeQual = useMemo(
    () => qualifications.find((q) => q.slug === qualSlug) || qualifications[0],
    [qualifications, qualSlug]
  );

  const availableVersions = useMemo(
    () => (activeQual ? activeQual.versions.filter((v) => v.available) : []),
    [activeQual]
  );

  const activeVersion = useMemo(
    () => availableVersions.find((v) => v.id === versionId) || availableVersions[0],
    [availableVersions, versionId]
  );

  const availableLevels = useMemo(
    () => (activeVersion ? activeVersion.levels.filter((l) => l.available) : []),
    [activeVersion]
  );

  const activeLevel = useMemo(
    () => availableLevels.find((l) => l.id === levelId) || availableLevels[0],
    [availableLevels, levelId]
  );

  const selectedSubjects: CourseSubjectNode[] = useMemo(() => {
    if (!activeLevel) return [];
    const res: CourseSubjectNode[] = [];
    for (const grp of activeLevel.groups.filter((g) => g.available)) {
      for (const s of grp.subjects.filter((sub) => sub.available)) {
        if (selectedSubjectIds.includes(s.id)) res.push(s);
      }
    }
    return res;
  }, [activeLevel, selectedSubjectIds]);

  const availableChapters = useMemo(() => {
    return selectedSubjects.flatMap((s) =>
      s.chapters.filter((c) => c.available).map((c) => ({ ...c, subjectName: s.name }))
    );
  }, [selectedSubjects]);

  const selectedChapters = useMemo(() => {
    if (entireSubject) return availableChapters;
    return availableChapters.filter((c) => selectedChapterIds.includes(c.id));
  }, [availableChapters, selectedChapterIds, entireSubject]);

  const activeFormat = useMemo(
    () => formats.find((f) => f.id === formatId) || formats[0],
    [formats, formatId]
  );

  const handleQualChange = (slug: string) => {
    setQualSlug(slug);
    const nextQual = qualifications.find((q) => q.slug === slug);
    const nextVer = nextQual?.versions.find((v) => v.available);
    const nextLvl = nextVer?.levels.find((l) => l.available);
    setVersionId(nextVer?.id || '');
    setLevelId(nextLvl?.id || '');
    setSelectedSubjectIds([]);
    setSelectedChapterIds([]);
    setSelectedSubtopics([]);
    setEntireSubject(false);
    setError('');
  };

  const handleVersionChange = (vId: string) => {
    setVersionId(vId);
    const nextVer = availableVersions.find((v) => v.id === vId);
    const nextLvl = nextVer?.levels.find((l) => l.available);
    setLevelId(nextLvl?.id || '');
    setSelectedSubjectIds([]);
    setSelectedChapterIds([]);
    setSelectedSubtopics([]);
    setEntireSubject(false);
    setError('');
  };

  const handleLevelChange = (lId: string) => {
    setLevelId(lId);
    setSelectedSubjectIds([]);
    setSelectedChapterIds([]);
    setSelectedSubtopics([]);
    setEntireSubject(false);
    setError('');
  };

  const toggleSubject = (grp: CourseGroupNode, subjId: string) => {
    setError('');
    setSelectedChapterIds([]);
    setSelectedSubtopics([]);
    setEntireSubject(false);

    const grpSubIds = grp.subjects.map((s) => s.id);
    const currentInGrp = selectedSubjectIds.filter((id) => grpSubIds.includes(id));

    if (selectedSubjectIds.includes(subjId)) {
      setSelectedSubjectIds((prev) => prev.filter((id) => id !== subjId));
      return;
    }

    if (grp.maxSelect === 1) {
      setSelectedSubjectIds((prev) => [
        ...prev.filter((id) => !grpSubIds.includes(id)),
        subjId
      ]);
      return;
    }

    if (grp.maxSelect && currentInGrp.length >= grp.maxSelect) {
      setError(`You can choose up to ${grp.maxSelect} option(s) in "${grp.name}". Deselect one first.`);
      return;
    }

    setSelectedSubjectIds((prev) => [...prev, subjId]);
  };

  const toggleChapter = (chId: string) => {
    setEntireSubject(false);
    setSelectedSubtopics([]);
    setSelectedChapterIds((prev) =>
      prev.includes(chId) ? prev.filter((id) => id !== chId) : [...prev, chId]
    );
  };

  const toggleSubtopic = (sub: string) => {
    setSelectedSubtopics((prev) =>
      prev.includes(sub) ? prev.filter((s) => s !== sub) : [...prev, sub]
    );
  };

  const validateAndNext = () => {
    setError('');
    if (step === 3 && selectedSubjects.length === 0) {
      setError('Please select at least one subject or paper.');
      return;
    }
    if (step === 4 && !entireSubject && selectedChapterIds.length === 0) {
      setError('Please select a chapter or choose "Entire subject".');
      return;
    }
    setStep((s) => Math.min(7, s + 1));
  };

  const buildSummaryText = () => {
    if (guidanceMode) {
      return `CRK1 Academic Guidance Request | Qualification: ${activeQual?.code || 'Undecided'} | Difficulty: ${guidanceDifficulty} | Prep Status: ${prepStatus} | Schedule: ${preferredSchedule} (${countryTimezone})`;
    }
    return [
      `Qualification: ${activeQual?.code}`,
      `Syllabus: ${activeVersion?.name}`,
      `Level: ${activeLevel?.name}`,
      `Subject(s): ${selectedSubjects.map((s) => s.name).join(', ') || 'Not specified'}`,
      `Chapter(s): ${entireSubject ? 'Entire subject' : selectedChapters.map((c) => c.name).join(', ') || 'All'}`,
      selectedSubtopics.length ? `Subtopics: ${selectedSubtopics.join(', ')}` : '',
      `Learning Format: ${activeFormat?.name}`,
      `Class Structure: ${classStructure}`,
      `Prep Status: ${prepStatus}`,
      `Schedule: ${preferredSchedule} (${countryTimezone})`,
      examDate ? `Exam Date: ${examDate}` : ''
    ]
      .filter(Boolean)
      .join(' | ');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!name.trim() || !email.trim() || !whatsapp.trim()) {
      setError('Full name, email address, and WhatsApp number are required.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (guidanceMode && !guidanceDifficulty.trim()) {
      setError('Please briefly describe what you need help with.');
      return;
    }

    const ref = `CRK1-${Math.floor(100000 + Math.random() * 900000)}`;
    const record = {
      reference: ref,
      type: guidanceMode ? 'academic_guidance' : 'learning_plan',
      name: name.trim(),
      email: email.trim(),
      whatsapp: whatsapp.trim(),
      countryTimezone,
      prepStatus,
      preferredSchedule,
      examDate,
      notes,
      summary: buildSummaryText(),
      createdAt: new Date().toISOString()
    };

    try {
      const existing = JSON.parse(localStorage.getItem(ENQUIRY_STORAGE_KEY) || '[]');
      localStorage.setItem(ENQUIRY_STORAGE_KEY, JSON.stringify([record, ...existing]));
    } catch {
      // ignore storage errors
    }

    setSubmittedRef(ref);
    if (onEnquirySaved) onEnquirySaved(ref);
  };

  const whatsappMsg = encodeURIComponent(
    `Hello CRK1 Team,\nRef: ${submittedRef || 'New Enquiry'}\nName: ${name}\n${buildSummaryText()}`
  );
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappMsg}`;

  if (submittedRef) {
    return (
      <div className="bg-white border border-divider rounded-2xl p-8 max-w-3xl mx-auto shadow-elevated">
        <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full mb-4">
          <CheckCircle2 className="w-4 h-4" />
          Enquiry Saved
        </div>
        <h2 className="text-2xl font-bold text-midnight mb-2">
          Thank You, {name}. Your Learning Plan Enquiry Is Confirmed.
        </h2>
        <p className="text-sm text-slate-muted mb-4">
          Reference Number: <strong className="text-midnight">{submittedRef}</strong>
        </p>
        <div className="p-4 rounded-xl bg-alabaster border border-divider text-xs text-slate leading-relaxed mb-6">
          {buildSummaryText()}
        </div>
        <p className="text-xs text-slate-muted mb-6">
          {MASTER_CATALOGUE.copy.pricingDisclaimer} Our academic team will review your selected
          chapters and reach out on {email} / {whatsapp}.
        </p>
        <div className="flex flex-wrap gap-3">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold inline-flex items-center gap-2 transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            Send Summary on WhatsApp
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmittedRef(null);
              setStep(1);
            }}
            className="px-5 py-2.5 rounded-xl border border-divider text-xs font-semibold text-midnight hover:bg-alabaster"
          >
            Build Another Plan
          </button>
          {onBack && (
            <button
              type="button"
              onClick={onBack}
              className="px-5 py-2.5 rounded-xl bg-midnight text-white text-xs font-semibold"
            >
              Back to Courses
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <div>
          {onBack && (
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-muted hover:text-midnight mb-2"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to Courses
            </button>
          )}
          <h1 className="text-2xl sm:text-3xl font-bold text-midnight">
            {guidanceMode ? 'Request Academic Guidance' : 'Build Your Learning Plan'}
          </h1>
          <p className="text-xs sm:text-sm text-slate-muted mt-1">
            {MASTER_CATALOGUE.copy.pricingDisclaimer}
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setGuidanceMode(!guidanceMode);
            setError('');
          }}
          className={`px-4 py-2.5 rounded-xl text-xs font-semibold border inline-flex items-center gap-2 transition-colors ${
            guidanceMode
              ? 'bg-midnight text-white border-midnight'
              : 'bg-white text-midnight border-divider hover:border-champagne'
          }`}
        >
          <Compass className="w-4 h-4 text-champagne-dark" />
          {guidanceMode
            ? 'Switch to Step-by-Step Plan Builder'
            : 'Not sure where to start? Request academic guidance'}
        </button>
      </div>

      <div className="grid lg:grid-cols-12 gap-8 items-start">
        {/* Left Main Area */}
        <div className="lg:col-span-8 bg-white border border-divider rounded-2xl p-6 sm:p-8 shadow-subtle">
          {error && (
            <div role="alert" className="mb-5 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-semibold">
              {error}
            </div>
          )}

          {guidanceMode ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h2 className="text-lg font-bold text-midnight">
                Not Sure Where to Start? Tell Us What You Are Struggling With.
              </h2>
              <div>
                <label className="block text-xs font-semibold text-midnight mb-1">
                  Qualification (optional)
                </label>
                <select
                  value={qualSlug}
                  onChange={(e) => handleQualChange(e.target.value)}
                  className="w-full px-3 py-2.5 text-sm border border-divider rounded-xl"
                >
                  {qualifications.map((q) => (
                    <option key={q.id} value={q.slug}>
                      {q.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-midnight mb-1">
                  Describe Your Goal or Difficult Area *
                </label>
                <textarea
                  rows={3}
                  required
                  value={guidanceDifficulty}
                  onChange={(e) => setGuidanceDifficulty(e.target.value)}
                  placeholder="e.g., Struggling with US CPA FAR Leases and Consolidation, exam in 8 weeks..."
                  className="w-full px-3 py-2.5 text-sm border border-divider rounded-xl"
                />
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  required
                  placeholder="Full Name *"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="px-3 py-2.5 text-sm border border-divider rounded-xl"
                />
                <input
                  type="email"
                  required
                  placeholder="Email Address *"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="px-3 py-2.5 text-sm border border-divider rounded-xl"
                />
                <input
                  type="tel"
                  required
                  placeholder="WhatsApp Number *"
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value)}
                  className="px-3 py-2.5 text-sm border border-divider rounded-xl"
                />
                <select
                  value={countryTimezone}
                  onChange={(e) => setCountryTimezone(e.target.value)}
                  className="px-3 py-2.5 text-sm border border-divider rounded-xl"
                >
                  {TIMEZONES.map((tz) => (
                    <option key={tz} value={tz}>
                      {tz}
                    </option>
                  ))}
                </select>
              </div>
              <button
                type="submit"
                className="px-6 py-3 rounded-xl bg-midnight hover:bg-midnight-soft text-white text-xs sm:text-sm font-bold"
              >
                Request Academic Guidance
              </button>
            </form>
          ) : (
            <>
              {/* Stepper Pills */}
              <div className="flex flex-wrap gap-1.5 mb-6 pb-4 border-b border-divider">
                {[
                  '1. Qualification',
                  '2. Level & Version',
                  '3. Subject / Paper',
                  '4. Chapter',
                  '5. Learning Format',
                  '6. Class Structure',
                  '7. Enquiry'
                ].map((lbl, i) => {
                  const sNum = i + 1;
                  return (
                    <button
                      key={lbl}
                      type="button"
                      onClick={() => {
                        if (sNum <= step) {
                          setError('');
                          setStep(sNum);
                        }
                      }}
                      className={`px-2.5 py-1 rounded-full text-[11px] font-semibold border transition-colors ${
                        step === sNum
                          ? 'bg-midnight text-white border-midnight'
                          : sNum < step
                            ? 'bg-alabaster text-midnight border-divider'
                            : 'bg-white text-slate-muted border-divider/60 cursor-default'
                      }`}
                    >
                      {lbl}
                    </button>
                  );
                })}
              </div>

              {/* STEP 1: Qualification */}
              {step === 1 && (
                <div>
                  <h2 className="text-lg font-bold text-midnight mb-1">1. Choose Qualification</h2>
                  <p className="text-xs text-slate-muted mb-4">
                    Currently enrolling: CA Foundation Accounting. CA Intermediate &amp; all other qualifications are Opening January 2027.
                  </p>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {qualifications.map((q) => (
                      <button
                        key={q.id}
                        type="button"
                        disabled={!!q.comingSoon}
                        onClick={() => handleQualChange(q.slug)}
                        className={`p-4 text-left rounded-xl border transition-all ${
                          q.comingSoon
                            ? 'border-divider bg-alabaster/40 opacity-60 cursor-not-allowed'
                            : activeQual?.slug === q.slug
                              ? 'border-2 border-midnight bg-alabaster'
                              : 'border-divider hover:border-champagne'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <span className="text-xs font-bold text-midnight">{q.code}</span>
                          {q.comingSoon ? (
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-200 text-slate-700">
                              Coming Soon
                            </span>
                          ) : (
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">
                              Available Now
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-slate-muted">{q.levelsSummaryLabel}</p>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* STEP 2: Version & Level */}
              {step === 2 && (
                <div className="space-y-6">
                  {availableVersions.length > 1 && (
                    <div>
                      <h2 className="text-lg font-bold text-midnight mb-3">
                        Select Syllabus Version
                      </h2>
                      <div className="grid sm:grid-cols-2 gap-3">
                        {availableVersions.map((ver) => (
                          <button
                            key={ver.id}
                            type="button"
                            onClick={() => handleVersionChange(ver.id)}
                            className={`p-3.5 text-left rounded-xl border ${
                              activeVersion?.id === ver.id
                                ? 'border-2 border-midnight bg-alabaster'
                                : 'border-divider hover:border-champagne'
                            }`}
                          >
                            <div className="text-xs font-bold text-midnight">{ver.name}</div>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  <div>
                    <h2 className="text-lg font-bold text-midnight mb-3">
                      2. Choose Level / Stage ({activeQual?.code})
                    </h2>
                    <div className="grid sm:grid-cols-2 gap-3">
                      {availableLevels.map((lvl) => (
                        <button
                          key={lvl.id}
                          type="button"
                          disabled={!!lvl.comingSoon}
                          onClick={() => handleLevelChange(lvl.id)}
                          className={`p-4 text-left rounded-xl border ${
                            lvl.comingSoon
                              ? 'border-divider bg-alabaster/40 opacity-60 cursor-not-allowed'
                              : activeLevel?.id === lvl.id
                                ? 'border-2 border-midnight bg-alabaster'
                                : 'border-divider hover:border-champagne'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <div className="text-xs sm:text-sm font-bold text-midnight">{lvl.name}</div>
                            {lvl.comingSoon ? (
                              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-200 text-slate-700 shrink-0">
                                Coming Soon
                              </span>
                            ) : (
                              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 shrink-0">
                                Available Now
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-slate-muted mt-1">{lvl.description}</p>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 3: Subject / Paper */}
              {step === 3 && activeLevel && (
                <div className="space-y-6">
                  <h2 className="text-lg font-bold text-midnight">
                    3. Select Subject / Paper ({activeLevel.name})
                  </h2>
                  {activeLevel.groups
                    .filter((g) => g.available)
                    .map((grp) => (
                      <div key={grp.id} className="p-4 rounded-xl bg-alabaster border border-divider">
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                          <h3 className="text-sm font-bold text-midnight">{grp.name}</h3>
                          {grp.selectionBadge && (
                            <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-champagne-light text-midnight border border-champagne-border">
                              {grp.selectionBadge}
                            </span>
                          )}
                        </div>
                        <div className="grid sm:grid-cols-2 gap-2.5">
                          {grp.subjects
                            .filter((s) => s.available)
                            .map((s) => {
                              const isSel = selectedSubjectIds.includes(s.id);
                              return (
                                <button
                                  key={s.id}
                                  type="button"
                                  onClick={() => toggleSubject(grp, s.id)}
                                  className={`p-3 text-left rounded-xl border transition-colors ${
                                    isSel
                                      ? 'border-2 border-midnight bg-white shadow-subtle'
                                      : 'border-divider bg-white/70 hover:border-champagne'
                                  }`}
                                >
                                  <div className="text-xs font-bold text-midnight">
                                    {s.code ? `${s.code} — ` : ''}
                                    {s.name}
                                  </div>
                                </button>
                              );
                            })}
                        </div>
                      </div>
                    ))}
                </div>
              )}

              {/* STEP 4: Chapter or Entire Subject */}
              {step === 4 && (
                <div>
                  <h2 className="text-lg font-bold text-midnight mb-3">
                    4. Choose Chapter (or Entire Subject)
                  </h2>
                  <button
                    type="button"
                    onClick={() => {
                      setEntireSubject(!entireSubject);
                      setSelectedChapterIds([]);
                      setSelectedSubtopics([]);
                    }}
                    className={`mb-4 px-4 py-2.5 rounded-xl text-xs font-bold border transition-colors ${
                      entireSubject
                        ? 'bg-midnight text-white border-midnight'
                        : 'bg-alabaster text-midnight border-divider hover:border-champagne'
                    }`}
                  >
                    {entireSubject ? '✓ Entire Subject(s) Selected' : 'Cover Entire Selected Subject(s)'}
                  </button>

                  <div className="space-y-2.5">
                    {availableChapters.map((ch) => {
                      const isSel = entireSubject || selectedChapterIds.includes(ch.id);
                      return (
                        <div key={ch.id} className="border border-divider rounded-xl p-3.5 bg-alabaster/50">
                          <div className="flex items-center justify-between gap-2">
                            <button
                              type="button"
                              onClick={() => toggleChapter(ch.id)}
                              className="text-left flex-1"
                            >
                              <div className="text-[11px] font-semibold text-champagne-dark">
                                {ch.subjectName}
                              </div>
                              <div className="text-xs sm:text-sm font-bold text-midnight">
                                {isSel ? '✓ ' : ''}
                                {ch.name}
                              </div>
                            </button>
                          </div>
                          {isSel && ch.subtopics.length > 0 && (
                            <div className="mt-2.5 flex flex-wrap gap-1.5">
                              {ch.subtopics.map((sub) => {
                                const subSel = selectedSubtopics.includes(sub);
                                return (
                                  <button
                                    key={sub}
                                    type="button"
                                    onClick={() => toggleSubtopic(sub)}
                                    className={`px-2.5 py-1 rounded-full text-[11px] border transition-colors ${
                                      subSel
                                        ? 'bg-midnight text-white border-midnight'
                                        : 'bg-white text-slate border-divider hover:border-champagne'
                                    }`}
                                  >
                                    {sub}
                                  </button>
                                );
                              })}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* STEP 5: Learning Format */}
              {step === 5 && (
                <div>
                  <h2 className="text-lg font-bold text-midnight mb-3">5. Choose Learning Format</h2>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {formats.map((f) => (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => setFormatId(f.id)}
                        className={`p-4 text-left rounded-xl border ${
                          activeFormat?.id === f.id
                            ? 'border-2 border-midnight bg-alabaster'
                            : 'border-divider hover:border-champagne'
                        }`}
                      >
                        <div className="text-xs font-bold text-midnight">{f.name}</div>
                        <p className="text-xs text-slate-muted mt-1">{f.description}</p>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* STEP 6: Class Structure */}
              {step === 6 && (
                <div>
                  <h2 className="text-lg font-bold text-midnight mb-3">6. Preferred Class Structure</h2>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {CLASS_STRUCTURES.map((cs) => (
                      <button
                        key={cs}
                        type="button"
                        onClick={() => setClassStructure(cs)}
                        className={`p-4 text-left rounded-xl border text-xs sm:text-sm font-bold ${
                          classStructure === cs
                            ? 'border-2 border-midnight bg-alabaster text-midnight'
                            : 'border-divider text-slate hover:border-champagne'
                        }`}
                      >
                        {cs}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* STEP 7: Enquiry Form */}
              {step === 7 && (
                <form id="learning-plan-enquiry-form" onSubmit={handleSubmit} className="space-y-4">
                  <h2 className="text-lg font-bold text-midnight">7. Your Details &amp; Enquiry</h2>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <input
                      type="text"
                      required
                      placeholder="Full Name *"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="px-3 py-2.5 text-sm border border-divider rounded-xl"
                    />
                    <input
                      type="email"
                      required
                      placeholder="Email Address *"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="px-3 py-2.5 text-sm border border-divider rounded-xl"
                    />
                    <input
                      type="tel"
                      required
                      placeholder="WhatsApp Number *"
                      value={whatsapp}
                      onChange={(e) => setWhatsapp(e.target.value)}
                      className="px-3 py-2.5 text-sm border border-divider rounded-xl"
                    />
                    <select
                      value={countryTimezone}
                      onChange={(e) => setCountryTimezone(e.target.value)}
                      className="px-3 py-2.5 text-sm border border-divider rounded-xl"
                    >
                      {TIMEZONES.map((tz) => (
                        <option key={tz} value={tz}>
                          {tz}
                        </option>
                      ))}
                    </select>
                    <select
                      value={prepStatus}
                      onChange={(e) => setPrepStatus(e.target.value)}
                      className="px-3 py-2.5 text-sm border border-divider rounded-xl"
                    >
                      {PREP_STATUSES.map((ps) => (
                        <option key={ps} value={ps}>
                          Preparation: {ps}
                        </option>
                      ))}
                    </select>
                    <input
                      type="text"
                      placeholder="Preferred Schedule (e.g., Weekends 7 PM IST)"
                      value={preferredSchedule}
                      onChange={(e) => setPreferredSchedule(e.target.value)}
                      className="px-3 py-2.5 text-sm border border-divider rounded-xl"
                    />
                    <input
                      type="text"
                      placeholder="Target Exam Date (optional)"
                      value={examDate}
                      onChange={(e) => setExamDate(e.target.value)}
                      className="px-3 py-2.5 text-sm border border-divider rounded-xl"
                    />
                    <input
                      type="text"
                      placeholder="Additional Notes (optional)"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="px-3 py-2.5 text-sm border border-divider rounded-xl"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-6 py-3 rounded-xl bg-champagne hover:bg-champagne-dark text-midnight text-xs sm:text-sm font-bold inline-flex items-center gap-2"
                  >
                    Submit Learning Plan Enquiry
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              )}

              {/* Step Footer */}
              <div className="mt-8 pt-5 border-t border-divider flex items-center justify-between">
                <button
                  type="button"
                  disabled={step === 1}
                  onClick={() => {
                    setError('');
                    setStep((s) => Math.max(1, s - 1));
                  }}
                  className="px-4 py-2 rounded-xl border border-divider text-xs font-semibold text-midnight disabled:opacity-40"
                >
                  Back
                </button>
                {step < 7 && (
                  <button
                    type="button"
                    onClick={validateAndNext}
                    className="px-5 py-2.5 rounded-xl bg-midnight hover:bg-midnight-soft text-white text-xs font-semibold inline-flex items-center gap-1.5"
                  >
                    Next
                    <ArrowRight className="w-3.5 h-3.5 text-champagne" />
                  </button>
                )}
              </div>
            </>
          )}
        </div>

        {/* Right Live Summary Card */}
        <aside className="lg:col-span-4 bg-midnight text-white rounded-2xl p-6 border border-midnight-soft shadow-elevated sticky top-24">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-champagne mb-4">
            <Sparkles className="w-4 h-4" />
            Live Selection Summary
          </div>
          <dl className="space-y-3 text-xs">
            <div>
              <dt className="text-slate-400">Qualification</dt>
              <dd className="font-semibold text-white mt-0.5">{activeQual?.code || '—'}</dd>
            </div>
            <div>
              <dt className="text-slate-400">Syllabus &amp; Level</dt>
              <dd className="font-semibold text-white mt-0.5">
                {activeVersion?.name} • {activeLevel?.name || '—'}
              </dd>
            </div>
            <div>
              <dt className="text-slate-400">Subject(s) / Paper(s)</dt>
              <dd className="font-semibold text-white mt-0.5">
                {selectedSubjects.length > 0
                  ? selectedSubjects.map((s) => s.name).join(', ')
                  : 'Select in Step 3'}
              </dd>
            </div>
            <div>
              <dt className="text-slate-400">Chapter Focus</dt>
              <dd className="font-semibold text-white mt-0.5">
                {entireSubject
                  ? 'Entire subject'
                  : selectedChapters.length > 0
                    ? selectedChapters.map((c) => c.name).join(', ')
                    : 'Select in Step 4'}
              </dd>
            </div>
            <div>
              <dt className="text-slate-400">Learning Format</dt>
              <dd className="font-semibold text-white mt-0.5">
                {activeFormat?.name} ({classStructure})
              </dd>
            </div>
          </dl>
          <div className="mt-5 pt-4 border-t border-white/10 text-[11px] text-slate-300">
            {MASTER_CATALOGUE.copy.pricingDisclaimer}
          </div>
        </aside>
      </div>
    </div>
  );
};
