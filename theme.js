// Tema: "auto" (sistem ayarı), "light" ya da "dark". Seçim yalnızca bu tarayıcıda saklanır.
// <head> içinde ertelemeden yüklenir ki sayfa yanlış renkte yanıp sönmesin.
(function () {
  var KEY = "sera.theme", root = document.documentElement;
  var dark = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
  function saved() { try { var v = localStorage.getItem(KEY); return v === "light" || v === "dark" ? v : "auto"; } catch (e) { return "auto"; } }
  function isDark(mode) { return mode === "dark" || (mode === "auto" && !!(dark && dark.matches)); }
  function apply(mode) {
    if (mode === "auto") root.removeAttribute("data-theme"); else root.setAttribute("data-theme", mode);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", isDark(mode) ? "#0F1A14" : "#1D3A2A");
    var b = document.getElementById("themebtn");
    if (b) {
      var label = mode === "auto" ? "Tema: sistem ayarı" : mode === "dark" ? "Tema: karanlık" : "Tema: aydınlık";
      b.setAttribute("aria-label", label + " (değiştirmek için tıkla)"); b.title = label;
      b.dataset.mode = mode;
    }
    root.dispatchEvent(new CustomEvent("themechange", { detail: { dark: isDark(mode) } }));
  }
  apply(saved());
  if (dark && dark.addEventListener) dark.addEventListener("change", function () { if (saved() === "auto") apply("auto"); });
  document.addEventListener("DOMContentLoaded", function () {
    var b = document.getElementById("themebtn");
    if (!b) return;
    apply(saved());
    b.addEventListener("click", function () {
      // sırayla: sistem → aydınlık/karanlık (sistemin tersi) → öbürü → sistem
      var order = isDark("auto") ? ["auto", "light", "dark"] : ["auto", "dark", "light"];
      var next = order[(order.indexOf(saved()) + 1) % 3];
      try { if (next === "auto") localStorage.removeItem(KEY); else localStorage.setItem(KEY, next); } catch (e) {}
      apply(next);
    });
  });
  window.seraIsDark = function () { return isDark(saved()); };
})();
