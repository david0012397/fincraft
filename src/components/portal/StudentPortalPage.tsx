import React, { useEffect, useMemo, useState } from 'react';
import {
  Bell,
  BookOpen,
  CheckCircle2,
  CreditCard,
  LayoutDashboard,
  LogOut,
  Mail,
  PlayCircle,
  Shield,
  ShoppingBag,
  User
} from 'lucide-react';
import { usePortalAuth } from '../../contexts/PortalAuthContext';
import {
  fetchAllStudentProgress,
  fetchPublishedCourses,
  fetchStudentEnrollments,
  fetchStudentNotifications,
  fetchStudentOrders,
  markNotificationRead,
  uploadUserAvatar
} from '../../lib/portalService';
import type {
  EnrollmentRecord,
  LessonProgressRecord,
  OrderRecord,
  PortalCourse,
  PortalNotification
} from '../../types/portal';

type PortalTab = 'overview' | 'courses' | 'purchases' | 'notifications' | 'profile';

interface StudentPortalPageProps {
  initialTab?: PortalTab;
  onExploreCourses: () => void;
  onViewCourse: (courseId: string) => void;
  onStartLearning: (courseId: string) => void;
  onOpenAdmin: () => void;
  onRequireLogin: () => void;
}

export const StudentPortalPage: React.FC<StudentPortalPageProps> = ({
  initialTab = 'overview',
  onExploreCourses,
  onViewCourse,
  onStartLearning,
  onOpenAdmin,
  onRequireLogin
}) => {
  const {
    firebaseUser,
    profile,
    isAdmin,
    loading,
    resendVerification,
    logout,
    updateOwnProfile,
    changeOwnPassword
  } = usePortalAuth();

  const [tab, setTab] = useState<PortalTab>(initialTab);
  const [courses, setCourses] = useState<PortalCourse[]>([]);
  const [enrollments, setEnrollments] = useState<EnrollmentRecord[]>([]);
  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [progress, setProgress] = useState<LessonProgressRecord[]>([]);
  const [notifications, setNotifications] = useState<PortalNotification[]>([]);
  const [loadingData, setLoadingData] = useState(true);

  // Profile form state
  const [editName, setEditName] = useState('');
  const [editMobile, setEditMobile] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [profileMsg, setProfileMsg] = useState('');
  const [profileErr, setProfileErr] = useState('');
  const [savingProfile, setSavingProfile] = useState(false);

  useEffect(() => {
    setTab(initialTab);
  }, [initialTab]);

  useEffect(() => {
    if (profile) {
      setEditName(profile.fullName || '');
      setEditMobile(profile.mobileNumber || '');
    }
  }, [profile]);

  useEffect(() => {
    if (!firebaseUser) {
      setLoadingData(false);
      return;
    }
    let active = true;
    setLoadingData(true);
    Promise.all([
      fetchPublishedCourses(),
      fetchStudentEnrollments(firebaseUser.uid),
      fetchStudentOrders(firebaseUser.uid),
      fetchAllStudentProgress(firebaseUser.uid),
      fetchStudentNotifications(firebaseUser.uid)
    ])
      .then(([c, e, o, p, n]) => {
        if (!active) return;
        setCourses(c);
        setEnrollments(e);
        setOrders(o);
        setProgress(p);
        setNotifications(n);
      })
      .finally(() => {
        if (active) setLoadingData(false);
      });
    return () => {
      active = false;
    };
  }, [firebaseUser]);

  const activeEnrollments = useMemo(
    () => enrollments.filter((e) => e.status === 'active'),
    [enrollments]
  );

  const courseMap = useMemo(() => {
    const map: Record<string, PortalCourse> = {};
    for (const c of courses) map[c.courseId] = c;
    return map;
  }, [courses]);

  const unreadCount = useMemo(
    () => notifications.filter((n) => !n.read).length,
    [notifications]
  );

  const completedLessonsCount = useMemo(
    () => progress.filter((p) => p.completed).length,
    [progress]
  );

  const overallProgressPct = useMemo(() => {
    if (activeEnrollments.length === 0) return 0;
    const sum = activeEnrollments.reduce((acc, e) => acc + (e.progress || 0), 0);
    return Math.round(sum / activeEnrollments.length);
  }, [activeEnrollments]);

  if (loading) {
    return (
      <div className="max-w-container mx-auto px-4 py-16 text-center text-sm text-slate-muted">
        Loading Student Portal...
      </div>
    );
  }

  if (!firebaseUser) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 text-center my-10 bg-white border border-divider rounded-2xl">
        <User className="w-8 h-8 text-champagne-dark mx-auto mb-3" />
        <h1 className="text-xl font-bold text-midnight mb-2">Sign In to Access Your Student Portal</h1>
        <p className="text-xs sm:text-sm text-slate-muted mb-6">
          View your enrolled courses, track lesson completion, manage orders, and update your profile.
        </p>
        <button
          type="button"
          onClick={onRequireLogin}
          className="px-6 py-3 rounded-xl bg-midnight text-white text-xs sm:text-sm font-bold"
        >
          Sign In / Register
        </button>
      </div>
    );
  }

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setProfileErr('');
    setProfileMsg('');
    setSavingProfile(true);
    try {
      await updateOwnProfile({ fullName: editName, mobileNumber: editMobile });
      if (newPassword.trim()) {
        if (newPassword.length < 6) throw new Error('New password must be at least 6 characters.');
        await changeOwnPassword(newPassword);
        setNewPassword('');
      }
      setProfileMsg('Profile updated successfully.');
    } catch (err) {
      setProfileErr(err instanceof Error ? err.message : 'Failed to update profile.');
    } finally {
      setSavingProfile(false);
    }
  };

  const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !firebaseUser) return;
    setProfileErr('');
    setSavingProfile(true);
    try {
      const url = await uploadUserAvatar(firebaseUser.uid, file);
      await updateOwnProfile({ profilePhoto: url });
      setProfileMsg('Profile photo updated.');
    } catch (err) {
      setProfileErr(err instanceof Error ? err.message : 'Photo upload failed.');
    } finally {
      setSavingProfile(false);
    }
  };

  return (
    <div className="bg-alabaster min-h-screen py-8">
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-6">
        {/* Sidebar */}
        <aside className="lg:col-span-3 bg-white border border-divider rounded-2xl p-4 h-fit shadow-subtle">
          <div className="flex items-center gap-3 pb-4 mb-4 border-b border-divider">
            {profile?.profilePhoto ? (
              <img
                src={profile.profilePhoto}
                alt={profile.fullName}
                className="w-11 h-11 rounded-full object-cover border border-divider"
              />
            ) : (
              <div className="w-11 h-11 rounded-full bg-midnight text-champagne font-bold flex items-center justify-center">
                {(profile?.fullName || 'S').slice(0, 1).toUpperCase()}
              </div>
            )}
            <div className="min-w-0">
              <div className="text-sm font-bold text-midnight truncate">
                {profile?.fullName || firebaseUser.displayName || 'CRK1 Student'}
              </div>
              <div className="text-[11px] text-slate-muted truncate">{firebaseUser.email}</div>
            </div>
          </div>

          <nav className="space-y-1">
            {(
              [
                ['overview', 'Dashboard Overview', LayoutDashboard],
                ['courses', 'My Courses', BookOpen],
                ['purchases', 'My Purchases', CreditCard],
                ['notifications', `Notifications${unreadCount ? ` (${unreadCount})` : ''}`, Bell],
                ['profile', 'My Profile', User]
              ] as Array<[PortalTab, string, React.ElementType]>
            ).map(([id, label, Icon]) => (
              <button
                key={id}
                type="button"
                onClick={() => setTab(id)}
                className={`w-full px-3.5 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-2.5 transition-colors ${
                  tab === id ? 'bg-midnight text-white' : 'text-slate hover:bg-alabaster'
                }`}
              >
                <Icon className={`w-4 h-4 ${tab === id ? 'text-champagne' : 'text-slate-muted'}`} />
                <span>{label}</span>
              </button>
            ))}

            <button
              type="button"
              onClick={onExploreCourses}
              className="w-full px-3.5 py-2.5 rounded-xl text-xs font-semibold text-champagne-dark hover:bg-champagne-light/50 flex items-center gap-2.5"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Explore Courses</span>
            </button>

            {isAdmin && (
              <button
                type="button"
                onClick={onOpenAdmin}
                className="w-full px-3.5 py-2.5 rounded-xl text-xs font-bold text-midnight bg-champagne-light border border-champagne-border flex items-center gap-2.5"
              >
                <Shield className="w-4 h-4 text-champagne-dark" />
                <span>Admin Dashboard</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => void logout()}
              className="w-full px-3.5 py-2.5 rounded-xl text-xs font-semibold text-red-600 hover:bg-red-50 flex items-center gap-2.5 mt-2"
            >
              <LogOut className="w-4 h-4" />
              <span>Sign Out</span>
            </button>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="lg:col-span-9 space-y-6">
          {!firebaseUser.emailVerified && (
            <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs flex flex-wrap items-center justify-between gap-3">
              <span className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-amber-600" />
                Please verify your email address ({firebaseUser.email}).
              </span>
              <button
                type="button"
                onClick={() => void resendVerification()}
                className="font-bold underline"
              >
                Resend Verification Email
              </button>
            </div>
          )}

          {tab === 'overview' && (
            <>
              {/* Welcome Card */}
              <div className="bg-midnight text-white rounded-2xl p-6 sm:p-8 border border-midnight-soft shadow-elevated">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="text-xs text-champagne font-semibold uppercase tracking-wider">
                      {new Date().toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'short', day: 'numeric' })}
                    </p>
                    <h1 className="text-2xl sm:text-3xl font-bold mt-1">
                      Welcome back, {profile?.fullName || 'Student'}
                    </h1>
                    <p className="text-xs text-slate-300 mt-1.5">
                      Student ID: <code className="text-champagne">{firebaseUser.uid}</code> • {firebaseUser.email}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={onExploreCourses}
                    className="px-4 py-2.5 rounded-xl bg-champagne text-midnight text-xs font-bold hover:bg-champagne-dark transition-colors"
                  >
                    Explore Courses
                  </button>
                </div>
              </div>

              {/* 4 KPI Cards */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  ['Courses Purchased', activeEnrollments.length],
                  ['Active Courses', activeEnrollments.filter((e) => e.progress < 100).length],
                  ['Completed Courses', activeEnrollments.filter((e) => e.progress >= 100).length],
                  ['Overall Progress', `${overallProgressPct}%`]
                ].map(([label, val]) => (
                  <div key={String(label)} className="bg-white border border-divider rounded-2xl p-4 shadow-subtle">
                    <div className="text-[11px] font-semibold text-slate-muted">{label}</div>
                    <div className="text-2xl font-bold text-midnight mt-1">{val}</div>
                  </div>
                ))}
              </div>

              {/* Recently Accessed & Learning Activity */}
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-white border border-divider rounded-2xl p-5">
                  <h2 className="text-base font-bold text-midnight mb-3">Recently Accessed</h2>
                  {activeEnrollments.length === 0 ? (
                    <p className="text-xs text-slate-muted">
                      You have not enrolled in any courses yet. Browse Explore Courses to begin.
                    </p>
                  ) : (
                    <div className="space-y-3">
                      {activeEnrollments.slice(0, 3).map((e) => {
                        const c = courseMap[e.courseId];
                        return (
                          <div key={e.enrollmentId} className="p-3 rounded-xl bg-alabaster border border-divider flex items-center justify-between gap-3">
                            <div className="min-w-0">
                              <div className="text-xs font-bold text-midnight truncate">
                                {c?.title || e.courseId}
                              </div>
                              <div className="text-[11px] text-slate-muted">{e.progress}% completed</div>
                            </div>
                            <button
                              type="button"
                              onClick={() => onStartLearning(e.courseId)}
                              className="px-3 py-1.5 rounded-lg bg-midnight text-white text-[11px] font-semibold shrink-0"
                            >
                              Resume
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>

                <div className="bg-white border border-divider rounded-2xl p-5">
                  <h2 className="text-base font-bold text-midnight mb-3">Learning Activity</h2>
                  <p className="text-xs text-slate-muted mb-3">
                    Lessons completed: <strong className="text-midnight">{completedLessonsCount}</strong>
                  </p>
                  {progress.length === 0 ? (
                    <p className="text-xs text-slate-muted">No lesson activity recorded yet.</p>
                  ) : (
                    <ul className="space-y-2 text-xs text-slate">
                      {progress.slice(0, 4).map((p) => (
                        <li key={p.id} className="flex items-center justify-between border-b border-divider pb-1.5">
                          <span className="inline-flex items-center gap-1.5">
                            <CheckCircle2 className={`w-3.5 h-3.5 ${p.completed ? 'text-emerald-600' : 'text-slate-muted'}`} />
                            {courseMap[p.courseId]?.title || p.courseId}
                          </span>
                          <span className="text-[11px] text-slate-muted">
                            {new Date(p.updatedAt).toLocaleDateString()}
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </>
          )}

          {tab === 'courses' && (
            <div className="bg-white border border-divider rounded-2xl p-6">
              <h2 className="text-xl font-bold text-midnight mb-4">My Enrolled Courses</h2>
              {loadingData ? (
                <p className="text-sm text-slate-muted">Loading your courses...</p>
              ) : activeEnrollments.length === 0 ? (
                <div className="text-center py-8">
                  <p className="text-sm text-slate-muted mb-4">
                    Only courses you have purchased or been officially enrolled in appear here.
                  </p>
                  <button
                    type="button"
                    onClick={onExploreCourses}
                    className="px-5 py-2.5 rounded-xl bg-midnight text-white text-xs font-bold"
                  >
                    Explore Courses
                  </button>
                </div>
              ) : (
                <div className="grid md:grid-cols-2 gap-5">
                  {activeEnrollments.map((e) => {
                    const c = courseMap[e.courseId];
                    if (!c) return null;
                    return (
                      <div key={e.enrollmentId} className="border border-divider rounded-xl p-4 bg-alabaster/60 flex flex-col justify-between">
                        <div>
                          <h3 className="text-base font-bold text-midnight">{c.title}</h3>
                          <p className="text-xs text-slate-muted mb-2">{c.instructor} • {c.duration}</p>
                          <p className="text-xs text-slate mb-3">{c.shortDescription}</p>
                          <div className="text-[11px] text-slate-muted mb-2">
                            Enrolled: {new Date(e.enrolledAt).toLocaleDateString()} • {e.progress}% complete
                          </div>
                        </div>
                        <div className="flex gap-2 pt-3 border-t border-divider">
                          <button
                            type="button"
                            onClick={() => onStartLearning(c.courseId)}
                            className="flex-1 py-2 rounded-lg bg-midnight text-white text-xs font-bold inline-flex items-center justify-center gap-1"
                          >
                            <PlayCircle className="w-3.5 h-3.5 text-champagne" />
                            Continue Learning
                          </button>
                          <button
                            type="button"
                            onClick={() => onViewCourse(c.courseId)}
                            className="px-3 py-2 rounded-lg border border-divider text-xs font-semibold text-midnight bg-white"
                          >
                            Details
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {tab === 'purchases' && (
            <div className="bg-white border border-divider rounded-2xl p-6">
              <h2 className="text-xl font-bold text-midnight mb-4">My Purchases &amp; Order History</h2>
              {orders.length === 0 ? (
                <p className="text-xs sm:text-sm text-slate-muted">No orders placed yet.</p>
              ) : (
                <div className="space-y-3">
                  {orders.map((ord) => (
                    <div key={ord.orderId} className="p-4 rounded-xl border border-divider bg-alabaster/50 flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <div className="text-xs font-bold text-midnight">{ord.courseTitle}</div>
                        <div className="text-[11px] text-slate-muted">
                          Order ID: {ord.orderId} • Ref: {ord.paymentReference} •{' '}
                          {new Date(ord.createdAt).toLocaleDateString()}
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-sm font-bold text-midnight">
                          {ord.currency} {ord.amount.toLocaleString()}
                        </span>
                        <span
                          className={`text-[10px] font-bold uppercase px-2.5 py-1 rounded-full ${
                            ord.paymentStatus === 'paid'
                              ? 'bg-emerald-100 text-emerald-800'
                              : ord.paymentStatus === 'pending'
                                ? 'bg-amber-100 text-amber-800'
                                : ord.paymentStatus === 'refunded'
                                  ? 'bg-slate-200 text-slate-700'
                                  : 'bg-red-100 text-red-700'
                          }`}
                        >
                          {ord.paymentStatus}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {tab === 'notifications' && (
            <div className="bg-white border border-divider rounded-2xl p-6">
              <h2 className="text-xl font-bold text-midnight mb-4">Notifications</h2>
              {notifications.length === 0 ? (
                <p className="text-xs sm:text-sm text-slate-muted">No notifications yet.</p>
              ) : (
                <div className="space-y-3">
                  {notifications.map((n) => (
                    <div
                      key={n.notificationId}
                      className={`p-4 rounded-xl border ${
                        n.read ? 'bg-white border-divider' : 'bg-champagne-light/40 border-champagne-border'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <strong className="text-xs sm:text-sm text-midnight">{n.title}</strong>
                        {!n.read && n.studentUid === firebaseUser.uid && (
                          <button
                            type="button"
                            onClick={async () => {
                              await markNotificationRead(n.notificationId);
                              setNotifications((prev) =>
                                prev.map((item) =>
                                  item.notificationId === n.notificationId ? { ...item, read: true } : item
                                )
                              );
                            }}
                            className="text-[11px] font-bold text-champagne-dark underline"
                          >
                            Mark read
                          </button>
                        )}
                      </div>
                      <p className="text-xs text-slate mt-1">{n.message}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {tab === 'profile' && (
            <form onSubmit={handleSaveProfile} className="bg-white border border-divider rounded-2xl p-6 space-y-4">
              <h2 className="text-xl font-bold text-midnight">My Profile &amp; Account Settings</h2>
              {profileMsg && <div className="p-3 rounded-xl bg-emerald-50 text-emerald-800 text-xs">{profileMsg}</div>}
              {profileErr && <div className="p-3 rounded-xl bg-red-50 text-red-700 text-xs">{profileErr}</div>}

              <div className="grid sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <label className="block font-semibold text-midnight mb-1">Student ID (Read-Only)</label>
                  <input type="text" readOnly value={firebaseUser.uid} className="w-full px-3 py-2 bg-alabaster border border-divider rounded-xl text-slate-muted" />
                </div>
                <div>
                  <label className="block font-semibold text-midnight mb-1">Email Address (Read-Only)</label>
                  <input type="text" readOnly value={firebaseUser.email || ''} className="w-full px-3 py-2 bg-alabaster border border-divider rounded-xl text-slate-muted" />
                </div>
                <div>
                  <label className="block font-semibold text-midnight mb-1">Full Name</label>
                  <input type="text" value={editName} onChange={(e) => setEditName(e.target.value)} className="w-full px-3 py-2 border border-divider rounded-xl" />
                </div>
                <div>
                  <label className="block font-semibold text-midnight mb-1">Mobile Number</label>
                  <input type="tel" value={editMobile} onChange={(e) => setEditMobile(e.target.value)} className="w-full px-3 py-2 border border-divider rounded-xl" />
                </div>
                <div>
                  <label className="block font-semibold text-midnight mb-1">Profile Photo (Upload Image)</label>
                  <input type="file" accept="image/*" onChange={handleAvatarUpload} className="w-full text-xs" />
                </div>
                <div>
                  <label className="block font-semibold text-midnight mb-1">New Password (optional)</label>
                  <input type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} placeholder="Min. 6 characters" className="w-full px-3 py-2 border border-divider rounded-xl" />
                </div>
              </div>

              <button
                type="submit"
                disabled={savingProfile}
                className="px-5 py-2.5 rounded-xl bg-midnight text-white text-xs font-bold"
              >
                {savingProfile ? 'Saving...' : 'Save Profile Changes'}
              </button>
            </form>
          )}
        </main>
      </div>
    </div>
  );
};
