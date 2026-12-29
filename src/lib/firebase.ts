import { initializeApp, getApps, type FirebaseApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  type Auth
} from 'firebase/auth';
import { initializeFirestore, type Firestore } from 'firebase/firestore';
import { getStorage, type FirebaseStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY as string | undefined,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN as string | undefined,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID as string | undefined,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET as string | undefined,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID as string | undefined,
  appId: import.meta.env.VITE_FIREBASE_APP_ID as string | undefined
};

export const isFirebaseConfigured = Boolean(
  firebaseConfig.apiKey &&
    firebaseConfig.authDomain &&
    firebaseConfig.projectId &&
    firebaseConfig.appId &&
    firebaseConfig.apiKey !== 'your-firebase-api-key'
);

export const PORTAL_API_URL =
  (import.meta.env.VITE_PORTAL_API_URL as string | undefined) || 'http://localhost:4100/api';

let app: FirebaseApp | null = null;
let auth: Auth | null = null;
let db: Firestore | null = null;
let storage: FirebaseStorage | null = null;
let googleProvider: GoogleAuthProvider | null = null;

export const FIREBASE_DATABASE_ID =
  (import.meta.env.VITE_FIREBASE_DATABASE_ID as string | undefined) ||
  'ai-studio-afcd8ca6-f1a3-42a5-b46e-8edcb67a3561';

if (isFirebaseConfigured) {
  app = getApps().length ? getApps()[0] : initializeApp(firebaseConfig);
  auth = getAuth(app);
  db = initializeFirestore(
    app,
    { experimentalAutoDetectLongPolling: true },
    FIREBASE_DATABASE_ID
  );
  storage = getStorage(app);
  googleProvider = new GoogleAuthProvider();
  googleProvider.setCustomParameters({ prompt: 'select_account' });
}

export { app, auth, db, storage, googleProvider };

export function mapFirebaseAuthError(codeOrMsg: string): string {
  const code = codeOrMsg || '';
  if (code.includes('auth/user-not-found')) {
    return 'Account does not exist. Please sign up first.';
  }
  if (code.includes('auth/wrong-password')) {
    return 'Incorrect password.';
  }
  if (code.includes('auth/invalid-credential')) {
    return 'Incorrect password or unregistered email. Please check your credentials or sign up first.';
  }
  if (code.includes('auth/email-already-in-use')) {
    return 'An account with this email already exists. Please sign in instead.';
  }
  if (code.includes('auth/weak-password')) {
    return 'Password should be at least 6 characters long.';
  }
  if (code.includes('auth/invalid-email')) {
    return 'Please enter a valid email address.';
  }
  if (code.includes('auth/popup-blocked')) {
    return 'Google sign-in popup was blocked by your browser. Please allow popups and try again.';
  }
  if (code.includes('auth/popup-closed-by-user')) {
    return 'Google sign-in popup was closed before completing authentication.';
  }
  if (code.includes('auth/too-many-requests')) {
    return 'Too many attempts. Please wait a few minutes and try again.';
  }
  if (code.includes('auth/operation-not-allowed')) {
    return 'Email/Password or Google sign-in is not enabled in Firebase Console. Please enable both under Authentication -> Sign-in method.';
  }
  if (code.includes('auth/unauthorized-domain')) {
    return 'This domain is not authorized in Firebase Console. Add crk1.com under Authentication -> Settings -> Authorized domains.';
  }
  if (code.includes('auth/user-disabled')) {
    return 'Your account is not authorized. Please contact support.';
  }
  return codeOrMsg || 'Authentication failed. Please try again.';
}
