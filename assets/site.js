// Hindi / English switch. Hindi is the default; the choice is remembered on this device only.
(function () {
  var root = document.documentElement;

  function setLang(lang) {
    if (lang !== "hi" && lang !== "en") return;
    root.setAttribute("data-lang", lang);
    root.setAttribute("lang", lang);
    var buttons = document.querySelectorAll("[data-set-lang]");
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].setAttribute("aria-pressed", String(buttons[i].getAttribute("data-set-lang") === lang));
    }
    try { localStorage.setItem("bs-lang", lang); } catch (e) { /* storage may be blocked */ }
  }

  var saved = null;
  try { saved = localStorage.getItem("bs-lang"); } catch (e) { saved = null; }
  if (saved) setLang(saved);

  document.addEventListener("click", function (event) {
    var target = event.target.closest ? event.target.closest("[data-set-lang]") : null;
    if (target) setLang(target.getAttribute("data-set-lang"));
  });
})();
