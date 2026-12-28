import React, { useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  FileText,
  GraduationCap,
  Send,
  Upload
} from 'lucide-react';
import { logToGoogleSheet } from '../../lib/googleSheetLogger';

interface ApplyToTeachPageProps {
  onBackHome: () => void;
}

export const ApplyToTeachPage: React.FC<ApplyToTeachPageProps> = ({ onBackHome }) => {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('');
  const [qualification, setQualification] = useState('');
  const [subjects, setSubjects] = useState('');
  const [teachingExperience, setTeachingExperience] = useState('');
  const [availableHours, setAvailableHours] = useState('');
  const [cvFileName, setCvFileName] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const handleCvChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) {
      setCvFileName('');
      return;
    }
    setCvFileName(`${file.name} (${Math.max(1, Math.round(file.size / 1024))} KB)`);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (
      !fullName.trim() ||
      !phone.trim() ||
      !email.trim() ||
      !city.trim() ||
      !qualification.trim() ||
      !subjects.trim() ||
      !teachingExperience.trim() ||
      !availableHours.trim()
    ) {
      setError('Please fill in all required fields.');
      return;
    }

    setSubmitting(true);
    const reference = `CRK1-EXP-${Math.floor(10000 + Math.random() * 90000)}`;
    const record = {
      reference,
      fullName: fullName.trim(),
      phone: phone.trim(),
      email: email.trim(),
      city: city.trim(),
      qualification: qualification.trim(),
      subjects: subjects.trim(),
      teachingExperience: teachingExperience.trim(),
      availableHours: availableHours.trim(),
      cvFileName: cvFileName || 'Not attached',
      submittedAt: new Date().toISOString(),
    };

    try {
      const existing = JSON.parse(localStorage.getItem('crk1_apply_to_teach') || '[]');
      localStorage.setItem('crk1_apply_to_teach', JSON.stringify([record, ...existing]));
    } catch {
      // ignore storage errors
    }

    await logToGoogleSheet('apply_to_teach', record);
    setSubmitting(false);
    setSubmittedRef(reference);
  };

  return (
    <section className="py-12 md:py-20 bg-alabaster min-h-[75vh]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-midnight hover:text-champagne-dark mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </button>

        <div className="bg-white rounded-2xl border border-divider shadow-elevated overflow-hidden">
          <div className="px-6 py-7 sm:px-8 bg-midnight text-white">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-champagne">
              <GraduationCap className="w-4 h-4" />
              Apply to Teach
            </span>
            <h1 className="text-2xl sm:text-3xl font-bold mt-2">
              Become a CRK1 Expert
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 mt-1.5 leading-relaxed">
              Teach the chapters you have mastered. Submit your details and CV below — our academic team reviews every application.
            </p>
          </div>

          <div className="p-6 sm:p-8">
            {submittedRef ? (
              <div className="text-center py-6 space-y-4">
                <div className="w-14 h-14 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8 text-emerald" />
                </div>
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-champagne-dark">
                    Application Reference: {submittedRef}
                  </span>
                  <h2 className="text-xl font-bold text-midnight mt-1">
                    Application Received
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-muted max-w-md mx-auto mt-1.5">
                    Thank you, <strong>{fullName}</strong>. Your teaching application has been logged for review. Our team will reach out on <strong>{phone}</strong> or <strong>{email}</strong>.
                  </p>
                </div>

                <div className="flex flex-wrap justify-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedRef(null);
                      setFullName('');
                      setPhone('');
                      setEmail('');
                      setCity('');
                      setQualification('');
                      setSubjects('');
                      setTeachingExperience('');
                      setAvailableHours('');
                      setCvFileName('');
                    }}
                    className="px-5 py-2.5 rounded-xl border border-divider text-xs font-semibold text-midnight hover:bg-alabaster"
                  >
                    Submit Another Application
                  </button>
                  <button
                    type="button"
                    onClick={onBackHome}
                    className="px-5 py-2.5 rounded-xl bg-midnight text-white text-xs font-bold hover:bg-midnight-soft"
                  >
                    Back to CRK1 Home
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="teach-name" className="block text-xs font-bold text-midnight mb-1">
                      Full Name *
                    </label>
                    <input
                      id="teach-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full px-3.5 py-2.5 text-sm bg-alabaster border border-divider rounded-xl text-midnight"
                    />
                  </div>
                  <div>
                    <label htmlFor="teach-phone" className="block text-xs font-bold text-midnight mb-1">
                      Phone / WhatsApp Number *
                    </label>
                    <input
                      id="teach-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98XXXXXXXX"
                      className="w-full px-3.5 py-2.5 text-sm bg-alabaster border border-divider rounded-xl text-midnight"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="teach-email" className="block text-xs font-bold text-midnight mb-1">
                      Email Address *
                    </label>
                    <input
                      id="teach-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full px-3.5 py-2.5 text-sm bg-alabaster border border-divider rounded-xl text-midnight"
                    />
                  </div>
                  <div>
                    <label htmlFor="teach-city" className="block text-xs font-bold text-midnight mb-1">
                      City *
                    </label>
                    <input
                      id="teach-city"
                      type="text"
                      required
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="e.g., Jalandhar, Delhi, Mumbai"
                      className="w-full px-3.5 py-2.5 text-sm bg-alabaster border border-divider rounded-xl text-midnight"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="teach-qual" className="block text-xs font-bold text-midnight mb-1">
                      Qualification *
                    </label>
                    <input
                      id="teach-qual"
                      type="text"
                      required
                      value={qualification}
                      onChange={(e) => setQualification(e.target.value)}
                      placeholder="e.g., CA, CA Inter Cleared, US CPA, CFA"
                      className="w-full px-3.5 py-2.5 text-sm bg-alabaster border border-divider rounded-xl text-midnight"
                    />
                  </div>
                  <div>
                    <label htmlFor="teach-exp" className="block text-xs font-bold text-midnight mb-1">
                      Teaching Experience *
                    </label>
                    <input
                      id="teach-exp"
                      type="text"
                      required
                      value={teachingExperience}
                      onChange={(e) => setTeachingExperience(e.target.value)}
                      placeholder="e.g., 2 years CA Foundation coaching"
                      className="w-full px-3.5 py-2.5 text-sm bg-alabaster border border-divider rounded-xl text-midnight"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="teach-subjects" className="block text-xs font-bold text-midnight mb-1">
                      Subjects / Chapters *
                    </label>
                    <input
                      id="teach-subjects"
                      type="text"
                      required
                      value={subjects}
                      onChange={(e) => setSubjects(e.target.value)}
                      placeholder="e.g., CA Foundation Accounting, Partnership, NPO"
                      className="w-full px-3.5 py-2.5 text-sm bg-alabaster border border-divider rounded-xl text-midnight"
                    />
                  </div>
                  <div>
                    <label htmlFor="teach-hours" className="block text-xs font-bold text-midnight mb-1">
                      Available Hours (Weekly) *
                    </label>
                    <input
                      id="teach-hours"
                      type="text"
                      required
                      value={availableHours}
                      onChange={(e) => setAvailableHours(e.target.value)}
                      placeholder="e.g., Weekdays 5–8 PM IST, Weekends 10 AM–4 PM"
                      className="w-full px-3.5 py-2.5 text-sm bg-alabaster border border-divider rounded-xl text-midnight"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="teach-cv" className="block text-xs font-bold text-midnight mb-1">
                    Upload CV (PDF, DOC, DOCX)
                  </label>
                  <label
                    htmlFor="teach-cv"
                    className="flex items-center justify-between gap-3 px-4 py-3 rounded-xl border border-dashed border-divider bg-alabaster hover:border-champagne-dark cursor-pointer transition-colors"
                  >
                    <span className="inline-flex items-center gap-2 text-xs text-slate-muted">
                      {cvFileName ? (
                        <>
                          <FileText className="w-4 h-4 text-emerald" />
                          <span className="font-semibold text-midnight">{cvFileName}</span>
                        </>
                      ) : (
                        <>
                          <Upload className="w-4 h-4 text-champagne-dark" />
                          <span>Choose your CV file (optional)</span>
                        </>
                      )}
                    </span>
                    <span className="text-[11px] font-bold text-midnight px-2.5 py-1 rounded-lg bg-white border border-divider">
                      Browse
                    </span>
                  </label>
                  <input
                    id="teach-cv"
                    type="file"
                    accept=".pdf,.doc,.docx"
                    onChange={handleCvChange}
                    className="sr-only"
                  />
                </div>

                {error && (
                  <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 font-medium">
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3.5 px-5 rounded-xl bg-midnight hover:bg-midnight-soft disabled:opacity-60 text-white text-sm font-bold flex items-center justify-center gap-2 transition-colors"
                >
                  <Send className="w-4 h-4 text-champagne" />
                  <span>{submitting ? 'Submitting Application...' : 'Submit Application'}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
