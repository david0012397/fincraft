import React, { useCallback, useEffect, useState } from 'react';
import {
  Lock,
  Plus,
  ShieldAlert,
  Trash2
} from 'lucide-react';
import { usePortalAuth } from '../../contexts/PortalAuthContext';
import { SUPPORTED_CURRENCIES } from '../../lib/currency';
import {
  deleteCourseAdmin,
  fetchAllCoursesAdmin,
  fetchAllEnrollmentsAdmin,
  fetchAllOrdersAdmin,
  fetchAllStudentsAdmin,
  portalApiFetch,
  saveCourseAdmin
} from '../../lib/portalService';
import type {
  EnrollmentRecord,
  OrderRecord,
  PortalCourse,
  PortalUserProfile
} from '../../types/portal';

type AdminTab = 'overview' | 'students' | 'courses' | 'orders' | 'announcements';

export const AdminPortalPage: React.FC<{ onBackToPortal: () => void }> = ({ onBackToPortal }) => {
  const { firebaseUser, isAdmin, loading, getIdToken } = usePortalAuth();
  const [tab, setTab] = useState<AdminTab>('overview');
  const [notice, setNotice] = useState('');
  const [error, setError] = useState('');

  const [overview, setOverview] = useState<{
    totalStudents: number;
    totalCourses: number;
    totalEnrollments: number;
    totalOrders: number;
    totalRevenue: number;
  } | null>(null);
  const [students, setStudents] = useState<PortalUserProfile[]>([]);
  const [studentSearch, setStudentSearch] = useState('');
  const [courses, setCourses] = useState<PortalCourse[]>([]);
  const [enrollments, setEnrollments] = useState<EnrollmentRecord[]>([]);
  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [orderSearch, setOrderSearch] = useState('');

  // Manual Enroll state
  const [enrollUid, setEnrollUid] = useState('');
  const [enrollCourseId, setEnrollCourseId] = useState('');

  // New Course form
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState('US CPA');
  const [newInstructor, setNewInstructor] = useState('CA Rashmi Kathpal');
  const [newPrice, setNewPrice] = useState('99');
  const [newCurrency, setNewCurrency] = useState('USD');
  const [newDuration, setNewDuration] = useState('12 Hours');
  const [newShortDesc, setNewShortDesc] = useState('');

  // Announcement form
  const [annTitle, setAnnTitle] = useState('');
  const [annMessage, setAnnMessage] = useState('');
  const [annCourseId, setAnnCourseId] = useState('');

  const loadAll = useCallback(async () => {
    if (!firebaseUser || !isAdmin) return;
    setError('');
    try {
      const token = await getIdToken();
      const [ov, st, cr, en, or] = await Promise.all([
        portalApiFetch<NonNullable<typeof overview>>('/admin/overview', token),
        fetchAllStudentsAdmin(token),
        fetchAllCoursesAdmin(),
        fetchAllEnrollmentsAdmin(),
        fetchAllOrdersAdmin()
      ]);
      setOverview(ov);
      setStudents(st);
      setCourses(cr);
      setEnrollments(en);
      setOrders(or);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load admin data.');
    }
  }, [firebaseUser, isAdmin, getIdToken]);

  useEffect(() => {
    if (isAdmin) void loadAll();
  }, [isAdmin, loadAll]);

  if (loading) {
    return (
      <div className="max-w-container mx-auto px-4 py-16 text-center text-sm text-slate-muted">
        Verifying administrator permissions...
      </div>
    );
  }

  if (!firebaseUser || !isAdmin) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 text-center my-10 bg-white border border-divider rounded-2xl">
        <ShieldAlert className="w-9 h-9 text-red-600 mx-auto mb-3" />
        <h1 className="text-xl font-bold text-midnight mb-2">Administrator Access Required</h1>
        <p className="text-xs sm:text-sm text-slate-muted mb-5">
          Access to the Admin Dashboard is enforced by Firebase Custom Claims (<code>role: &quot;admin&quot;</code>) and backend authorization. Set your admin claim via{' '}
          <code>backend/src/setAdminClaim.ts</code>.
        </p>
        <button
          type="button"
          onClick={onBackToPortal}
          className="px-5 py-2.5 rounded-xl bg-midnight text-white text-xs font-semibold inline-flex items-center gap-1.5"
        >
          <Lock className="w-3.5 h-3.5 text-champagne" />
          Return to Student Portal
        </button>
      </div>
    );
  }

  const handleCreateCourse = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    const courseId = newTitle
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '') + '-' + Date.now().toString().slice(-4);
    const course: PortalCourse = {
      courseId,
      title: newTitle.trim(),
      shortDescription: newShortDesc.trim() || 'Structured CRK1 course programme.',
      description: newShortDesc.trim() || 'Structured CRK1 course programme.',
      thumbnail: '',
      instructor: newInstructor.trim(),
      price: Number(newPrice || 0),
      currency: newCurrency,
      category: newCategory,
      duration: newDuration,
      published: true,
      featured: true,
      popular: false,
      createdAt: new Date().toISOString(),
      whatYouWillLearn: ['Core concepts & practical applications', 'Exam-style problem solving'],
      faqs: [],
      chapters: [
        {
          chapterId: 'ch-1',
          title: 'Chapter 1: Foundations',
          lessons: [
            {
              lessonId: 'l-1',
              title: 'Introduction & Framework',
              description: 'Getting started with the chapter.',
              durationMins: 30,
              videoUrl: '',
              studyNotes: 'Key concepts and exam tips.',
              resources: []
            }
          ]
        }
      ]
    };
    await saveCourseAdmin(course);
    setNewTitle('');
    setNewShortDesc('');
    setNotice(`Course "${course.title}" saved to Firestore.`);
    await loadAll();
  };

  const handleTogglePublish = async (course: PortalCourse) => {
    await saveCourseAdmin({ ...course, published: !course.published });
    setNotice(`Course "${course.title}" ${course.published ? 'unpublished' : 'published'}.`);
    await loadAll();
  };

  const handleDeleteCourse = async (courseId: string) => {
    await deleteCourseAdmin(courseId);
    setNotice('Course deleted.');
    await loadAll();
  };

  const handleTeacherApproval = async (uid: string, status: 'approved' | 'rejected') => {
    const token = await getIdToken();
    await portalApiFetch(`/admin/teachers/${uid}/approval`, token, {
      method: 'POST',
      body: JSON.stringify({ status })
    });
    setNotice(`Teacher ${uid} marked as ${status} (synced to Google Sheets).`);
    await loadAll();
  };

  const handleManualEnroll = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!enrollUid || !enrollCourseId) return;
    const token = await getIdToken();
    await portalApiFetch('/admin/enrollments/manual', token, {
      method: 'POST',
      body: JSON.stringify({ studentUid: enrollUid, courseId: enrollCourseId })
    });
    setNotice('Student enrolled manually.');
    await loadAll();
  };

  const handleEnrollmentStatus = async (enrollmentId: string, status: 'active' | 'revoked') => {
    const token = await getIdToken();
    await portalApiFetch(`/admin/enrollments/${enrollmentId}/status`, token, {
      method: 'PATCH',
      body: JSON.stringify({ status })
    });
    setNotice(`Enrollment ${enrollmentId} set to ${status}.`);
    await loadAll();
  };

  const handlePublishAnnouncement = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!annTitle.trim() || !annMessage.trim()) return;
    const token = await getIdToken();
    await portalApiFetch('/admin/announcements', token, {
      method: 'POST',
      body: JSON.stringify({ title: annTitle, message: annMessage, courseId: annCourseId })
    });
    setAnnTitle('');
    setAnnMessage('');
    setNotice('Announcement published to student dashboards.');
  };

  const exportOrdersCsv = () => {
    const header = 'orderId,studentUid,courseTitle,amount,currency,paymentStatus,paymentReference,createdAt\n';
    const rows = orders
      .map(
        (o) =>
          `"${o.orderId}","${o.studentUid}","${o.courseTitle}",${o.amount},"${o.currency}","${o.paymentStatus}","${o.paymentReference}","${o.createdAt}"`
      )
      .join('\n');
    const blob = new Blob([header + rows], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'crk1-orders.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="bg-alabaster min-h-screen py-8">
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-champagne-dark">
              Verified Admin Session
            </span>
            <h1 className="text-2xl sm:text-3xl font-bold text-midnight">CRK1 Admin Dashboard</h1>
          </div>
          <button
            type="button"
            onClick={onBackToPortal}
            className="px-4 py-2 rounded-xl border border-divider bg-white text-xs font-semibold text-midnight"
          >
            &larr; Student Portal
          </button>
        </div>

        <div className="flex flex-wrap gap-2">
          {(
            [
              ['overview', 'Overview'],
              ['students', 'Student Management'],
              ['courses', 'Course Management'],
              ['orders', 'Order Management'],
              ['announcements', 'Announcements']
            ] as Array<[AdminTab, string]>
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold border ${
                tab === id ? 'bg-midnight text-white border-midnight' : 'bg-white text-slate border-divider'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {notice && <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs">{notice}</div>}
        {error && <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs">{error}</div>}

        {tab === 'overview' && overview && (
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {[
              ['Total Students', overview.totalStudents],
              ['Total Courses', overview.totalCourses],
              ['Total Enrollments', overview.totalEnrollments],
              ['Total Orders', overview.totalOrders],
              ['Verified Revenue', `INR ${overview.totalRevenue.toLocaleString()}`]
            ].map(([k, v]) => (
              <div key={String(k)} className="bg-white border border-divider rounded-2xl p-4">
                <div className="text-[11px] text-slate-muted font-semibold">{k}</div>
                <div className="text-xl font-bold text-midnight mt-1">{v}</div>
              </div>
            ))}
          </div>
        )}

        {tab === 'students' && (
          <div className="space-y-6">
            <form onSubmit={handleManualEnroll} className="bg-white border border-divider rounded-2xl p-5 flex flex-wrap gap-3 items-center">
              <strong className="text-xs text-midnight">Manual Enroll:</strong>
              <select value={enrollUid} onChange={(e) => setEnrollUid(e.target.value)} className="px-3 py-2 text-xs border border-divider rounded-lg">
                <option value="">Select Student...</option>
                {students.map((s) => (
                  <option key={s.uid} value={s.uid}>{s.fullName} ({s.email})</option>
                ))}
              </select>
              <select value={enrollCourseId} onChange={(e) => setEnrollCourseId(e.target.value)} className="px-3 py-2 text-xs border border-divider rounded-lg">
                <option value="">Select Course...</option>
                {courses.map((c) => (
                  <option key={c.courseId} value={c.courseId}>{c.title}</option>
                ))}
              </select>
              <button type="submit" className="px-4 py-2 rounded-lg bg-midnight text-white text-xs font-bold">
                Grant Access
              </button>
            </form>

            <div className="bg-white border border-divider rounded-2xl p-5 space-y-3">
              <input
                type="search"
                placeholder="Search students by name or email..."
                value={studentSearch}
                onChange={(e) => setStudentSearch(e.target.value)}
                className="w-full max-w-md px-3 py-2 text-xs border border-divider rounded-lg"
              />
              {students
                .filter((s) =>
                  `${s.fullName} ${s.email}`.toLowerCase().includes(studentSearch.trim().toLowerCase())
                )
                .map((s) => {
                  const stEnrolls = enrollments.filter((e) => e.studentUid === s.uid);
                  return (
                    <div key={s.uid} className="p-3.5 rounded-xl border border-divider bg-alabaster/50 space-y-2">
                      <div className="flex flex-wrap justify-between gap-2 text-xs">
                        <div>
                          <strong className="text-midnight">{s.fullName}</strong> ({s.email} • {s.mobileNumber}) •{' '}
                          <span className="uppercase font-bold text-champagne-dark">{s.role}</span> ({s.accountStatus || 'active'})
                          {s.specialization ? ` • ${s.specialization}` : ''}
                        </div>
                        <div className="flex items-center gap-2">
                          {s.role === 'teacher' && (
                            <>
                              <button
                                type="button"
                                onClick={() => void handleTeacherApproval(s.uid, 'approved')}
                                className="px-2.5 py-1 rounded bg-emerald-600 text-white text-[11px] font-bold"
                              >
                                Approve
                              </button>
                              <button
                                type="button"
                                onClick={() => void handleTeacherApproval(s.uid, 'rejected')}
                                className="px-2.5 py-1 rounded bg-red-600 text-white text-[11px] font-bold"
                              >
                                Reject
                              </button>
                            </>
                          )}
                          <span className="text-slate-muted">UID: {s.uid}</span>
                        </div>
                      </div>
                      {stEnrolls.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                          {stEnrolls.map((en) => (
                            <span key={en.enrollmentId} className="text-[11px] px-2.5 py-1 rounded-full bg-white border border-divider inline-flex items-center gap-2">
                              {en.courseId} ({en.status})
                              <button
                                type="button"
                                onClick={() =>
                                  void handleEnrollmentStatus(
                                    en.enrollmentId,
                                    en.status === 'active' ? 'revoked' : 'active'
                                  )
                                }
                                className="font-bold text-champagne-dark underline"
                              >
                                {en.status === 'active' ? 'Revoke' : 'Restore'}
                              </button>
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
            </div>
          </div>
        )}

        {tab === 'courses' && (
          <div className="space-y-6">
            <form onSubmit={handleCreateCourse} className="bg-white border border-divider rounded-2xl p-5 space-y-3">
              <h2 className="text-base font-bold text-midnight flex items-center gap-1.5">
                <Plus className="w-4 h-4 text-champagne-dark" />
                Add New Firestore Course
              </h2>
              <div className="grid sm:grid-cols-3 gap-3 text-xs">
                <input type="text" required placeholder="Course Title" value={newTitle} onChange={(e) => setNewTitle(e.target.value)} className="px-3 py-2 border border-divider rounded-lg" />
                <input type="text" placeholder="Category (e.g., US CPA)" value={newCategory} onChange={(e) => setNewCategory(e.target.value)} className="px-3 py-2 border border-divider rounded-lg" />
                <input type="text" placeholder="Instructor" value={newInstructor} onChange={(e) => setNewInstructor(e.target.value)} className="px-3 py-2 border border-divider rounded-lg" />
                <div className="flex gap-2">
                  <select value={newCurrency} onChange={(e) => setNewCurrency(e.target.value)} className="px-2 py-2 border border-divider rounded-lg bg-white">
                    {SUPPORTED_CURRENCIES.map((c) => (
                      <option key={c.code} value={c.code}>{c.code}</option>
                    ))}
                  </select>
                  <input type="number" placeholder="Price" value={newPrice} onChange={(e) => setNewPrice(e.target.value)} className="flex-1 px-3 py-2 border border-divider rounded-lg" />
                </div>
                <input type="text" placeholder="Duration (e.g., 12 Hours)" value={newDuration} onChange={(e) => setNewDuration(e.target.value)} className="px-3 py-2 border border-divider rounded-lg" />
                <input type="text" placeholder="Short Description" value={newShortDesc} onChange={(e) => setNewShortDesc(e.target.value)} className="px-3 py-2 border border-divider rounded-lg" />
              </div>
              <button type="submit" className="px-5 py-2 rounded-xl bg-midnight text-white text-xs font-bold">
                Publish Course
              </button>
            </form>

            <div className="grid md:grid-cols-2 gap-4">
              {courses.map((c) => (
                <div key={c.courseId} className="bg-white border border-divider rounded-xl p-4 flex items-center justify-between gap-3">
                  <div>
                    <div className="text-sm font-bold text-midnight">{c.title}</div>
                    <div className="text-xs text-slate-muted">
                      {c.category} • {c.currency} {c.price} • {c.published ? 'Published' : 'Unpublished'}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button type="button" onClick={() => void handleTogglePublish(c)} className="px-3 py-1.5 rounded-lg border border-divider text-xs font-semibold">
                      {c.published ? 'Unpublish' : 'Publish'}
                    </button>
                    <button type="button" onClick={() => void handleDeleteCourse(c.courseId)} aria-label="Delete course" className="p-2 text-red-600 hover:bg-red-50 rounded-lg">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'orders' && (
          <div className="bg-white border border-divider rounded-2xl p-5 space-y-4">
            <div className="flex flex-wrap justify-between gap-3">
              <input
                type="search"
                placeholder="Search by order ID or student UID..."
                value={orderSearch}
                onChange={(e) => setOrderSearch(e.target.value)}
                className="px-3 py-2 text-xs border border-divider rounded-lg min-w-[240px]"
              />
              <button type="button" onClick={exportOrdersCsv} className="px-4 py-2 rounded-xl border border-divider text-xs font-semibold text-midnight">
                Export Orders CSV
              </button>
            </div>
            {orders
              .filter((o) =>
                `${o.orderId} ${o.studentUid} ${o.courseTitle}`
                  .toLowerCase()
                  .includes(orderSearch.trim().toLowerCase())
              )
              .map((o) => (
                <div key={o.orderId} className="p-3.5 rounded-xl border border-divider flex flex-wrap justify-between gap-2 text-xs">
                  <div>
                    <strong>{o.orderId}</strong> — {o.courseTitle} ({o.studentEmail || o.studentUid})
                  </div>
                  <div>
                    {o.currency} {o.amount} • <strong>{o.paymentStatus}</strong>
                  </div>
                </div>
              ))}
          </div>
        )}

        {tab === 'announcements' && (
          <form onSubmit={handlePublishAnnouncement} className="bg-white border border-divider rounded-2xl p-5 space-y-3 max-w-2xl">
            <h2 className="text-base font-bold text-midnight">Publish Student Announcement</h2>
            <input type="text" required placeholder="Announcement Title" value={annTitle} onChange={(e) => setAnnTitle(e.target.value)} className="w-full px-3 py-2 text-xs border border-divider rounded-lg" />
            <textarea rows={3} required placeholder="Message..." value={annMessage} onChange={(e) => setAnnMessage(e.target.value)} className="w-full px-3 py-2 text-xs border border-divider rounded-lg" />
            <input type="text" placeholder="Course ID (optional)" value={annCourseId} onChange={(e) => setAnnCourseId(e.target.value)} className="w-full px-3 py-2 text-xs border border-divider rounded-lg" />
            <button type="submit" className="px-5 py-2.5 rounded-xl bg-midnight text-white text-xs font-bold">
              Send Announcement
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
