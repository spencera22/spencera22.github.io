// Dark mode switch. Loaded in <head> so a saved choice applies before first paint.
(function () {
  var root = document.documentElement;

  // localStorage throws when the browser blocks site data; the switch still works, unsaved.
  function saved() {
    try { return localStorage.getItem("theme"); } catch (e) { return null; }
  }
  function save(theme) {
    try { localStorage.setItem("theme", theme); } catch (e) {}
  }

  if (saved() === "dark") root.dataset.theme = "dark";

  document.addEventListener("DOMContentLoaded", function () {
    var button = document.querySelector(".theme-toggle");
    if (!button) return;

    function isDark() { return root.dataset.theme === "dark"; }
    button.setAttribute("aria-pressed", isDark());

    button.addEventListener("click", function () {
      root.dataset.theme = isDark() ? "light" : "dark";
      button.setAttribute("aria-pressed", isDark());
      save(root.dataset.theme);
    });
  });
})();
