/**
 * Google Apps Script Web App for CRK1 Portal
 * Deploy as Web App -> Execute as: Me -> Who has access: Anyone (protected by shared secret).
 * Creates and maintains 4 tabs:
 *  1. ALL USERS
 *  2. LOGIN ACTIVITY
 *  3. TEACHERS
 *  4. STUDENTS
 */

const SHARED_SECRET = 'REPLACE_WITH_YOUR_GOOGLE_APPS_SCRIPT_SECRET';

function getOrCreateSheet(ss, name, headers) {
  let sheet = ss.getSheetByName(name);
  if (!sheet) {
    sheet = ss.insertSheet(name);
    sheet.appendRow(headers);
    sheet.getRange(1, 1, 1, headers.length).setFontWeight('bold');
  }
  return sheet;
}

function findRowByUid(sheet, uidColIndex, uid) {
  const data = sheet.getDataRange().getValues();
  for (let i = 1; i < data.length; i++) {
    if (String(data[i][uidColIndex]) === String(uid)) {
      return i + 1; // 1-based row index
    }
  }
  return -1;
}

function doPost(e) {
  try {
    const body = JSON.parse(e.postData.contents);
    if (!SHARED_SECRET || body.secret !== SHARED_SECRET) {
      return ContentService.createTextOutput(JSON.stringify({ ok: false, error: 'Unauthorized' }))
        .setMimeType(ContentService.MimeType.JSON);
    }

    const ss = SpreadsheetApp.getActiveSpreadsheet();

    const allUsersSheet = getOrCreateSheet(ss, 'ALL USERS', [
      'Registration Date',
      'Firebase UID',
      'Full Name',
      'Email',
      'Mobile Number',
      'Role',
      'Login Method',
      'Account Status',
      'Email Verification Status'
    ]);

    const loginActivitySheet = getOrCreateSheet(ss, 'LOGIN ACTIVITY', [
      'Timestamp',
      'Firebase UID',
      'Full Name',
      'Email',
      'Role',
      'Login Method',
      'Activity',
      'Result'
    ]);

    const teachersSheet = getOrCreateSheet(ss, 'TEACHERS', [
      'Teacher ID',
      'Full Name',
      'Email',
      'Mobile',
      'Subject/Specialization',
      'Registration Date',
      'Approval Status'
    ]);

    const studentsSheet = getOrCreateSheet(ss, 'STUDENTS', [
      'Student ID',
      'Full Name',
      'Email',
      'Mobile',
      'Registration Date',
      'Account Status'
    ]);

    if (body.type === 'registration' || body.type === 'user_update') {
      // Prevent duplicate rows by Firebase UID
      const existingAllRow = findRowByUid(allUsersSheet, 1, body.uid);
      const allRowValues = [
        body.registrationDate || '',
        body.uid || '',
        body.fullName || '',
        body.email || '',
        body.mobileNumber || '',
        body.role || '',
        body.loginMethod || '',
        body.accountStatus || '',
        body.emailVerificationStatus || ''
      ];

      if (existingAllRow > 0) {
        allUsersSheet.getRange(existingAllRow, 1, 1, allRowValues.length).setValues([allRowValues]);
      } else {
        allUsersSheet.appendRow(allRowValues);
      }

      if (body.role === 'teacher') {
        const existingTeacherRow = findRowByUid(teachersSheet, 0, body.uid);
        const tRow = [
          body.uid || '',
          body.fullName || '',
          body.email || '',
          body.mobileNumber || '',
          body.specialization || '',
          body.registrationDate || '',
          body.accountStatus || 'pending'
        ];
        if (existingTeacherRow > 0) {
          teachersSheet.getRange(existingTeacherRow, 1, 1, tRow.length).setValues([tRow]);
        } else {
          teachersSheet.appendRow(tRow);
        }
      } else if (body.role === 'student') {
        const existingStudentRow = findRowByUid(studentsSheet, 0, body.uid);
        const sRow = [
          body.uid || '',
          body.fullName || '',
          body.email || '',
          body.mobileNumber || '',
          body.registrationDate || '',
          body.accountStatus || 'active'
        ];
        if (existingStudentRow > 0) {
          studentsSheet.getRange(existingStudentRow, 1, 1, sRow.length).setValues([sRow]);
        } else {
          studentsSheet.appendRow(sRow);
        }
      }
    } else if (body.type === 'login_activity') {
      loginActivitySheet.appendRow([
        body.timestamp || new Date().toISOString(),
        body.uid || '',
        body.fullName || '',
        body.email || '',
        body.role || '',
        body.loginMethod || '',
        body.activity || '',
        body.result || ''
      ]);
    }

    return ContentService.createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
