/**
 * VITANLY enquiries: receives the "Get My Diet Plan" form from the website,
 * saves each enquiry as a row in this Google Sheet and emails it to the team.
 *
 * Set-up (once):
 *   1. Create a Google Sheet, then Extensions > Apps Script, paste this file.
 *   2. Run `setup` once and allow the permissions it asks for.
 *   3. Deploy > New deployment > Web app
 *      Execute as: Me   |   Who has access: Anyone
 *   4. Put the Web app URL (ends in /exec) into Vercel as VITE_GOOGLE_SHEET_URL.
 *
 * The website treats a reply containing "error" as a failed submission and
 * asks the visitor to try again, so never return "error" on success.
 */

const NOTIFY_EMAILS = ["info@vitanly.in"]; // who gets an email per enquiry
const SHEET_NAME = "Enquiries";

const FIELDS = [
  ["submittedAt", "Submitted at"],
  ["name", "Name"],
  ["mobile", "Mobile"],
  ["email", "Email"],
  ["age", "Age"],
  ["gender", "Gender"],
  ["city", "City"],
  ["goal", "Goal"],
  ["activity", "Activity level"],
  ["foodPreference", "Food preference"],
  ["height", "Height (cm)"],
  ["weight", "Weight (kg)"],
  ["source", "Source"],
];

function setup() {
  getSheet_();
  MailApp.getRemainingDailyQuota(); // asks for the "send email" permission now
}

function doGet() {
  return ContentService.createTextOutput("VITANLY enquiries API is working");
}

function doPost(e) {
  const p = (e && e.parameter) || {};
  if (!String(p.name || "").trim() || !String(p.mobile || "").trim()) {
    return reply_({ result: "error", message: "Name and mobile are required" });
  }

  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(15000);
    getSheet_().appendRow(FIELDS.map(([key]) => clean_(p[key])));
  } catch (err) {
    return reply_({ result: "error", message: String(err) });
  } finally {
    lock.releaseLock();
  }

  // The enquiry is already saved; an email problem must not fail the form.
  try {
    notify_(p);
  } catch (err) {
    console.error("Notification email failed: " + err);
  }

  return reply_({ result: "success" });
}

function getSheet_() {
  const book = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = book.getSheetByName(SHEET_NAME) || book.insertSheet(SHEET_NAME);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(FIELDS.map(([, label]) => label));
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, FIELDS.length).setFontWeight("bold");
  }
  return sheet;
}

function notify_(p) {
  const lines = FIELDS.map(([key, label]) => label + ": " + (p[key] || "-"));
  const options = { name: "VITANLY Website" };
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(p.email || "")) options.replyTo = p.email;
  MailApp.sendEmail(
    NOTIFY_EMAILS.join(","),
    "New diet plan enquiry: " + clean_(p.name) + " (" + clean_(p.goal || "no goal") + ")",
    lines.join("\n") + "\n\nSaved in the sheet: " + SpreadsheetApp.getActiveSpreadsheet().getUrl(),
    options,
  );
}

// Plain text only, and stop values like "=..." being run as sheet formulas
function clean_(value) {
  const text = String(value == null ? "" : value).slice(0, 500);
  return /^[=+\-@]/.test(text) ? "'" + text : text;
}

function reply_(body) {
  return ContentService.createTextOutput(JSON.stringify(body)).setMimeType(
    ContentService.MimeType.JSON,
  );
}
