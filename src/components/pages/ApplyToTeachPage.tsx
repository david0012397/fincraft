import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  FileText,
  GraduationCap,
  Send,
  Upload,
  Users
} from 'lucide-react';
import { FACULTY_ROLES, FACULTY_ROLE_CATEGORIES } from '../../data/facultyRoles';
import { logToGoogleSheet } from '../../lib/googleSheetLogger';

interface ApplyToTeachPageProps {
  onBackHome: () => void;
}

interface StoredTeacherApplication {
  reference: string;
  facultyRoleId: string;
  facultyRoleName: string;
  coreTopicOwnership: string;
  fullName: string;
  phone: string;
  email: string;
  city: string;
  qualification: string;
  subjects: string;
  teachingExperience: string;
  availableHours: string;
  cvFileName: string;
  submittedAt: string;
}

function loadApplications(): StoredTeacherApplication[] {
  try {
    const raw = localStorage.getItem('crk1_apply_to_teach');
    return raw ? (JSON.parse(raw) as StoredTeacherApplication[]) : [];
  } catch {
    return [];
  }
}

export const ApplyToTeachPage: React.FC<ApplyToTeachPageProps> = ({ onBackHome }) => {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('');
  const [qualification, setQualification] = useState('');
  const [facultyRoleId, setFacultyRoleId] = useState<string>('F01');
  const [subjects, setSubjects] = useState('');
  const [teachingExperience, setTeachingExperience] = useState('');
  const [availableHours, setAvailableHours] = useState('');
  const [cvFileName, setCvFileName] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [submittedApp, setSubmittedApp] = useState<StoredTeacherApplication | null>(null);
  const [applications, setApplications] = useState<StoredTeacherApplication[]>(() => loadApplications());
  const [roleFilter, setRoleFilter] = useState<string>('All');

  const selectedFacultyRole = useMemo(
    () => FACULTY_ROLES.find((r) => r.id === facultyRoleId) || FACULTY_ROLES[0],
    [facultyRoleId]
  );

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
    const record: StoredTeacherApplication = {
      reference,
      facultyRoleId: selectedFacultyRole.id,
      facultyRoleName: selectedFacultyRole.role,
      coreTopicOwnership: selectedFacultyRole.coreTopicOwnership,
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

    const updated = [record, ...applications];
    setApplications(updated);
    try {
      localStorage.setItem('crk1_apply_to_teach', JSON.stringify(updated));
    } catch {
      // ignore storage errors
    }

    await logToGoogleSheet('apply_to_teach', { ...record });
    setSubmitting(false);
    setSubmittedApp(record);
  };

  const filteredApplications = useMemo(() => {
    if (roleFilter === 'All') return applications;
    return applications.filter((a) => a.facultyRoleId === roleFilter);
  }, [applications, roleFilter]);

  return (
    <section className="py-12 md:py-20 bg-alabaster min-h-[75vh]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div>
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
                Apply to Teach &bull; 30 Faculty Roles (F01–F30)
              </span>
              <h1 className="text-2xl sm:text-3xl font-bold mt-2">
                Become a CRK1 Expert
              </h1>
              <p className="text-xs sm:text-sm text-slate-300 mt-1.5 leading-relaxed">
                Select your exact specialisation from our 30 Faculty Roles (F01–F30) and submit your details and CV below. Every teacher profile is separated by Faculty ID and expertise for academic review.
              </p>
            </div>

            <div className="p-6 sm:p-8">
              {submittedApp ? (
                <div className="text-center py-6 space-y-5">
                  <div className="w-14 h-14 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8 text-emerald" />
                  </div>
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-champagne-dark">
                      Application Reference: {submittedApp.reference}
                    </span>
                    <h2 className="text-xl font-bold text-midnight mt-1">
                      Application Received &amp; Classified
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-muted max-w-md mx-auto mt-1.5">
                      Thank you, <strong>{submittedApp.fullName}</strong>. Your profile has been separated under Faculty Role <strong>{submittedApp.facultyRoleId}</strong> and logged for review.
                    </p>
                  </div>

                  <div className="max-w-lg mx-auto p-4 rounded-xl bg-alabaster border border-divider text-left text-xs space-y-2">
                    <div className="flex justify-between gap-2 pb-1.5 border-b border-divider">
                      <span className="text-slate-muted">Faculty ID &amp; Role:</span>
                      <span className="font-bold text-midnight text-right">
                        {submittedApp.facultyRoleId} — {submittedApp.facultyRoleName}
                      </span>
                    </div>
                    <div className="flex justify-between gap-2 pb-1.5 border-b border-divider">
                      <span className="text-slate-muted shrink-0">Core Expertise:</span>
                      <span className="text-slate text-right">{submittedApp.coreTopicOwnership}</span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-slate-muted">Contact:</span>
                      <span className="font-semibold text-midnight">{submittedApp.phone} &bull; {submittedApp.email}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap justify-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        setSubmittedApp(null);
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
                  {/* 30 Faculty Role Selector */}
                  <div className="p-4 rounded-xl bg-champagne-light/40 border border-champagne-border space-y-2">
                    <label htmlFor="teach-faculty-role" className="block text-xs font-bold text-midnight">
                      Select Your Faculty Role (30 Specialisations: F01 – F30) *
                    </label>
                    <select
                      id="teach-faculty-role"
                      value={facultyRoleId}
                      onChange={(e) => setFacultyRoleId(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm font-semibold bg-white border border-divider rounded-xl text-midnight"
                    >
                      {FACULTY_ROLE_CATEGORIES.map((cat) => (
                        <optgroup key={cat} label={cat}>
                          {FACULTY_ROLES.filter((r) => r.category === cat).map((fr) => (
                            <option key={fr.id} value={fr.id}>
                              {fr.id} — {fr.role}
                            </option>
                          ))}
                        </optgroup>
                      ))}
                    </select>
                    <div className="text-xs text-slate-700 leading-relaxed pt-1">
                      <strong className="text-midnight">{selectedFacultyRole.id} Core Topic Ownership:</strong>{' '}
                      {selectedFacultyRole.coreTopicOwnership}
                    </div>
                  </div>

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
                        Specific Chapters / Subjects *
                      </label>
                      <input
                        id="teach-subjects"
                        type="text"
                        required
                        value={subjects}
                        onChange={(e) => setSubjects(e.target.value)}
                        placeholder="e.g., Partnership, NPO, GST Input Tax Credit"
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

        {/* Separated Teacher Profiles by Faculty Role (F01-F30) */}
        {applications.length > 0 && (
          <div className="bg-white rounded-2xl border border-divider p-6 sm:p-8 shadow-subtle space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-champagne-dark">
                  <Users className="w-3.5 h-3.5" />
                  Separated Teacher Profiles by Faculty Role
                </span>
                <h2 className="text-xl font-bold text-midnight mt-0.5">
                  Submitted Faculty Applications ({filteredApplications.length})
                </h2>
              </div>
              <select
                value={roleFilter}
                onChange={(e) => setRoleFilter(e.target.value)}
                aria-label="Filter teacher applications by Faculty Role"
                className="px-3 py-2 text-xs font-semibold border border-divider rounded-xl bg-alabaster text-midnight"
              >
                <option value="All">All Faculty Roles (F01–F30)</option>
                {FACULTY_ROLES.map((fr) => (
                  <option key={fr.id} value={fr.id}>
                    {fr.id} — {fr.role}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {filteredApplications.map((app) => (
                <div key={app.reference} className="p-4 rounded-xl bg-alabaster border border-divider space-y-2 text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono font-bold px-2 py-0.5 rounded bg-midnight text-champagne text-[11px]">
                      {app.facultyRoleId || 'F01'}
                    </span>
                    <span className="text-[10px] font-semibold text-slate-muted">{app.reference}</span>
                  </div>
                  <div className="text-sm font-bold text-midnight">{app.fullName}</div>
                  <div className="text-xs font-semibold text-champagne-dark">
                    {app.facultyRoleName || 'Faculty Role'}
                  </div>
                  <div className="text-[11px] text-slate-muted">
                    <strong>Expertise:</strong> {app.coreTopicOwnership || app.subjects}
                  </div>
                  <div className="text-[11px] text-slate-muted pt-1 border-t border-divider">
                    {app.qualification} &bull; {app.city} &bull; {app.teachingExperience}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
