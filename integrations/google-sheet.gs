/**
 * Karunaada Cafe — enquiry → Google Sheet webhook.
 *
 * Setup (one time):
 * 1. Open the Google Sheet → Extensions → Apps Script, paste this file.
 * 2. Set SECRET below to a long random string; put the same value in
 *    GOOGLE_SHEET_WEBHOOK_SECRET.
 * 3. Deploy → New deployment → type "Web app"
 *      Execute as: Me    Who has access: Anyone
 * 4. Copy the web app URL into GOOGLE_SHEET_WEBHOOK_URL.
 * Re-deploy (Manage deployments → Edit → New version) after any change here.
 */
const SECRET = "change-me";
const SHEET_NAME = "Enquiries";
const COLUMNS = [
  ["submittedAt", "Submitted at"],
  ["name", "Name"],
  ["phone", "Phone"],
  ["email", "Email"],
  ["city", "Preferred city / area"],
  ["plan", "Format"],
  ["budget", "Budget"],
  ["property", "Property"],
  ["timeline", "Timeline"],
  ["message", "Message"],
];

function doPost(e) {
  const data = JSON.parse(e.postData.contents || "{}");
  if (data.secret !== SECRET) return json({ ok: false, error: "unauthorized" });

  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(COLUMNS.map((c) => c[1]));
    sheet.setFrozenRows(1);
  }
  sheet.appendRow(COLUMNS.map(([key]) => asText(data[key])));
  return json({ ok: true });
}

// Leading ' stores the value as plain text: keeps phone numbers intact and
// stops user input like "=IMPORTXML(...)" from running as a formula.
function asText(v) {
  return "'" + String(v == null ? "" : v);
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
