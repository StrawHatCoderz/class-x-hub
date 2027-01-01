(function () {
  "use strict";

  // Approved results, shown under each question on the device that uploaded the answers.
  var root = document.querySelector("[data-upload]");
  var questions = document.querySelectorAll(".question");
  var code = null;
  try { code = localStorage.getItem("resultsCode"); } catch (e) {}
  if (!root || !questions.length || !code) return;

  var STATES = {
    correct: "Correct",
    steps: "Correct, steps missing",
    partly: "Partly right",
    wrong: "Wrong",
    none: "Not attempted",
    check: "Cannot check"
  };
  var REDO = { partly: true, wrong: true, none: true };

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  // Text only, never HTML. **words** are highlighted.
  function rich(node, text) {
    String(text).split("**").forEach(function (part, i) {
      if (part) node.appendChild(i % 2 ? el("mark", "", part) : document.createTextNode(part));
    });
    return node;
  }

  function show(question, r) {
    if (!r || !Object.prototype.hasOwnProperty.call(STATES, r.state)) return;
    var text = question.querySelector(".question__text");
    if (REDO[r.state]) text.parentNode.insertBefore(el("p", "question__redo", "Redo"), text.parentNode.firstChild);

    var notes = [].concat(r.note || []);
    var steps = [].concat(r.steps || []);
    var more = notes.length || steps.length || r.fix;
    var box = el(more ? "details" : "div", "result result--" + r.state);
    var head = el(more ? "summary" : "p", "result__head", (r.state === "correct" ? "\u2713 " : "") + STATES[r.state]);
    if (r.issue) head.appendChild(el("span", "result__issue", r.issue));
    box.appendChild(head);
    if (more) {
      var body = el("div", "result__body");
      notes.forEach(function (n) { body.appendChild(rich(el("p"), n)); });
      if (r.fix) body.appendChild(rich(el("p", "result__fix"), r.fix));
      if (steps.length) {
        var ol = el("ol");
        steps.forEach(function (s) { ol.appendChild(rich(el("li"), s)); });
        body.appendChild(ol);
      }
      box.appendChild(body);
    }
    text.parentNode.appendChild(box);
  }

  fetch(root.dataset.url, {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify({
      action: "results",
      code: code,
      subject: root.dataset.subject,
      chapter: root.dataset.chapter,
      check: root.dataset.check
    })
  }).then(function (res) { return res.json(); }).then(function (out) {
    if (out.error === "code") {
      try { localStorage.removeItem("resultsCode"); } catch (e) {}
    }
    if (!out.ok || !out.results || !out.results.questions) return;
    // Keys count the questions from the top of the page: lessons can repeat numbers.
    questions.forEach(function (q, i) { show(q, out.results.questions[i + 1]); });
  }).catch(function () {});   // offline: the page reads as usual
})();
