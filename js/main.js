(function () {
  "use strict";

  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* ---------- Nagłówek: przezroczysty na hero, pełny niżej ---------- */
  var hdr = $("#hdr");
  var hero = $(".hero");
  var dock = $(".dock");

  function onScroll() {
    var limit = hero ? hero.offsetHeight - hdr.offsetHeight : 40;
    var past = window.scrollY > limit;
    hdr.classList.toggle("is-solid", past);
    if (dock) dock.classList.toggle("is-visible", window.scrollY > window.innerHeight * 0.6);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  onScroll();

  /* ---------- Menu na telefonie ---------- */
  var burger = $(".hdr-burger");
  var menu = $("#menu");

  function setMenu(open) {
    menu.classList.toggle("is-open", open);
    burger.setAttribute("aria-expanded", String(open));
    document.body.classList.toggle("menu-open", open);
  }
  if (burger && menu) {
    burger.addEventListener("click", function () { setMenu(!menu.classList.contains("is-open")); });
    menu.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && menu.classList.contains("is-open")) { setMenu(false); burger.focus(); }
    });
  }

  /* ---------- Godziny otwarcia (czas w Polsce) ---------- */
  function nowPL() {
    try {
      var parts = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Warsaw", weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date());
      var m = {}; parts.forEach(function (p) { m[p.type] = p.value; });
      return { day: { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 }[m.weekday], min: +m.hour * 60 + +m.minute };
    } catch (e) {
      var d = new Date(); return { day: d.getDay(), min: d.getHours() * 60 + d.getMinutes() };
    }
  }
  var now = nowPL();
  $$(".hours tr[data-days]").forEach(function (tr) {
    if (tr.getAttribute("data-days").split(" ").indexOf(String(now.day)) > -1) tr.classList.add("is-today");
  });

  /* ---------- Rok w stopce ---------- */
  var y = $("#year");
  if (y) y.textContent = new Date().getFullYear();

})();
