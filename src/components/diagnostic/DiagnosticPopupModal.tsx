import React, { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  FileCheck2,
  MessageCircle,
  RotateCcw,
  Sparkles,
  UserCheck,
  X
} from 'lucide-react';
import { DIAGNOSTIC_TRACKS, type DiagnosticSubject, type DiagnosticTrack } from '../../data/diagnostics';
import { saveDiagnosticLead } from '../../lib/diagnosticLeads';
import { DiagnosticLead } from '../../types';

interface DiagnosticPopupModalProps {
  isOpen: boolean;
  onClose: () => void;
  onBookChapter?: (chapterName: string) => void;
}

const WHATSAPP_NUMBER = '919646200266';

function toEmbedUrl(url: string): string {
  if (!url) return '';
  if (url.includes('embedded=true')) return url;
  return url.includes('?') ? `${url}&embedded=true` : `${url}?embedded=true`;
}

function toAccountChooserUrl(url: string): string {
  if (!url) return '';
  return `https://accounts.google.com/AccountChooser?continue=${encodeURIComponent(url)}`;
}

export const DiagnosticPopupModal: React.FC<DiagnosticPopupModalProps> = ({
  isOpen,
  onClose,
  onBookChapter
}) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [selectedTrack, setSelectedTrack] = useState<DiagnosticTrack | null>(null);
  const [selectedSubject, setSelectedSubject] = useState<DiagnosticSubject | null>(null);
  const [mode, setMode] = useState<'quiz' | 'google-form'>('quiz');

  // Student info & quiz state
  const [studentName, setStudentName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [formError, setFormError] = useState('');
  const [submittedLead, setSubmittedLead] = useState<DiagnosticLead | null>(null);

  // Waitlist quick state for January 2027 courses
  const [waitlistTrack, setWaitlistTrack] = useState<DiagnosticTrack | null>(null);
  const [wlName, setWlName] = useState('');
  const [wlMobile, setWlMobile] = useState('');
  const [wlSubmitted, setWlSubmitted] = useState<string | null>(null);

  const resetDiagnostic = () => {
    setAnswers({});
    setFormError('');
    setSubmittedLead(null);
  };

  const handleSelectTrack = (track: DiagnosticTrack) => {
    setSelectedTrack(track);
    setSelectedSubject(track.subjects && track.subjects.length > 0 ? track.subjects[0] : null);
    setWaitlistTrack(null);
    resetDiagnostic();
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const liveTracks = DIAGNOSTIC_TRACKS.filter((t) => !t.comingSoon);
  const comingSoonTracks = DIAGNOSTIC_TRACKS.filter((t) => t.comingSoon);

  const handleSubmitQuiz = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTrack || !selectedSubject) return;

    if (!studentName.trim() || !mobileNumber.trim()) {
      setFormError('Please enter your full name and mobile / WhatsApp number to get your mistake report.');
      return;
    }
    const digits = mobileNumber.replace(/\D/g, '');
    if (digits.length < 10) {
      setFormError('Please enter a valid 10-digit mobile / WhatsApp number.');
      return;
    }

    const total = selectedSubject.questions.length;
    const unanswered = selectedSubject.questions.filter((q) => answers[q.id] === undefined);
    if (unanswered.length > 0) {
      setFormError(`Please answer all ${total} questions (${unanswered.length} remaining).`);
      return;
    }

    setFormError('');

    let correctCount = 0;
    const weakTopics: string[] = [];
    selectedSubject.questions.forEach((q) => {
      if (answers[q.id] === q.correctIndex) {
        correctCount += 1;
      } else {
        weakTopics.push(q.topicTag);
      }
    });

    const weakAreasText =
      weakTopics.length > 0 ? weakTopics.join(', ') : 'No major gaps flagged (revision recommended)';

    const lead = await saveDiagnosticLead({
      studentName: studentName.trim(),
      mobileNumber: mobileNumber.trim(),
      level: selectedTrack.name,
      chapter: selectedSubject.name,
      score: `${correctCount}/${total}`,
      weakAreas: weakAreasText,
    });

    setSubmittedLead(lead);
  };

  const handleWaitlistSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!waitlistTrack || !wlName.trim() || !wlMobile.trim()) return;
    const ref = `WL-${Math.floor(10000 + Math.random() * 90000)}`;
    try {
      const existing = JSON.parse(localStorage.getItem('crk1_waitlist') || '[]');
      localStorage.setItem(
        'crk1_waitlist',
        JSON.stringify([
          {
            ref,
            name: wlName.trim(),
            whatsapp: wlMobile.trim(),
            course: waitlistTrack.name,
            opening: 'January 2027',
            createdAt: new Date().toISOString(),
          },
          ...existing,
        ])
      );
    } catch {
      // ignore
    }
    setWlSubmitted(ref);
  };

  const missedQuestions =
    selectedSubject && submittedLead
      ? selectedSubject.questions.filter((q) => answers[q.id] !== q.correctIndex)
      : [];

  const whatsappFollowUpUrl = submittedLead
    ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
        `Hello CRK1 Team, I just completed my Free Chapter Diagnostic (${submittedLead.id}).\n` +
          `Name: ${submittedLead.studentName}\n` +
          `Mobile: ${submittedLead.mobileNumber}\n` +
          `Level: ${submittedLead.level}\n` +
          `Chapter: ${submittedLead.chapter}\n` +
          `Score: ${submittedLead.score}\n` +
          `Weak Areas: ${submittedLead.weakAreas}\n` +
          `Please share my rescue session options.`
      )}`
    : `https://wa.me/${WHATSAPP_NUMBER}`;

  return (
    <dialog
      ref={dialogRef}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      aria-labelledby="crk1-diagnostic-title"
      className="m-auto w-[min(95vw,820px)] max-h-[92vh] rounded-2xl border border-divider bg-white p-0 shadow-floating backdrop:bg-midnight/60 backdrop:backdrop-blur-xs overflow-hidden"
    >
      <div className="flex flex-col max-h-[92vh]">
        {/* Header */}
        <div className="px-6 py-5 bg-midnight text-white flex items-start justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-champagne">
              <Sparkles className="w-3.5 h-3.5" />
              Free Chapter Diagnostic &amp; Mistake Report
            </span>
            <h2 id="crk1-diagnostic-title" className="text-xl sm:text-2xl font-bold mt-1">
              Find Exact Mistakes Before You Study
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 mt-1">
              Take a free chapter diagnostic, get your mistake report, and learn only the chapter where you are weak.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close diagnostic popup"
            className="p-2 rounded-lg text-white/70 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-5 bg-alabaster">
          {selectedTrack ? (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedTrack(null);
                    setSelectedSubject(null);
                    resetDiagnostic();
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-midnight hover:text-champagne-dark"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  Back to Levels
                </button>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setMode('quiz')}
                    className={`px-3 py-1 rounded-full text-[11px] font-bold border transition-colors ${
                      mode === 'quiz'
                        ? 'bg-midnight text-white border-midnight'
                        : 'bg-white text-slate-muted border-divider hover:text-midnight'
                    }`}
                  >
                    Instant Mistake Report
                  </button>
                  <button
                    type="button"
                    onClick={() => setMode('google-form')}
                    className={`px-3 py-1 rounded-full text-[11px] font-bold border transition-colors ${
                      mode === 'google-form'
                        ? 'bg-midnight text-white border-midnight'
                        : 'bg-white text-slate-muted border-divider hover:text-midnight'
                    }`}
                  >
                    Google Form Version
                  </button>
                </div>
              </div>

              {selectedTrack.subjects && selectedTrack.subjects.length > 0 && (
                <div className="bg-white border border-divider rounded-xl p-4 space-y-2.5">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-muted">
                    Select CA Foundation Accounting Chapter ({selectedTrack.subjects.length} Live)
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {selectedTrack.subjects.map((subject) => {
                      const isActive = selectedSubject?.id === subject.id;
                      return (
                        <button
                          key={subject.id}
                          type="button"
                          onClick={() => {
                            setSelectedSubject(subject);
                            resetDiagnostic();
                          }}
                          className={`px-3 py-2 rounded-lg text-xs font-semibold transition-all border ${
                            isActive
                              ? 'bg-midnight text-white border-midnight shadow-sm'
                              : 'bg-alabaster text-midnight border-divider hover:border-champagne-dark'
                          }`}
                        >
                          {subject.name}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {mode === 'quiz' && selectedSubject ? (
                submittedLead ? (
                  /* Mistake Report View */
                  <div className="bg-white border border-divider rounded-2xl p-5 sm:p-6 space-y-5 shadow-subtle">
                    <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-divider">
                      <div>
                        <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-emerald-800 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald" />
                          Diagnostic Mistake Report Ready
                        </span>
                        <h3 className="text-lg sm:text-xl font-bold text-midnight mt-2">
                          {submittedLead.chapter}
                        </h3>
                        <p className="text-xs text-slate-muted mt-0.5">
                          Student: <strong>{submittedLead.studentName}</strong> ({submittedLead.mobileNumber}) &bull; Ref: {submittedLead.id}
                        </p>
                      </div>
                      <div className="px-4 py-2.5 rounded-xl bg-midnight text-white text-center shrink-0">
                        <div className="text-[10px] uppercase tracking-wider text-champagne font-bold">Score</div>
                        <div className="text-xl font-bold">{submittedLead.score}</div>
                      </div>
                    </div>

                    <div className="p-4 rounded-xl bg-amber-50/70 border border-amber-200">
                      <div className="text-xs font-bold text-midnight mb-1 flex items-center gap-1.5">
                        <AlertCircle className="w-4 h-4 text-amber-700 shrink-0" />
                        <span>Weak Areas Identified</span>
                      </div>
                      <p className="text-xs text-slate font-medium">
                        {submittedLead.weakAreas}
                      </p>
                    </div>

                    {missedQuestions.length > 0 ? (
                      <div className="space-y-3">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-muted">
                          Question-by-Question Mistake Breakdown
                        </h4>
                        {missedQuestions.map((q) => (
                          <div key={q.id} className="p-4 rounded-xl bg-alabaster border border-divider space-y-1.5">
                            <div className="text-[11px] font-bold text-champagne-dark uppercase tracking-wider">
                              Weak Topic: {q.topicTag}
                            </div>
                            <p className="text-xs font-semibold text-midnight">{q.question}</p>
                            <p className="text-xs text-emerald-800 font-semibold">
                              Correct Answer: {q.options[q.correctIndex]}
                            </p>
                            <p className="text-xs text-slate-muted leading-relaxed">
                              {q.explanation}
                            </p>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 font-medium">
                        You answered all diagnostic questions correctly in this chapter. You can still book a 60-minute revision or 3-Session Mastery Pack for full ICAI exam-level practice.
                      </div>
                    )}

                    <div className="p-4 rounded-xl bg-champagne-light/50 border border-champagne-border text-xs text-midnight space-y-1">
                      <div className="font-bold">Recommended Next Step</div>
                      <p className="text-slate-muted">
                        60 minutes = weak topic rescue (₹1,499) &bull; Group Rescue (₹499, 90 min) &bull; Full chapter = 3-session Mastery Pack (₹1,299/student).
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      <a
                        href={whatsappFollowUpUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 min-w-[200px] py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center justify-center gap-2 transition-colors"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>Get Report &amp; Slot on WhatsApp</span>
                      </a>
                      {onBookChapter && (
                        <button
                          type="button"
                          onClick={() => {
                            onClose();
                            onBookChapter(submittedLead.chapter);
                          }}
                          className="flex-1 min-w-[200px] py-3 px-4 rounded-xl bg-midnight hover:bg-midnight-soft text-white text-xs font-bold flex items-center justify-center gap-2 transition-colors"
                        >
                          <span>Book Rescue for This Chapter</span>
                          <ArrowRight className="w-4 h-4 text-champagne" />
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={resetDiagnostic}
                        className="py-3 px-4 rounded-xl bg-white border border-divider text-xs font-semibold text-midnight hover:bg-slate-50 inline-flex items-center gap-1.5"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>Retake</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  /* Interactive Diagnostic Form */
                  <form onSubmit={handleSubmitQuiz} className="bg-white border border-divider rounded-2xl p-5 sm:p-6 space-y-5 shadow-subtle">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pb-4 border-b border-divider">
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-muted mb-1">
                          Student Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={studentName}
                          onChange={(e) => setStudentName(e.target.value)}
                          placeholder="Enter your full name"
                          className="w-full px-3.5 py-2.5 text-xs bg-alabaster border border-divider rounded-xl text-midnight focus:outline-none focus:ring-2 focus:ring-midnight"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-muted mb-1">
                          Mobile / WhatsApp Number *
                        </label>
                        <input
                          type="tel"
                          required
                          value={mobileNumber}
                          onChange={(e) => setMobileNumber(e.target.value)}
                          placeholder="+91 98XXXXXXXX"
                          className="w-full px-3.5 py-2.5 text-xs bg-alabaster border border-divider rounded-xl text-midnight focus:outline-none focus:ring-2 focus:ring-midnight"
                        />
                      </div>
                    </div>

                    <div className="space-y-4">
                      {selectedSubject.questions.map((q, idx) => (
                        <div key={q.id} className="p-4 rounded-xl bg-alabaster border border-divider space-y-2.5">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[10px] font-bold uppercase tracking-wider text-champagne-dark">
                              Question {idx + 1} of {selectedSubject.questions.length} &bull; {q.topicTag}
                            </span>
                          </div>
                          <p className="text-xs sm:text-sm font-semibold text-midnight">{q.question}</p>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                            {q.options.map((opt, optIdx) => {
                              const picked = answers[q.id] === optIdx;
                              return (
                                <button
                                  key={optIdx}
                                  type="button"
                                  onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))}
                                  className={`text-left px-3 py-2.5 rounded-lg text-xs border transition-colors ${
                                    picked
                                      ? 'bg-midnight text-white border-midnight font-semibold'
                                      : 'bg-white text-slate border-divider hover:border-champagne-dark'
                                  }`}
                                >
                                  {opt}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      ))}
                    </div>

                    {formError && (
                      <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 font-medium">
                        {formError}
                      </div>
                    )}

                    <button
                      type="submit"
                      className="w-full py-3.5 px-5 rounded-xl bg-midnight hover:bg-midnight-soft text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-colors"
                    >
                      <FileCheck2 className="w-4 h-4 text-champagne" />
                      <span>Generate Free Mistake Report</span>
                    </button>
                  </form>
                )
              ) : (selectedSubject?.googleFormUrl || selectedTrack.googleFormUrl) ? (
                <div className="bg-white border border-divider rounded-xl overflow-hidden">
                  <div className="px-4 py-3 border-b border-divider flex flex-wrap items-center justify-between gap-2 bg-alabaster/70">
                    <span className="text-xs font-bold text-midnight">
                      {selectedSubject
                        ? `${selectedTrack.name} — ${selectedSubject.name}`
                        : `${selectedTrack.name} — Google Form Diagnostic`}
                    </span>
                    <div className="flex flex-wrap items-center gap-3">
                      <a
                        href={toAccountChooserUrl(selectedSubject?.googleFormUrl || selectedTrack.googleFormUrl)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-midnight text-white text-xs font-semibold hover:bg-midnight/90 transition-colors"
                      >
                        <UserCheck className="w-3.5 h-3.5 text-champagne" />
                        Choose Google Account
                      </a>
                      <a
                        href={selectedSubject?.googleFormUrl || selectedTrack.googleFormUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-bold text-champagne-dark hover:text-midnight underline"
                      >
                        Open in New Tab
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                  <div className="px-4 py-2 bg-amber-50/70 border-b border-divider text-[11px] text-slate-700">
                    Want to use a different Gmail? Click <strong>Choose Google Account</strong> to select or add your own Google account before submitting.
                  </div>
                  <iframe
                    key={selectedSubject?.googleFormUrl || selectedTrack.googleFormUrl}
                    src={toEmbedUrl(selectedSubject?.googleFormUrl || selectedTrack.googleFormUrl)}
                    title={
                      selectedSubject
                        ? `${selectedTrack.name} - ${selectedSubject.name} Diagnostic Google Form`
                        : `${selectedTrack.name} Diagnostic Google Form`
                    }
                    className="w-full h-[420px] border-0"
                  >
                    Loading Google Form...
                  </iframe>
                </div>
              ) : null}
            </div>
          ) : (
            <>
              {/* Live Diagnostics: CA Foundation */}
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-slate-muted mb-3">
                  Live Now — Start Your Free Chapter Diagnostic
                </div>
                <div className="grid gap-4">
                  {liveTracks.map((track) => (
                    <button
                      key={track.id}
                      type="button"
                      onClick={() => handleSelectTrack(track)}
                      className="p-5 rounded-xl bg-white border-2 border-champagne text-left hover:shadow-elevated transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-base font-bold text-midnight">{track.name}</span>
                          <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">
                            Live Now
                          </span>
                        </div>
                        <p className="text-xs text-slate-muted leading-relaxed">{track.subtitle}</p>
                      </div>
                      <span className="px-4 py-2.5 rounded-xl bg-midnight text-white text-xs font-bold shrink-0 inline-flex items-center gap-1.5">
                        <span>Start Free Diagnostic</span>
                        <ArrowRight className="w-3.5 h-3.5 text-champagne" />
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Coming Soon Courses: Opening January 2027 — Join Waitlist */}
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-slate-muted mb-3">
                  Other Subjects &amp; Qualifications — Opening January 2027
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2.5">
                  {comingSoonTracks.map((track) => (
                    <button
                      key={track.id}
                      type="button"
                      onClick={() => {
                        setWaitlistTrack(track);
                        setWlSubmitted(null);
                      }}
                      className="p-3 rounded-xl bg-white border border-divider hover:border-champagne-dark text-left transition-colors"
                    >
                      <div className="text-xs font-bold text-midnight">{track.name}</div>
                      <div className="text-[10px] font-semibold text-champagne-dark mt-1">
                        Opening January 2027 — Join Waitlist
                      </div>
                    </button>
                  ))}
                </div>

                {waitlistTrack && (
                  <div className="mt-4 p-4 rounded-xl bg-white border border-champagne-border space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-midnight">
                        Join Waitlist: {waitlistTrack.name} (Opening January 2027)
                      </span>
                      <button
                        type="button"
                        onClick={() => setWaitlistTrack(null)}
                        className="text-xs text-slate-muted hover:text-midnight"
                      >
                        Close
                      </button>
                    </div>
                    {wlSubmitted ? (
                      <div className="text-xs text-emerald-800 font-semibold bg-emerald-50 border border-emerald-200 rounded-lg p-3">
                        Added to waitlist ({wlSubmitted}) for {waitlistTrack.name} — Opening January 2027.
                      </div>
                    ) : (
                      <form onSubmit={handleWaitlistSubmit} className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                        <input
                          type="text"
                          required
                          value={wlName}
                          onChange={(e) => setWlName(e.target.value)}
                          placeholder="Full Name *"
                          className="px-3 py-2 text-xs bg-alabaster border border-divider rounded-lg text-midnight"
                        />
                        <input
                          type="tel"
                          required
                          value={wlMobile}
                          onChange={(e) => setWlMobile(e.target.value)}
                          placeholder="WhatsApp Number *"
                          className="px-3 py-2 text-xs bg-alabaster border border-divider rounded-lg text-midnight"
                        />
                        <button
                          type="submit"
                          className="px-4 py-2 rounded-lg bg-midnight text-white text-xs font-bold hover:bg-midnight-soft"
                        >
                          Join Waitlist
                        </button>
                      </form>
                    )}
                  </div>
                )}
              </div>
            </>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-3.5 bg-white border-t border-divider flex items-center justify-between text-xs">
          <span className="text-slate-muted">
            CA Foundation Accounting is Live Now &bull; Other subjects open January 2027
          </span>
          <button
            type="button"
            onClick={onClose}
            className="font-semibold text-midnight hover:text-champagne-dark underline"
          >
            Close
          </button>
        </div>
      </div>
    </dialog>
  );
};
