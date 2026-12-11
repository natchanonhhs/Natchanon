(function () {
  try {
    var saved = localStorage.getItem("portal_theme");
    var prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    var initial = saved ? saved : (prefersDark ? "dark" : "light");
    document.documentElement.classList.toggle("dark", initial === "dark");
  } catch (e) {}
})();
