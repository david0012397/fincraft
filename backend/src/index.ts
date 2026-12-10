import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import {
  getAdminAuth,
  getAdminDb,
  initFirebaseAdmin,
  requireAdmin,
  requireAuth,
  type AuthedRequest
} from './firebaseAdmin.js';
import { modularPendingProvider } from './paymentProvider.js';
import { postToGoogleSheet } from './googleSheetsLogger.js';

const app = express();
const PORT = Number(process.env.PORT || 4100);
const origins = (process.env.CORS_ORIGIN || 'http://localhost:5173')
  .split(',')
  .map((s) => s.trim())
  .filter(Boolean);

app.use(cors({ origin: origins, credentials: true }));
app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    service: 'crk1-portal-backend',
    firebaseAdminConfigured: initFirebaseAdmin(),
    paymentProvider: modularPendingProvider.name,
    paymentProviderConfigured: modularPendingProvider.isConfigured
  });
});

// --- Trusted Auth Provisioning & Google Sheets Activity Logging ---
app.post('/api/auth/register-profile', requireAuth, async (req: AuthedRequest, res) => {
  try {
    const uid = req.user!.uid;
    const email = req.user!.email || '';
    const fullName = String(req.body?.fullName || req.user!.name || '').trim();
    const mobileNumber = String(req.body?.mobileNumber || '').trim();
    const requestedRole = String(req.body?.role || 'student');
    const specialization = String(req.body?.specialization || '').trim();
    const loginMethod = req.body?.loginMethod === 'google' ? 'google' : 'email';

    if (requestedRole !== 'student' && requestedRole !== 'teacher') {
      res.status(400).json({ error: 'Invalid role. Only student or teacher registration is permitted.' });
      return;
    }
    if (!fullName || !mobileNumber) {
      res.status(400).json({ error: 'Full Name and Mobile Number are required.' });
      return;
    }
    if (requestedRole === 'teacher' && !specialization) {
      res.status(400).json({ error: 'Subject/Specialization is required for teacher registration.' });
      return;
    }

    const db = getAdminDb();
    const userRef = db.collection('users').doc(uid);
    const existing = await userRef.get();
    if (existing.exists) {
      res.status(409).json({ error: 'Account is already registered. Please sign in instead.' });
      return;
    }

    await getAdminAuth().setCustomUserClaims(uid, { role: requestedRole });

    const now = new Date().toISOString();
    const accountStatus = requestedRole === 'teacher' ? 'pending' : 'active';
    const profile = {
      uid,
      fullName,
      email,
      mobileNumber,
      profilePhoto: req.user!.picture || '',
      createdAt: now,
      updatedAt: now,
      lastLoginAt: now,
      role: requestedRole,
      accountStatus,
      specialization: requestedRole === 'teacher' ? specialization : '',
      loginMethod,
      emailVerified: Boolean(req.user!.email_verified)
    };

    await userRef.set(profile);

    await Promise.all([
      postToGoogleSheet({
        type: 'registration',
        registrationDate: now,
        uid,
        fullName,
        email,
        mobileNumber,
        role: requestedRole,
        loginMethod,
        accountStatus,
        emailVerificationStatus: req.user!.email_verified ? 'Verified' : 'Pending',
        specialization
      }),
      postToGoogleSheet({
        type: 'login_activity',
        timestamp: now,
        uid,
        fullName,
        email,
        role: requestedRole,
        loginMethod,
        activity: 'Registration',
        result: 'SUCCESS'
      })
    ]);

    res.status(201).json({ profile });
  } catch (err) {
    res.status(500).json({ error: err instanceof Error ? err.message : 'Profile provisioning failed.' });
  }
});

app.post('/api/auth/login-record', requireAuth, async (req: AuthedRequest, res) => {
  try {
    const uid = req.user!.uid;
    const email = req.user!.email || '';
    const loginMethod = req.body?.loginMethod === 'google' ? 'google' : 'email';
    const now = new Date().toISOString();

    const db = getAdminDb();
    const userRef = db.collection('users').doc(uid);
    const snap = await userRef.get();

    if (!snap.exists) {
      await postToGoogleSheet({
        type: 'login_activity',
        timestamp: now,
        uid,
        fullName: req.user!.name || '',
        email,
        role: 'unregistered',
        loginMethod,
        activity: 'Login Attempt (Unregistered)',
        result: 'DENIED'
      });
      res.status(403).json({
        code: 'NOT_REGISTERED',
        error: 'Your account is not registered. Please create an account first.'
      });
      return;
    }

    const profile = snap.data()!;
    if (profile.accountStatus === 'disabled' || profile.accountStatus === 'rejected') {
      await postToGoogleSheet({
        type: 'login_activity',
        timestamp: now,
        uid,
        fullName: String(profile.fullName || ''),
        email,
        role: String(profile.role || ''),
        loginMethod,
        activity: `Login Blocked (${profile.accountStatus})`,
        result: 'DENIED'
      });
      res.status(403).json({
        code: 'NOT_AUTHORIZED',
        error: 'Your account is not authorized.'
      });
      return;
    }

    if (loginMethod === 'email' && !req.user!.email_verified) {
      await postToGoogleSheet({
        type: 'login_activity',
        timestamp: now,
        uid,
        fullName: String(profile.fullName || ''),
        email,
        role: String(profile.role || ''),
        loginMethod,
        activity: 'Login Blocked (Unverified Email)',
        result: 'DENIED'
      });
      res.status(403).json({
        code: 'EMAIL_NOT_VERIFIED',
        error: 'Please verify your email.'
      });
      return;
    }

    await userRef.update({
      lastLoginAt: now,
      emailVerified: Boolean(req.user!.email_verified),
      updatedAt: now
    });

    await Promise.all([
      postToGoogleSheet({
        type: 'user_update',
        registrationDate: String(profile.createdAt || now),
        uid,
        fullName: String(profile.fullName || ''),
        email,
        mobileNumber: String(profile.mobileNumber || ''),
        role: String(profile.role || ''),
        loginMethod,
        accountStatus: String(profile.accountStatus || 'active'),
        emailVerificationStatus: req.user!.email_verified ? 'Verified' : 'Pending',
        specialization: String(profile.specialization || '')
      }),
      postToGoogleSheet({
        type: 'login_activity',
        timestamp: now,
        uid,
        fullName: String(profile.fullName || ''),
        email,
        role: String(profile.role || ''),
        loginMethod,
        activity: 'Login',
        result: 'SUCCESS'
      })
    ]);

    res.json({
      profile: {
        ...profile,
        lastLoginAt: now,
        emailVerified: Boolean(req.user!.email_verified)
      }
    });
  } catch (err) {
    res.status(500).json({ error: err instanceof Error ? err.message : 'Login verification failed.' });
  }
});

app.post('/api/auth/failed-login', async (req, res) => {
  const email = typeof req.body?.email === 'string' ? req.body.email.trim().slice(0, 120) : '';
  const loginMethod = req.body?.loginMethod === 'google' ? 'google' : 'email';
  const reason = typeof req.body?.reason === 'string' ? req.body.reason.slice(0, 80) : 'Invalid credentials';

  await postToGoogleSheet({
    type: 'login_activity',
    timestamp: new Date().toISOString(),
    uid: 'N/A',
    fullName: '',
    email,
    role: 'unknown',
    loginMethod,
    activity: `Failed Login (${reason})`,
    result: 'FAILED'
  });

  res.json({ ok: true });
});

app.post('/api/auth/logout-record', requireAuth, async (req: AuthedRequest, res) => {
  const uid = req.user!.uid;
  const email = req.user!.email || '';
  await postToGoogleSheet({
    type: 'login_activity',
    timestamp: new Date().toISOString(),
    uid,
    fullName: req.user!.name || '',
    email,
    role: String(req.user!.role || 'student'),
    loginMethod: 'session',
    activity: 'Logout',
    result: 'SUCCESS'
  });
  res.json({ ok: true });
});

app.post('/api/admin/teachers/:uid/approval', requireAuth, requireAdmin, async (req, res) => {
  try {
    const uid = String(req.params.uid);
    const status = req.body?.status === 'approved' ? 'approved' : 'rejected';
    const now = new Date().toISOString();
    const db = getAdminDb();
    const userRef = db.collection('users').doc(uid);
    const snap = await userRef.get();
    if (!snap.exists) {
      res.status(404).json({ error: 'Teacher account not found.' });
      return;
    }
    const profile = snap.data()!;
    await userRef.update({ accountStatus: status, updatedAt: now });

    const notifId = `NTF-${Date.now()}`;
    await db.collection('notifications').doc(notifId).set({
      notificationId: notifId,
      studentUid: uid,
      title: status === 'approved' ? 'Teacher Account Approved' : 'Teacher Application Update',
      message:
        status === 'approved'
          ? 'Your teacher account has been approved by an administrator.'
          : 'Your teacher account was not approved. Please contact support.',
      category: 'account',
      read: false,
      createdAt: now
    });

    await postToGoogleSheet({
      type: 'user_update',
      registrationDate: String(profile.createdAt || now),
      uid,
      fullName: String(profile.fullName || ''),
      email: String(profile.email || ''),
      mobileNumber: String(profile.mobileNumber || ''),
      role: 'teacher',
      loginMethod: String(profile.loginMethod || 'email'),
      accountStatus: status,
      emailVerificationStatus: profile.emailVerified ? 'Verified' : 'Pending',
      specialization: String(profile.specialization || '')
    });

    res.json({ ok: true, uid, accountStatus: status });
  } catch (err) {
    res.status(500).json({ error: err instanceof Error ? err.message : 'Failed to update teacher approval.' });
  }
});

// --- Student Order Creation (server-authoritative pricing) ---
app.post('/api/orders/create', requireAuth, async (req: AuthedRequest, res) => {
  try {
    const uid = req.user!.uid;
    const courseId = String(req.body?.courseId || '').trim();
    if (!courseId) {
      res.status(400).json({ error: 'courseId is required.' });
      return;
    }

    const db = getAdminDb();
    const courseSnap = await db.collection('courses').doc(courseId).get();
    if (!courseSnap.exists || courseSnap.data()?.published !== true) {
      res.status(404).json({ error: 'Published course not found.' });
      return;
    }

    const existingEnroll = await db.collection('enrollments').doc(`${uid}_${courseId}`).get();
    if (existingEnroll.exists && existingEnroll.data()?.status === 'active') {
      res.status(409).json({ error: 'You are already actively enrolled in this course.' });
      return;
    }

    const course = courseSnap.data()!;
    const amount =
      typeof course.discountPrice === 'number' && course.discountPrice > 0
        ? course.discountPrice
        : Number(course.price || 0);
    const currency = String(course.currency || 'INR');
    const orderId = `ORD-${Date.now()}-${Math.floor(1000 + Math.random() * 9000)}`;

    const gatewayRes = await modularPendingProvider.createGatewayOrder({
      orderId,
      amount,
      currency,
      studentUid: uid,
      courseId
    });

    const now = new Date().toISOString();
    await db.collection('orders').doc(orderId).set({
      orderId,
      studentUid: uid,
      studentEmail: req.user!.email || '',
      studentName: req.user!.name || '',
      courseId,
      courseTitle: String(course.title || ''),
      amount,
      currency,
      paymentStatus: 'pending',
      paymentProvider: modularPendingProvider.name,
      paymentReference: gatewayRes.gatewayOrderId,
      createdAt: now,
      updatedAt: now
    });

    res.status(201).json({
      orderId,
      amount,
      currency,
      paymentStatus: 'pending',
      providerConfigured: gatewayRes.configured,
      message: gatewayRes.note
    });
  } catch (err) {
    res.status(500).json({ error: err instanceof Error ? err.message : 'Order creation failed.' });
  }
});

// --- Server-side Payment Verification (never trust frontend claims) ---
app.post('/api/orders/verify', requireAuth, async (req: AuthedRequest, res) => {
  try {
    const uid = req.user!.uid;
    const orderId = String(req.body?.orderId || '').trim();
    const paymentReference = String(req.body?.paymentReference || '').trim();
    const signature = typeof req.body?.signature === 'string' ? req.body.signature : undefined;

    if (!orderId || !paymentReference) {
      res.status(400).json({ error: 'orderId and paymentReference are required.' });
      return;
    }

    const db = getAdminDb();
    const orderRef = db.collection('orders').doc(orderId);
    const orderSnap = await orderRef.get();
    if (!orderSnap.exists || orderSnap.data()?.studentUid !== uid) {
      res.status(404).json({ error: 'Order not found for this student.' });
      return;
    }

    const verification = await modularPendingProvider.verifyPayment({
      orderId,
      paymentReference,
      signature
    });

    if (!verification.verified) {
      res.status(501).json({
        verified: false,
        error: verification.reason
      });
      return;
    }

    const order = orderSnap.data()!;
    const now = new Date().toISOString();
    const batch = db.batch();

    batch.update(orderRef, {
      paymentStatus: 'paid',
      paymentReference,
      updatedAt: now
    });

    const enrollmentId = `${uid}_${order.courseId}`;
    batch.set(db.collection('enrollments').doc(enrollmentId), {
      enrollmentId,
      studentUid: uid,
      courseId: order.courseId,
      purchaseId: orderId,
      enrolledAt: now,
      status: 'active',
      progress: 0,
      grantedBy: 'payment'
    });

    const notifId = `NTF-${Date.now()}`;
    batch.set(db.collection('notifications').doc(notifId), {
      notificationId: notifId,
      studentUid: uid,
      title: 'Course Purchase Confirmed',
      message: `Your enrollment in ${order.courseTitle} is now active.`,
      category: 'purchase',
      read: false,
      createdAt: now
    });

    await batch.commit();
    res.json({ verified: true, enrollmentId });
  } catch (err) {
    res.status(500).json({ error: err instanceof Error ? err.message : 'Verification failed.' });
  }
});

// --- Admin Routes (Protected by verified Firebase Custom Claim role === 'admin') ---
app.get('/api/admin/overview', requireAuth, requireAdmin, async (_req, res) => {
  try {
    const db = getAdminDb();
    const [usersSnap, coursesSnap, enrollSnap, ordersSnap] = await Promise.all([
      db.collection('users').get(),
      db.collection('courses').get(),
      db.collection('enrollments').get(),
      db.collection('orders').get()
    ]);

    let verifiedRevenue = 0;
    ordersSnap.forEach((doc) => {
      const d = doc.data();
      if (d.paymentStatus === 'paid') verifiedRevenue += Number(d.amount || 0);
    });

    res.json({
      totalStudents: usersSnap.size,
      totalCourses: coursesSnap.size,
      totalEnrollments: enrollSnap.size,
      totalOrders: ordersSnap.size,
      totalRevenue: verifiedRevenue
    });
  } catch (err) {
    res.status(500).json({ error: err instanceof Error ? err.message : 'Failed to load overview.' });
  }
});

app.get('/api/admin/students', requireAuth, requireAdmin, async (_req, res) => {
  try {
    const db = getAdminDb();
    const snap = await db.collection('users').orderBy('createdAt', 'desc').get();
    res.json({ students: snap.docs.map((d) => d.data()) });
  } catch (err) {
    res.status(500).json({ error: err instanceof Error ? err.message : 'Failed to load students.' });
  }
});

app.post('/api/admin/students/:uid/disable', requireAuth, requireAdmin, async (req, res) => {
  try {
    const uid = String(req.params.uid);
    const disabled = Boolean(req.body?.disabled);
    await getAdminAuth().updateUser(uid, { disabled });
    await getAdminDb().collection('users').doc(uid).update({
      disabled,
      updatedAt: new Date().toISOString()
    });
    res.json({ ok: true, uid, disabled });
  } catch (err) {
    res.status(500).json({ error: err instanceof Error ? err.message : 'Failed to update account status.' });
  }
});

app.post('/api/admin/enrollments/manual', requireAuth, requireAdmin, async (req, res) => {
  try {
    const studentUid = String(req.body?.studentUid || '').trim();
    const courseId = String(req.body?.courseId || '').trim();
    if (!studentUid || !courseId) {
      res.status(400).json({ error: 'studentUid and courseId are required.' });
      return;
    }

    const db = getAdminDb();
    const courseSnap = await db.collection('courses').doc(courseId).get();
    const courseTitle = courseSnap.exists ? String(courseSnap.data()?.title || courseId) : courseId;
    const now = new Date().toISOString();
    const enrollmentId = `${studentUid}_${courseId}`;

    await db.collection('enrollments').doc(enrollmentId).set({
      enrollmentId,
      studentUid,
      courseId,
      purchaseId: `ADMIN-${Date.now()}`,
      enrolledAt: now,
      status: 'active',
      progress: 0,
      grantedBy: 'admin'
    });

    const notifId = `NTF-${Date.now()}`;
    await db.collection('notifications').doc(notifId).set({
      notificationId: notifId,
      studentUid,
      title: 'Course Access Granted',
      message: `An administrator enrolled you in ${courseTitle}.`,
      category: 'enrollment',
      read: false,
      createdAt: now
    });

    res.status(201).json({ ok: true, enrollmentId });
  } catch (err) {
    res.status(500).json({ error: err instanceof Error ? err.message : 'Manual enrollment failed.' });
  }
});

app.patch('/api/admin/enrollments/:enrollmentId/status', requireAuth, requireAdmin, async (req, res) => {
  try {
    const status = String(req.body?.status || '');
    if (!['active', 'revoked', 'refunded'].includes(status)) {
      res.status(400).json({ error: 'Invalid status. Must be active, revoked, or refunded.' });
      return;
    }
    await getAdminDb().collection('enrollments').doc(String(req.params.enrollmentId)).update({
      status,
      updatedAt: new Date().toISOString()
    });
    res.json({ ok: true, status });
  } catch (err) {
    res.status(500).json({ error: err instanceof Error ? err.message : 'Failed to update enrollment.' });
  }
});

app.post('/api/admin/orders/:orderId/refund', requireAuth, requireAdmin, async (req, res) => {
  try {
    const db = getAdminDb();
    const orderRef = db.collection('orders').doc(String(req.params.orderId));
    const snap = await orderRef.get();
    if (!snap.exists) {
      res.status(404).json({ error: 'Order not found.' });
      return;
    }
    const order = snap.data()!;
    const refundRes = await modularPendingProvider.refundPayment(
      String(order.paymentReference || ''),
      Number(order.amount || 0)
    );
    if (!refundRes.refunded) {
      res.status(501).json({ error: refundRes.reason });
      return;
    }
    const now = new Date().toISOString();
    await orderRef.update({ paymentStatus: 'refunded', updatedAt: now });
    await db.collection('enrollments').doc(`${order.studentUid}_${order.courseId}`).update({
      status: 'refunded',
      updatedAt: now
    });
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: err instanceof Error ? err.message : 'Refund failed.' });
  }
});

app.post('/api/admin/announcements', requireAuth, requireAdmin, async (req: AuthedRequest, res) => {
  try {
    const title = String(req.body?.title || '').trim();
    const message = String(req.body?.message || '').trim();
    const courseId = typeof req.body?.courseId === 'string' ? req.body.courseId.trim() : '';
    if (!title || !message) {
      res.status(400).json({ error: 'title and message are required.' });
      return;
    }
    const db = getAdminDb();
    const now = new Date().toISOString();
    const annId = `ANN-${Date.now()}`;
    await db.collection('announcements').doc(annId).set({
      announcementId: annId,
      title,
      message,
      courseId: courseId || null,
      createdAt: now,
      createdBy: req.user!.email || req.user!.uid
    });
    const notifId = `NTF-${Date.now()}`;
    await db.collection('notifications').doc(notifId).set({
      notificationId: notifId,
      studentUid: 'ALL',
      title,
      message,
      category: 'announcement',
      read: false,
      createdAt: now
    });
    res.status(201).json({ ok: true, announcementId: annId });
  } catch (err) {
    res.status(500).json({ error: err instanceof Error ? err.message : 'Failed to publish announcement.' });
  }
});

app.listen(PORT, () => {
  console.log(`[CRK1 Portal Backend] Listening on http://localhost:${PORT}`);
});
