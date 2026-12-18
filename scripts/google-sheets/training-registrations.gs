/**
 * Receives training registrations from the website (submitTrainingRegistration
 * in src/platform/forms/actions.ts) and appends one row per registration.
 *
 * Setup:
 * 1. Create a Google Sheet, then Extensions → Apps Script. Paste this file.
 * 2. Project Settings → Script properties: add SECRET with a long random value.
 * 3. Deploy → New deployment → Web app. Execute as: Me. Who has access: Anyone.
 * 4. Set the website env vars:
 *      TRAINING_SHEET_WEBHOOK_URL = the web app URL (ends in /exec)
 *      TRAINING_SHEET_SECRET      = the same value as SECRET
 * After editing this script, deploy a new version of the same deployment so the URL stays the same.
 */

var HEADERS = [
  "Reference", "Submitted at", "Training", "Full name", "Phone", "Email", "Town",
  "Organisation", "Profile", "Products", "Heard about", "Source page", "Campaign",
];

function doPost(e) {
  var data;
  try {
    data = JSON.parse(e.postData.contents);
  } catch (err) {
    return json({ ok: false, error: "bad-request" });
  }
  var secret = PropertiesService.getScriptProperties().getProperty("SECRET");
  if (!secret || data.secret !== secret) return json({ ok: false, error: "unauthorised" });

  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    if (sheet.getLastRow() === 0) sheet.appendRow(HEADERS);
    var reference = "QC-" + ("000" + sheet.getLastRow()).slice(-4);
    sheet.appendRow([
      reference, data.submittedAt, data.training, data.fullName, data.phone, data.email, data.town,
      data.organisation, data.profile, data.products, data.heardAbout, data.sourcePage, data.campaign,
    ].map(plain));
    return json({ ok: true, reference: reference });
  } finally {
    lock.releaseLock();
  }
}

// A leading = + - @ would make Sheets treat a value as a formula.
function plain(value) {
  var s = value == null ? "" : String(value);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function json(body) {
  return ContentService.createTextOutput(JSON.stringify(body)).setMimeType(ContentService.MimeType.JSON);
}
