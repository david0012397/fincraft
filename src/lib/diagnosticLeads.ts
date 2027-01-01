import { DiagnosticLead } from '../types';

const STORAGE_KEY = 'crk1_diagnostic_leads';

/**
 * Optional Google Apps Script Web App URL configured via VITE_DIAGNOSTIC_SHEET_WEBHOOK_URL.
 * When set, every completed diagnostic lead is appended to the unified Google Sheet.
 */
export const DIAGNOSTIC_SHEET_WEBHOOK_URL: string =
  import.meta.env.VITE_DIAGNOSTIC_SHEET_WEBHOOK_URL ||
  'https://script.google.com/macros/s/AKfycbwPFlMrhw6ygLfiAMT-5aiGQfz9JfVhZtrNdsBsBUoXWwjuNpS0TWXGpKflVQ62_G55HQ/exec';

export function getDiagnosticLeads(): DiagnosticLead[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as DiagnosticLead[]) : [];
  } catch {
    return [];
  }
}

export async function saveDiagnosticLead(
  leadInput: Omit<DiagnosticLead, 'id' | 'date' | 'followUpStatus'>
): Promise<DiagnosticLead> {
  const lead: DiagnosticLead = {
    id: `DL-${Date.now().toString(36).toUpperCase()}`,
    ...leadInput,
    date: new Date().toISOString().split('T')[0],
    followUpStatus: 'Pending Follow-up',
  };

  try {
    const existing = getDiagnosticLeads();
    localStorage.setItem(STORAGE_KEY, JSON.stringify([lead, ...existing]));
  } catch {
    // ignore storage errors
  }

  if (DIAGNOSTIC_SHEET_WEBHOOK_URL) {
    try {
      await fetch(DIAGNOSTIC_SHEET_WEBHOOK_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(lead),
      });
    } catch {
      // fail-safe: localStorage lead is still preserved
    }
  }

  return lead;
}

export function updateDiagnosticLeadStatus(
  id: string,
  followUpStatus: DiagnosticLead['followUpStatus']
): DiagnosticLead[] {
  const updated = getDiagnosticLeads().map((lead) =>
    lead.id === id ? { ...lead, followUpStatus } : lead
  );
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch {
    // ignore storage errors
  }
  return updated;
}

export function exportDiagnosticLeadsCsv(): string {
  const leads = getDiagnosticLeads();
  const headers = [
    'Lead ID',
    'Student Name',
    'Mobile Number',
    'Level',
    'Chapter',
    'Score',
    'Weak Areas',
    'Date',
    'Follow-up Status',
  ];
  const escape = (v: string) => `"${String(v ?? '').replace(/"/g, '""')}"`;
  const rows = leads.map((l) =>
    [
      l.id,
      l.studentName,
      l.mobileNumber,
      l.level,
      l.chapter,
      l.score,
      l.weakAreas,
      l.date,
      l.followUpStatus,
    ]
      .map(escape)
      .join(',')
  );
  return [headers.join(','), ...rows].join('\n');
}
