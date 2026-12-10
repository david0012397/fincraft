import 'dotenv/config';
import { getAdminAuth, getAdminDb } from './firebaseAdmin.js';

async function main() {
  const email = process.argv[2];
  if (!email) {
    console.error('Usage: npm run set-admin -- <admin-email>');
    process.exit(1);
  }
  const auth = getAdminAuth();
  const db = getAdminDb();
  const user = await auth.getUserByEmail(email);
  await auth.setCustomUserClaims(user.uid, { role: 'admin' });
  await db.collection('users').doc(user.uid).set(
    {
      uid: user.uid,
      email: user.email || email,
      fullName: user.displayName || 'CRK1 Administrator',
      role: 'admin',
      updatedAt: new Date().toISOString()
    },
    { merge: true }
  );
  console.log(`Granted admin role custom claim to ${email} (uid=${user.uid})`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
