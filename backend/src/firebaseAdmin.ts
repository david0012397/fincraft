import fs from 'node:fs';
import path from 'node:path';
import admin from 'firebase-admin';
import type { NextFunction, Request, Response } from 'express';

let initialized = false;

export function initFirebaseAdmin(): boolean {
  if (initialized || admin.apps.length > 0) {
    initialized = true;
    return true;
  }

  const saPath = process.env.FIREBASE_SERVICE_ACCOUNT_PATH;
  if (saPath && fs.existsSync(path.resolve(saPath))) {
    const sa = JSON.parse(fs.readFileSync(path.resolve(saPath), 'utf8'));
    admin.initializeApp({
      credential: admin.credential.cert(sa)
    });
    initialized = true;
    return true;
  }

  if (process.env.GOOGLE_APPLICATION_CREDENTIALS || process.env.FIREBASE_CONFIG) {
    admin.initializeApp();
    initialized = true;
    return true;
  }

  return false;
}

export function getAdminAuth() {
  if (!initFirebaseAdmin()) {
    throw new Error('Firebase Admin SDK is not configured. Provide FIREBASE_SERVICE_ACCOUNT_PATH.');
  }
  return admin.auth();
}

export function getAdminDb() {
  if (!initFirebaseAdmin()) {
    throw new Error('Firebase Admin SDK is not configured. Provide FIREBASE_SERVICE_ACCOUNT_PATH.');
  }
  return admin.firestore();
}

export interface AuthedRequest extends Request {
  user?: admin.auth.DecodedIdToken;
}

export async function requireAuth(req: AuthedRequest, res: Response, next: NextFunction) {
  try {
    const header = req.headers.authorization || '';
    const token = header.startsWith('Bearer ') ? header.slice(7) : '';
    if (!token) {
      res.status(401).json({ error: 'Missing Authorization Bearer token.' });
      return;
    }
    const decoded = await getAdminAuth().verifyIdToken(token, true);
    req.user = decoded;
    next();
  } catch (err) {
    res.status(401).json({
      error: err instanceof Error ? err.message : 'Invalid or expired authentication token.'
    });
  }
}

export function requireAdmin(req: AuthedRequest, res: Response, next: NextFunction) {
  if (!req.user || req.user.role !== 'admin') {
    res.status(403).json({ error: 'Forbidden: verified administrator role required.' });
    return;
  }
  next();
}
