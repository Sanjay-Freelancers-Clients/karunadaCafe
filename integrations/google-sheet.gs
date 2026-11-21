/**
 * Karunaada Cafe: franchise enquiry → Google Sheet webhook.
 *
 * Setup (one time):
 * 1. Open the Google Sheet → Extensions → Apps Script, delete everything, paste this file.
 * 2. Set SECRET below to a long random string. Put the same value in the website's
 *    GOOGLE_SHEET_WEBHOOK_SECRET environment variable.
 * 3. Run `testEnquiry` once from the editor (Run button) and allow the permissions.
 *    A test row appears in the "Enquiries" tab. Delete that row afterwards.
 * 4. Deploy → New deployment → type "Web app"
 *      Execute as: Me      Who has access: Anyone
 * 5. Copy the web app URL into the website's GOOGLE_SHEET_WEBHOOK_URL environment variable.
 * Re-deploy (Deploy → Manage deployments → Edit → New version) after any change to this file.
 *
 * The "Enquiries" tab and its header row are created automatically. Columns A to N are filled
 * by the website. Columns O to Q are for your team and are never overwritten.
 */
const SECRET = "change-me";
const SHEET_NAME = "Enquiries";
const TIMEZONE = "Asia/Kolkata";

// [key sent by the website, column heading]
const COLUMNS = [
  ["submittedAt", "Submitted at"],
  ["name", "Name"],
  ["phone", "Phone"],
  ["email", "Email"],
  ["city", "Preferred city / area"],
  ["plan", "Plan"],
  ["budget", "Budget"],
  ["property", "Property"],
  ["timeline", "Timeline"],
  ["message", "Message"],
  ["page", "Page"],
  ["utmSource", "Ad source"],
  ["utmMedium", "Ad medium"],
  ["utmCampaign", "Ad campaign"],
];
// Filled in by your team. "New" is set automatically on every new enquiry.
const TEAM_COLUMNS = ["Status", "Assigned to", "Notes"];
const STATUSES = ["New", "Called", "Interested", "Meeting scheduled", "Not interested", "Converted"];

function doPost(e) {
  const data = JSON.parse((e && e.postData && e.postData.contents) || "{}");
  if (data.secret !== SECRET) return json({ ok: false, error: "unauthorized" });

  const lock = LockService.getScriptLock();
  lock.waitLock(10000); // two enquiries at the same moment must not write to the same row
  try {
    const sheet = getSheet();
    data.submittedAt = formatTime(data.submittedAt);
    sheet.appendRow(COLUMNS.map(([key]) => asText(data[key])).concat(["New", "", ""]));
    return json({ ok: true });
  } finally {
    lock.releaseLock();
  }
}

function getSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
  if (sheet.getLastRow() === 0) {
    const headings = COLUMNS.map((c) => c[1]).concat(TEAM_COLUMNS);
    sheet.appendRow(headings);
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, headings.length).setFontWeight("bold").setBackground("#5b2d14").setFontColor("#ffffff");
    // Status dropdown for every row below the header
    const statusCol = COLUMNS.length + 1;
    sheet
      .getRange(2, statusCol, sheet.getMaxRows() - 1, 1)
      .setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(STATUSES, true).setAllowInvalid(false).build());
    sheet.setColumnWidth(COLUMNS.length, 320); // Message
    sheet.setColumnWidth(COLUMNS.length + 3, 280); // Notes
  }
  return sheet;
}

// "2026-11-21T09:30:00.000Z" → "21 Nov 2026, 03:00 PM" in Indian time
function formatTime(iso) {
  const d = iso ? new Date(iso) : new Date();
  return Utilities.formatDate(isNaN(d) ? new Date() : d, TIMEZONE, "dd MMM yyyy, hh:mm a");
}

// Leading ' stores the value as plain text: keeps phone numbers intact and
// stops user input like "=IMPORTXML(...)" from running as a formula.
function asText(v) {
  return "'" + String(v == null ? "" : v);
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

/** Run this from the editor to check everything works. It adds one test row. */
function testEnquiry() {
  const result = doPost({
    postData: {
      contents: JSON.stringify({
        secret: SECRET,
        submittedAt: new Date().toISOString(),
        name: "Test Enquiry",
        phone: "9999999999",
        email: "test@example.com",
        city: "Tumakuru",
        plan: "Classic Plus Plan (₹3.6 Lakh)",
        budget: "₹2–4 Lakh",
        property: "Own property",
        timeline: "1–3 months",
        message: "Test row. Safe to delete.",
        page: "/franchise/tumakuru",
        utmSource: "google",
        utmMedium: "cpc",
        utmCampaign: "franchise-test",
      }),
    },
  });
  Logger.log(result.getContent());
}
