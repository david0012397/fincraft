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
  mapFirebaseAuthError
} from '../lib/firebase';
import type { PortalUserProfile } from '../types/portal';

interface RegisterInput {
  fullName: string;
  email: string;
  mobileNumber: string;
  password: string;
}

interface PortalAuthContextValue {
  firebaseUser: User | null;
  profile: PortalUserProfile | null;
  isAdmin: boolean;
  loading: boolean;
  isConfigured: boolean;
  pendingCourseRedirect: string | null;
  setPendingCourseRedirect: (courseId: string | null) => void;
  loginWithEmail: (email: string, password: string, remember: boolean) => Promise<void>;
  registerWithEmail: (input: RegisterInput) => Promise<void>;
  loginWithGoogle: () => Promise<void>;
  sendResetEmail: (email: string) => Promise<void>;
  resendVerification: () => Promise<void>;
  logout: () => Promise<void>;
  refreshProfile: () => Promise<void>;
  updateOwnProfile: (updates: { fullName?: string; mobileNumber?: string; profilePhoto?: string }) => Promise<void>;
  changeOwnPassword: (newPassword: string) => Promise<void>;
  getIdToken: () => Promise<string>;
}

const PortalAuthContext = createContext<PortalAuthContextValue | null>(null);

export function usePortalAuth(): PortalAuthContextValue {
  const ctx = useContext(PortalAuthContext);
  if (!ctx) throw new Error('usePortalAuth must be used inside PortalAuthProvider');
  return ctx;
}

async function ensureUserDoc(u: User, extra?: { fullName?: string; mobileNumber?: string }): Promise<PortalUserProfile> {
  if (!db) {
    return {
      uid: u.uid,
      fullName: extra?.fullName || u.displayName || 'CRK1 Student',
      email: u.email || '',
      mobileNumber: extra?.mobileNumber || '',
      profilePhoto: u.photoURL || '',
      createdAt: new Date().toISOString(),
      role: 'student',
      emailVerified: u.emailVerified
    };
  }
  const ref = doc(db, 'users', u.uid);
  const snap = await getDoc(ref);
  if (snap.exists()) {
    const data = snap.data() as PortalUserProfile;
    return { ...data, emailVerified: u.emailVerified };
  }
  const now = new Date().toISOString();
  const profile: PortalUserProfile = {
    uid: u.uid,
    fullName: extra?.fullName || u.displayName || 'CRK1 Student',
    email: u.email || '',
    mobileNumber: extra?.mobileNumber || '',
    profilePhoto: u.photoURL || '',
    createdAt: now,
    updatedAt: now,
    role: 'student',
    emailVerified: u.emailVerified
  };
  await setDoc(ref, profile);
  return profile;
}

export const PortalAuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [firebaseUser, setFirebaseUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<PortalUserProfile | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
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
    setFirebaseUser(u);
    if (!u) {
      setProfile(null);
      setIsAdmin(false);
      setLoading(false);
      return;
    }
    try {
      const tokenRes = await u.getIdTokenResult();
      setIsAdmin(tokenRes.claims.role === 'admin');
      const prof = await ensureUserDoc(u);
      setProfile(prof);
    } catch {
      setProfile(null);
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
        'Firebase is not configured yet. Add your VITE_FIREBASE_* keys to .env (see .env.example).'
      );
    }
  };

  const loginWithEmail = async (email: string, password: string, remember: boolean) => {
    assertConfigured();
    try {
      await setPersistence(auth!, remember ? browserLocalPersistence : browserSessionPersistence);
      const cred = await signInWithEmailAndPassword(auth!, email.trim(), password);
      await syncUser(cred.user);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Login failed';
      throw new Error(mapFirebaseAuthError(msg));
    }
  };

  const registerWithEmail = async (input: RegisterInput) => {
    assertConfigured();
    try {
      const cred = await createUserWithEmailAndPassword(auth!, input.email.trim(), input.password);
      await updateProfile(cred.user, { displayName: input.fullName.trim() });
      await sendEmailVerification(cred.user);
      const prof = await ensureUserDoc(cred.user, {
        fullName: input.fullName.trim(),
        mobileNumber: input.mobileNumber.trim()
      });
      setProfile(prof);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Registration failed';
      throw new Error(mapFirebaseAuthError(msg));
    }
  };

  const loginWithGoogle = async () => {
    assertConfigured();
    if (!googleProvider) throw new Error('Google provider is unavailable.');
    try {
      const cred = await signInWithPopup(auth!, googleProvider);
      await syncUser(cred.user);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Google sign-in failed';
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
    if (auth) await signOut(auth);
    setFirebaseUser(null);
    setProfile(null);
    setIsAdmin(false);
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
        isAdmin,
        loading,
        isConfigured: isFirebaseConfigured,
        pendingCourseRedirect,
        setPendingCourseRedirect,
        loginWithEmail,
        registerWithEmail,
        loginWithGoogle,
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
