export interface SheetAllUsersPayload {
  type: 'registration' | 'user_update';
  registrationDate: string;
  uid: string;
  fullName: string;
  email: string;
  mobileNumber: string;
  role: string;
  loginMethod: string;
  accountStatus: string;
  emailVerificationStatus: string;
  specialization?: string;
}

export interface SheetLoginActivityPayload {
  type: 'login_activity';
  timestamp: string;
  uid: string;
  fullName: string;
  email: string;
  role: string;
  loginMethod: string;
  activity: string;
  result: 'SUCCESS' | 'FAILED' | 'DENIED';
}

export type SheetWebhookPayload = SheetAllUsersPayload | SheetLoginActivityPayload;

export async function postToGoogleSheet(payload: SheetWebhookPayload): Promise<{
  sent: boolean;
  reason?: string;
}> {
  const webhookUrl = process.env.GOOGLE_APPS_SCRIPT_URL;
  const secret = process.env.GOOGLE_APPS_SCRIPT_SECRET || '';

  if (!webhookUrl) {
    return { sent: false, reason: 'GOOGLE_APPS_SCRIPT_URL not configured' };
  }

  try {
    const res = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        secret,
        ...payload
      })
    });
    if (!res.ok) {
      return { sent: false, reason: `Apps Script HTTP ${res.status}` };
    }
    return { sent: true };
  } catch (err) {
    return {
      sent: false,
      reason: err instanceof Error ? err.message : 'Google Sheets webhook error'
    };
  }
}
