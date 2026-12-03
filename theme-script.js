(function () {
  var mode = "light";
  try {
    var raw = localStorage.getItem("jace");
    var stored = raw ? JSON.parse(raw).theme : null;
    if (stored === "dark" || stored === "light" || stored === "system") {
      mode = stored;
    }
  } catch (e) {}
  var resolved =
    mode === "system"
      ? window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light"
      : mode;
  var root = document.documentElement;
  if (resolved === "light") root.classList.add("light");
  root.setAttribute("data-color-mode", resolved);
  var lightColor = "color(srgb 0.98 0.98 0.98)";
  var darkColor = "color(srgb 0.067 0.067 0.075)";
  var meta = document.createElement("meta");
  meta.name = "theme-color";
  meta.setAttribute("data-light-color", lightColor);
  meta.setAttribute("data-dark-color", darkColor);
  meta.content = resolved === "light" ? lightColor : darkColor;
  document.head.appendChild(meta);
})();
