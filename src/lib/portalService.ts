import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query,
  setDoc,
  updateDoc,
  where
} from 'firebase/firestore';
import { getDownloadURL, ref, uploadBytes } from 'firebase/storage';
import { db, isFirebaseConfigured, PORTAL_API_URL, storage } from './firebase';
import type {
  EnrollmentRecord,
  LessonProgressRecord,
  OrderRecord,
  PortalAnnouncement,
  PortalCourse,
  PortalNotification,
  PortalUserProfile
} from '../types/portal';

function assertDb() {
  if (!isFirebaseConfigured || !db) {
    throw new Error('Firebase Firestore is not configured.');
  }
  return db;
}

// --- Public Courses (Catalog readable by all visitors) ---
export async function fetchPublishedCourses(): Promise<PortalCourse[]> {
  if (!isFirebaseConfigured || !db) return [];
  const q = query(collection(db, 'courses'), where('published', '==', true));
  const snap = await getDocs(q);
  return snap.docs.map((d) => d.data() as PortalCourse);
}

export async function fetchAllCoursesAdmin(): Promise<PortalCourse[]> {
  const firestore = assertDb();
  const snap = await getDocs(collection(firestore, 'courses'));
  return snap.docs.map((d) => d.data() as PortalCourse);
}

export async function fetchCourseById(courseId: string): Promise<PortalCourse | null> {
  if (!isFirebaseConfigured || !db) return null;
  const snap = await getDoc(doc(db, 'courses', courseId));
  return snap.exists() ? (snap.data() as PortalCourse) : null;
}

export async function saveCourseAdmin(course: PortalCourse): Promise<void> {
  const firestore = assertDb();
  await setDoc(doc(firestore, 'courses', course.courseId), course);
}

export async function deleteCourseAdmin(courseId: string): Promise<void> {
  const firestore = assertDb();
  await deleteDoc(doc(firestore, 'courses', courseId));
}

// --- Student Enrollments & Orders ---
export async function fetchStudentEnrollments(uid: string): Promise<EnrollmentRecord[]> {
  if (!isFirebaseConfigured || !db) return [];
  const q = query(collection(db, 'enrollments'), where('studentUid', '==', uid));
  const snap = await getDocs(q);
  return snap.docs.map((d) => d.data() as EnrollmentRecord);
}

export async function fetchStudentOrders(uid: string): Promise<OrderRecord[]> {
  if (!isFirebaseConfigured || !db) return [];
  const q = query(collection(db, 'orders'), where('studentUid', '==', uid));
  const snap = await getDocs(q);
  return snap.docs
    .map((d) => d.data() as OrderRecord)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

// --- Lesson Progress ---
export async function fetchCourseProgress(
  uid: string,
  courseId: string
): Promise<LessonProgressRecord[]> {
  if (!isFirebaseConfigured || !db) return [];
  const q = query(
    collection(db, 'progress'),
    where('studentUid', '==', uid),
    where('courseId', '==', courseId)
  );
  const snap = await getDocs(q);
  return snap.docs.map((d) => d.data() as LessonProgressRecord);
}

export async function fetchAllStudentProgress(uid: string): Promise<LessonProgressRecord[]> {
  if (!isFirebaseConfigured || !db) return [];
  const q = query(collection(db, 'progress'), where('studentUid', '==', uid));
  const snap = await getDocs(q);
  return snap.docs.map((d) => d.data() as LessonProgressRecord);
}

export async function saveLessonProgress(
  uid: string,
  courseId: string,
  lessonId: string,
  completed: boolean,
  lastPosition: number
): Promise<void> {
  const firestore = assertDb();
  const id = `${uid}_${courseId}_${lessonId}`;
  const record: LessonProgressRecord = {
    id,
    studentUid: uid,
    courseId,
    lessonId,
    completed,
    lastPosition,
    updatedAt: new Date().toISOString()
  };
  await setDoc(doc(firestore, 'progress', id), record, { merge: true });
}

// --- Notifications & Announcements ---
export async function fetchStudentNotifications(uid: string): Promise<PortalNotification[]> {
  if (!isFirebaseConfigured || !db) return [];
  const [personalSnap, globalSnap] = await Promise.all([
    getDocs(query(collection(db, 'notifications'), where('studentUid', '==', uid))),
    getDocs(query(collection(db, 'notifications'), where('studentUid', '==', 'ALL')))
  ]);
  const merged = [
    ...personalSnap.docs.map((d) => d.data() as PortalNotification),
    ...globalSnap.docs.map((d) => d.data() as PortalNotification)
  ];
  return merged.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function markNotificationRead(notificationId: string): Promise<void> {
  const firestore = assertDb();
  await updateDoc(doc(firestore, 'notifications', notificationId), { read: true });
}

export async function fetchAnnouncements(): Promise<PortalAnnouncement[]> {
  if (!isFirebaseConfigured || !db) return [];
  const snap = await getDocs(query(collection(db, 'announcements'), orderBy('createdAt', 'desc')));
  return snap.docs.map((d) => d.data() as PortalAnnouncement);
}

// --- Storage Upload Helpers ---
export async function uploadUserAvatar(uid: string, file: File): Promise<string> {
  if (!isFirebaseConfigured || !storage) throw new Error('Firebase Storage is not configured.');
  const storageRef = ref(storage, `profiles/${uid}/avatar_${Date.now()}_${file.name}`);
  await uploadBytes(storageRef, file);
  return getDownloadURL(storageRef);
}

export async function uploadCourseAsset(courseId: string, file: File): Promise<string> {
  if (!isFirebaseConfigured || !storage) throw new Error('Firebase Storage is not configured.');
  const storageRef = ref(storage, `courses/${courseId}/${Date.now()}_${file.name}`);
  await uploadBytes(storageRef, file);
  return getDownloadURL(storageRef);
}

// --- Privileged Backend API Calls (Express + firebase-admin) ---
export async function portalApiFetch<T>(
  path: string,
  idToken: string,
  init?: RequestInit
): Promise<T> {
  const res = await fetch(`${PORTAL_API_URL}${path}`, {
    ...init,
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${idToken}`,
      ...(init?.headers || {})
    }
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(typeof data?.error === 'string' ? data.error : `Backend error (${res.status})`);
  }
  return data as T;
}

export async function fetchAllOrdersAdmin(): Promise<OrderRecord[]> {
  const firestore = assertDb();
  const snap = await getDocs(collection(firestore, 'orders'));
  return snap.docs
    .map((d) => d.data() as OrderRecord)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function fetchAllEnrollmentsAdmin(): Promise<EnrollmentRecord[]> {
  const firestore = assertDb();
  const snap = await getDocs(collection(firestore, 'enrollments'));
  return snap.docs.map((d) => d.data() as EnrollmentRecord);
}

export async function fetchAllStudentsAdmin(idToken: string): Promise<PortalUserProfile[]> {
  const res = await portalApiFetch<{ students: PortalUserProfile[] }>('/admin/students', idToken);
  return res.students;
}
