import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Award,
  Bell,
  BookOpen,
  Calendar,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  ClipboardCheck,
  CreditCard,
  ExternalLink,
  FileCheck2,
  FolderOpen,
  GraduationCap,
  HelpCircle,
  LayoutDashboard,
  LogOut,
  Mail,
  MessageCircle,
  Play,
  Send,
  Settings,
  Shield,
  Sparkles,
  TrendingUp,
  User,
  Users,
  Zap
} from 'lucide-react';
import { usePortalAuth } from '../../contexts/PortalAuthContext';
import { useCurrency } from '../../contexts/CurrencyContext';
import {
  fetchAllStudentProgress,
  fetchPublishedCourses,
  fetchStudentEnrollments,
  fetchStudentNotifications,
  fetchStudentOrders,
  markNotificationRead
} from '../../lib/portalService';
import {
  CA_FOUNDATION_MCQS,
  CA_FOUNDATION_PAPERS,
  ICAI_OFFICIAL_RESOURCES
} from '../../data/caPortalData';
import { logToGoogleSheet } from '../../lib/googleSheetLogger';
import type {
  EnrollmentRecord,
  LessonProgressRecord,
  OrderRecord,
  PortalCourse,
  PortalNotification
} from '../../types/portal';

type PortalTab = 'overview' | 'workspace' | 'courses' | 'purchases' | 'notifications' | 'profile';
type WorkspaceSection =
  | { kind: 'start' }
  | { kind: 'plan' }
  | { kind: 'progress' }
  | { kind: 'mcq' }
  | { kind: 'ebooks' }
  | { kind: 'chapter'; paperId: string; chapterId: string };

interface StudentPortalPageProps {
  initialTab?: PortalTab;
  onExploreCourses: () => void;
  onViewCourse: (courseId: string) => void;
  onStartLearning: (courseId: string) => void;
  onOpenAdmin: () => void;
  onRequireLogin: () => void;
  onBookChapter?: (chapterName?: string) => void;
  onOpenDiagnostic?: () => void;
}

const STUDY_STORAGE_KEY = 'crk1_ca_portal_progress_v1';

interface LocalStudyState {
  completedChapterIds: string[];
  mcqAnswers: Record<string, number>;
  examDate: string;
  weeklyHours: string;
}

function loadStudyState(): LocalStudyState {
  try {
    const raw = localStorage.getItem(STUDY_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<LocalStudyState>;
      return {
        completedChapterIds: Array.isArray(parsed.completedChapterIds) ? parsed.completedChapterIds : [],
        mcqAnswers: parsed.mcqAnswers && typeof parsed.mcqAnswers === 'object' ? parsed.mcqAnswers : {},
        examDate: parsed.examDate || '2026-05-15',
        weeklyHours: parsed.weeklyHours || '14',
      };
    }
  } catch {
    // ignore
  }
  return {
    completedChapterIds: [],
    mcqAnswers: {},
    examDate: '2026-05-15',
    weeklyHours: '14',
  };
}

export const StudentPortalPage: React.FC<StudentPortalPageProps> = ({
  initialTab = 'overview',
  onExploreCourses,
  onOpenAdmin,
  onRequireLogin,
  onBookChapter,
  onOpenDiagnostic
}) => {
  const {
    firebaseUser,
    profile,
    isAdmin,
    resendVerification,
    logout,
    updateOwnProfile,
    changeOwnPassword
  } = usePortalAuth();
  const { formatFromInr } = useCurrency();

  const [tab, setTab] = useState<PortalTab>(initialTab);
  const [studyState, setStudyState] = useState<LocalStudyState>(() => loadStudyState());
  const [workspaceSection, setWorkspaceSection] = useState<WorkspaceSection>({ kind: 'progress' });
  const [expandedPapers, setExpandedPapers] = useState<Record<string, boolean>>({ 'paper-1': true });
  const [mcqChapterFilter, setMcqChapterFilter] = useState<string>('All');
  const [ebookCategoryFilter, setEbookCategoryFilter] = useState<string>('All');
  const [askQuestion, setAskQuestion] = useState('');

  // Firebase records
  const [, setCourses] = useState<PortalCourse[]>([]);
  const [enrollments, setEnrollments] = useState<EnrollmentRecord[]>([]);
  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [, setProgress] = useState<LessonProgressRecord[]>([]);
  const [notifications, setNotifications] = useState<PortalNotification[]>([]);

  // Feedback form
  const [feedbackOpen, setFeedbackOpen] = useState(false);
  const [feedbackText, setFeedbackText] = useState('');
  const [feedbackSent, setFeedbackSent] = useState(false);

  // Profile form state
  const [editName, setEditName] = useState('');
  const [editMobile, setEditMobile] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [profileMsg, setProfileMsg] = useState('');
  const [profileErr, setProfileErr] = useState('');
  const [savingProfile, setSavingProfile] = useState(false);

  useEffect(() => {
    setTab(initialTab === 'courses' ? 'workspace' : initialTab);
  }, [initialTab]);

  useEffect(() => {
    if (profile) {
      setEditName(profile.fullName || '');
      setEditMobile(profile.mobileNumber || '');
    }
  }, [profile]);

  useEffect(() => {
    try {
      localStorage.setItem(STUDY_STORAGE_KEY, JSON.stringify(studyState));
    } catch {
      // ignore
    }
  }, [studyState]);

  useEffect(() => {
    if (!firebaseUser) return;
    let active = true;
    Promise.all([
      fetchPublishedCourses(),
      fetchStudentEnrollments(firebaseUser.uid),
      fetchStudentOrders(firebaseUser.uid),
      fetchAllStudentProgress(firebaseUser.uid),
      fetchStudentNotifications(firebaseUser.uid),
    ]).then(([c, e, o, p, n]) => {
      if (!active) return;
      setCourses(c);
      setEnrollments(e);
      setOrders(o);
      setProgress(p);
      setNotifications(n);
    });
    return () => {
      active = false;
    };
  }, [firebaseUser]);

  const allChapters = useMemo(
    () =>
      CA_FOUNDATION_PAPERS.flatMap((p) =>
        p.chapters.map((c) => ({
          ...c,
          paperId: p.id,
          paperCode: p.code,
          paperName: p.name,
          icaiUrl: p.icaiUrl,
        }))
      ),
    []
  );

  const chapterCompletionPct = useMemo(() => {
    if (allChapters.length === 0) return 0;
    return Math.round((studyState.completedChapterIds.length / allChapters.length) * 100);
  }, [allChapters.length, studyState.completedChapterIds.length]);

  const mcqAnsweredCount = Object.keys(studyState.mcqAnswers).length;
  const mcqCorrectCount = useMemo(
    () => CA_FOUNDATION_MCQS.filter((q) => studyState.mcqAnswers[q.id] === q.correctIndex).length,
    [studyState.mcqAnswers]
  );
  const accuracyPct = useMemo(() => {
    if (mcqAnsweredCount === 0) return 0;
    return Math.round((mcqCorrectCount / mcqAnsweredCount) * 100);
  }, [mcqAnsweredCount, mcqCorrectCount]);

  const testBankPct = useMemo(() => {
    if (CA_FOUNDATION_MCQS.length === 0) return 0;
    return Math.round((mcqAnsweredCount / CA_FOUNDATION_MCQS.length) * 100);
  }, [mcqAnsweredCount]);

  const examReadyPct = Math.round((chapterCompletionPct + testBankPct) / 2);

  // Weak topics derived strictly from actual wrong MCQs
  const weakTopicsFromMcqs = useMemo(() => {
    const missed = CA_FOUNDATION_MCQS.filter(
      (q) => studyState.mcqAnswers[q.id] !== undefined && studyState.mcqAnswers[q.id] !== q.correctIndex
    );
    return missed.slice(0, 3);
  }, [studyState.mcqAnswers]);

  const toggleChapterComplete = (chapterId: string) => {
    setStudyState((prev) => {
      const exists = prev.completedChapterIds.includes(chapterId);
      return {
        ...prev,
        completedChapterIds: exists
          ? prev.completedChapterIds.filter((id) => id !== chapterId)
          : [...prev.completedChapterIds, chapterId],
      };
    });
  };

  const unreadCount = notifications.filter((n) => !n.read).length;
  const activeEnrollments = enrollments.filter((e) => e.status === 'active');
  const displayName = profile?.fullName || firebaseUser?.displayName || 'Student';
  const initials = displayName
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join('') || 'ST';

  const openWorkspaceAt = (sec: WorkspaceSection) => {
    setWorkspaceSection(sec);
    setTab('workspace');
  };

  // Ordered workspace navigation sections for Previous/Next Section buttons
  const orderedSections: WorkspaceSection[] = useMemo(
    () => [
      { kind: 'start' },
      { kind: 'plan' },
      { kind: 'progress' },
      { kind: 'mcq' },
      { kind: 'ebooks' },
      ...allChapters.map((c) => ({ kind: 'chapter' as const, paperId: c.paperId, chapterId: c.id })),
    ],
    [allChapters]
  );

  const currentSectionIndex = orderedSections.findIndex((s) => {
    if (s.kind !== workspaceSection.kind) return false;
    if (s.kind === 'chapter' && workspaceSection.kind === 'chapter') {
      return s.chapterId === workspaceSection.chapterId;
    }
    return true;
  });

  const goPrevSection = () => {
    if (currentSectionIndex > 0) setWorkspaceSection(orderedSections[currentSectionIndex - 1]);
  };
  const goNextSection = () => {
    if (currentSectionIndex >= 0 && currentSectionIndex < orderedSections.length - 1) {
      setWorkspaceSection(orderedSections[currentSectionIndex + 1]);
    }
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setProfileMsg('');
    setProfileErr('');
    setSavingProfile(true);
    try {
      await updateOwnProfile({ fullName: editName, mobileNumber: editMobile });
      if (newPassword.trim()) {
        if (newPassword.trim().length < 6) {
          throw new Error('New password must be at least 6 characters.');
        }
        await changeOwnPassword(newPassword.trim());
        setNewPassword('');
      }
      setProfileMsg('Profile updated successfully.');
    } catch (err) {
      setProfileErr(err instanceof Error ? err.message : 'Could not update profile.');
    } finally {
      setSavingProfile(false);
    }
  };

  const handleFeedbackSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!feedbackText.trim()) return;
    await logToGoogleSheet('training_inquiry', {
      reference: `FB-${Date.now().toString(36).toUpperCase()}`,
      name: displayName,
      email: profile?.email || firebaseUser?.email || 'Not signed in',
      track: 'CA Portal Feedback',
      notes: feedbackText.trim(),
    });
    setFeedbackText('');
    setFeedbackSent(true);
  };

  const handleAskCrk1Submit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = askQuestion.trim() || 'I have a doubt in CA Foundation.';
    const msg = `Hello CRK1 Team, I'm contacting you from the CRK1 Student Portal (${displayName}).\nDoubt / Question: ${q}`;
    window.open(`https://wa.me/917889100266?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
  };

  const filteredMcqs = useMemo(() => {
    if (mcqChapterFilter === 'All') return CA_FOUNDATION_MCQS;
    return CA_FOUNDATION_MCQS.filter((q) => q.chapter === mcqChapterFilter);
  }, [mcqChapterFilter]);

  const filteredResources = useMemo(() => {
    if (ebookCategoryFilter === 'All') return ICAI_OFFICIAL_RESOURCES;
    return ICAI_OFFICIAL_RESOURCES.filter((r) => r.category === ebookCategoryFilter);
  }, [ebookCategoryFilter]);

  const sidebarItems = [
    { id: 'overview', label: 'Dashboard', icon: LayoutDashboard, active: tab === 'overview', action: () => setTab('overview') },
    { id: 'workspace', label: 'My Courses', icon: BookOpen, active: tab === 'workspace' && workspaceSection.kind !== 'mcq' && workspaceSection.kind !== 'ebooks', action: () => openWorkspaceAt({ kind: 'progress' }) },
    { id: 'mcq', label: 'Question Bank', icon: HelpCircle, active: tab === 'workspace' && workspaceSection.kind === 'mcq', action: () => openWorkspaceAt({ kind: 'mcq' }) },
    { id: 'diagnostic', label: 'Mock Tests', icon: ClipboardCheck, active: false, action: () => (onOpenDiagnostic ? onOpenDiagnostic() : openWorkspaceAt({ kind: 'mcq' })) },
    { id: 'ebooks', label: 'Study Material', icon: FolderOpen, active: tab === 'workspace' && workspaceSection.kind === 'ebooks', action: () => openWorkspaceAt({ kind: 'ebooks' }) },
    { id: 'purchases', label: 'My Reports', icon: TrendingUp, active: tab === 'purchases', action: () => setTab('purchases') },
    { id: 'ask', label: 'Ask CRK1', icon: MessageCircle, badge: 'NEW', active: false, action: () => {
      setTab('overview');
      setTimeout(() => document.getElementById('ask-crk1-card')?.scrollIntoView({ behavior: 'smooth' }), 60);
    } },
    { id: 'notifications', label: 'Faculty Resources', icon: Users, active: tab === 'notifications', action: () => setTab('notifications') },
    { id: 'profile', label: 'Settings', icon: Settings, active: tab === 'profile', action: () => setTab('profile') },
  ];

  // WORKSPACE VIEW (PassMap-inspired Split Layout)
  if (tab === 'workspace') {
    const activeChapterObj =
      workspaceSection.kind === 'chapter'
        ? allChapters.find((c) => c.id === workspaceSection.chapterId)
        : null;

    return (
      <section className="bg-alabaster min-h-[82vh]">
        <div className="bg-white border-b border-divider sticky top-20 z-30">
          <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-4 min-w-[200px]">
              <button
                type="button"
                onClick={() => setTab('overview')}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-midnight hover:text-champagne-dark"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                Back to Dashboard
              </button>
              <div className="flex-1 min-w-[150px]">
                <div className="flex items-center justify-between text-[11px] font-bold text-midnight mb-1">
                  <span>{examReadyPct}% ExamReady</span>
                  <span className="text-slate-muted font-medium">CA Foundation</span>
                </div>
                <div className="w-40 sm:w-48 h-2 bg-slate-200 rounded-full overflow-hidden">
                  <div className="h-full bg-midnight transition-all duration-300" style={{ width: `${examReadyPct}%` }} />
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={goPrevSection}
                disabled={currentSectionIndex <= 0}
                className="px-3 py-1.5 rounded-lg border border-divider bg-white text-xs font-semibold text-midnight disabled:opacity-40 hover:bg-alabaster"
              >
                &lsaquo; Previous Section
              </button>
              <button
                type="button"
                onClick={goNextSection}
                disabled={currentSectionIndex >= orderedSections.length - 1}
                className="px-3 py-1.5 rounded-lg border border-divider bg-white text-xs font-semibold text-midnight disabled:opacity-40 hover:bg-alabaster"
              >
                Next Section &rsaquo;
              </button>
              <span className="hidden md:inline-block text-xs font-semibold text-slate-muted pl-2">
                Hello, {displayName}!
              </span>
            </div>
          </div>
        </div>

        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <aside className="lg:col-span-4 xl:col-span-3 bg-white border border-divider rounded-2xl overflow-hidden shadow-subtle">
              <div className="px-4 py-3.5 bg-midnight text-white flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-champagne" />
                  <span className="text-sm font-bold">CA Foundation</span>
                </div>
                <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-200">
                  New Scheme
                </span>
              </div>

              <div className="divide-y divide-divider text-xs">
                {[
                  { kind: 'start' as const, label: 'Start Here / How to Study' },
                  { kind: 'plan' as const, label: 'Personal Study Plan' },
                  { kind: 'progress' as const, label: 'Study Progress' },
                  { kind: 'mcq' as const, label: `Test Bank & Chapter MCQs (${CA_FOUNDATION_MCQS.length})` },
                  { kind: 'ebooks' as const, label: 'ICAI Study Material & eBooks' },
                ].map((item) => {
                  const active = workspaceSection.kind === item.kind;
                  return (
                    <button
                      key={item.kind}
                      type="button"
                      onClick={() => setWorkspaceSection({ kind: item.kind })}
                      className={`w-full text-left px-4 py-3 font-semibold flex items-center justify-between transition-colors ${
                        active ? 'bg-champagne-light/60 text-midnight border-l-4 border-l-midnight' : 'text-slate hover:bg-alabaster'
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronRight className="w-3.5 h-3.5 text-slate-muted" />
                    </button>
                  );
                })}
              </div>

              <div className="border-t border-divider divide-y divide-divider">
                {CA_FOUNDATION_PAPERS.map((paper) => {
                  const isOpen = Boolean(expandedPapers[paper.id]);
                  const doneCount = paper.chapters.filter((c) => studyState.completedChapterIds.includes(c.id)).length;
                  return (
                    <div key={paper.id}>
                      <button
                        type="button"
                        onClick={() => setExpandedPapers((prev) => ({ ...prev, [paper.id]: !prev[paper.id] }))}
                        className="w-full text-left px-4 py-3 hover:bg-alabaster transition-colors flex items-start justify-between gap-2"
                      >
                        <div>
                          <div className="text-xs font-bold text-midnight">
                            {paper.code} — {paper.name}
                          </div>
                          <div className="text-[11px] text-slate-muted mt-0.5">
                            {doneCount} of {paper.chapters.length} Chapters Completed
                          </div>
                        </div>
                        {isOpen ? (
                          <ChevronDown className="w-4 h-4 text-slate-muted shrink-0 mt-0.5" />
                        ) : (
                          <ChevronRight className="w-4 h-4 text-slate-muted shrink-0 mt-0.5" />
                        )}
                      </button>

                      {isOpen && (
                        <div className="bg-alabaster/70 border-t border-divider divide-y divide-divider/60">
                          {paper.chapters.map((ch) => {
                            const done = studyState.completedChapterIds.includes(ch.id);
                            const active =
                              workspaceSection.kind === 'chapter' && workspaceSection.chapterId === ch.id;
                            return (
                              <button
                                key={ch.id}
                                type="button"
                                onClick={() =>
                                  setWorkspaceSection({ kind: 'chapter', paperId: paper.id, chapterId: ch.id })
                                }
                                className={`w-full text-left pl-6 pr-4 py-2.5 text-xs flex items-center justify-between gap-2 transition-colors ${
                                  active ? 'bg-midnight text-white font-bold' : 'text-slate hover:bg-white'
                                }`}
                              >
                                <span className="truncate">{ch.name}</span>
                                <span className="flex items-center gap-1 shrink-0">
                                  {ch.liveRescue && (
                                    <span
                                      className={`text-[9px] font-bold px-1.5 py-0.5 rounded ${
                                        active ? 'bg-champagne text-midnight' : 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                                      }`}
                                    >
                                      Rescue
                                    </span>
                                  )}
                                  {done && <CheckCircle2 className={`w-3.5 h-3.5 ${active ? 'text-champagne' : 'text-emerald'}`} />}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </aside>

            <div className="lg:col-span-8 xl:col-span-9 bg-white border border-divider rounded-2xl p-6 sm:p-8 shadow-subtle space-y-6">
              {workspaceSection.kind === 'progress' && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-2xl font-bold text-midnight">Study Progress (% Completed)</h2>
                    <p className="text-xs text-slate-muted mt-1">
                      Track your CA Foundation chapters and Test Bank MCQs across all 4 ICAI New Scheme papers.
                    </p>
                  </div>

                  <div className="p-5 rounded-2xl bg-alabaster border border-divider">
                    <div className="flex items-center justify-between text-sm font-bold text-midnight mb-2">
                      <span>All Papers (Chapters + MCQs)</span>
                      <span>{examReadyPct}%</span>
                    </div>
                    <div className="w-full h-3 bg-slate-200 rounded-full overflow-hidden">
                      <div className="h-full bg-midnight transition-all" style={{ width: `${examReadyPct}%` }} />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    {CA_FOUNDATION_PAPERS.map((paper) => {
                      const done = paper.chapters.filter((c) => studyState.completedChapterIds.includes(c.id)).length;
                      const pct = Math.round((done / paper.chapters.length) * 100);
                      return (
                        <div key={paper.id} className="p-5 rounded-2xl bg-alabaster border border-divider space-y-2.5">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-sm font-bold text-midnight">
                              {paper.code}: {paper.name}
                            </span>
                            <span className="text-xs font-bold text-midnight">{pct}%</span>
                          </div>
                          <div className="w-full h-2.5 bg-slate-200 rounded-full overflow-hidden">
                            <div className="h-full bg-champagne-dark transition-all" style={{ width: `${pct}%` }} />
                          </div>
                          <div className="flex items-center justify-between text-[11px] text-slate-muted">
                            <span>
                              {done} / {paper.chapters.length} chapters studied
                            </span>
                            <a
                              href={paper.icaiUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="font-bold text-midnight hover:text-champagne-dark underline inline-flex items-center gap-1"
                            >
                              ICAI eBook
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {workspaceSection.kind === 'ebooks' && (
                <div className="space-y-5">
                  <div className="flex flex-wrap items-end justify-between gap-3">
                    <div>
                      <h2 className="text-2xl font-bold text-midnight">ICAI Official Study Material &amp; eBooks</h2>
                      <p className="text-xs text-slate-muted mt-1">
                        Direct official ICAI New Scheme links sourced from icai.org/post/study-material-nset and boslive.icai.org.
                      </p>
                    </div>
                    <select
                      value={ebookCategoryFilter}
                      onChange={(e) => setEbookCategoryFilter(e.target.value)}
                      aria-label="Filter ICAI resources"
                      className="px-3 py-2 text-xs font-semibold border border-divider rounded-xl bg-alabaster text-midnight"
                    >
                      <option value="All">All Resource Types</option>
                      <option value="Study Material (eBook)">Study Material (eBooks)</option>
                      <option value="Syllabus & Corrigendum">Syllabus &amp; Corrigendum</option>
                      <option value="MCQs & BoS Portal">MCQs &amp; BoS Portal</option>
                    </select>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    {filteredResources.map((res) => (
                      <a
                        key={res.id}
                        href={res.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-5 rounded-2xl bg-alabaster border border-divider hover:border-champagne-dark hover:bg-white transition-all flex flex-col justify-between gap-3 group"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2 mb-2">
                            <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-midnight text-champagne">
                              {res.level}
                            </span>
                            <span className="text-[10px] font-semibold text-slate-muted">{res.category}</span>
                          </div>
                          <h3 className="text-sm font-bold text-midnight group-hover:text-champagne-dark">
                            {res.title}
                          </h3>
                          <p className="text-xs text-slate-muted mt-1 leading-relaxed">{res.description}</p>
                        </div>
                        <span className="text-xs font-bold text-midnight inline-flex items-center gap-1.5">
                          <span>Open Official ICAI Resource</span>
                          <ExternalLink className="w-3.5 h-3.5 text-champagne-dark" />
                        </span>
                      </a>
                    ))}
                  </div>
                </div>
              )}

              {workspaceSection.kind === 'mcq' && (
                <div className="space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h2 className="text-2xl font-bold text-midnight">Test Bank &amp; Chapter MCQs</h2>
                      <p className="text-xs text-slate-muted mt-1">
                        Practice CA Foundation Accounting MCQs. Score: <strong>{mcqCorrectCount} / {CA_FOUNDATION_MCQS.length}</strong> ({mcqAnsweredCount} answered).
                      </p>
                    </div>
                    <select
                      value={mcqChapterFilter}
                      onChange={(e) => setMcqChapterFilter(e.target.value)}
                      aria-label="Filter MCQs by chapter"
                      className="px-3 py-2 text-xs font-semibold border border-divider rounded-xl bg-alabaster text-midnight"
                    >
                      <option value="All">All 5 Live Chapters</option>
                      {Array.from(new Set(CA_FOUNDATION_MCQS.map((q) => q.chapter))).map((ch) => (
                        <option key={ch} value={ch}>
                          {ch}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-4">
                    {filteredMcqs.map((q, idx) => {
                      const picked = studyState.mcqAnswers[q.id];
                      const isAnswered = picked !== undefined;
                      const isCorrect = picked === q.correctIndex;
                      return (
                        <div key={q.id} className="p-5 rounded-2xl bg-alabaster border border-divider space-y-3">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="text-[10px] font-bold uppercase tracking-wider text-champagne-dark">
                              Q{idx + 1} &bull; {q.chapter} &bull; {q.topic}
                            </span>
                            {isAnswered && (
                              <span
                                className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                                  isCorrect ? 'bg-emerald-50 text-emerald-800' : 'bg-rose-50 text-rose-800'
                                }`}
                              >
                                {isCorrect ? 'Correct' : 'Needs Review'}
                              </span>
                            )}
                          </div>
                          <p className="text-sm font-semibold text-midnight">{q.question}</p>
                          <div className="grid sm:grid-cols-2 gap-2">
                            {q.options.map((opt, optIdx) => {
                              const selected = picked === optIdx;
                              const correctOption = isAnswered && optIdx === q.correctIndex;
                              return (
                                <button
                                  key={optIdx}
                                  type="button"
                                  onClick={() =>
                                    setStudyState((prev) => ({
                                      ...prev,
                                      mcqAnswers: { ...prev.mcqAnswers, [q.id]: optIdx },
                                    }))
                                  }
                                  className={`text-left px-3.5 py-2.5 rounded-xl text-xs border transition-colors ${
                                    correctOption
                                      ? 'bg-emerald-50 border-emerald-400 text-emerald-900 font-semibold'
                                      : selected
                                        ? 'bg-rose-50 border-rose-300 text-rose-900 font-semibold'
                                        : 'bg-white border-divider text-slate hover:border-champagne-dark'
                                  }`}
                                >
                                  {opt}
                                </button>
                              );
                            })}
                          </div>
                          {isAnswered && (
                            <p className="text-xs text-slate-muted bg-white p-3 rounded-xl border border-divider">
                              <strong className="text-midnight">Explanation:</strong> {q.explanation}
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {workspaceSection.kind === 'start' && (
                <div className="space-y-5">
                  <h2 className="text-2xl font-bold text-midnight">Start Here — How to Use the CRK1 CA Portal</h2>
                  <p className="text-sm text-slate leading-relaxed">
                    You do not need to buy a full course if only a few chapters are holding you back. Use this workspace to study official ICAI New Scheme eBooks, practice chapter MCQs, and book a CRK1-assigned rescuer only where you are weak.
                  </p>
                  <div className="grid sm:grid-cols-3 gap-4 text-xs">
                    <div className="p-4 rounded-xl bg-alabaster border border-divider space-y-1">
                      <div className="font-bold text-midnight">1. Read Official ICAI Material</div>
                      <p className="text-slate-muted">Access chapter-wise Paper 1–4 eBooks directly from ICAI BoS.</p>
                    </div>
                    <div className="p-4 rounded-xl bg-alabaster border border-divider space-y-1">
                      <div className="font-bold text-midnight">2. Solve Chapter MCQs</div>
                      <p className="text-slate-muted">Check weak topics using our Test Bank or take the Free Diagnostic.</p>
                    </div>
                    <div className="p-4 rounded-xl bg-alabaster border border-divider space-y-1">
                      <div className="font-bold text-midnight">3. Book Chapter Rescue</div>
                      <p className="text-slate-muted">
                        Group ({formatFromInr(499)}, 90m), 1-on-1 ({formatFromInr(1499)}, 60m), or 3-Session Mastery Pack ({formatFromInr(1299)}/student).
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {workspaceSection.kind === 'plan' && (
                <div className="space-y-5">
                  <h2 className="text-2xl font-bold text-midnight">Personal Study Plan</h2>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-muted mb-1">
                        Target CA Foundation Exam Date
                      </label>
                      <input
                        type="date"
                        value={studyState.examDate}
                        onChange={(e) => setStudyState((prev) => ({ ...prev, examDate: e.target.value }))}
                        className="w-full px-3.5 py-2.5 text-sm bg-alabaster border border-divider rounded-xl text-midnight"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-muted mb-1">
                        Weekly Study Hours Target
                      </label>
                      <input
                        type="number"
                        min={1}
                        max={80}
                        value={studyState.weeklyHours}
                        onChange={(e) => setStudyState((prev) => ({ ...prev, weeklyHours: e.target.value }))}
                        className="w-full px-3.5 py-2.5 text-sm bg-alabaster border border-divider rounded-xl text-midnight"
                      />
                    </div>
                  </div>
                  <div className="p-4 rounded-xl bg-champagne-light/40 border border-champagne-border text-xs text-midnight">
                    <strong>Plan Summary:</strong> Studying <strong>{studyState.weeklyHours || 14} hours/week</strong> toward your <strong>{studyState.examDate}</strong> attempt. You have completed <strong>{studyState.completedChapterIds.length} of {allChapters.length}</strong> chapters.
                  </div>
                </div>
              )}

              {workspaceSection.kind === 'chapter' && activeChapterObj && (
                <div className="space-y-5">
                  <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-divider">
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-champagne-dark">
                        {activeChapterObj.paperCode} — {activeChapterObj.paperName}
                      </span>
                      <h2 className="text-2xl font-bold text-midnight mt-1">{activeChapterObj.name}</h2>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleChapterComplete(activeChapterObj.id)}
                      className={`px-4 py-2 rounded-xl text-xs font-bold border transition-colors ${
                        studyState.completedChapterIds.includes(activeChapterObj.id)
                          ? 'bg-emerald-600 text-white border-emerald-600'
                          : 'bg-alabaster text-midnight border-divider hover:border-midnight'
                      }`}
                    >
                      {studyState.completedChapterIds.includes(activeChapterObj.id)
                        ? 'Completed ✓'
                        : 'Mark Chapter Studied'}
                    </button>
                  </div>

                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-muted mb-2.5">
                      Official ICAI Topics Covered
                    </h3>
                    <div className="grid sm:grid-cols-2 gap-2.5">
                      {activeChapterObj.subtopics.map((topic) => (
                        <div key={topic} className="p-3 rounded-xl bg-alabaster border border-divider text-xs font-semibold text-midnight">
                          {topic}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-3 pt-2">
                    <a
                      href={activeChapterObj.icaiUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2.5 rounded-xl bg-white border border-divider hover:border-midnight text-xs font-bold text-midnight inline-flex items-center gap-1.5"
                    >
                      <span>Open Official ICAI eBook</span>
                      <ExternalLink className="w-3.5 h-3.5 text-champagne-dark" />
                    </a>
                    {activeChapterObj.liveRescue && onBookChapter && (
                      <button
                        type="button"
                        onClick={() => onBookChapter(activeChapterObj.name)}
                        className="px-4 py-2.5 rounded-xl bg-midnight hover:bg-midnight-soft text-white text-xs font-bold inline-flex items-center gap-1.5"
                      >
                        <span>Book Chapter Rescue ({formatFromInr(499)} / {formatFromInr(1499)})</span>
                        <ArrowRight className="w-3.5 h-3.5 text-champagne" />
                      </button>
                    )}
                  </div>
                </div>
              )}

              <div className="pt-5 border-t border-divider flex items-center justify-between">
                <button
                  type="button"
                  onClick={goPrevSection}
                  disabled={currentSectionIndex <= 0}
                  className="px-4 py-2.5 rounded-xl bg-midnight text-white text-xs font-bold disabled:opacity-40"
                >
                  &lsaquo; Previous Section
                </button>
                <button
                  type="button"
                  onClick={goNextSection}
                  disabled={currentSectionIndex >= orderedSections.length - 1}
                  className="px-4 py-2.5 rounded-xl bg-midnight text-white text-xs font-bold disabled:opacity-40"
                >
                  Next Section &rsaquo;
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-alabaster min-h-[85vh]">
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">

          {/* Left Midnight Navy Portal Sidebar (Matches Reference Mockup) */}
          <aside className="lg:col-span-3 bg-midnight text-white rounded-2xl overflow-hidden shadow-floating border border-midnight-soft">
            <div className="px-5 py-5 border-b border-white/10">
              <div className="text-xl font-bold tracking-tight text-white">
                CRK<span className="text-champagne">1</span>
              </div>
              <div className="text-[11px] text-slate-300 mt-0.5">
                CA Digital Learning Portal
              </div>
            </div>

            <nav aria-label="Portal Navigation" className="p-3 space-y-1">
              {sidebarItems.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={item.action}
                    className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                      item.active
                        ? 'bg-gradient-to-r from-champagne to-champagne-dark text-midnight font-bold shadow-subtle'
                        : 'text-slate-200 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <Icon className={`w-4 h-4 ${item.active ? 'text-midnight' : 'text-champagne'}`} />
                      <span>{item.label}</span>
                    </span>
                    {item.badge && (
                      <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-champagne text-midnight">
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}

              {isAdmin && (
                <button
                  type="button"
                  onClick={onOpenAdmin}
                  className="w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-semibold text-champagne hover:bg-white/10"
                >
                  <Shield className="w-4 h-4" />
                  <span>Admin Dashboard</span>
                </button>
              )}

              <div className="pt-2 mt-2 border-t border-white/10">
                {firebaseUser ? (
                  <button
                    type="button"
                    onClick={() => void logout()}
                    className="w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-semibold text-rose-200 hover:bg-white/10"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Logout</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={onRequireLogin}
                    className="w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-bold text-champagne hover:bg-white/10"
                  >
                    <User className="w-4 h-4" />
                    <span>Sign In / Register</span>
                  </button>
                )}
              </div>
            </nav>
          </aside>

          {/* Main Dashboard Area */}
          <div className="lg:col-span-9 space-y-6">

            {/* Top Welcome Bar */}
            <div className="bg-white border border-divider rounded-2xl px-5 py-4 shadow-subtle flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-full bg-midnight text-champagne font-bold text-sm flex items-center justify-center shrink-0">
                  {initials}
                </div>
                <div>
                  <div className="text-xs text-slate-muted">Welcome back,</div>
                  <div className="text-base font-bold text-midnight">{displayName}!</div>
                </div>
                <span className="hidden sm:inline-block pl-4 ml-2 border-l border-divider text-xs italic text-slate-muted font-serif">
                  Your Learning. Our Priority.
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setTab('notifications')}
                  aria-label="Notifications"
                  className="relative p-2 rounded-xl bg-alabaster border border-divider text-midnight hover:border-champagne-dark"
                >
                  <Bell className="w-4 h-4" />
                  {unreadCount > 0 && (
                    <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-600 text-white text-[9px] font-bold flex items-center justify-center">
                      {unreadCount}
                    </span>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => openWorkspaceAt({ kind: 'progress' })}
                  className="px-4 py-2 rounded-xl bg-midnight hover:bg-midnight-soft text-white text-xs font-bold inline-flex items-center gap-1.5"
                >
                  <span>Open CA Study Hub</span>
                  <ArrowRight className="w-3.5 h-3.5 text-champagne" />
                </button>
              </div>
            </div>

            {firebaseUser && !firebaseUser.emailVerified && (
              <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 shrink-0" />
                  <span>Please verify your email address ({firebaseUser.email}) to sync all purchases.</span>
                </div>
                <button
                  type="button"
                  onClick={() => void resendVerification()}
                  className="px-3 py-1.5 rounded-lg bg-amber-900 text-white font-semibold"
                >
                  Resend Verification
                </button>
              </div>
            )}

            {tab === 'overview' && (
              <>
                {/* 4 KPI Stat Cards (Computed Live from Student Progress) */}
                <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
                  <div className="bg-white border border-divider rounded-2xl p-4 shadow-subtle flex items-center gap-3.5">
                    <div className="w-11 h-11 rounded-full bg-midnight text-champagne flex items-center justify-center shrink-0">
                      <HelpCircle className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-[11px] font-semibold text-slate-muted">Questions Attempted</div>
                      <div className="text-xl font-bold text-midnight mt-0.5">
                        {mcqAnsweredCount} <span className="text-xs font-medium text-slate-muted">/ {CA_FOUNDATION_MCQS.length}</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white border border-divider rounded-2xl p-4 shadow-subtle flex items-center gap-3.5">
                    <div className="w-11 h-11 rounded-full bg-emerald-50 border border-emerald-200 text-emerald flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-[11px] font-semibold text-slate-muted">Accuracy</div>
                      <div className="text-xl font-bold text-midnight mt-0.5">{accuracyPct}%</div>
                    </div>
                  </div>

                  <div className="bg-white border border-divider rounded-2xl p-4 shadow-subtle flex items-center gap-3.5">
                    <div className="w-11 h-11 rounded-full bg-slate-100 text-midnight flex items-center justify-center shrink-0">
                      <TrendingUp className="w-5 h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-[11px] font-semibold text-slate-muted">Syllabus Progress</div>
                      <div className="text-xl font-bold text-midnight mt-0.5">{chapterCompletionPct}%</div>
                      <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden mt-1">
                        <div className="h-full bg-midnight" style={{ width: `${chapterCompletionPct}%` }} />
                      </div>
                    </div>
                  </div>

                  <div className="bg-white border border-divider rounded-2xl p-4 shadow-subtle flex items-center gap-3.5">
                    <div className="w-11 h-11 rounded-full bg-champagne-light border border-champagne-border text-champagne-dark flex items-center justify-center shrink-0">
                      <Award className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-[11px] font-semibold text-slate-muted">Chapters Studied</div>
                      <div className="text-xl font-bold text-midnight mt-0.5">
                        {studyState.completedChapterIds.length} <span className="text-xs font-medium text-slate-muted">/ {allChapters.length}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Smart Learning Hero Banner (Midnight Navy + Champagne Gold Accent) */}
                <div className="rounded-2xl bg-gradient-to-r from-midnight via-midnight-soft to-midnight text-white p-6 sm:p-7 shadow-elevated relative overflow-hidden border border-midnight-soft flex flex-col md:flex-row items-center justify-between gap-6">
                  <div className="space-y-1.5 relative z-10 text-center md:text-left">
                    <div className="text-xs font-bold uppercase tracking-widest text-champagne">
                      CRK1 &bull; CA Foundation New Scheme
                    </div>
                    <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
                      Smart Learning.{' '}
                      <span className="font-serif italic font-normal text-champagne">Stronger Preparation.</span>
                    </h1>
                    <p className="text-xs sm:text-sm text-slate-300">
                      Official ICAI Study Material &bull; Chapter MCQs &bull; CRK1-Assigned Chapter Rescuers
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 relative z-10">
                    <div className="px-4 py-2 rounded-xl bg-champagne text-midnight text-xs font-bold shadow-subtle">
                      Your Success, Our Mission
                    </div>
                    <button
                      type="button"
                      onClick={() => openWorkspaceAt({ kind: 'progress' })}
                      className="px-5 py-2.5 rounded-xl bg-white text-midnight hover:bg-alabaster text-xs font-bold inline-flex items-center gap-1.5"
                    >
                      <span>Study CA Foundation</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Main Bento Grid: My Subjects + Performance Overview & Quick Access */}
                <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">

                  {/* My Subjects (CA Foundation Papers 1-4) */}
                  <div className="xl:col-span-7 bg-white border border-divider rounded-2xl p-5 sm:p-6 shadow-subtle space-y-4">
                    <div className="flex items-center justify-between">
                      <h2 className="text-base font-bold text-midnight flex items-center gap-2">
                        <GraduationCap className="w-5 h-5 text-champagne-dark" />
                        <span>My Subjects (CA Foundation)</span>
                      </h2>
                      <button
                        type="button"
                        onClick={() => openWorkspaceAt({ kind: 'progress' })}
                        className="text-xs font-bold text-champagne-dark hover:text-midnight"
                      >
                        View All &rarr;
                      </button>
                    </div>

                    <div className="divide-y divide-divider">
                      {CA_FOUNDATION_PAPERS.map((paper) => {
                        const done = paper.chapters.filter((c) => studyState.completedChapterIds.includes(c.id)).length;
                        const pct = Math.round((done / paper.chapters.length) * 100);
                        return (
                          <div key={paper.id} className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                            <div className="min-w-0 flex-1">
                              <div className="text-sm font-bold text-midnight">
                                {paper.code}: {paper.name}
                              </div>
                              <div className="text-[11px] text-slate-muted mt-0.5">
                                {paper.id === 'paper-1'
                                  ? '5 Live Rescue Chapters • Assigned by CRK1'
                                  : 'Official ICAI eBook & Chapter Tracker'}
                              </div>
                            </div>

                            <div className="flex items-center gap-4 shrink-0">
                              <div className="w-32">
                                <div className="flex justify-between text-[11px] font-bold text-midnight mb-1">
                                  <span>{pct}% Complete</span>
                                </div>
                                <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                                  <div className="h-full bg-emerald" style={{ width: `${pct}%` }} />
                                </div>
                              </div>
                              <button
                                type="button"
                                onClick={() => {
                                  setExpandedPapers((prev) => ({ ...prev, [paper.id]: true }));
                                  openWorkspaceAt({
                                    kind: 'chapter',
                                    paperId: paper.id,
                                    chapterId: paper.chapters[0].id,
                                  });
                                }}
                                className="px-3.5 py-2 rounded-xl bg-midnight hover:bg-midnight-soft text-white text-xs font-bold inline-flex items-center gap-1"
                              >
                                <span>Continue</span>
                                <ArrowRight className="w-3 h-3 text-champagne" />
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Right Column: Performance Overview + Quick Access */}
                  <div className="xl:col-span-5 space-y-6">
                    <div className="bg-white border border-divider rounded-2xl p-5 sm:p-6 shadow-subtle space-y-4">
                      <div className="flex items-center justify-between">
                        <h2 className="text-base font-bold text-midnight flex items-center gap-2">
                          <TrendingUp className="w-4 h-4 text-champagne-dark" />
                          <span>Your Performance Overview</span>
                        </h2>
                        <div className="flex items-center gap-3 text-[11px] font-semibold">
                          <span className="flex items-center gap-1 text-midnight">
                            <span className="w-2 h-2 rounded-full bg-midnight" /> Accuracy ({accuracyPct}%)
                          </span>
                          <span className="flex items-center gap-1 text-champagne-dark">
                            <span className="w-2 h-2 rounded-full bg-champagne" /> Completion ({chapterCompletionPct}%)
                          </span>
                        </div>
                      </div>

                      {/* Clean Live SVG Progress Bars & Chart */}
                      <div className="p-4 rounded-xl bg-alabaster border border-divider">
                        <svg viewBox="0 0 320 110" className="w-full h-28 overflow-visible" aria-label="Performance progress chart">
                          <line x1="20" y1="20" x2="305" y2="20" stroke="#E5E7EB" strokeDasharray="3 3" />
                          <line x1="20" y1="55" x2="305" y2="55" stroke="#E5E7EB" strokeDasharray="3 3" />
                          <line x1="20" y1="90" x2="305" y2="90" stroke="#CBD5E1" />
                          <polyline
                            fill="none"
                            stroke="#0B132B"
                            strokeWidth="2.5"
                            points={`25,${90 - Math.round((accuracyPct * 0.3) * 0.7)} 115,${90 - Math.round((accuracyPct * 0.6) * 0.7)} 205,${90 - Math.round((accuracyPct * 0.85) * 0.7)} 295,${90 - Math.round(accuracyPct * 0.7)}`}
                          />
                          <polyline
                            fill="none"
                            stroke="#C5A059"
                            strokeWidth="2.5"
                            points={`25,${90 - Math.round((chapterCompletionPct * 0.3) * 0.7)} 115,${90 - Math.round((chapterCompletionPct * 0.6) * 0.7)} 205,${90 - Math.round((chapterCompletionPct * 0.85) * 0.7)} 295,${90 - Math.round(chapterCompletionPct * 0.7)}`}
                          />
                          <circle cx="295" cy={90 - Math.round(accuracyPct * 0.7)} r="4" fill="#0B132B" />
                          <circle cx="295" cy={90 - Math.round(chapterCompletionPct * 0.7)} r="4" fill="#C5A059" />
                          <text x="20" y="106" fontSize="10" fill="#64748B">Start</text>
                          <text x="145" y="106" fontSize="10" fill="#64748B">Current</text>
                          <text x="272" y="106" fontSize="10" fill="#0B132B" fontWeight="bold">Live</text>
                        </svg>
                      </div>
                    </div>

                    {/* Quick Access */}
                    <div className="bg-white border border-divider rounded-2xl p-5 shadow-subtle space-y-3">
                      <h3 className="text-sm font-bold text-midnight flex items-center gap-1.5">
                        <Zap className="w-4 h-4 text-champagne-dark" />
                        <span>Quick Access</span>
                      </h3>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                        <button
                          type="button"
                          onClick={() => openWorkspaceAt({ kind: 'mcq' })}
                          className="p-3 rounded-xl bg-alabaster hover:bg-champagne-light/40 border border-divider text-center space-y-1.5 transition-colors"
                        >
                          <Play className="w-4 h-4 text-midnight mx-auto" />
                          <div className="text-[11px] font-bold text-midnight">Start Practice</div>
                        </button>
                        <button
                          type="button"
                          onClick={() => (onOpenDiagnostic ? onOpenDiagnostic() : openWorkspaceAt({ kind: 'mcq' }))}
                          className="p-3 rounded-xl bg-alabaster hover:bg-champagne-light/40 border border-divider text-center space-y-1.5 transition-colors"
                        >
                          <FileCheck2 className="w-4 h-4 text-midnight mx-auto" />
                          <div className="text-[11px] font-bold text-midnight">Free Diagnostic</div>
                        </button>
                        <button
                          type="button"
                          onClick={() => openWorkspaceAt({ kind: 'ebooks' })}
                          className="p-3 rounded-xl bg-alabaster hover:bg-champagne-light/40 border border-divider text-center space-y-1.5 transition-colors"
                        >
                          <BookOpen className="w-4 h-4 text-midnight mx-auto" />
                          <div className="text-[11px] font-bold text-midnight">ICAI eBooks</div>
                        </button>
                        <button
                          type="button"
                          onClick={() => onBookChapter?.('Partnership and LLP Accounts')}
                          className="p-3 rounded-xl bg-alabaster hover:bg-champagne-light/40 border border-divider text-center space-y-1.5 transition-colors"
                        >
                          <Calendar className="w-4 h-4 text-midnight mx-auto" />
                          <div className="text-[11px] font-bold text-midnight">Book Rescue</div>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bottom 3-Column Row: Recent Activity + Top Weak Topics + Ask CRK1 */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {/* Recent Activity */}
                  <div className="bg-white border border-divider rounded-2xl p-5 shadow-subtle space-y-3">
                    <div className="flex items-center justify-between">
                      <h3 className="text-sm font-bold text-midnight">Recent Activity</h3>
                      <button
                        type="button"
                        onClick={() => openWorkspaceAt({ kind: 'progress' })}
                        className="text-[11px] font-bold text-champagne-dark hover:text-midnight"
                      >
                        View All &rarr;
                      </button>
                    </div>
                    {studyState.completedChapterIds.length === 0 && mcqAnsweredCount === 0 ? (
                      <p className="text-xs text-slate-muted py-4">
                        No activity recorded yet. Open <strong>Start Practice</strong> or mark a chapter studied to track your progress here.
                      </p>
                    ) : (
                      <ul className="space-y-2.5 text-xs">
                        {mcqAnsweredCount > 0 && (
                          <li className="flex items-center gap-2 text-midnight">
                            <span className="w-2 h-2 rounded-full bg-emerald shrink-0" />
                            <span>Answered {mcqAnsweredCount} chapter MCQs ({mcqCorrectCount} correct)</span>
                          </li>
                        )}
                        {studyState.completedChapterIds.slice(0, 3).map((chId) => {
                          const found = allChapters.find((c) => c.id === chId);
                          return found ? (
                            <li key={chId} className="flex items-center gap-2 text-midnight">
                              <span className="w-2 h-2 rounded-full bg-champagne shrink-0" />
                              <span className="truncate">Studied: {found.name}</span>
                            </li>
                          ) : null;
                        })}
                      </ul>
                    )}
                  </div>

                  {/* Top Weak Topics */}
                  <div className="bg-white border border-divider rounded-2xl p-5 shadow-subtle space-y-3">
                    <div className="flex items-center justify-between">
                      <h3 className="text-sm font-bold text-midnight flex items-center gap-1.5">
                        <AlertTriangle className="w-4 h-4 text-amber-600" />
                        <span>Top Weak Topics</span>
                      </h3>
                      <button
                        type="button"
                        onClick={() => onBookChapter?.(weakTopicsFromMcqs[0]?.chapter || 'Partnership and LLP Accounts')}
                        className="text-[11px] font-bold text-rose-600 hover:underline"
                      >
                        Focus Here
                      </button>
                    </div>

                    {weakTopicsFromMcqs.length > 0 ? (
                      <div className="space-y-2.5 text-xs">
                        {weakTopicsFromMcqs.map((q, i) => (
                          <div key={q.id} className="p-2.5 rounded-xl bg-alabaster border border-divider flex items-center justify-between gap-2">
                            <span className="font-semibold text-midnight truncate">
                              {i + 1}. {q.chapter} — {q.topic}
                            </span>
                            <button
                              type="button"
                              onClick={() => onBookChapter?.(q.chapter)}
                              className="text-[10px] font-bold text-champagne-dark underline shrink-0"
                            >
                              Rescue
                            </button>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="space-y-2 text-xs text-slate-muted">
                        <p>No weak topics flagged yet. Attempt the Chapter MCQs or Free Diagnostic to identify your exact weak chapters.</p>
                        <button
                          type="button"
                          onClick={() => openWorkspaceAt({ kind: 'mcq' })}
                          className="text-xs font-bold text-midnight underline"
                        >
                          Practice Chapter MCQs &rarr;
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Ask CRK1 Card */}
                  <div
                    id="ask-crk1-card"
                    className="bg-midnight text-white border border-midnight-soft rounded-2xl p-5 shadow-elevated flex flex-col justify-between space-y-4"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <h3 className="text-base font-bold">Ask CRK1</h3>
                        <Sparkles className="w-4 h-4 text-champagne" />
                      </div>
                      <p className="text-xs text-slate-300 mt-1">
                        Get quick academic help on any CA Foundation chapter or doubt via WhatsApp (+91-7889100266).
                      </p>
                    </div>
                    <form onSubmit={handleAskCrk1Submit} className="flex items-center gap-2">
                      <input
                        type="text"
                        value={askQuestion}
                        onChange={(e) => setAskQuestion(e.target.value)}
                        placeholder="Ask anything about CA..."
                        className="flex-1 px-3.5 py-2.5 rounded-xl bg-white text-midnight text-xs placeholder:text-slate-muted focus:outline-none"
                      />
                      <button
                        type="submit"
                        aria-label="Send doubt to CRK1"
                        className="p-2.5 rounded-xl bg-champagne hover:bg-champagne-dark text-midnight font-bold shrink-0"
                      >
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </form>
                  </div>
                </div>

                {/* Feedback Strip */}
                <div className="bg-white border border-divider rounded-2xl p-5 shadow-subtle">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <h3 className="text-sm font-bold text-midnight">Study Portal Feedback</h3>
                      <p className="text-xs text-slate-muted">Share which CA chapters, MCQs, or official ICAI resources you want added next.</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setFeedbackOpen((v) => !v);
                        setFeedbackSent(false);
                      }}
                      className="px-4 py-2 rounded-xl bg-champagne hover:bg-champagne-dark text-midnight text-xs font-bold shrink-0"
                    >
                      Take Feedback Survey
                    </button>
                  </div>
                  {feedbackOpen && (
                    <form onSubmit={handleFeedbackSubmit} className="mt-4 pt-4 border-t border-divider space-y-3">
                      {feedbackSent ? (
                        <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-semibold text-emerald-800">
                          Thank you! Your feedback has been recorded.
                        </div>
                      ) : (
                        <>
                          <textarea
                            rows={2}
                            required
                            value={feedbackText}
                            onChange={(e) => setFeedbackText(e.target.value)}
                            placeholder="Write your feedback..."
                            className="w-full px-3.5 py-2 text-xs bg-alabaster border border-divider rounded-xl text-midnight"
                          />
                          <button
                            type="submit"
                            className="px-4 py-2 rounded-xl bg-midnight text-white text-xs font-bold inline-flex items-center gap-1.5"
                          >
                            <Send className="w-3.5 h-3.5 text-champagne" />
                            Submit Feedback
                          </button>
                        </>
                      )}
                    </form>
                  )}
                </div>
              </>
            )}

            {tab === 'purchases' && (
              <div className="bg-white border border-divider rounded-2xl p-6 shadow-subtle space-y-4">
                <h2 className="text-lg font-bold text-midnight flex items-center gap-2">
                  <CreditCard className="w-5 h-5 text-champagne-dark" />
                  <span>My Purchases &amp; Reports</span>
                </h2>
                {!firebaseUser ? (
                  <div className="text-xs text-slate-muted space-y-3">
                    <p>Sign in to view your purchased rescue sessions and enrollments.</p>
                    <button
                      type="button"
                      onClick={onRequireLogin}
                      className="px-4 py-2 rounded-xl bg-midnight text-white font-bold"
                    >
                      Sign In
                    </button>
                  </div>
                ) : orders.length === 0 && activeEnrollments.length === 0 ? (
                  <div className="text-xs text-slate-muted space-y-3">
                    <p>No purchases recorded yet.</p>
                    <button
                      type="button"
                      onClick={onExploreCourses}
                      className="px-4 py-2 rounded-xl bg-midnight text-white font-bold"
                    >
                      Explore Courses
                    </button>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {orders.map((ord) => (
                      <div key={ord.orderId} className="p-4 rounded-xl bg-alabaster border border-divider text-xs flex justify-between items-center">
                        <div>
                          <div className="font-bold text-midnight">{ord.courseTitle}</div>
                          <div className="text-slate-muted">Order: {ord.orderId} &bull; {ord.paymentStatus}</div>
                        </div>
                        <div className="font-bold text-midnight">{formatFromInr(ord.amount)}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {tab === 'notifications' && (
              <div className="bg-white border border-divider rounded-2xl p-6 shadow-subtle space-y-3">
                <h2 className="text-lg font-bold text-midnight">Faculty Resources &amp; Notifications</h2>
                {notifications.length === 0 ? (
                  <p className="text-xs text-slate-muted">No notifications yet.</p>
                ) : (
                  notifications.map((n) => (
                    <div key={n.notificationId} className="p-4 rounded-xl bg-alabaster border border-divider flex justify-between items-start gap-3">
                      <div>
                        <div className="text-xs font-bold text-midnight">{n.title}</div>
                        <div className="text-xs text-slate-muted mt-0.5">{n.message}</div>
                      </div>
                      {!n.read && (
                        <button
                          type="button"
                          onClick={() => {
                            void markNotificationRead(n.notificationId);
                            setNotifications((prev) =>
                              prev.map((x) => (x.notificationId === n.notificationId ? { ...x, read: true } : x))
                            );
                          }}
                          className="text-[11px] font-bold text-midnight underline"
                        >
                          Mark read
                        </button>
                      )}
                    </div>
                  ))
                )}
              </div>
            )}

            {tab === 'profile' && (
              <div className="bg-white border border-divider rounded-2xl p-6 shadow-subtle max-w-xl">
                <h2 className="text-lg font-bold text-midnight mb-4">Account &amp; Password Settings</h2>
                {!firebaseUser ? (
                  <div className="text-xs text-slate-muted space-y-3">
                    <p>Sign in to manage your profile and password.</p>
                    <button
                      type="button"
                      onClick={onRequireLogin}
                      className="px-4 py-2 rounded-xl bg-midnight text-white font-bold"
                    >
                      Sign In / Register
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSaveProfile} className="space-y-4">
                    <div>
                      <label className="block text-xs font-bold text-midnight mb-1">Full Name</label>
                      <input
                        type="text"
                        value={editName}
                        onChange={(e) => setEditName(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm bg-alabaster border border-divider rounded-xl"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-midnight mb-1">Mobile Number</label>
                      <input
                        type="tel"
                        value={editMobile}
                        onChange={(e) => setEditMobile(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm bg-alabaster border border-divider rounded-xl"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-midnight mb-1">New Password (Optional)</label>
                      <input
                        type="password"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        placeholder="Leave blank to keep current password"
                        className="w-full px-3.5 py-2.5 text-sm bg-alabaster border border-divider rounded-xl"
                      />
                    </div>
                    {profileErr && <p className="text-xs text-rose-700 font-semibold">{profileErr}</p>}
                    {profileMsg && <p className="text-xs text-emerald-700 font-semibold">{profileMsg}</p>}
                    <button
                      type="submit"
                      disabled={savingProfile}
                      className="px-5 py-2.5 rounded-xl bg-midnight text-white text-xs font-bold"
                    >
                      {savingProfile ? 'Saving...' : 'Save Changes'}
                    </button>
                  </form>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
