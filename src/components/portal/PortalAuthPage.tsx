import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Eye,
  EyeOff,
  GraduationCap,
  Lock,
  Mail,
  Phone,
  ShieldCheck,
  User
} from 'lucide-react';
import { usePortalAuth } from '../../contexts/PortalAuthContext';
import type { PortalUserProfile } from '../../types/portal';

interface PortalAuthPageProps {
  onSuccessRedirect: (profile: PortalUserProfile, pendingCourseId: string | null) => void;
}

export const PortalAuthPage: React.FC<PortalAuthPageProps> = ({ onSuccessRedirect }) => {
  const {
    isConfigured,
    pendingCourseRedirect,
    setPendingCourseRedirect,
    loginWithEmail,
    registerWithEmail,
    loginWithGoogle,
    registerWithGoogle,
    sendResetEmail
  } = usePortalAuth();

  const [mode, setMode] = useState<'login' | 'register' | 'forgot'>('login');
  const [regRole, setRegRole] = useState<'student' | 'teacher'>('student');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [specialization, setSpecialization] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [info, setInfo] = useState('');

  const completeRedirect = (prof: PortalUserProfile) => {
    const target = pendingCourseRedirect;
    setPendingCourseRedirect(null);
    onSuccessRedirect(prof, target);
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setInfo('');
    if (!email.trim() || !password) {
      setError('Email and password are required.');
      return;
    }
    setSubmitting(true);
    try {
      const prof = await loginWithEmail(email, password, rememberMe);
      setInfo('Login successful.');
      completeRedirect(prof);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setInfo('');
    if (!fullName.trim() || !email.trim() || !mobileNumber.trim() || !password) {
      setError('Full name, email, mobile number, and password are required.');
      return;
    }
    if (regRole === 'teacher' && !specialization.trim()) {
      setError('Please enter your Subject / Specialization to register as a Teacher.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    if (!agreeTerms) {
      setError('You must agree to the Terms and Conditions to register.');
      return;
    }
    setSubmitting(true);
    try {
      await registerWithEmail({
        fullName,
        email,
        mobileNumber,
        password,
        role: regRole,
        specialization
      });
      setInfo(
        regRole === 'teacher'
          ? 'Account created successfully. Please verify your email. Teacher accounts also require admin approval before accessing teacher tools.'
          : 'Account created successfully. Please verify your email.'
      );
      setPassword('');
      setConfirmPassword('');
      setMode('login');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Registration failed.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleGoogleLogin = async () => {
    setError('');
    setInfo('');
    setSubmitting(true);
    try {
      const prof = await loginWithGoogle();
      setInfo('Login successful.');
      completeRedirect(prof);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Google login failed.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleGoogleRegister = async () => {
    setError('');
    setInfo('');
    if (!mobileNumber.trim()) {
      setError('Please enter your Mobile Number before registering with Google.');
      return;
    }
    if (regRole === 'teacher' && !specialization.trim()) {
      setError('Please enter your Subject / Specialization before registering as a Teacher with Google.');
      return;
    }
    if (!agreeTerms) {
      setError('Please agree to the Terms and Conditions before registering.');
      return;
    }
    setSubmitting(true);
    try {
      const prof = await registerWithGoogle({
        mobileNumber,
        role: regRole,
        specialization
      });
      setInfo('Account created successfully.');
      completeRedirect(prof);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Google registration failed.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setInfo('');
    if (!email.trim()) {
      setError('Enter your registered email address.');
      return;
    }
    setSubmitting(true);
    try {
      await sendResetEmail(email);
      setInfo('Password reset email sent. Check your inbox.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not send reset email.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="py-12 md:py-20 bg-alabaster min-h-[75vh]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-8 items-start">
        {/* Left Brand Panel */}
        <div className="lg:col-span-5 bg-midnight text-white rounded-2xl p-8 border border-midnight-soft shadow-elevated">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-champagne mb-4">
            <ShieldCheck className="w-4 h-4" />
            CRK1 Verified Authentication
          </span>
          <h1 className="text-3xl font-bold leading-tight mb-4">
            Sign In or Register as a{' '}
            <span className="font-serif italic font-normal text-champagne">Student</span> or{' '}
            <span className="font-serif italic font-normal text-champagne">Teacher</span>.
          </h1>
          <p className="text-sm text-slate-300 leading-relaxed mb-6">
            Access your CRK1 workspace securely. Only verified, registered accounts are granted
            dashboard access—never unverified or unregistered logins.
          </p>
          {pendingCourseRedirect && (
            <div className="p-3.5 rounded-xl bg-white/10 border border-champagne/40 text-xs text-champagne-light mb-4">
              Sign in or create a Student account to continue purchasing your selected course.
            </div>
          )}
          <ul className="space-y-2.5 text-xs text-slate-300 pt-4 border-t border-white/10">
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-champagne shrink-0" />
              Separate Student &amp; Teacher registration roles
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-champagne shrink-0" />
              Email verification &amp; admin approval for Teachers
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-champagne shrink-0" />
              Backend-verified Google &amp; Email authentication
            </li>
          </ul>
        </div>

        {/* Right Auth Card */}
        <div className="lg:col-span-7 bg-white border border-divider rounded-2xl p-6 sm:p-8 shadow-subtle">
          {!isConfigured && (
            <div className="mb-5 p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs flex items-start gap-2.5">
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-amber-600" />
              <div>
                <strong>Firebase Config Required:</strong> Add your{' '}
                <code>VITE_FIREBASE_*</code> keys in <code>.env</code> (see{' '}
                <code>.env.example</code>) to enable live Google &amp; Email authentication.
              </div>
            </div>
          )}

          {/* Mode Tabs */}
          <div className="flex gap-2 p-1 bg-alabaster rounded-xl border border-divider mb-6">
            <button
              type="button"
              onClick={() => {
                setMode('login');
                setError('');
                setInfo('');
              }}
              className={`flex-1 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors ${
                mode === 'login' ? 'bg-midnight text-white' : 'text-slate hover:text-midnight'
              }`}
            >
              Sign In (Registered Users)
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('register');
                setError('');
                setInfo('');
              }}
              className={`flex-1 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors ${
                mode === 'register' ? 'bg-midnight text-white' : 'text-slate hover:text-midnight'
              }`}
            >
              Create Account
            </button>
          </div>

          {error && (
            <div role="alert" className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-semibold">
              {error}
            </div>
          )}
          {info && (
            <div role="status" className="mb-4 p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold">
              {info}
            </div>
          )}

          {mode === 'login' && (
            <div className="space-y-5">
              <button
                type="button"
                disabled={submitting}
                onClick={handleGoogleLogin}
                className="w-full py-2.5 px-4 rounded-xl border border-divider bg-white hover:bg-alabaster text-xs sm:text-sm font-semibold text-midnight flex items-center justify-center gap-2.5 transition-colors"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" aria-hidden="true">
                  <path fill="#EA4335" d="M12 10.2v3.9h5.5c-.2 1.3-1.5 3.9-5.5 3.9-3.3 0-6-2.7-6-6s2.7-6 6-6c1.9 0 3.1.8 3.9 1.5l2.7-2.6C16.9 3.3 14.7 2.4 12 2.4 6.7 2.4 2.4 6.7 2.4 12s4.3 9.6 9.6 9.6c5.5 0 9.2-3.9 9.2-9.4 0-.6-.1-1.1-.2-1.6H12z" />
                </svg>
                Continue with Google (Existing Account)
              </button>

              <div className="relative flex items-center justify-center">
                <div className="border-t border-divider w-full" />
                <span className="bg-white px-3 text-[11px] uppercase tracking-wider text-slate-muted">
                  or sign in with email
                </span>
                <div className="border-t border-divider w-full" />
              </div>

              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label htmlFor="p-email" className="block text-xs font-semibold text-midnight mb-1">
                    Email Address *
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-muted absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      id="p-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full pl-9 pr-3 py-2.5 text-sm border border-divider rounded-xl"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="p-pass" className="block text-xs font-semibold text-midnight mb-1">
                    Password *
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-slate-muted absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      id="p-pass"
                      type={showPassword ? 'text' : 'password'}
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full pl-9 pr-10 py-2.5 text-sm border border-divider rounded-xl"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-muted"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs">
                  <label className="inline-flex items-center gap-2 text-slate cursor-pointer">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="rounded border-divider"
                    />
                    Remember login session
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      setMode('forgot');
                      setError('');
                    }}
                    className="font-semibold text-champagne-dark hover:underline"
                  >
                    Forgot password?
                  </button>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3 rounded-xl bg-midnight hover:bg-midnight-soft text-white text-sm font-semibold flex items-center justify-center gap-2"
                >
                  <span>{submitting ? 'Verifying Credentials...' : 'Sign In'}</span>
                  <ArrowRight className="w-4 h-4 text-champagne" />
                </button>
              </form>
            </div>
          )}

          {mode === 'register' && (
            <form onSubmit={handleRegister} className="space-y-4">
              {/* Role Selection: Register as Student vs Register as Teacher */}
              <div>
                <span className="block text-xs font-semibold text-midnight mb-1.5">
                  Register As *
                </span>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setRegRole('student')}
                    className={`py-2.5 px-3 rounded-xl border text-xs font-semibold flex items-center justify-center gap-2 ${
                      regRole === 'student'
                        ? 'bg-midnight text-white border-midnight'
                        : 'bg-alabaster text-midnight border-divider'
                    }`}
                  >
                    <BookOpen className="w-4 h-4" />
                    Register as Student
                  </button>
                  <button
                    type="button"
                    onClick={() => setRegRole('teacher')}
                    className={`py-2.5 px-3 rounded-xl border text-xs font-semibold flex items-center justify-center gap-2 ${
                      regRole === 'teacher'
                        ? 'bg-midnight text-white border-midnight'
                        : 'bg-alabaster text-midnight border-divider'
                    }`}
                  >
                    <GraduationCap className="w-4 h-4" />
                    Register as Teacher
                  </button>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="r-name" className="block text-xs font-semibold text-midnight mb-1">
                    Full Name *
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-muted absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      id="r-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g., Aarav Sharma"
                      className="w-full pl-9 pr-3 py-2.5 text-sm border border-divider rounded-xl"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="r-mobile" className="block text-xs font-semibold text-midnight mb-1">
                    Mobile Number *
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-slate-muted absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      id="r-mobile"
                      type="tel"
                      required
                      value={mobileNumber}
                      onChange={(e) => setMobileNumber(e.target.value)}
                      placeholder="+91 98..."
                      className="w-full pl-9 pr-3 py-2.5 text-sm border border-divider rounded-xl"
                    />
                  </div>
                </div>
              </div>

              {regRole === 'teacher' && (
                <div>
                  <label htmlFor="r-spec" className="block text-xs font-semibold text-midnight mb-1">
                    Subject / Specialization *
                  </label>
                  <input
                    id="r-spec"
                    type="text"
                    required
                    value={specialization}
                    onChange={(e) => setSpecialization(e.target.value)}
                    placeholder="e.g., US CPA FAR — Leases & Consolidation"
                    className="w-full px-3 py-2.5 text-sm border border-divider rounded-xl"
                  />
                </div>
              )}

              <div>
                <label htmlFor="r-email" className="block text-xs font-semibold text-midnight mb-1">
                  Email Address *
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-muted absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    id="r-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-9 pr-3 py-2.5 text-sm border border-divider rounded-xl"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="r-pass" className="block text-xs font-semibold text-midnight mb-1">
                    Password *
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-slate-muted absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      id="r-pass"
                      type={showPassword ? 'text' : 'password'}
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Min. 6 characters"
                      className="w-full pl-9 pr-10 py-2.5 text-sm border border-divider rounded-xl"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-muted"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
                <div>
                  <label htmlFor="r-confirm" className="block text-xs font-semibold text-midnight mb-1">
                    Confirm Password *
                  </label>
                  <input
                    id="r-confirm"
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full px-3 py-2.5 text-sm border border-divider rounded-xl"
                  />
                </div>
              </div>

              <label className="flex items-start gap-2 text-xs text-slate cursor-pointer">
                <input
                  type="checkbox"
                  checked={agreeTerms}
                  onChange={(e) => setAgreeTerms(e.target.checked)}
                  className="mt-0.5 rounded border-divider"
                />
                <span>
                  I agree to the CRK1 Terms and Conditions and Privacy Policy.
                  {regRole === 'teacher'
                    ? ' Teacher accounts require admin approval before accessing teacher tools.'
                    : ' An email verification link will be sent.'}
                </span>
              </label>

              <div className="grid sm:grid-cols-2 gap-3 pt-1">
                <button
                  type="submit"
                  disabled={submitting}
                  className="py-3 px-4 rounded-xl bg-champagne hover:bg-champagne-dark text-midnight text-xs sm:text-sm font-bold flex items-center justify-center gap-2"
                >
                  <span>{submitting ? 'Creating Account...' : `Register as ${regRole === 'teacher' ? 'Teacher' : 'Student'}`}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  disabled={submitting}
                  onClick={handleGoogleRegister}
                  className="py-3 px-4 rounded-xl border border-divider bg-white hover:bg-alabaster text-xs sm:text-sm font-semibold text-midnight flex items-center justify-center gap-2"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" aria-hidden="true">
                    <path fill="#EA4335" d="M12 10.2v3.9h5.5c-.2 1.3-1.5 3.9-5.5 3.9-3.3 0-6-2.7-6-6s2.7-6 6-6c1.9 0 3.1.8 3.9 1.5l2.7-2.6C16.9 3.3 14.7 2.4 12 2.4 6.7 2.4 2.4 6.7 2.4 12s4.3 9.6 9.6 9.6c5.5 0 9.2-3.9 9.2-9.4 0-.6-.1-1.1-.2-1.6H12z" />
                  </svg>
                  Sign Up with Google
                </button>
              </div>
            </form>
          )}

          {mode === 'forgot' && (
            <form onSubmit={handleReset} className="space-y-4">
              <h2 className="text-lg font-bold text-midnight">Reset Password</h2>
              <p className="text-xs text-slate-muted">
                Enter your registered email address and Firebase will send a password reset link.
              </p>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full px-3 py-2.5 text-sm border border-divider rounded-xl"
              />
              <div className="flex gap-3">
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-5 py-2.5 rounded-xl bg-midnight text-white text-xs font-semibold"
                >
                  Send Reset Link
                </button>
                <button
                  type="button"
                  onClick={() => setMode('login')}
                  className="px-5 py-2.5 rounded-xl border border-divider text-xs font-semibold text-midnight"
                >
                  Back to Sign In
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
