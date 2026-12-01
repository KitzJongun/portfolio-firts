/* rifa-folio : the page files itself as you read.
   Each chapter slides its labelled tab out of the right edge once the reader
   passes it; tabs stay filed, stay clickable, and the colophon prints the
   whole index. */

(function () {
  "use strict";

  var tabs = Array.prototype.slice.call(document.querySelectorAll(".tabs__tab"));
  var tabsNav = document.querySelector(".tabs");
  var entries = Array.prototype.slice.call(document.querySelectorAll("[data-sc-entry]"));
  if (!tabs.length || !entries.length) return;

  var byId = {};
  entries.forEach(function (el) {
    byId[el.getAttribute("data-sc-entry")] = el;
  });

  var raf = 0;

  function documentTop(el) {
    return el.getBoundingClientRect().top + window.scrollY;
  }

  function update() {
    raf = 0;
    var line = window.scrollY + window.innerHeight * 0.62;
    var current = null;
    var currentEl = null;

    entries.forEach(function (el) {
      if (documentTop(el) <= line) {
        current = el.getAttribute("data-sc-entry");
        currentEl = el;
      }
    });

    if (tabsNav && currentEl) {
      tabsNav.classList.toggle("is-ink", currentEl.classList.contains("chapter--ink"));
    }

    tabs.forEach(function (tab) {
      var id = tab.getAttribute("data-tab");
      var target = byId[id];
      var filed = !!target && documentTop(target) <= line;
      var isCurrent = filed && id === current;

      tab.classList.toggle("is-filed", filed);
      tab.classList.toggle("is-current", isCurrent);
      if (isCurrent) tab.setAttribute("aria-current", "true");
      else tab.removeAttribute("aria-current");
    });
  }

  function schedule() {
    if (raf) return;
    raf = window.requestAnimationFrame(update);
  }

  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule);
  window.addEventListener("load", schedule);

  if (window.ResizeObserver) {
    var ro = new ResizeObserver(schedule);
    ro.observe(document.body);
  }

  // Clicking a tab goes where the tab says; keep focus on the tab so the
  // keyboard reader is not thrown to the top of the document.
  tabs.forEach(function (tab) {
    tab.addEventListener("click", function (event) {
      var target = byId[tab.getAttribute("data-tab")];
      if (!target) return;
      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      if (history.replaceState) history.replaceState(null, "", "#" + target.id);
    });
  });

  if (window.ScrollCraft) {
    window.ScrollCraft.mount(document.body);
  }

  update();
  // The engine writes act heights on mount; measure again once that lands.
  window.requestAnimationFrame(schedule);
})();
