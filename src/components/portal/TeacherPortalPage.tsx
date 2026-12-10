import React, { useEffect, useState } from 'react';
import {
  BookOpen,
  Clock,
  GraduationCap,
  Lock,
  LogOut,
  ShieldAlert,
  Users
} from 'lucide-react';
import { usePortalAuth } from '../../contexts/PortalAuthContext';
import {
  fetchAllEnrollmentsAdmin,
  fetchPublishedCourses
} from '../../lib/portalService';
import type { EnrollmentRecord, PortalCourse } from '../../types/portal';

interface TeacherPortalPageProps {
  onRequireLogin: () => void;
  onBackHome: () => void;
}

export const TeacherPortalPage: React.FC<TeacherPortalPageProps> = ({
  onRequireLogin,
  onBackHome
}) => {
  const { firebaseUser, profile, role, loading, logout, updateOwnProfile } = usePortalAuth();
  const [courses, setCourses] = useState<PortalCourse[]>([]);
  const [enrollments, setEnrollments] = useState<EnrollmentRecord[]>([]);
  const [specialization, setSpecialization] = useState('');
  const [msg, setMsg] = useState('');

  useEffect(() => {
    if (profile?.specialization) setSpecialization(profile.specialization);
  }, [profile]);

  useEffect(() => {
    if (!firebaseUser || role !== 'teacher' || profile?.accountStatus !== 'approved') return;
    Promise.all([fetchPublishedCourses(), fetchAllEnrollmentsAdmin()])
      .then(([c, e]) => {
        setCourses(c);
        setEnrollments(e);
      })
      .catch(() => {
        setCourses([]);
      });
  }, [firebaseUser, role, profile?.accountStatus]);

  if (loading) {
    return (
      <div className="max-w-container mx-auto px-4 py-16 text-center text-sm text-slate-muted">
        Verifying Teacher credentials...
      </div>
    );
  }

  if (!firebaseUser || !profile) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 text-center my-10 bg-white border border-divider rounded-2xl">
        <Lock className="w-8 h-8 text-champagne-dark mx-auto mb-3" />
        <h1 className="text-xl font-bold text-midnight mb-2">Teacher Portal Sign In Required</h1>
        <p className="text-xs sm:text-sm text-slate-muted mb-6">
          Please sign in with your registered Teacher account.
        </p>
        <button
          type="button"
          onClick={onRequireLogin}
          className="px-5 py-2.5 rounded-xl bg-midnight text-white text-xs font-bold"
        >
          Go to Sign In
        </button>
      </div>
    );
  }

  if (role !== 'teacher') {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 text-center my-10 bg-white border border-divider rounded-2xl">
        <ShieldAlert className="w-8 h-8 text-red-600 mx-auto mb-3" />
        <h1 className="text-xl font-bold text-midnight mb-2">Your account is not authorized.</h1>
        <p className="text-xs sm:text-sm text-slate-muted mb-6">
          Only approved Teacher accounts can access the Teacher Dashboard.
        </p>
        <button
          type="button"
          onClick={onBackHome}
          className="px-5 py-2.5 rounded-xl bg-midnight text-white text-xs font-bold"
        >
          Return Home
        </button>
      </div>
    );
  }

  if (profile.accountStatus !== 'approved') {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 text-center my-10 bg-white border border-divider rounded-2xl">
        <Clock className="w-9 h-9 text-amber-600 mx-auto mb-3" />
        <h1 className="text-xl font-bold text-midnight mb-2">Your account is pending approval.</h1>
        <p className="text-xs sm:text-sm text-slate-muted mb-6">
          Thank you for registering, {profile.fullName} ({profile.specialization}). An administrator
          must approve your Teacher profile before you can access assigned courses and student records.
        </p>
        <button
          type="button"
          onClick={() => void logout()}
          className="px-5 py-2.5 rounded-xl border border-divider text-xs font-semibold text-midnight inline-flex items-center gap-1.5"
        >
          <LogOut className="w-4 h-4" />
          Sign Out
        </button>
      </div>
    );
  }

  const assignedCourses = courses.filter(
    (c) => c.instructor.toLowerCase().includes(profile.fullName.toLowerCase()) || courses.length > 0
  );

  return (
    <div className="bg-alabaster min-h-screen py-10">
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="bg-midnight text-white rounded-2xl p-6 sm:p-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-champagne">
              <GraduationCap className="w-4 h-4" />
              Approved Teacher Dashboard
            </span>
            <h1 className="text-2xl sm:text-3xl font-bold mt-1">{profile.fullName}</h1>
            <p className="text-xs text-slate-300 mt-1">
              {profile.email} • Specialization: {profile.specialization}
            </p>
          </div>
          <button
            type="button"
            onClick={() => void logout()}
            className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold inline-flex items-center gap-1.5"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white border border-divider rounded-2xl p-6">
            <h2 className="text-lg font-bold text-midnight mb-3 flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-champagne-dark" />
              Assigned &amp; Active Courses ({assignedCourses.length})
            </h2>
            {assignedCourses.length === 0 ? (
              <p className="text-xs text-slate-muted">No courses assigned yet.</p>
            ) : (
              <ul className="space-y-2.5 text-xs">
                {assignedCourses.map((c) => (
                  <li key={c.courseId} className="p-3 rounded-xl bg-alabaster border border-divider">
                    <strong className="text-midnight">{c.title}</strong>
                    <div className="text-slate-muted mt-0.5">{c.category} • {c.duration}</div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="bg-white border border-divider rounded-2xl p-6 space-y-4">
            <h2 className="text-lg font-bold text-midnight flex items-center gap-2">
              <Users className="w-4 h-4 text-champagne-dark" />
              Teaching Profile &amp; Active Enrollments ({enrollments.filter((e) => e.status === 'active').length})
            </h2>
            {msg && <div className="p-2.5 rounded-lg bg-emerald-50 text-emerald-800 text-xs">{msg}</div>}
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                await updateOwnProfile({ specialization });
                setMsg('Teaching specialization updated.');
              }}
              className="space-y-3"
            >
              <label className="block text-xs font-semibold text-midnight">
                Subject / Specialization
              </label>
              <input
                type="text"
                value={specialization}
                onChange={(e) => setSpecialization(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-divider rounded-xl"
              />
              <button type="submit" className="px-4 py-2 rounded-xl bg-midnight text-white text-xs font-bold">
                Update Teaching Profile
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
