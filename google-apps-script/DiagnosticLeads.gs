/**
 * CRK1 Unified Google Sheets Logger — Google Apps Script Web App
 *
 * Setup:
 * 1. Open your Google Sheet -> Extensions -> Apps Script.
 * 2. Paste this script and save.
 * 3. Deploy -> New deployment -> Web app (Execute as: Me, Who has access: Anyone).
 * 4. Copy the Web App URL into .env as VITE_DIAGNOSTIC_SHEET_WEBHOOK_URL.
 */
function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var data = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    var recordType = data.recordType || 'diagnostic_lead';

    if (recordType === 'user_registration') {
      var userSheet = getOrCreateSheet(ss, 'All Users', [
        'Registration Date', 'Firebase UID', 'Full Name', 'Email', 'Mobile Number',
        'Role', 'Specialization', 'Login Method', 'Account Status'
      ]);
      userSheet.appendRow([
        data.submittedAt || new Date().toISOString(),
        data.uid || '',
        data.fullName || '',
        data.email || '',
        data.mobileNumber || '',
        data.role || 'student',
        data.specialization || '',
        data.loginMethod || 'google',
        data.accountStatus || 'active'
      ]);
    } else if (recordType === 'login_activity') {
      var loginSheet = getOrCreateSheet(ss, 'Login Activity', [
        'Timestamp', 'Firebase UID', 'Full Name', 'Email', 'Role', 'Login Method', 'Result'
      ]);
      loginSheet.appendRow([
        data.submittedAt || new Date().toISOString(),
        data.uid || '',
        data.fullName || '',
        data.email || '',
        data.role || '',
        data.loginMethod || 'google',
        data.result || 'Success'
      ]);
    } else if (recordType === 'apply_to_teach' || recordType === 'expert_application') {
      var teachSheet = getOrCreateSheet(ss, 'Apply To Teach', [
        'Submitted At', 'Reference', 'Faculty ID', 'Faculty Role / Specialisation', 'Core Topic Ownership',
        'Full Name', 'Phone', 'Email', 'City', 'Qualification', 'Subjects', 'Teaching Experience',
        'Available Hours', 'CV File Name'
      ]);
      teachSheet.appendRow([
        data.submittedAt || new Date().toISOString(),
        data.reference || '',
        data.facultyRoleId || '',
        data.facultyRoleName || '',
        data.coreTopicOwnership || '',
        data.fullName || data.name || '',
        data.phone || '',
        data.email || '',
        data.city || '',
        data.qualification || '',
        data.subjects || '',
        data.teachingExperience || '',
        data.availableHours || '',
        data.cvFileName || ''
      ]);
    } else if (
      recordType === 'waitlist' ||
      recordType === 'training_inquiry' ||
      recordType === 'placement_submission' ||
      recordType === 'partnership_inquiry'
    ) {
      var appSheet = getOrCreateSheet(ss, 'Applications', [
        'Submitted At', 'Type', 'Reference', 'Name', 'Email', 'Phone / WhatsApp', 'Course / Track', 'Details'
      ]);
      appSheet.appendRow([
        data.submittedAt || new Date().toISOString(),
        recordType,
        data.reference || '',
        data.name || data.fullName || '',
        data.email || '',
        data.phone || data.whatsapp || '',
        data.course || data.track || '',
        JSON.stringify(data)
      ]);
    } else {
      var diagSheet = getOrCreateSheet(ss, 'Diagnostic Leads', [
        'Lead ID', 'Student Name', 'Mobile Number', 'Level', 'Chapter',
        'Score', 'Weak Areas', 'Date', 'Follow-up Status'
      ]);
      diagSheet.appendRow([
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
    }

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

function getOrCreateSheet(ss, name, headers) {
  var sheet = ss.getSheetByName(name);
  if (!sheet) {
    sheet = ss.insertSheet(name);
  }
  if (sheet.getLastRow() === 0 && headers && headers.length > 0) {
    sheet.appendRow(headers);
    sheet.getRange(1, 1, 1, headers.length).setFontWeight('bold');
  }
  return sheet;
}
