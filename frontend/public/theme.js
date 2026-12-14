(function () {
  "use strict";
  var theme = "light";
  try {
    var saved = localStorage.getItem("codearts2api_theme");
    if (saved === "light" || saved === "dark") theme = saved;
  } catch (e) {}
  var el = document.documentElement;
  el.dataset.theme = theme;

  try {
    var rawW = window.innerWidth || el.clientWidth || 1024;
    var sw = Math.min((window.screen && window.screen.width) || 9999, (window.screen && window.screen.height) || 9999);
    var coarse = Boolean(window.matchMedia && (window.matchMedia("(pointer: coarse)").matches || window.matchMedia("(any-pointer: coarse)").matches));
    var fine = Boolean(window.matchMedia && window.matchMedia("(pointer: fine)").matches);
    var ua = /Android|iPhone|iPod|Mobile|HarmonyOS|MicroMessenger/i.test((navigator && navigator.userAgent) || "");
    var isPhone = ua || (coarse && !fine && (sw <= 600 || rawW <= 1080));
    var vMode = "";
    try { vMode = localStorage.getItem("codearts2api_view_mode") || ""; } catch (e2) {}
    var view = vMode === "mobile" ? "mobile" : vMode === "desktop" ? "desktop" : ((rawW <= 768 || isPhone) ? "mobile" : "desktop");
    el.dataset.view = view;
    if (view === "mobile" && rawW > 768 && isPhone) {
      var targetW = sw >= 320 && sw <= 480 ? sw : 390;
      var z = Math.min(2.65, Math.max(1.35, Math.round((rawW / targetW) * 1000) / 1000));
      el.style.zoom = String(z);
      el.dataset.desktopSite = "1";
    }
  } catch (e3) {
    el.dataset.view = "desktop";
  }
})();
