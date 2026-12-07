/* Theme preference: light, dark, or system. Stored only in localStorage. */
(function (root) {
  var KEY = "methodology-quiz-theme";
  var PREFS = ["light", "dark", "system"];

  function readPref() {
    try {
      var saved = localStorage.getItem(KEY);
      if (PREFS.indexOf(saved) !== -1) return saved;
    } catch (error) {}
    return "system";
  }

  function systemDark() {
    return Boolean(root.matchMedia && root.matchMedia("(prefers-color-scheme: dark)").matches);
  }

  function resolved(pref) {
    return pref === "dark" || (pref !== "light" && systemDark()) ? "dark" : "light";
  }

  function apply(pref, persist) {
    if (PREFS.indexOf(pref) === -1) pref = "system";
    var theme = resolved(pref);
    var html = document.documentElement;
    html.setAttribute("data-theme", theme);
    html.setAttribute("data-theme-pref", pref);
    html.style.colorScheme = theme;
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "dark" ? "#241c16" : "#f3ecdf");
    if (persist) {
      try {
        localStorage.setItem(KEY, pref);
      } catch (error) {}
    }
    syncToggle(pref);
    document.dispatchEvent(new CustomEvent("themechange", { detail: { theme: theme, pref: pref } }));
  }

  function syncToggle(pref) {
    var group = document.querySelector(".theme-switch");
    if (!group) return;
    var buttons = group.querySelectorAll("[data-theme-pref]");
    Array.prototype.forEach.call(buttons, function (button) {
      var on = button.getAttribute("data-theme-pref") === pref;
      button.setAttribute("aria-checked", on ? "true" : "false");
      button.tabIndex = on ? 0 : -1;
    });
  }

  function bindToggle() {
    var group = document.querySelector(".theme-switch");
    if (!group || group.getAttribute("data-bound")) return;
    group.setAttribute("data-bound", "true");
    group.addEventListener("click", function (event) {
      var button = event.target.closest("[data-theme-pref]");
      if (!button) return;
      apply(button.getAttribute("data-theme-pref"), true);
    });
    group.addEventListener("keydown", function (event) {
      var keys = { ArrowLeft: -1, ArrowUp: -1, ArrowRight: 1, ArrowDown: 1 };
      var delta = keys[event.key];
      var pref = readPref();
      var index = PREFS.indexOf(pref);
      if (event.key === "Home") index = 0;
      else if (event.key === "End") index = PREFS.length - 1;
      else if (delta) index = (index + delta + PREFS.length) % PREFS.length;
      else return;
      event.preventDefault();
      apply(PREFS[index], true);
      var next = group.querySelector('[data-theme-pref="' + PREFS[index] + '"]');
      if (next) next.focus();
    });
  }

  function watchSystem() {
    if (!root.matchMedia) return;
    var media = root.matchMedia("(prefers-color-scheme: dark)");
    var onChange = function () {
      if (readPref() === "system") apply("system", false);
    };
    if (typeof media.addEventListener === "function") media.addEventListener("change", onChange);
    else if (typeof media.addListener === "function") media.addListener(onChange);
  }

  function init() {
    apply(readPref(), false);
    bindToggle();
    watchSystem();
  }

  var api = {
    KEY: KEY,
    readPref: readPref,
    resolved: resolved,
    apply: apply,
    init: init
  };
  root.QuizTheme = api;

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})(typeof globalThis !== "undefined" ? globalThis : this);
