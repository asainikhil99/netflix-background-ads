// ==UserScript==
// @name         Netflix Background Ads
// @description  Keeps Netflix ads playing when you switch tabs.
// @version      1.0.0
// @match        *://*.netflix.com/*
// @run-at       document-start
// @inject-into  page
// ==/UserScript==

(() => {
  const def = (obj, prop, val) =>
    Object.defineProperty(obj, prop, { get: () => val, configurable: true });

  def(Document.prototype, "hidden", false);
  def(Document.prototype, "visibilityState", "visible");
  def(Document.prototype, "webkitHidden", false);
  def(Document.prototype, "webkitVisibilityState", "visible");
  Document.prototype.hasFocus = () => true;

  const swallow = (e) => e.stopImmediatePropagation();
  for (const t of ["visibilitychange", "webkitvisibilitychange"]) {
    document.addEventListener(t, swallow, true);
    window.addEventListener(t, swallow, true);
  }

  const swallowWindowBlur = (e) => {
    if (e.target === window || e.target === document) e.stopImmediatePropagation();
  };
  window.addEventListener("blur", swallowWindowBlur, true);
  window.addEventListener("focusout", swallowWindowBlur, true);
})();
