(function () {
  "use strict";

  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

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

  /* ---------- Cennik: zakładki ---------- */
  var tabs = $$('.cat[role="tab"]');

  function selectTab(tab, focus) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute("aria-controls")).hidden = !on;
    });
    if (focus) tab.focus();
    var first = $("#" + tab.getAttribute("aria-controls") + " li[data-img]");
    if (first) showPreview(first);
  }

  tabs.forEach(function (tab, i) {
    tab.addEventListener("click", function () { selectTab(tab); });
    tab.addEventListener("keydown", function (e) {
      var n = null;
      if (e.key === "ArrowRight") n = tabs[(i + 1) % tabs.length];
      if (e.key === "ArrowLeft") n = tabs[(i - 1 + tabs.length) % tabs.length];
      if (e.key === "Home") n = tabs[0];
      if (e.key === "End") n = tabs[tabs.length - 1];
      if (n) { e.preventDefault(); selectTab(n, true); }
    });
  });

  /* ---------- Cennik: podgląd zdjęcia przy najechaniu ---------- */
  var pImg = $("#preview-img");
  var pName = $("#preview-name");
  var pPrice = $("#preview-price");
  var activeRow = null;
  var swapTimer = null;

  function showPreview(row) {
    if (!pImg || row === activeRow) return;
    if (activeRow) activeRow.classList.remove("is-active");
    activeRow = row;
    row.classList.add("is-active");
    pName.textContent = $(".pl-name", row).textContent;
    pPrice.textContent = $(".pl-price", row).textContent;
    var src = row.getAttribute("data-img");
    if (!src || pImg.getAttribute("src") === src) return;
    clearTimeout(swapTimer);
    pImg.classList.add("is-swapping");
    swapTimer = setTimeout(function () {
      var next = new Image();
      next.onload = next.onerror = function () {
        pImg.src = src;
        requestAnimationFrame(function () { pImg.classList.remove("is-swapping"); });
      };
      next.src = src;
    }, reduce ? 0 : 160);
  }

  $$(".pl li").forEach(function (row) {
    row.addEventListener("mouseenter", function () { showPreview(row); });
  });

  // Wstępne ładowanie zdjęć usług, gdy cennik jest blisko
  var pricesSection = $("#cennik");
  if (pricesSection && "IntersectionObserver" in window && window.matchMedia("(min-width: 960px)").matches) {
    var pre = new IntersectionObserver(function (entries) {
      if (!entries[0].isIntersecting) return;
      $$(".pl li[data-img]").forEach(function (r) { var i = new Image(); i.src = r.getAttribute("data-img"); });
      pre.disconnect();
    }, { rootMargin: "400px" });
    pre.observe(pricesSection);
  }

  /* ---------- Lookbook: strzałki ---------- */
  var track = $("#lookbook-track");
  $$(".ctrl").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var dir = parseInt(btn.getAttribute("data-scroll"), 10);
      var item = $("li", track);
      var step = item ? item.getBoundingClientRect().width + 16 : 300;
      track.scrollBy({ left: dir * step * 2, behavior: reduce ? "auto" : "smooth" });
    });
  });

  /* ---------- Godziny otwarcia (czas w Polsce) ---------- */
  var HOURS = [ // [otwarcie, zamknięcie] w minutach; 0 = niedziela
    [540, 840], [630, 1140], [630, 1140], [630, 1140], [630, 1140], [630, 1140], [540, 900]
  ];
  function nowPL() {
    try {
      var parts = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Warsaw", weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date());
      var m = {}; parts.forEach(function (p) { m[p.type] = p.value; });
      return { day: { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 }[m.weekday], min: +m.hour * 60 + +m.minute };
    } catch (e) {
      var d = new Date(); return { day: d.getDay(), min: d.getHours() * 60 + d.getMinutes() };
    }
  }
  function hm(min) { var h = Math.floor(min / 60), m = min % 60; return h + ":" + (m < 10 ? "0" : "") + m; }

  var now = nowPL();
  var today = HOURS[now.day];
  var open = now.min >= today[0] && now.min < today[1];
  var label;
  if (open) label = "Otwarte do " + hm(today[1]);
  else if (now.min < today[0]) label = "Otwieramy o " + hm(today[0]);
  else label = "Jutro od " + hm(HOURS[(now.day + 1) % 7][0]);

  $$("[data-open-status]").forEach(function (el) {
    el.textContent = label;
    el.classList.toggle("is-open", open);
    el.classList.toggle("is-closed", !open);
  });
  var todayRow = $('.hours tr[data-day="' + now.day + '"]');
  if (todayRow) todayRow.classList.add("is-today");

  /* ---------- Mapa po kliknięciu ---------- */
  var mapBtn = $("#map-load");
  if (mapBtn) {
    mapBtn.addEventListener("click", function () {
      var f = document.createElement("iframe");
      f.src = "https://www.google.com/maps?q=51.7582383,19.4382652&z=16&output=embed";
      f.title = "Mapa: Piercing & Beauty – Maria Twarowska, ul. Kopernika 62/3, Łódź";
      f.loading = "lazy";
      f.referrerPolicy = "no-referrer-when-downgrade";
      $("#map").replaceChildren(f);
    });
  }

  /* ---------- Rok w stopce ---------- */
  var y = $("#year");
  if (y) y.textContent = new Date().getFullYear();

  /* ---------- Pojawianie się przy przewijaniu ---------- */
  if (!reduce && "IntersectionObserver" in window) {
    var els = $$(".label, .manifesto, .figures, .pillars li, .lookbook-head h2, .prices-head h2, .founder-copy, .founder-photo, .crew li, .care-head, .steps li, .heal, .faq-list, .academy-grid > *, .address, .contact-grid > *, .ftr-mark");
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -10% 0px" });
    els.forEach(function (el) { el.classList.add("rv"); io.observe(el); });
  }
})();
