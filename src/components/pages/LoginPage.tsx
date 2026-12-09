import React, { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Eye,
  EyeOff,
  GraduationCap,
  Lock,
  LogOut,
  Mail,
  ShieldCheck,
  User
} from 'lucide-react';
import { AuthRole, AuthUser, PageRoute } from '../../types';

interface LoginPageProps {
  currentUser: AuthUser | null;
  onLoginSuccess: (user: AuthUser) => void;
  onLogout: () => void;
  onNavigate: (page: PageRoute, sectionId?: string) => void;
  onOpenExpertModal: () => void;
  onOpenDashboard: () => void;
}

const USERS_STORAGE_KEY = 'crk1_registered_users';

interface StoredAccount {
  id: string;
  role: AuthRole;
  name: string;
  email: string;
  password: string;
  credentialOrTarget?: string;
}

function getStoredAccounts(): StoredAccount[] {
  try {
    const raw = localStorage.getItem(USERS_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as StoredAccount[]) : [];
  } catch {
    return [];
  }
}

export const LoginPage: React.FC<LoginPageProps> = ({
  currentUser,
  onLoginSuccess,
  onLogout,
  onNavigate,
  onOpenExpertModal,
  onOpenDashboard
}) => {
  const [role, setRole] = useState<AuthRole>('student');
  const [mode, setMode] = useState<'signin' | 'register'>('signin');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [credentialOrTarget, setCredentialOrTarget] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const trimmedEmail = email.trim().toLowerCase();
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    const accounts = getStoredAccounts();

    if (mode === 'register') {
      if (!name.trim()) {
        setError('Please enter your full name.');
        return;
      }
      if (accounts.some((a) => a.email === trimmedEmail && a.role === role)) {
        setError(`An account for ${trimmedEmail} already exists under ${role === 'teacher' ? 'Teacher' : 'Student'}. Please sign in.`);
        return;
      }
      const newAcc: StoredAccount = {
        id: `usr-${Date.now()}`,
        role,
        name: name.trim(),
        email: trimmedEmail,
        password,
        credentialOrTarget: credentialOrTarget.trim() || undefined
      };
      localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify([...accounts, newAcc]));
      onLoginSuccess({
        id: newAcc.id,
        role: newAcc.role,
        name: newAcc.name,
        email: newAcc.email,
        credentialOrTarget: newAcc.credentialOrTarget,
        signedInAt: new Date().toISOString()
      });
      return;
    }

    // Sign in
    const existing = accounts.find((a) => a.email === trimmedEmail && a.role === role);
    if (existing) {
      if (existing.password !== password) {
        setError('Incorrect password for this account.');
        return;
      }
      onLoginSuccess({
        id: existing.id,
        role: existing.role,
        name: existing.name,
        email: existing.email,
        credentialOrTarget: existing.credentialOrTarget,
        signedInAt: new Date().toISOString()
      });
      return;
    }

    // Prototype fallback: allow demo sign-in with any valid email & >=6 char password if not registered yet
    onLoginSuccess({
      id: `demo-${Date.now()}`,
      role,
      name: trimmedEmail.split('@')[0].replace(/[._-]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()),
      email: trimmedEmail,
      credentialOrTarget: role === 'teacher' ? 'Chapter Specialist' : 'US CPA / CFA Candidate',
      signedInAt: new Date().toISOString()
    });
  };

  const handleDemoLogin = (demoRole: AuthRole) => {
    setError('');
    if (demoRole === 'student') {
      onLoginSuccess({
        id: 'demo-student',
        role: 'student',
        name: 'Aarav Mehta (Demo Student)',
        email: 'student.demo@crk1.example',
        credentialOrTarget: 'US CPA Candidate',
        signedInAt: new Date().toISOString()
      });
    } else {
      onLoginSuccess({
        id: 'demo-teacher',
        role: 'teacher',
        name: 'CA Ananya Mehta (Demo Teacher)',
        email: 'teacher.demo@crk1.example',
        credentialOrTarget: 'CA, US CPA • Cash Flow Statements',
        signedInAt: new Date().toISOString()
      });
    }
  };

  if (currentUser) {
    const isTeacher = currentUser.role === 'teacher';
    return (
      <section className="py-16 md:py-24 bg-alabaster min-h-[70vh]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="bg-white border border-divider rounded-2xl p-8 md:p-10 shadow-elevated">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-divider">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-xl bg-midnight text-champagne flex items-center justify-center">
                  {isTeacher ? <GraduationCap className="w-6 h-6" /> : <BookOpen className="w-6 h-6" />}
                </div>
                <div>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
                    <CheckCircle2 className="w-3 h-3" />
                    Signed in as {isTeacher ? 'Teacher / Chapter Expert' : 'Student'}
                  </span>
                  <h1 className="text-2xl font-bold text-midnight mt-1">{currentUser.name}</h1>
                  <p className="text-xs text-slate-muted">
                    {currentUser.email}
                    {currentUser.credentialOrTarget ? ` • ${currentUser.credentialOrTarget}` : ''}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onLogout}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-slate hover:text-midnight border border-divider rounded-lg hover:bg-slate-50 transition-colors"
              >
                <LogOut className="w-4 h-4" />
                Sign Out
              </button>
            </div>

            <div className="pt-6 grid sm:grid-cols-2 gap-4">
              {isTeacher ? (
                <>
                  <button
                    type="button"
                    onClick={onOpenExpertModal}
                    className="p-5 text-left rounded-xl border border-divider bg-alabaster/60 hover:border-champagne transition-colors"
                  >
                    <h2 className="font-bold text-midnight text-sm flex items-center justify-between">
                      Manage Chapter Expertise
                      <ArrowRight className="w-4 h-4 text-champagne-dark" />
                    </h2>
                    <p className="text-xs text-slate-muted mt-1.5">
                      Submit or update your up to 2 signature chapters, availability, and session fees.
                    </p>
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('home', 'marketplace')}
                    className="p-5 text-left rounded-xl border border-divider bg-alabaster/60 hover:border-champagne transition-colors"
                  >
                    <h2 className="font-bold text-midnight text-sm flex items-center justify-between">
                      View CRK1 Marketplace
                      <ArrowRight className="w-4 h-4 text-champagne-dark" />
                    </h2>
                    <p className="text-xs text-slate-muted mt-1.5">
                      Inspect live specialist cards, chapter tags, and student booking workflows.
                    </p>
                  </button>
                </>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => onNavigate('students')}
                    className="p-5 text-left rounded-xl border border-divider bg-alabaster/60 hover:border-champagne transition-colors"
                  >
                    <h2 className="font-bold text-midnight text-sm flex items-center justify-between">
                      Open Students Section
                      <ArrowRight className="w-4 h-4 text-champagne-dark" />
                    </h2>
                    <p className="text-xs text-slate-muted mt-1.5">
                      Track your enrolled courses, attended lectures, and aligned chapter sessions.
                    </p>
                  </button>
                  <button
                    type="button"
                    onClick={onOpenDashboard}
                    className="p-5 text-left rounded-xl border border-divider bg-alabaster/60 hover:border-champagne transition-colors"
                  >
                    <h2 className="font-bold text-midnight text-sm flex items-center justify-between">
                      My Bookings &amp; Mastery
                      <ArrowRight className="w-4 h-4 text-champagne-dark" />
                    </h2>
                    <p className="text-xs text-slate-muted mt-1.5">
                      Review scheduled 1-on-1 sessions and update your chapter confidence scores.
                    </p>
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-12 md:py-20 bg-alabaster min-h-[75vh]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-8 items-start">
        {/* Left Editorial Panel */}
        <div className="lg:col-span-5 bg-midnight text-white rounded-2xl p-8 border border-midnight-soft shadow-elevated">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-champagne mb-4">
            <ShieldCheck className="w-4 h-4" />
            CRK1 Portal Access
          </span>
          <h1 className="text-3xl font-bold leading-tight mb-4">
            One Platform for{' '}
            <span className="font-serif italic font-normal text-champagne">Students</span> &amp;{' '}
            <span className="font-serif italic font-normal text-champagne">Teachers</span>.
          </h1>
          <p className="text-sm text-slate-300 leading-relaxed mb-6">
            Sign in to access your personalised CRK1 workspace—whether you are mastering a challenging
            chapter or teaching your strongest specialisation.
          </p>

          <div className="space-y-4 pt-4 border-t border-white/10 text-xs text-slate-200">
            <div className="flex items-start gap-3">
              <BookOpen className="w-4 h-4 text-champagne shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-white">Student Portal</p>
                <p className="text-slate-300 mt-0.5">
                  Track course lectures, attended sessions, chapter confidence, and 1-on-1 bookings.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <GraduationCap className="w-4 h-4 text-champagne shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-white">Teacher / Expert Portal</p>
                <p className="text-slate-300 mt-0.5">
                  Manage your signature chapters, teaching availability, and specialist profile.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-5 border-t border-white/10">
            <p className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold mb-2.5">
              Quick Prototype Demo Sign-In
            </p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => handleDemoLogin('student')}
                className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-white/10 hover:bg-white/20 text-white border border-white/15 transition-colors"
              >
                Demo Student
              </button>
              <button
                type="button"
                onClick={() => handleDemoLogin('teacher')}
                className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-champagne text-midnight hover:bg-champagne-dark transition-colors"
              >
                Demo Teacher
              </button>
            </div>
          </div>
        </div>

        {/* Right Login Form */}
        <div className="lg:col-span-7 bg-white border border-divider rounded-2xl p-6 sm:p-8 shadow-subtle">
          {/* Role Switcher */}
          <div
            role="tablist"
            aria-label="Select account role"
            className="grid grid-cols-2 gap-2 p-1 bg-alabaster rounded-xl border border-divider mb-6"
          >
            <button
              type="button"
              role="tab"
              aria-selected={role === 'student'}
              onClick={() => {
                setRole('student');
                setError('');
              }}
              className={`py-2.5 px-3 rounded-lg text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 transition-colors ${
                role === 'student'
                  ? 'bg-midnight text-white shadow-subtle'
                  : 'text-slate hover:text-midnight'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              Student Login
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={role === 'teacher'}
              onClick={() => {
                setRole('teacher');
                setError('');
              }}
              className={`py-2.5 px-3 rounded-lg text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 transition-colors ${
                role === 'teacher'
                  ? 'bg-midnight text-white shadow-subtle'
                  : 'text-slate hover:text-midnight'
              }`}
            >
              <GraduationCap className="w-4 h-4" />
              Teacher / Expert Login
            </button>
          </div>

          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="text-xl font-bold text-midnight">
                {mode === 'signin' ? 'Sign In' : 'Create Account'} as{' '}
                {role === 'teacher' ? 'Teacher' : 'Student'}
              </h2>
              <p className="text-xs text-slate-muted mt-0.5">
                {role === 'teacher'
                  ? 'Access your CRK1 chapter teaching workspace.'
                  : 'Access your CRK1 lecture tracker and booked sessions.'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setMode(mode === 'signin' ? 'register' : 'signin');
                setError('');
              }}
              className="text-xs font-semibold text-champagne-dark hover:underline"
            >
              {mode === 'signin' ? 'New here? Register' : 'Already registered? Sign In'}
            </button>
          </div>

          {error && (
            <div
              role="alert"
              className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs font-medium"
            >
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'register' && (
              <div>
                <label htmlFor="login-name" className="block text-xs font-semibold text-midnight mb-1.5">
                  Full Name *
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-muted absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    id="login-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={role === 'teacher' ? 'e.g., CA Rohan Shah' : 'e.g., Aarav Mehta'}
                    className="w-full pl-9 pr-3 py-2.5 text-sm border border-divider rounded-lg focus:outline-none focus:ring-2 focus:ring-midnight"
                  />
                </div>
              </div>
            )}

            <div>
              <label htmlFor="login-email" className="block text-xs font-semibold text-midnight mb-1.5">
                Email Address *
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-muted absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  id="login-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full pl-9 pr-3 py-2.5 text-sm border border-divider rounded-lg focus:outline-none focus:ring-2 focus:ring-midnight"
                />
              </div>
            </div>

            <div>
              <label htmlFor="login-password" className="block text-xs font-semibold text-midnight mb-1.5">
                Password *
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-muted absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Minimum 6 characters"
                  className="w-full pl-9 pr-10 py-2.5 text-sm border border-divider rounded-lg focus:outline-none focus:ring-2 focus:ring-midnight"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-muted hover:text-midnight"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {mode === 'register' && (
              <div>
                <label htmlFor="login-extra" className="block text-xs font-semibold text-midnight mb-1.5">
                  {role === 'teacher' ? 'Qualification & Signature Chapter' : 'Target Certification'}
                </label>
                <input
                  id="login-extra"
                  type="text"
                  value={credentialOrTarget}
                  onChange={(e) => setCredentialOrTarget(e.target.value)}
                  placeholder={role === 'teacher' ? 'e.g., CFA • Fixed Income & Derivatives' : 'e.g., US CPA / CFA Level I'}
                  className="w-full px-3 py-2.5 text-sm border border-divider rounded-lg focus:outline-none focus:ring-2 focus:ring-midnight"
                />
              </div>
            )}

            <button
              type="submit"
              className="w-full py-3 px-4 rounded-xl bg-midnight hover:bg-midnight-soft text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors shadow-subtle"
            >
              <span>
                {mode === 'signin'
                  ? `Sign In as ${role === 'teacher' ? 'Teacher' : 'Student'}`
                  : `Create ${role === 'teacher' ? 'Teacher' : 'Student'} Account`}
              </span>
              <ArrowRight className="w-4 h-4 text-champagne" />
            </button>
          </form>

          <p className="text-[11px] text-slate-muted mt-4 text-center">
            Prototype note: Accounts are stored locally in your browser for demonstration.
          </p>
        </div>
      </div>
    </section>
  );
};
