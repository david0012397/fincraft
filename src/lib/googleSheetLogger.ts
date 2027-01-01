/**
 * Unified Google Sheets Webhook Logger for CRK1
 * Sends registrations, logins, Apply to Teach, Waitlist, Trainings, Placements, Partnerships,
 * and Diagnostic Leads to the configured Google Apps Script Web App (VITE_DIAGNOSTIC_SHEET_WEBHOOK_URL).
 */

export const SHEET_WEBHOOK_URL: string =
  import.meta.env.VITE_DIAGNOSTIC_SHEET_WEBHOOK_URL ||
  'https://script.google.com/macros/s/AKfycbwPFlMrhw6ygLfiAMT-5aiGQfz9JfVhZtrNdsBsBUoXWwjuNpS0TWXGpKflVQ62_G55HQ/exec';

export type SheetRecordType =
  | 'user_registration'
  | 'login_activity'
  | 'apply_to_teach'
  | 'expert_application'
  | 'waitlist'
  | 'training_inquiry'
  | 'placement_submission'
  | 'partnership_inquiry'
  | 'diagnostic_lead';

export async function logToGoogleSheet(
  recordType: SheetRecordType,
  payload: Record<string, unknown>
): Promise<boolean> {
  if (!SHEET_WEBHOOK_URL) return false;
  try {
    await fetch(SHEET_WEBHOOK_URL, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        recordType,
        submittedAt: new Date().toISOString(),
        ...payload,
      }),
    });
    return true;
  } catch {
    return false;
  }
}
