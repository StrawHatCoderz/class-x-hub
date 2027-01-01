/**
 * Receives answer photos from the study hub and files them in the owner's Drive:
 * Class X Answers / subject / chapter / check / attempt time / page-01.jpg
 * Set the script property UPLOAD_CODE before deploying. Never commit the code.
 */
var ROOT_NAME = "Class X Answers";
var MAX_BYTES = 3 * 1024 * 1024;  // per photo, after the site has shrunk it
var MAX_PAGES = 12;
var DAILY_LIMIT = 200;            // photos per day, to protect your Drive

function doPost(e) {
  try {
    var body = JSON.parse(e.postData.contents);
    var props = PropertiesService.getScriptProperties();
    var code = props.getProperty("UPLOAD_CODE");
    if (!code || body.code !== code) return reply({ ok: false, error: "code" });
    if (body.action === "results") return reply({ ok: true, results: readResults(props, body) });

    var page = Number(body.page);
    if (!(page >= 1 && page <= MAX_PAGES && page === Math.floor(page))) return reply({ ok: false, error: "page" });
    var bytes = Utilities.base64Decode(String(body.image));
    // JPEG files start with FF D8 (signed bytes: -1, -40).
    if (bytes.length > MAX_BYTES || bytes[0] !== -1 || bytes[1] !== -40) return reply({ ok: false, error: "image" });

    var lock = LockService.getScriptLock();
    lock.waitLock(20000);
    try {
      var day = "count-" + Utilities.formatDate(new Date(), "Asia/Kolkata", "yyyy-MM-dd");
      var used = Number(props.getProperty(day) || 0);
      if (used >= DAILY_LIMIT) return reply({ ok: false, error: "limit" });

      var folder = rootFolder(props);
      [body.subject, body.chapter, body.check, body.attempt].forEach(function (part) {
        folder = child(folder, clean(part));
      });
      var name = "page-" + (page < 10 ? "0" : "") + page + ".jpg";
      var old = folder.getFilesByName(name);
      while (old.hasNext()) old.next().setTrashed(true);  // a retry replaces the page
      folder.createFile(Utilities.newBlob(bytes, "image/jpeg", name));
      props.setProperty(day, String(used + 1));
    } finally {
      lock.releaseLock();
    }
    return reply({ ok: true });
  } catch (err) {
    console.error(err);
    return reply({ ok: false, error: "server" });
  }
}

/** Run this once from the editor to grant Drive access. */
function setup() {
  rootFolder(PropertiesService.getScriptProperties());
}

function rootFolder(props) {
  var id = props.getProperty("ROOT_ID");
  if (id) {
    try {
      var saved = DriveApp.getFolderById(id);
      if (!saved.isTrashed()) return saved;
    } catch (err) {}
  }
  var root = DriveApp.createFolder(ROOT_NAME);
  props.setProperty("ROOT_ID", root.getId());
  return root;
}

function child(parent, name) {
  return existing(parent, name) || parent.createFolder(name);
}

// Skips folders that are in the bin.
function existing(parent, name) {
  var found = parent.getFoldersByName(name);
  while (found.hasNext()) {
    var folder = found.next();
    if (!folder.isTrashed()) return folder;
  }
  return null;
}

// An approved result is "results.json" in the check's folder. Reading never creates anything.
function readResults(props, body) {
  var folder = rootFolder(props);
  [body.subject, body.chapter, body.check].forEach(function (part) {
    folder = folder && existing(folder, clean(part));
  });
  if (!folder) return null;
  var files = folder.getFilesByName("results.json");
  var newest = null;
  while (files.hasNext()) {
    var file = files.next();
    if (!file.isTrashed() && (!newest || file.getLastUpdated() > newest.getLastUpdated())) newest = file;
  }
  return newest ? JSON.parse(newest.getBlob().getDataAsString()) : null;
}

function clean(text) {
  return String(text || "").replace(/[^\w &().,-]/g, " ").trim().slice(0, 80) || "Other";
}

function reply(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
