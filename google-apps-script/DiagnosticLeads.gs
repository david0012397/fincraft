/**
 * CRK1 Unified Diagnostic Leads Sheet — Google Apps Script Web App
 *
 * Setup:
 * 1. Create a Google Sheet and open Extensions -> Apps Script.
 * 2. Paste this script and save.
 * 3. Deploy -> New deployment -> Web app (Execute as: Me, Who has access: Anyone).
 * 4. Copy the Web App URL into .env as VITE_DIAGNOSTIC_SHEET_WEBHOOK_URL.
 */
function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheetByName('Diagnostic Leads') || ss.insertSheet('Diagnostic Leads');

    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        'Lead ID',
        'Student Name',
        'Mobile Number',
        'Level',
        'Chapter',
        'Score',
        'Weak Areas',
        'Date',
        'Follow-up Status'
      ]);
      sheet.getRange(1, 1, 1, 9).setFontWeight('bold');
    }

    var data = JSON.parse(e.postData.contents || '{}');
    sheet.appendRow([
      data.id || '',
      data.studentName || '',
      data.mobileNumber || '',
      data.level || '',
      data.chapter || '',
      data.score || '',
      data.weakAreas || '',
      data.date || new Date().toISOString().split('T')[0],
      data.followUpStatus || 'Pending Follow-up'
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}
