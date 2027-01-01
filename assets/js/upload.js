(function () {
  "use strict";

  var MAX_PHOTOS = 12;
  var MAX_SIDE = 1600;   // long edge in pixels: handwriting stays readable

  var root = document.querySelector("[data-upload]");
  if (!root) return;

  var form = root.querySelector("form");
  var inputs = root.querySelectorAll("[data-upload-input]");
  var list = root.querySelector("[data-upload-list]");
  var code = root.querySelector("[data-upload-code]");
  var send = root.querySelector("[data-upload-send]");
  var status = root.querySelector("[data-upload-status]");
  var bar = root.querySelector("[data-upload-progress]");

  var photos = [];       // { blob, url, sent }
  var attempt = null;    // one Drive folder per attempt; kept so a retry resumes
  var open = document.querySelector("[data-upload-open]");
  if (!root.showModal) return;   // very old browser: leave the button hidden
  open.hidden = false;
  open.addEventListener("click", function () {
    root.showModal();
    document.body.style.overflow = "hidden";
  });
  root.querySelector("[data-upload-close]").addEventListener("click", function () { root.close(); });
  // Closing keeps the chosen photos, so reopening carries on where it was.
  root.addEventListener("close", function () { document.body.style.overflow = ""; });
  var busy = false;
  var preparing = 0;

  // The box is typed in for each send. Drop any copy saved by an earlier version.
  try { localStorage.removeItem("uploadCode"); } catch (e) {}

  function say(text, isError) {
    status.textContent = text;
    status.classList.toggle("is-error", !!isError);
  }

  // Leaving mid-send would lose the remaining pages.
  window.addEventListener("beforeunload", function (e) {
    if (!busy) return;
    e.preventDefault();
    e.returnValue = "";
  });

  function refresh() {
    root.querySelector("[data-upload-keep]").hidden = !busy;
    send.disabled = busy || preparing > 0 || !photos.length;
    inputs.forEach(function (input) {
      input.disabled = busy;
      input.parentNode.classList.toggle("is-disabled", busy);
    });
    code.disabled = busy;
  }

  function render() {
    var at = list.scrollLeft;   // removing a page should not jump back to page 1
    list.textContent = "";
    photos.forEach(function (p, i) {
      var li = document.createElement("li");
      var img = document.createElement("img");
      img.src = p.url;
      img.alt = "Page " + (i + 1);
      var label = document.createElement("span");
      label.textContent = "Page " + (i + 1);
      var rm = document.createElement("button");
      rm.type = "button";
      rm.textContent = "Remove";
      rm.setAttribute("aria-label", "Remove page " + (i + 1));
      rm.disabled = busy;
      rm.addEventListener("click", function () {
        URL.revokeObjectURL(p.url);
        photos.splice(i, 1);
        reset();
        render();
        say("");
      });
      li.append(img, label, rm);
      list.appendChild(li);
    });
    list.scrollLeft = at;
    refresh();
  }

  // Changed pages mean a new attempt folder.
  function reset() {
    attempt = null;
    photos.forEach(function (p) { p.sent = false; });
  }

  function shrink(file) {
    return new Promise(function (resolve, reject) {
      var src = URL.createObjectURL(file);
      var img = new Image();
      img.onload = function () {
        var scale = Math.min(1, MAX_SIDE / Math.max(img.naturalWidth, img.naturalHeight));
        var canvas = document.createElement("canvas");
        canvas.width = Math.round(img.naturalWidth * scale);
        canvas.height = Math.round(img.naturalHeight * scale);
        var ctx = canvas.getContext("2d");
        ctx.fillStyle = "#fff";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        URL.revokeObjectURL(src);
        canvas.toBlob(function (b) { b ? resolve(b) : reject(new Error("encode")); }, "image/jpeg", 0.82);
      };
      img.onerror = function () { URL.revokeObjectURL(src); reject(new Error("decode")); };
      img.src = src;
    });
  }

  function addFiles() {
    var input = this;
    var files = Array.prototype.slice.call(input.files);
    input.value = "";
    if (busy || !files.length) return;   // pages cannot change during a send
    var room = MAX_PHOTOS - photos.length;
    var skipped = files.length > room;
    var failed = 0;
    reset();
    preparing++;
    say("Preparing photos…");
    refresh();
    files.slice(0, room).reduce(function (chain, file) {
      return chain.then(function () {
        return shrink(file).then(function (blob) {
          photos.push({ blob: blob, url: URL.createObjectURL(blob), sent: false });
          render();
          list.scrollLeft = list.scrollWidth;   // show the page just added
        }, function () { failed++; });
      });
    }, Promise.resolve()).then(function () {
      preparing--;
      if (failed) say(failed + " file(s) could not be read. Take them again with the camera.", true);
      else if (skipped) say("Only " + MAX_PHOTOS + " pages can be sent at once.", true);
      else say("Check that each photo is clear before sending.");
      refresh();
    });
  }
  inputs.forEach(function (input) { input.addEventListener("change", addFiles); });

  function base64(blob) {
    return new Promise(function (resolve, reject) {
      var r = new FileReader();
      r.onload = function () { resolve(r.result.split(",")[1]); };
      r.onerror = reject;
      r.readAsDataURL(blob);
    });
  }

  function post(page, data) {
    // text/plain keeps this a "simple" request, which Apps Script can answer.
    return fetch(root.dataset.url, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({
        code: code.value.trim(),
        subject: root.dataset.subject,
        chapter: root.dataset.chapter,
        check: root.dataset.check,
        attempt: attempt,
        page: page,
        image: data
      })
    }).then(function (res) { return res.json(); }).then(function (out) {
      if (!out.ok) throw new Error(out.error || "failed");
    });
  }

  function stamp() {
    var d = new Date();
    function two(n) { return (n < 10 ? "0" : "") + n; }
    return d.getFullYear() + "-" + two(d.getMonth() + 1) + "-" + two(d.getDate()) +
      " " + two(d.getHours()) + "." + two(d.getMinutes()) + "." + two(d.getSeconds());
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (busy || preparing || !photos.length) return;
    if (!code.value.trim()) { say("Type the upload code first.", true); code.focus(); return; }
    busy = true;
    attempt = attempt || stamp();
    render();
    say("");
    bar.hidden = false;

    photos.reduce(function (chain, p, i) {
      return chain.then(function () {
        if (p.sent) return;
        // Half a step while a page is on its way, a full step once Drive has it.
        bar.value = (i + 0.5) / photos.length;
        return base64(p.blob).then(function (data) { return post(i + 1, data); })
          .then(function () { p.sent = true; bar.value = (i + 1) / photos.length; });
      });
    }, Promise.resolve()).then(function () {
      // Kept on this device so approved results can be shown under the questions.
      try { localStorage.setItem("resultsCode", code.value.trim()); } catch (e) {}
      code.value = "";
      var n = photos.length;
      photos.forEach(function (p) { URL.revokeObjectURL(p.url); });
      photos = [];
      attempt = null;
      busy = false;
      bar.hidden = true;
      bar.value = 0;
      render();
      say("Sent " + n + (n === 1 ? " page." : " pages."));
    }).catch(function (err) {
      busy = false;
      bar.hidden = true;
      render();
      say(err.message === "code"
        ? "That upload code is not right."
        : "Could not send. Check the internet and tap Send answers again.", true);
    });
  });
})();
