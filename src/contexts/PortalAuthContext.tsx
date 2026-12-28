import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  browserLocalPersistence,
  browserSessionPersistence,
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendEmailVerification,
  sendPasswordResetEmail,
  setPersistence,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updatePassword,
  updateProfile,
  type User
} from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import {
  auth,
  db,
  googleProvider,
  isFirebaseConfigured,
  mapFirebaseAuthError,
  PORTAL_API_URL
} from '../lib/firebase';
import { logToGoogleSheet } from '../lib/googleSheetLogger';
import type { PortalUserProfile, PortalUserRole } from '../types/portal';

interface RegisterEmailInput {
  fullName: string;
  email: string;
  mobileNumber: string;
  password: string;
  role: 'student' | 'teacher';
  specialization?: string;
}

interface RegisterGoogleInput {
  mobileNumber: string;
  role: 'student' | 'teacher';
  specialization?: string;
}

interface PortalAuthContextValue {
  firebaseUser: User | null;
  profile: PortalUserProfile | null;
  role: PortalUserRole | null;
  isAdmin: boolean;
  isTeacher: boolean;
  loading: boolean;
  isConfigured: boolean;
  pendingCourseRedirect: string | null;
  setPendingCourseRedirect: (courseId: string | null) => void;
  loginWithEmail: (email: string, password: string, remember: boolean) => Promise<PortalUserProfile>;
  registerWithEmail: (input: RegisterEmailInput) => Promise<void>;
  loginWithGoogle: () => Promise<PortalUserProfile>;
  registerWithGoogle: (input: RegisterGoogleInput) => Promise<PortalUserProfile>;
  sendResetEmail: (email: string) => Promise<void>;
  resendVerification: () => Promise<void>;
  logout: () => Promise<void>;
  refreshProfile: () => Promise<void>;
  updateOwnProfile: (updates: {
    fullName?: string;
    mobileNumber?: string;
    profilePhoto?: string;
    specialization?: string;
  }) => Promise<void>;
  changeOwnPassword: (newPassword: string) => Promise<void>;
  getIdToken: () => Promise<string>;
}

const PortalAuthContext = createContext<PortalAuthContextValue | null>(null);

export function usePortalAuth(): PortalAuthContextValue {
  const ctx = useContext(PortalAuthContext);
  if (!ctx) throw new Error('usePortalAuth must be used inside PortalAuthProvider');
  return ctx;
}

async function fetchAuthorizedUserDoc(u: User): Promise<PortalUserProfile | null> {
  if (!db) return null;
  const snap = await getDoc(doc(db, 'users', u.uid));
  if (!snap.exists()) return null;
  return { ...(snap.data() as PortalUserProfile), emailVerified: u.emailVerified };
}

async function logFailedAttempt(email: string, loginMethod: 'email' | 'google', reason: string) {
  try {
    await fetch(`${PORTAL_API_URL}/auth/failed-login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, loginMethod, reason })
    });
  } catch {
    // Non-blocking audit log
  }
}

export const PortalAuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [firebaseUser, setFirebaseUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<PortalUserProfile | null>(null);
  const [role, setRole] = useState<PortalUserRole | null>(null);
  const [loading, setLoading] = useState(true);
  const [pendingCourseRedirect, setPendingCourseRedirectState] = useState<string | null>(() => {
    try {
      return sessionStorage.getItem('crk1_pending_course_id');
    } catch {
      return null;
    }
  });

  const setPendingCourseRedirect = (courseId: string | null) => {
    setPendingCourseRedirectState(courseId);
    try {
      if (courseId) sessionStorage.setItem('crk1_pending_course_id', courseId);
      else sessionStorage.removeItem('crk1_pending_course_id');
    } catch {
      // ignore
    }
  };

  const syncUser = async (u: User | null) => {
    if (!u) {
      setFirebaseUser(null);
      setProfile(null);
      setRole(null);
      setLoading(false);
      return;
    }
    try {
      const prof = await fetchAuthorizedUserDoc(u);
      if (!prof) {
        // User has no authorized registration in Firestore -> do NOT grant session access
        setFirebaseUser(null);
        setProfile(null);
        setRole(null);
        setLoading(false);
        return;
      }
      const tokenRes = await u.getIdTokenResult();
      const claimRole = tokenRes.claims.role as PortalUserRole | undefined;
      setFirebaseUser(u);
      setProfile(prof);
      setRole(claimRole || prof.role);
    } catch {
      setFirebaseUser(null);
      setProfile(null);
      setRole(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!isFirebaseConfigured || !auth) {
      setLoading(false);
      return;
    }
    const unsub = onAuthStateChanged(auth, (u) => {
      void syncUser(u);
    });
    return () => unsub();
  }, []);

  const assertConfigured = () => {
    if (!isFirebaseConfigured || !auth || !db) {
      throw new Error(
        'Firebase is not configured yet. Add your VITE_FIREBASE_* keys in .env (see .env.example).'
      );
    }
  };

  const callBackendAuth = async <T,>(path: string, idToken: string, body: Record<string, unknown>): Promise<T> => {
    const res = await fetch(`${PORTAL_API_URL}${path}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${idToken}`
      },
      body: JSON.stringify(body)
    });
    const data = await res.json();
    if (!res.ok) {
      throw new Error(typeof data?.error === 'string' ? data.error : `Auth error (${res.status})`);
    }
    return data as T;
  };

  const loginWithEmail = async (
    email: string,
    password: string,
    remember: boolean
  ): Promise<PortalUserProfile> => {
    assertConfigured();
    try {
      await setPersistence(auth!, remember ? browserLocalPersistence : browserSessionPersistence);
      const cred = await signInWithEmailAndPassword(auth!, email.trim(), password);

      if (!cred.user.emailVerified) {
        await logFailedAttempt(email.trim(), 'email', 'Email not verified');
        await signOut(auth!);
        throw new Error('Please verify your email.');
      }

      let prof: PortalUserProfile | null = null;
      try {
        const idToken = await cred.user.getIdToken(true);
        const data = await callBackendAuth<{ profile: PortalUserProfile }>('/auth/login-record', idToken, {
          loginMethod: 'email'
        });
        prof = data.profile;
      } catch {
        // Fallback directly to Firestore when Express backend is not deployed (e.g. GitHub Pages)
        prof = await fetchAuthorizedUserDoc(cred.user);
        if (!prof) {
          await signOut(auth!);
          throw new Error('Your account is not registered. Please create an account first.');
        }
      }

      void logToGoogleSheet('login_activity', {
        uid: cred.user.uid,
        fullName: prof.fullName,
        email: prof.email,
        role: prof.role,
        loginMethod: 'email',
        result: 'Success'
      });

      setFirebaseUser(cred.user);
      setProfile(prof);
      setRole(prof.role);
      return prof;
    } catch (err) {
      if (auth?.currentUser) {
        await signOut(auth);
      }
      const rawMsg = err instanceof Error ? err.message : 'Login failed';
      const mapped = mapFirebaseAuthError(rawMsg);
      if (!rawMsg.includes('Please verify your email')) {
        await logFailedAttempt(email.trim(), 'email', mapped);
      }
      throw new Error(mapped);
    }
  };

  const registerWithEmail = async (input: RegisterEmailInput) => {
    assertConfigured();
    try {
      const cred = await createUserWithEmailAndPassword(auth!, input.email.trim(), input.password);
      await updateProfile(cred.user, { displayName: input.fullName.trim() });
      await sendEmailVerification(cred.user);

      const now = new Date().toISOString();
      const fallbackProfile: PortalUserProfile = {
        uid: cred.user.uid,
        fullName: input.fullName.trim(),
        email: input.email.trim(),
        mobileNumber: input.mobileNumber.trim(),
        profilePhoto: cred.user.photoURL || '',
        createdAt: now,
        updatedAt: now,
        role: input.role,
        accountStatus: input.role === 'teacher' ? 'pending' : 'active',
        emailVerified: false,
        loginMethod: 'email',
        specialization: input.specialization?.trim() || '',
        lastLoginAt: now
      };

      try {
        const idToken = await cred.user.getIdToken(true);
        await callBackendAuth('/auth/register-profile', idToken, {
          fullName: fallbackProfile.fullName,
          mobileNumber: fallbackProfile.mobileNumber,
          role: input.role,
          specialization: fallbackProfile.specialization,
          loginMethod: 'email'
        });
      } catch {
        // Fallback directly to Firestore when Express backend is not deployed (e.g. GitHub Pages)
        await setDoc(doc(db!, 'users', cred.user.uid), fallbackProfile, { merge: true });
      }

      void logToGoogleSheet('user_registration', {
        uid: cred.user.uid,
        fullName: fallbackProfile.fullName,
        email: fallbackProfile.email,
        mobileNumber: fallbackProfile.mobileNumber,
        role: fallbackProfile.role,
        specialization: fallbackProfile.specialization,
        loginMethod: 'email',
        accountStatus: fallbackProfile.accountStatus
      });

      // Require email verification before granting normal dashboard access
      await signOut(auth!);
      setFirebaseUser(null);
      setProfile(null);
      setRole(null);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Registration failed';
      throw new Error(mapFirebaseAuthError(msg));
    }
  };

  const loginWithGoogle = async (): Promise<PortalUserProfile> => {
    assertConfigured();
    if (!googleProvider) throw new Error('Google provider is unavailable.');
    try {
      const cred = await signInWithPopup(auth!, googleProvider);
      let prof: PortalUserProfile | null = null;
      try {
        const idToken = await cred.user.getIdToken(true);
        const data = await callBackendAuth<{ profile: PortalUserProfile }>('/auth/login-record', idToken, {
          loginMethod: 'google'
        });
        prof = data.profile;
      } catch (backendErr) {
        const msg = backendErr instanceof Error ? backendErr.message : '';
        if (msg.toLowerCase().includes('not registered') || msg.toLowerCase().includes('not authorized')) {
          await signOut(auth!);
          setFirebaseUser(null);
          setProfile(null);
          setRole(null);
          throw backendErr;
        }
        // Fallback directly to Firestore when Express backend is unreachable
        prof = await fetchAuthorizedUserDoc(cred.user);
        if (!prof) {
          await signOut(auth!);
          setFirebaseUser(null);
          setProfile(null);
          setRole(null);
          throw new Error('Your account is not registered. Please create an account first.');
        }
        await setDoc(
          doc(db!, 'users', cred.user.uid),
          { lastLogin: new Date().toISOString(), loginMethod: 'google' },
          { merge: true }
        );
      }

      void logToGoogleSheet('login_activity', {
        uid: cred.user.uid,
        fullName: prof.fullName,
        email: prof.email,
        role: prof.role,
        loginMethod: 'google',
        result: 'Success'
      });

      setFirebaseUser(cred.user);
      setProfile(prof);
      setRole(prof.role);
      return prof;
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Google sign-in failed';
      throw new Error(mapFirebaseAuthError(msg));
    }
  };

  const registerWithGoogle = async (input: RegisterGoogleInput): Promise<PortalUserProfile> => {
    assertConfigured();
    if (!googleProvider) throw new Error('Google provider is unavailable.');
    try {
      const cred = await signInWithPopup(auth!, googleProvider);
      const now = new Date().toISOString();
      const resolvedName = cred.user.displayName || cred.user.email?.split('@')[0] || 'CRK1 User';
      let prof: PortalUserProfile = {
        uid: cred.user.uid,
        fullName: resolvedName,
        email: cred.user.email || '',
        mobileNumber: input.mobileNumber.trim(),
        profilePhoto: cred.user.photoURL || '',
        createdAt: now,
        updatedAt: now,
        role: input.role,
        accountStatus: input.role === 'teacher' ? 'pending' : 'active',
        emailVerified: cred.user.emailVerified,
        loginMethod: 'google',
        specialization: input.specialization?.trim() || '',
        lastLoginAt: now
      };

      try {
        const idToken = await cred.user.getIdToken(true);
        const data = await callBackendAuth<{ profile: PortalUserProfile }>('/auth/register-profile', idToken, {
          fullName: resolvedName,
          mobileNumber: input.mobileNumber.trim(),
          role: input.role,
          specialization: input.specialization?.trim() || '',
          loginMethod: 'google'
        });
        await cred.user.getIdToken(true);
        prof = data.profile;
      } catch {
        // Fallback directly to Firestore when Express backend is unreachable (e.g. GitHub Pages)
        const existing = await fetchAuthorizedUserDoc(cred.user);
        if (existing) {
          prof = existing;
        } else {
          await setDoc(doc(db!, 'users', cred.user.uid), prof, { merge: true });
        }
      }

      void logToGoogleSheet('user_registration', {
        uid: cred.user.uid,
        fullName: prof.fullName,
        email: prof.email,
        mobileNumber: prof.mobileNumber,
        role: prof.role,
        specialization: prof.specialization,
        loginMethod: 'google',
        accountStatus: prof.accountStatus
      });

      setFirebaseUser(cred.user);
      setProfile(prof);
      setRole(prof.role);
      return prof;
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Google registration failed';
      throw new Error(mapFirebaseAuthError(msg));
    }
  };

  const sendResetEmail = async (email: string) => {
    assertConfigured();
    try {
      await sendPasswordResetEmail(auth!, email.trim());
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Could not send reset email';
      throw new Error(mapFirebaseAuthError(msg));
    }
  };

  const resendVerification = async () => {
    assertConfigured();
    if (!auth!.currentUser) throw new Error('No authenticated user.');
    await sendEmailVerification(auth!.currentUser);
  };

  const logout = async () => {
    if (auth?.currentUser) {
      try {
        const idToken = await auth.currentUser.getIdToken();
        await callBackendAuth('/auth/logout-record', idToken, {});
      } catch {
        // ignore logging failure on logout
      }
      await signOut(auth);
    }
    setFirebaseUser(null);
    setProfile(null);
    setRole(null);
  };

  const refreshProfile = async () => {
    if (auth?.currentUser) {
      await auth.currentUser.reload();
      await syncUser(auth.currentUser);
    }
  };

  const updateOwnProfile = async (updates: {
    fullName?: string;
    mobileNumber?: string;
    profilePhoto?: string;
    specialization?: string;
  }) => {
    assertConfigured();
    if (!auth!.currentUser) throw new Error('Not signed in.');
    const uid = auth!.currentUser.uid;
    const now = new Date().toISOString();
    const payload: Record<string, string> = { updatedAt: now };
    if (updates.fullName !== undefined) {
      payload.fullName = updates.fullName.trim();
      await updateProfile(auth!.currentUser, { displayName: updates.fullName.trim() });
    }
    if (updates.mobileNumber !== undefined) payload.mobileNumber = updates.mobileNumber.trim();
    if (updates.specialization !== undefined) payload.specialization = updates.specialization.trim();
    if (updates.profilePhoto !== undefined) {
      payload.profilePhoto = updates.profilePhoto.trim();
      await updateProfile(auth!.currentUser, { photoURL: updates.profilePhoto.trim() });
    }
    await setDoc(doc(db!, 'users', uid), payload, { merge: true });
    await refreshProfile();
  };

  const changeOwnPassword = async (newPassword: string) => {
    assertConfigured();
    if (!auth!.currentUser) throw new Error('Not signed in.');
    await updatePassword(auth!.currentUser, newPassword);
  };

  const getIdToken = async () => {
    if (!auth?.currentUser) throw new Error('Please sign in first.');
    return auth.currentUser.getIdToken();
  };

  return (
    <PortalAuthContext.Provider
      value={{
        firebaseUser,
        profile,
        role,
        isAdmin: role === 'admin',
        isTeacher: role === 'teacher',
        loading,
        isConfigured: isFirebaseConfigured,
        pendingCourseRedirect,
        setPendingCourseRedirect,
        loginWithEmail,
        registerWithEmail,
        loginWithGoogle,
        registerWithGoogle,
        sendResetEmail,
        resendVerification,
        logout,
        refreshProfile,
        updateOwnProfile,
        changeOwnPassword,
        getIdToken
      }}
    >
      {children}
    </PortalAuthContext.Provider>
  );
};
