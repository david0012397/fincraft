import React, { useState, useEffect, useRef } from 'react';
import { 
  X, 
  ArrowLeft, 
  ArrowRight, 
  Check, 
  ShieldCheck, 
  GraduationCap, 
  BookOpen, 
  Award, 
  CheckCircle2, 
  Info
} from 'lucide-react';
import { CertificationId, EducatorApplication } from '../../types';
import { useCurrency } from '../../contexts/CurrencyContext';
import { CERTIFICATIONS } from '../../data/certifications';
import { FACULTY_ROLES } from '../../data/facultyRoles';

interface EducatorApplicationModalProps {
  isOpen: boolean;
  initialFacultyRoleId?: string;
  onClose: () => void;
  onSubmitApplication: (app: EducatorApplication) => void;
}

export const EducatorApplicationModal: React.FC<EducatorApplicationModalProps> = ({
  isOpen,
  initialFacultyRoleId,
  onClose,
  onSubmitApplication
}) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const { formatFromInr, formatInrRange } = useCurrency();
  const [step, setStep] = useState<1 | 2 | 3 | 4 | 5>(1);

  // Form Fields
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [qualification, setQualification] = useState('CA, US CPA');

  const [yearsExperience, setYearsExperience] = useState<number>(6);
  const [credentials, setCredentials] = useState('Indian CA & US CPA Member');
  const [linkedinUrl, setLinkedinUrl] = useState('');
  const [professionalRole, setProfessionalRole] = useState('Senior Manager, Technical Accounting');

  const [selectedCerts, setSelectedCerts] = useState<CertificationId[]>(['US CPA']);
  const [facultyRoleId, setFacultyRoleId] = useState<string>('F01');
  const [strongestChapters, setStrongestChapters] = useState<string[]>(['Cash Flow Statements (ASC 230)']);
  const [teachingPhilosophy, setTeachingPhilosophy] = useState('');

  useEffect(() => {
    if (initialFacultyRoleId) {
      setFacultyRoleId(initialFacultyRoleId);
    }
  }, [initialFacultyRoleId, isOpen]);

  const selectedFacultyRole = FACULTY_ROLES.find((r) => r.id === facultyRoleId) || FACULTY_ROLES[0];

  const [preferredDays, setPreferredDays] = useState<string[]>(['Saturday', 'Sunday']);
  const [preferredHours, setPreferredHours] = useState('Weekend Mornings & Evenings (8 hours/week)');
  const [expectedRate, setExpectedRate] = useState<number>(1499);

  const [submittedRef, setSubmittedRef] = useState<string>('');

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

  const handleToggleChapter = (chapter: string) => {
    if (strongestChapters.includes(chapter)) {
      setStrongestChapters(strongestChapters.filter((c) => c !== chapter));
    } else {
      if (strongestChapters.length >= 2) {
        alert('You can select a maximum of 2 signature chapters. CRK1 is built on radical chapter specialization.');
        return;
      }
      setStrongestChapters([...strongestChapters, chapter]);
    }
  };

  const handleToggleCert = (cert: CertificationId) => {
    if (selectedCerts.includes(cert)) {
      if (selectedCerts.length > 1) {
        setSelectedCerts(selectedCerts.filter((c) => c !== cert));
      }
    } else {
      setSelectedCerts([...selectedCerts, cert]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const ref = `FC-APP-${randomSuffix}`;

    const newApp: EducatorApplication = {
      id: `app-${Date.now()}`,
      reference: ref,
      fullName: fullName || 'Finance Specialist Candidate',
      email: email || 'candidate@example.com',
      phone: phone || '+91 98000 00000',
      city: city || 'Mumbai, India',
      qualification,
      yearsExperience,
      credentials,
      linkedinUrl: linkedinUrl || 'https://linkedin.com/in/finance-specialist',
      professionalRole,
      targetCertifications: selectedCerts,
      strongestChapters,
      facultyRoleId: selectedFacultyRole.id,
      facultyRoleName: selectedFacultyRole.role,
      coreTopicOwnership: selectedFacultyRole.coreTopicOwnership,
      teachingPhilosophy: teachingPhilosophy || 'Focus on real-world balance sheet intuition and practical simulations.',
      preferredDays,
      preferredHours,
      expectedRate,
      submittedAt: new Date().toLocaleDateString(),
      status: 'verification_pending',
      isDemo: true
    };

    setSubmittedRef(ref);
    onSubmitApplication(newApp);
    setStep(5);
  };

  if (!isOpen) return null;

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      aria-labelledby="educator-app-title"
      className="m-0 p-0 max-w-2xl w-full h-full max-h-none md:max-h-[92vh] md:h-auto md:my-auto md:mx-auto md:rounded-2xl bg-white border border-divider shadow-floating backdrop:bg-midnight/50 backdrop:backdrop-blur-sm overflow-hidden"
    >
      <div className="flex flex-col h-full max-h-[92vh]">
        
        {/* Header */}
        <div className="p-5 border-b border-divider bg-alabaster flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-champagne-dark">
                Expert Onboarding
              </span>
              <span className="px-2 py-0.5 rounded bg-midnight text-white text-[10px] font-bold">
                {step < 5 ? `Step ${step} of 4` : 'Submission Complete'}
              </span>
            </div>
            <h2 id="educator-app-title" className="text-base font-bold text-midnight mt-0.5">
              {step < 5 ? 'Apply to Teach as a CRK1 Expert' : 'Application Received — Verification Pending'}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-muted hover:text-midnight hover:bg-slate-200 transition-colors"
            aria-label="Close application dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Stepper Progress */}
        {step < 5 && (
          <div className="w-full bg-slate-100 h-1">
            <div
              className="bg-midnight h-full transition-all duration-300"
              style={{ width: `${(step / 4) * 100}%` }}
            />
          </div>
        )}

        {/* Body Content */}
        <div className="p-6 overflow-y-auto flex-1 text-xs text-slate">
          
          {/* STEP 1: Personal Info */}
          {step === 1 && (
            <div className="space-y-4">
              <div>
                <h3 className="text-base font-bold text-midnight">Step 01 — Personal & Contact Details</h3>
                <p className="text-slate-muted mt-0.5">Please provide your legal professional contact information.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div>
                  <label className="font-bold text-midnight block mb-1">Full Legal Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g., Rahul Verma"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full bg-alabaster border border-divider rounded-xl p-2.5 text-xs text-midnight focus:bg-white focus:border-midnight focus:outline-none"
                  />
                </div>

                <div>
                  <label className="font-bold text-midnight block mb-1">Corporate Email Address *</label>
                  <input
                    type="email"
                    required
                    placeholder="name@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-alabaster border border-divider rounded-xl p-2.5 text-xs text-midnight focus:bg-white focus:border-midnight focus:outline-none"
                  />
                </div>

                <div>
                  <label className="font-bold text-midnight block mb-1">Phone Number (WhatsApp Active) *</label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 98765 43210"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-alabaster border border-divider rounded-xl p-2.5 text-xs text-midnight focus:bg-white focus:border-midnight focus:outline-none"
                  />
                </div>

                <div>
                  <label className="font-bold text-midnight block mb-1">Primary Base City *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g., Mumbai, Bengaluru, Delhi NCR"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full bg-alabaster border border-divider rounded-xl p-2.5 text-xs text-midnight focus:bg-white focus:border-midnight focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="font-bold text-midnight block mb-1">Primary Professional Credentials *</label>
                <input
                  type="text"
                  placeholder="e.g., CA, US CPA, CFA Charterholder"
                  value={qualification}
                  onChange={(e) => setQualification(e.target.value)}
                  className="w-full bg-alabaster border border-divider rounded-xl p-2.5 text-xs text-midnight focus:bg-white focus:border-midnight focus:outline-none"
                />
              </div>
            </div>
          )}

          {/* STEP 2: Professional Background */}
          {step === 2 && (
            <div className="space-y-4">
              <div>
                <h3 className="text-base font-bold text-midnight">Step 02 — Professional Practice & Credentials</h3>
                <p className="text-slate-muted mt-0.5">We verify all candidate profiles against official professional registries.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div>
                  <label className="font-bold text-midnight block mb-1">Years of Post-Qualification Practice *</label>
                  <input
                    type="number"
                    min={1}
                    max={40}
                    value={yearsExperience}
                    onChange={(e) => setYearsExperience(Number(e.target.value))}
                    className="w-full bg-alabaster border border-divider rounded-xl p-2.5 text-xs text-midnight focus:bg-white focus:border-midnight focus:outline-none"
                  />
                </div>

                <div>
                  <label className="font-bold text-midnight block mb-1">LinkedIn Profile URL *</label>
                  <input
                    type="url"
                    placeholder="https://linkedin.com/in/username"
                    value={linkedinUrl}
                    onChange={(e) => setLinkedinUrl(e.target.value)}
                    className="w-full bg-alabaster border border-divider rounded-xl p-2.5 text-xs text-midnight focus:bg-white focus:border-midnight focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="font-bold text-midnight block mb-1">Current Corporate Role & Firm Background *</label>
                <input
                  type="text"
                  placeholder="e.g., Senior Manager, Technical Accounting (PwC / EY Alum)"
                  value={professionalRole}
                  onChange={(e) => setProfessionalRole(e.target.value)}
                  className="w-full bg-alabaster border border-divider rounded-xl p-2.5 text-xs text-midnight focus:bg-white focus:border-midnight focus:outline-none"
                />
              </div>

              <div>
                <label className="font-bold text-midnight block mb-1">Membership / Registry Numbers (Confidential Verification)</label>
                <input
                  type="text"
                  placeholder="e.g., ICAI Reg: 145920 / AICPA ID: 9028192"
                  value={credentials}
                  onChange={(e) => setCredentials(e.target.value)}
                  className="w-full bg-alabaster border border-divider rounded-xl p-2.5 text-xs text-midnight focus:bg-white focus:border-midnight focus:outline-none"
                />
              </div>
            </div>
          )}

          {/* STEP 3: Chapter Expertise (Maximum of 2 Strongest Chapters) */}
          {step === 3 && (
            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-bold text-midnight">Step 03 — Select Your 2 Signature Chapters</h3>
                  <span className="text-xs font-bold text-champagne-dark px-2 py-0.5 rounded bg-champagne-light">
                    {strongestChapters.length}/2 Selected
                  </span>
                </div>
                <p className="text-slate-muted mt-0.5">
                  CRK1 forbids generalist teaching. You may only select the maximum 2 chapters where your conceptual command is absolute.
                </p>
              </div>

              {/* 30 Faculty Role Track Selector (F01-F30) */}
              <div>
                <label htmlFor="modal-faculty-role" className="font-bold text-midnight block mb-1.5">
                  Faculty Role Track (30 Roles: F01 – F30) *
                </label>
                <select
                  id="modal-faculty-role"
                  value={facultyRoleId}
                  onChange={(e) => setFacultyRoleId(e.target.value)}
                  className="w-full bg-alabaster border border-divider rounded-xl p-2.5 text-xs font-semibold text-midnight focus:bg-white focus:border-midnight"
                >
                  {FACULTY_ROLES.map((fr) => (
                    <option key={fr.id} value={fr.id}>
                      {fr.id} — {fr.role} ({fr.category})
                    </option>
                  ))}
                </select>
                <div className="mt-2 p-2.5 rounded-lg bg-champagne-light/40 border border-champagne-border text-[11px] text-midnight">
                  <strong>{selectedFacultyRole.id} Core Topic Ownership:</strong> {selectedFacultyRole.coreTopicOwnership}
                </div>
              </div>

              {/* Target Certification selection */}
              <div>
                <label className="font-bold text-midnight block mb-1.5">Certification Framework</label>
                <div className="flex flex-wrap gap-2">
                  {CERTIFICATIONS.map((cert) => (
                    <button
                      key={cert.id}
                      type="button"
                      onClick={() => handleToggleCert(cert.id)}
                      className={`px-3 py-1 rounded-lg border text-xs font-bold transition-all ${
                        selectedCerts.includes(cert.id)
                          ? 'bg-midnight text-white border-midnight'
                          : 'bg-white text-slate border-divider hover:border-slate-300'
                      }`}
                    >
                      {cert.badge}
                    </button>
                  ))}
                </div>
              </div>

              {/* Chapter choices */}
              <div>
                <label className="font-bold text-midnight block mb-1.5">Available Signature Chapters</label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {[
                    'Cash Flow Statements (ASC 230)',
                    'Deferred Taxes & Leases (ASC 740 & 842)',
                    'Consolidation & Group Accounting (AASB 10 / IFRS 10)',
                    'Derivatives & Fixed Income Valuation',
                    'Audit Risk Model & Sampling (CAS 315 / 530)',
                    'Performance Management & Variance Analysis',
                    'Revenue Recognition (ASC 606 / IFRS 15)',
                    'Business Combinations & Goodwill Impairment (ASC 805)'
                  ].map((ch) => {
                    const isSelected = strongestChapters.includes(ch);
                    return (
                      <button
                        key={ch}
                        type="button"
                        onClick={() => handleToggleChapter(ch)}
                        className={`p-3 rounded-xl border text-left transition-all ${
                          isSelected
                            ? 'bg-champagne-light/60 border-champagne-border text-midnight shadow-subtle'
                            : 'bg-white border-divider text-slate hover:border-slate-300'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-bold">{ch}</span>
                          {isSelected && <Check className="w-4 h-4 text-emerald" />}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="font-bold text-midnight block mb-1">Explain Your Specialist Teaching Approach</label>
                <textarea
                  rows={2}
                  placeholder="How do you make indirect cash flow adjustments intuitive? What mental model or practical framework do you use?"
                  value={teachingPhilosophy}
                  onChange={(e) => setTeachingPhilosophy(e.target.value)}
                  className="w-full bg-alabaster border border-divider rounded-xl p-2.5 text-xs text-midnight focus:bg-white focus:border-midnight focus:outline-none"
                />
              </div>
            </div>
          )}

          {/* STEP 4: Availability & Pricing */}
          {step === 4 && (
            <div className="space-y-4">
              <div>
                <h3 className="text-base font-bold text-midnight">Step 04 — Availability & Session Pricing</h3>
                <p className="text-slate-muted mt-0.5">Define your independent teaching honorarium and weekly schedule.</p>
              </div>

              <div className="p-4 rounded-xl bg-champagne-light/40 border border-champagne-border">
                <label className="font-bold text-midnight block mb-1">Expected Fee Per 60-Minute 1-on-1 Session (INR)</label>
                <div className="flex items-center gap-3">
                  <input
                    type="number"
                    min={999}
                    max={5000}
                    step={100}
                    value={expectedRate}
                    onChange={(e) => setExpectedRate(Number(e.target.value))}
                    className="bg-white border border-champagne-border rounded-xl p-2.5 text-base font-bold text-midnight w-44"
                  />
                  <span className="text-slate-muted">Contact for details on specialist honorarium tiers</span>
                </div>
              </div>

              <div>
                <label className="font-bold text-midnight block mb-1.5">Preferred Teaching Days</label>
                <div className="flex flex-wrap gap-2">
                  {['Saturday', 'Sunday', 'Friday Evenings', 'Weekday Evenings (Mon-Thu)', 'Early Mornings'].map((day) => {
                    const isSelected = preferredDays.includes(day);
                    return (
                      <button
                        key={day}
                        type="button"
                        onClick={() => {
                          setPreferredDays(
                            isSelected ? preferredDays.filter((d) => d !== day) : [...preferredDays, day]
                          );
                        }}
                        className={`px-3 py-1.5 rounded-lg border text-xs font-semibold ${
                          isSelected
                            ? 'bg-midnight text-white border-midnight'
                            : 'bg-white text-slate border-divider hover:border-slate-300'
                        }`}
                      >
                        {day}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="font-bold text-midnight block mb-1">Weekly Bandwidth Description</label>
                <input
                  type="text"
                  placeholder="e.g., 4 to 8 hours per week, preferably weekends 10 AM to 2 PM IST"
                  value={preferredHours}
                  onChange={(e) => setPreferredHours(e.target.value)}
                  className="w-full bg-alabaster border border-divider rounded-xl p-2.5 text-xs text-midnight focus:bg-white focus:border-midnight focus:outline-none"
                />
              </div>

              {/* Review summary preview */}
              <div className="p-4 bg-alabaster rounded-xl border border-divider space-y-1.5 text-slate-muted">
                <div className="font-bold text-midnight mb-1">Quick Application Summary</div>
                <div>Applicant: <strong className="text-midnight">{fullName || 'Finance Specialist'}</strong> &bull; {qualification}</div>
                <div>Signature Chapters: <strong className="text-midnight">{strongestChapters.join(', ') || 'None selected'}</strong></div>
                <div>Session Rate: <strong className="text-midnight">Contact for details</strong></div>
              </div>
            </div>
          )}

          {/* STEP 5: Confirmation Result */}
          {step === 5 && (
            <div className="space-y-5 text-center py-4">
              <div className="w-14 h-14 rounded-full bg-emerald-light border-2 border-emerald text-emerald flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-7 h-7" />
              </div>

              <div>
                <span className="inline-block px-3 py-1 bg-champagne-light border border-champagne-border rounded-full text-xs font-bold text-midnight uppercase tracking-wider mb-2">
                  Application Submitted &bull; Pending Verification
                </span>
                <h3 className="text-xl font-bold text-midnight">
                  Application Reference: <span className="font-mono">{submittedRef}</span>
                </h3>
                <p className="text-xs text-slate-muted mt-1 max-w-md mx-auto">
                  Status: <strong className="text-emerald-700">Verification Pending</strong>. Our academic team reviews membership numbers, professional LinkedIn history, and chapter focus within 48 business hours.
                </p>
              </div>

              <div className="p-4 bg-alabaster rounded-xl border border-divider text-left max-w-lg mx-auto space-y-2 text-xs">
                <div className="flex justify-between border-b border-divider pb-2">
                  <span className="text-slate-muted">Applicant:</span>
                  <span className="font-bold text-midnight">{fullName}</span>
                </div>
                <div className="flex justify-between border-b border-divider pb-2 gap-2">
                  <span className="text-slate-muted shrink-0">Assigned Faculty Role:</span>
                  <span className="font-bold text-midnight text-right">
                    {selectedFacultyRole.id} — {selectedFacultyRole.role}
                  </span>
                </div>
                <div className="flex justify-between border-b border-divider pb-2 gap-2">
                  <span className="text-slate-muted shrink-0">Core Expertise:</span>
                  <span className="font-medium text-slate text-right">{selectedFacultyRole.coreTopicOwnership}</span>
                </div>
                <div className="flex justify-between border-b border-divider pb-2">
                  <span className="text-slate-muted">Signature Chapters:</span>
                  <span className="font-bold text-midnight">{strongestChapters.join(', ')}</span>
                </div>
                <div className="flex justify-between border-b border-divider pb-2">
                  <span className="text-slate-muted">Expected Session Rate:</span>
                  <span className="font-bold text-midnight">Contact for details</span>
                </div>
                <div className="flex justify-between pt-1">
                  <span className="text-slate-muted">Next Step:</span>
                  <span className="font-bold text-slate">15-minute concept simulation trial</span>
                </div>
              </div>

              <div className="p-3 bg-white border border-divider rounded-xl max-w-lg mx-auto text-[11px] text-slate-muted flex items-start gap-2">
                <Info className="w-4 h-4 text-champagne-dark shrink-0 mt-0.5" />
                <span>
                  Application data has been saved locally. Our academic team will review your credentials and contact you for verification.
                </span>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="px-6 py-2.5 text-xs font-bold text-white bg-midnight hover:bg-midnight-soft rounded-xl transition-colors mx-auto"
              >
                Close Window
              </button>
            </div>
          )}

        </div>

        {/* Footer Navigation */}
        {step < 5 && (
          <div className="p-4 border-t border-divider bg-alabaster flex items-center justify-between">
            {step > 1 ? (
              <button
                type="button"
                onClick={() => setStep((prev) => (prev - 1) as any)}
                className="px-4 py-2 text-xs font-semibold text-slate-muted hover:text-midnight transition-colors flex items-center gap-1"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Previous</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-xs font-semibold text-slate-muted hover:text-midnight transition-colors"
              >
                Cancel
              </button>
            )}

            {step < 4 ? (
              <button
                type="button"
                onClick={() => setStep((prev) => (prev + 1) as any)}
                className="px-5 py-2 text-xs font-bold text-white bg-midnight hover:bg-midnight-soft rounded-lg transition-colors flex items-center gap-1.5"
              >
                <span>Continue</span>
                <ArrowRight className="w-3.5 h-3.5 text-champagne" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleSubmit}
                className="px-6 py-2 text-xs font-bold text-white bg-midnight hover:bg-midnight-soft rounded-lg shadow-subtle flex items-center gap-1.5"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-champagne" />
                <span>Submit Expert Application</span>
              </button>
            )}
          </div>
        )}

      </div>
    </dialog>
  );
};
