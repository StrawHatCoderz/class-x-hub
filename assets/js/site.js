(function () {
  "use strict";

  /* ---------- Menu drawer (phones and tablets) ---------- */
  var sidebar = document.querySelector("[data-sidebar]");
  var scrim = document.querySelector("[data-scrim]");
  var openBtn = document.querySelector("[data-menu-open]");
  var closeBtn = document.querySelector("[data-menu-close]");
  var desktop = window.matchMedia("(min-width: 1200px)");

  function setOpen(open) {
    if (!sidebar) return;
    sidebar.classList.toggle("is-open", open);
    if (scrim) scrim.classList.toggle("is-open", open);
    if (openBtn) openBtn.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
    if (open) {
      var target = sidebar.querySelector('[aria-current="page"]') || closeBtn;
      if (target) target.focus();
    } else if (openBtn && !desktop.matches) {
      openBtn.focus();
    }
  }
  if (openBtn) openBtn.addEventListener("click", function () { setOpen(true); });
  if (closeBtn) closeBtn.addEventListener("click", function () { setOpen(false); });
  if (scrim) scrim.addEventListener("click", function () { setOpen(false); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && sidebar && sidebar.classList.contains("is-open")) setOpen(false);
  });
  desktop.addEventListener("change", function (e) { if (e.matches) setOpen(false); });
  if (sidebar) {
    sidebar.addEventListener("click", function (e) {
      if (e.target.closest("a") && !desktop.matches) setOpen(false);
    });
    // Keep keyboard focus inside the open drawer.
    sidebar.addEventListener("keydown", function (e) {
      if (e.key !== "Tab" || desktop.matches || !sidebar.classList.contains("is-open")) return;
      // Links inside a closed chapter are hidden, so they can't take focus.
      var f = Array.prototype.filter.call(sidebar.querySelectorAll("a[href], button, summary"), function (el) {
        return el.tagName === "SUMMARY" || !el.closest("details:not([open])");
      });
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
  }

  /* ---------- Contents list: bring the current page into view ---------- */
  var here = sidebar && sidebar.querySelector('[aria-current="page"]');
  if (here) {
    var gap = here.getBoundingClientRect().bottom - sidebar.getBoundingClientRect().bottom;
    if (gap > 0) sidebar.scrollTop += gap + 48;
  }

  /* ---------- "On this page": highlight the section in view ---------- */
  var tocLinks = document.querySelectorAll(".toc nav a");
  if (tocLinks.length && "IntersectionObserver" in window) {
    var map = {};
    tocLinks.forEach(function (a) { map[decodeURIComponent(a.hash.slice(1))] = a; });
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting && map[en.target.id]) {
          tocLinks.forEach(function (a) { a.classList.remove("is-active"); });
          map[en.target.id].classList.add("is-active");
        }
      });
    }, { rootMargin: "-80px 0px -70% 0px" });
    document.querySelectorAll(".article h2[id]").forEach(function (h) { obs.observe(h); });
  }
})();
