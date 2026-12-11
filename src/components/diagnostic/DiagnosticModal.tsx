import React, { useState, useEffect, useRef } from 'react';
import { 
  X, 
  ArrowLeft, 
  ArrowRight, 
  Sparkles, 
  Award, 
  BookOpen, 
  Gauge, 
  Sliders, 
  Calendar, 
  RotateCcw,
  CheckCircle2,
  ShieldCheck,
  Star
} from 'lucide-react';
import { CertificationId, DiagnosticResult, LearningStyleId, Specialist } from '../../types';
import { CERTIFICATIONS, CHAPTERS_DATA } from '../../data/certifications';
import { LEARNING_STYLES } from '../../data/learningStyles';
import { SPECIALISTS_DATA } from '../../data/specialists';
import { useCurrency } from '../../contexts/CurrencyContext';

interface DiagnosticModalProps {
  isOpen: boolean;
  onClose: () => void;
  onBookSpecialist: (specialist: Specialist) => void;
  savedResult: DiagnosticResult | null;
  onSaveResult: (result: DiagnosticResult) => void;
}

export const DiagnosticModal: React.FC<DiagnosticModalProps> = ({
  isOpen,
  onClose,
  onBookSpecialist,
  savedResult,
  onSaveResult
}) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const { formatFromInr } = useCurrency();

  const [step, setStep] = useState<number>(1);
  const [selectedCert, setSelectedCert] = useState<CertificationId>('US CPA');
  const [selectedChapter, setSelectedChapter] = useState<string>('Cash Flow Statements');
  const [confidenceScore, setConfidenceScore] = useState<number>(2);
  const [preferredStyle, setPreferredStyle] = useState<LearningStyleId>('real-world');
  const [preferredTiming, setPreferredTiming] = useState<string>('Weekday Evenings (6 PM – 9 PM IST)');
  const [result, setResult] = useState<DiagnosticResult | null>(savedResult);
  const [showIndianCaComparison, setShowIndianCaComparison] = useState<boolean>(false);

  const selectedCertMeta = CERTIFICATIONS.find((c) => c.id === selectedCert) || CERTIFICATIONS[0];

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
      if (!dialog.open) dialog.showModal();
    } else {
      if (dialog.open) dialog.close();
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Dynamic chapters for selected cert
  const relevantChapters = CHAPTERS_DATA.filter((c) => c.certification === selectedCert);

  const handleCertSelect = (cert: CertificationId) => {
    setSelectedCert(cert);
    const related = CHAPTERS_DATA.filter((c) => c.certification === cert);
    if (related.length > 0) {
      setSelectedChapter(related[0].name);
    }
  };

  const handleFinishDiagnostic = () => {
    // Determine confidence label
    const confidenceLabels: Record<number, string> = {
      1: 'Critical Concept Fog (1/5)',
      2: 'Fragile Intuition (2/5)',
      3: 'Standard Competence (3/5)',
      4: 'Substantial Clarity (4/5)',
      5: 'Exam Ready (5/5)'
    };

    // Find the best specialist match
    const matchingSpec = SPECIALISTS_DATA.find((s) => 
      s.certifications.includes(selectedCert) &&
      (s.signatureChapter.toLowerCase().includes(selectedChapter.toLowerCase()) || selectedChapter.toLowerCase().includes(s.signatureChapter.toLowerCase()))
    ) || SPECIALISTS_DATA.find((s) => s.certifications.includes(selectedCert)) || SPECIALISTS_DATA[0];

    // Generate tailored diagnostic pedagogy advice
    let advice = '';
    if (preferredStyle === 'real-world') {
      advice = `Your score indicates that textbook definitions are disconnecting from balance sheet intuition. Focus 80% of your 60-minute session on real 10-K disclosures and actual transaction flows for ${selectedChapter}.`;
    } else if (preferredStyle === 'fundamentals') {
      advice = `Your diagnostic reveals that complex adjustments are confusing because the atomic principles are shaky. Start with base journal entries and build systematically into ${selectedChapter} edge cases.`;
    } else if (preferredStyle === 'visual') {
      advice = `You retain accounting standards best through spatial relationships and flowcharts. Your specialist will map ${selectedChapter} mechanics using visual ledger diagrams.`;
    } else {
      advice = `You need targeted simulation drills. Your session should focus exclusively on exam-level multiple choice questions and common examiner tricks in ${selectedChapter}.`;
    }

    const calculatedResult: DiagnosticResult = {
      id: `diag-${Date.now()}`,
      completedAt: new Date().toLocaleDateString(),
      certification: selectedCert,
      targetChapter: selectedChapter,
      confidenceScore,
      confidenceLabel: confidenceLabels[confidenceScore] || 'Moderate',
      preferredStyle,
      preferredTiming,
      diagnosisSummary: `Candidates scoring ${confidenceScore}/5 in ${selectedChapter} typically struggle with question framing and time traps rather than core definitions.`,
      recommendedPedagogy: advice,
      suggestedSpecialistId: matchingSpec.id
    };

    setResult(calculatedResult);
    onSaveResult(calculatedResult);
    setStep(6);
  };

  const handleRestart = () => {
    setStep(1);
    setResult(null);
  };

  const matchingSpecialist = result 
    ? SPECIALISTS_DATA.find((s) => s.id === result.suggestedSpecialistId) || SPECIALISTS_DATA[0]
    : null;

  if (!isOpen) return null;

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      aria-labelledby="diagnostic-modal-title"
      className="m-0 p-0 max-w-2xl w-full h-full max-h-none md:max-h-[90vh] md:h-auto md:my-auto md:mx-auto md:rounded-2xl bg-white border border-divider shadow-floating backdrop:bg-midnight/50 backdrop:backdrop-blur-sm overflow-hidden"
    >
      <div className="flex flex-col h-full max-h-[90vh]">
        
        {/* Header */}
        <div className="p-5 border-b border-divider bg-alabaster flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-champagne-dark">
                Free Academic Assessment
              </span>
              <span className="px-2 py-0.5 rounded bg-midnight text-white text-[10px] font-bold">
                {step <= 5 ? `Question ${step} of 5` : 'Diagnostic Report'}
              </span>
            </div>
            <h2 id="diagnostic-modal-title" className="text-base font-bold text-midnight mt-0.5">
              {step <= 5 ? 'Find the Chapter Holding You Back' : 'Your Diagnostic Breakthrough Report'}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-muted hover:text-midnight hover:bg-slate-200 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Step Progress Bar */}
        {step <= 5 && (
          <div className="w-full bg-slate-100 h-1">
            <div
              className="bg-midnight h-full transition-all duration-300"
              style={{ width: `${(step / 5) * 100}%` }}
            />
          </div>
        )}

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto flex-1">
          
          {/* QUESTION 1: Qualification */}
          {step === 1 && (
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-bold text-midnight">
                  Which qualification are you currently preparing for?
                </h3>
                <p className="text-xs text-slate-muted mt-1">
                  None of these global qualifications uses Indian CA&apos;s &ldquo;Foundation / Inter / Final&rdquo; structure—only CFA has three formal levels. Select one to inspect its exact structure.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                {CERTIFICATIONS.map((cert) => (
                  <button
                    key={cert.id}
                    type="button"
                    onClick={() => handleCertSelect(cert.id)}
                    className={`p-3.5 rounded-xl border text-left transition-all ${
                      selectedCert === cert.id
                        ? 'border-midnight bg-champagne-light/30 shadow-subtle'
                        : 'border-divider bg-white hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-sm text-midnight">{cert.name}</span>
                      <Award className="w-4 h-4 text-champagne-dark shrink-0" />
                    </div>
                    <p className="text-[11px] font-medium text-champagne-dark mt-1">{cert.structureSummary}</p>
                  </button>
                ))}
              </div>

              {/* Detailed Qualification Breakdown */}
              <div className="p-4 rounded-xl bg-alabaster border border-divider space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-champagne-dark">
                      Course Structure &amp; Subjects
                    </span>
                    <h4 className="text-sm font-bold text-midnight">{selectedCertMeta.name}</h4>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowIndianCaComparison((v) => !v)}
                    className="text-[11px] font-semibold text-midnight underline decoration-champagne hover:text-champagne-dark"
                  >
                    {showIndianCaComparison ? 'Hide Indian CA Comparison' : 'Compare vs Indian CA'}
                  </button>
                </div>

                <p className="text-xs text-slate leading-relaxed">{selectedCertMeta.description}</p>

                <div className="space-y-2.5">
                  {selectedCertMeta.groups.map((grp) => (
                    <div key={grp.title} className="bg-white rounded-lg p-3 border border-divider">
                      <div className="text-[11px] font-bold text-midnight mb-1">{grp.title}</div>
                      <ul className="list-disc pl-4 space-y-0.5 text-[11px] text-slate">
                        {grp.items.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                <div className="text-[11px] text-slate-muted bg-white/80 rounded-lg p-2.5 border border-divider">
                  <strong className="text-midnight">Note:</strong> {selectedCertMeta.importantNote}
                </div>

                {showIndianCaComparison && (
                  <div className="bg-white rounded-lg p-3 border border-divider overflow-x-auto">
                    <div className="text-[11px] font-bold text-midnight mb-2">
                      Quick Comparison to Indian CA (Foundation / Inter / Final)
                    </div>
                    <table className="w-full text-left text-[11px] border-collapse">
                      <thead>
                        <tr className="border-b border-divider text-slate-muted">
                          <th className="py-1 pr-3">Qualification</th>
                          <th className="py-1">Structure</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-divider/60 text-slate">
                        {CERTIFICATIONS.map((c) => (
                          <tr key={c.id}>
                            <td className="py-1.5 pr-3 font-semibold text-midnight whitespace-nowrap">{c.name}</td>
                            <td className="py-1.5">{c.structureSummary}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* QUESTION 2: Challenging Chapter */}
          {step === 2 && (
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-bold text-midnight">
                  Which chapter or accounting topic feels most difficult?
                </h3>
                <p className="text-xs text-slate-muted mt-1">
                  Selected for {selectedCert}. Where do you lose the most marks or time?
                </p>
              </div>

              <div className="space-y-2.5 pt-2">
                {relevantChapters.map((ch) => (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => setSelectedChapter(ch.name)}
                    className={`w-full p-3.5 rounded-xl border text-left transition-all flex items-center justify-between ${
                      selectedChapter === ch.name
                        ? 'border-midnight bg-champagne-light/30 shadow-subtle'
                        : 'border-divider bg-white hover:border-slate-300'
                    }`}
                  >
                    <div>
                      <div className="font-bold text-xs text-midnight">{ch.name}</div>
                      <div className="text-[10px] text-slate-muted mt-0.5">{ch.category} &bull; {ch.typicalExamWeight}</div>
                    </div>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-slate-100 text-slate font-semibold">
                      {ch.difficulty}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* QUESTION 3: Confidence Score */}
          {step === 3 && (
            <div className="space-y-5">
              <div>
                <h3 className="text-lg font-bold text-midnight">
                  How would you rate your current conceptual understanding in {selectedChapter}?
                </h3>
                <p className="text-xs text-slate-muted mt-1">
                  Be completely honest; this determines your tailored 1-on-1 pacing.
                </p>
              </div>

              <div className="space-y-3 pt-2">
                {[
                  { score: 1, label: '1 - Blurry & Overwhelming', desc: 'I do not grasp the underlying logic and freeze when reading complex questions.' },
                  { score: 2, label: '2 - Fragile & Inconsistent', desc: 'I remember formulas vaguely, but I frequently get caught in examiner traps and sign errors.' },
                  { score: 3, label: '3 - Standard Textbook Familiarity', desc: 'I can solve standard illustrative textbook questions, but struggle on unfamiliar simulations.' },
                  { score: 4, label: '4 - Decent Clarity, Need Speed & Polish', desc: 'I know the principles well; I need help optimizing time and scoring rubric nuances.' },
                  { score: 5, label: '5 - Exam Ready, Final Polish', desc: 'Seeking rapid edge-case review and high-yield verification before test day.' }
                ].map((item) => (
                  <button
                    key={item.score}
                    type="button"
                    onClick={() => setConfidenceScore(item.score)}
                    className={`w-full p-3.5 rounded-xl border text-left transition-all ${
                      confidenceScore === item.score
                        ? 'border-midnight bg-champagne-light/30 shadow-subtle'
                        : 'border-divider bg-white hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between font-bold text-xs text-midnight">
                      <span>{item.label}</span>
                      {confidenceScore === item.score && <CheckCircle2 className="w-4 h-4 text-emerald" />}
                    </div>
                    <p className="text-xs text-slate-muted mt-1">{item.desc}</p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* QUESTION 4: Teaching Style */}
          {step === 4 && (
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-bold text-midnight">
                  What teaching approach works best for your brain?
                </h3>
                <p className="text-xs text-slate-muted mt-1">
                  How do you absorb complex financial concepts most rapidly?
                </p>
              </div>

              <div className="space-y-3 pt-2">
                {LEARNING_STYLES.map((ls) => (
                  <button
                    key={ls.id}
                    type="button"
                    onClick={() => setPreferredStyle(ls.id)}
                    className={`w-full p-3.5 rounded-xl border text-left transition-all ${
                      preferredStyle === ls.id
                        ? 'border-midnight bg-champagne-light/30 shadow-subtle'
                        : 'border-divider bg-white hover:border-slate-300'
                    }`}
                  >
                    <div className="font-bold text-xs text-midnight">{ls.title}</div>
                    <p className="text-xs text-slate-muted mt-1">{ls.fullDesc}</p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* QUESTION 5: Schedule Preference */}
          {step === 5 && (
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-bold text-midnight">
                  When would you prefer your 1-on-1 session?
                </h3>
                <p className="text-xs text-slate-muted mt-1">
                  All sessions conducted online over interactive digital whiteboard.
                </p>
              </div>

              <div className="space-y-2.5 pt-2">
                {[
                  'Weekday Evenings (6:00 PM – 9:30 PM IST)',
                  'Weekend Mornings (9:00 AM – 1:00 PM IST)',
                  'Weekend Afternoons / Evenings (3:00 PM – 8:00 PM IST)',
                  'Early Mornings (6:30 AM – 8:30 AM IST)'
                ].map((timing) => (
                  <button
                    key={timing}
                    type="button"
                    onClick={() => setPreferredTiming(timing)}
                    className={`w-full p-3.5 rounded-xl border text-left text-xs font-bold transition-all ${
                      preferredTiming === timing
                        ? 'border-midnight bg-champagne-light/30 text-midnight shadow-subtle'
                        : 'border-divider bg-white text-slate hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-champagne-dark" />
                      <span>{timing}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* STEP 6: Full Diagnostic Results Report */}
          {step === 6 && result && (
            <div className="space-y-5">
              <div className="p-4 rounded-xl bg-champagne-light/40 border border-champagne-border">
                <div className="text-[11px] font-bold uppercase tracking-wider text-champagne-dark mb-1 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-champagne-dark" />
                  <span>Personalized Academic Diagnosis</span>
                </div>
                <h4 className="text-base font-bold text-midnight">
                  Target: {result.certification} &bull; {result.targetChapter}
                </h4>
                <div className="flex items-center gap-3 mt-2 text-xs">
                  <span className="px-2.5 py-1 rounded bg-white border border-divider font-semibold text-slate">
                    Confidence: {result.confidenceLabel}
                  </span>
                  <span className="px-2.5 py-1 rounded bg-white border border-divider font-semibold text-slate capitalize">
                    Style: {result.preferredStyle.replace('-', ' ')}
                  </span>
                </div>
              </div>

              {/* Diagnosis Narrative */}
              <div className="space-y-3 text-xs leading-relaxed text-slate">
                <div className="p-3.5 bg-alabaster rounded-xl border border-divider">
                  <strong className="text-midnight block mb-1 font-bold">Concept Gap Assessment:</strong>
                  <p>{result.diagnosisSummary}</p>
                </div>

                <div className="p-3.5 bg-alabaster rounded-xl border border-divider">
                  <strong className="text-midnight block mb-1 font-bold">Recommended 1-on-1 Pedagogy:</strong>
                  <p>{result.recommendedPedagogy}</p>
                </div>
              </div>

              {/* Recommended Specialist Card */}
              {matchingSpecialist && (
                <div className="p-4 rounded-xl bg-white border-2 border-midnight shadow-subtle">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-slate-muted mb-2">
                    Top Recommended Specialist for This Gap
                  </div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-bold text-sm border ${matchingSpecialist.avatarColor}`}>
                        {matchingSpecialist.avatarInitials}
                      </div>
                      <div>
                        <div className="flex items-center gap-1.5">
                          <h5 className="font-bold text-midnight text-sm">{matchingSpecialist.name}</h5>
                          <span className="text-[10px] text-slate-muted">{matchingSpecialist.credentials.join(', ')}</span>
                        </div>
                        <div className="text-xs text-slate-muted mt-0.5">{matchingSpecialist.currentRole}</div>
                        <div className="text-xs font-semibold text-emerald-800 mt-1">
                          Signature: {matchingSpecialist.signatureChapter}
                        </div>
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      <div className="text-xs font-bold text-midnight">{formatFromInr(matchingSpecialist.feePerSession)}</div>
                      <div className="text-[10px] text-slate-muted">60-min session</div>
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-divider flex items-center justify-between">
                    <button
                      type="button"
                      onClick={handleRestart}
                      className="text-xs font-semibold text-slate-muted hover:text-midnight flex items-center gap-1"
                    >
                      <RotateCcw className="w-3 h-3" />
                      <span>Retake Diagnostic</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onBookSpecialist(matchingSpecialist);
                      }}
                      className="px-4 py-2 text-xs font-bold text-white bg-midnight hover:bg-midnight-soft rounded-lg shadow-subtle flex items-center gap-1.5"
                    >
                      <span>Book Session with {matchingSpecialist.name.split(' ')[0]}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-champagne" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

        </div>

        {/* Footer Navigation */}
        {step <= 5 && (
          <div className="p-4 border-t border-divider bg-alabaster flex items-center justify-between">
            {step > 1 ? (
              <button
                type="button"
                onClick={() => setStep((prev) => prev - 1)}
                className="px-4 py-2 text-xs font-semibold text-slate-muted hover:text-midnight transition-colors flex items-center gap-1"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back</span>
              </button>
            ) : (
              <div />
            )}

            {step < 5 ? (
              <button
                type="button"
                onClick={() => setStep((prev) => prev + 1)}
                className="px-5 py-2 text-xs font-bold text-white bg-midnight hover:bg-midnight-soft rounded-lg transition-colors flex items-center gap-1.5"
              >
                <span>Next Question</span>
                <ArrowRight className="w-3.5 h-3.5 text-champagne" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleFinishDiagnostic}
                className="px-6 py-2 text-xs font-bold text-white bg-midnight hover:bg-midnight-soft rounded-lg shadow-subtle flex items-center gap-1.5"
              >
                <Sparkles className="w-3.5 h-3.5 text-champagne" />
                <span>Generate Diagnostic Report</span>
              </button>
            )}
          </div>
        )}

      </div>
    </dialog>
  );
};
