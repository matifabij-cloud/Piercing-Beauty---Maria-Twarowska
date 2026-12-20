(function () {
  "use strict";

  /* ---------- Menu na telefonie ---------- */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("nav");

  function closeNav() {
    nav.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Otwórz menu");
  }

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Zamknij menu" : "Otwórz menu");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) closeNav();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) {
        closeNav();
        toggle.focus();
      }
    });
  }

  /* ---------- Cień pod nagłówkiem po przewinięciu ---------- */
  var header = document.querySelector(".site-header");
  function onScroll() {
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Zakładki cennika ---------- */
  var tabs = Array.prototype.slice.call(document.querySelectorAll('[role="tab"]'));

  function selectTab(tab, focus) {
    tabs.forEach(function (t) {
      var selected = t === tab;
      t.setAttribute("aria-selected", String(selected));
      t.tabIndex = selected ? 0 : -1;
      document.getElementById(t.getAttribute("aria-controls")).hidden = !selected;
    });
    if (focus) tab.focus();
    tab.scrollIntoView({ block: "nearest", inline: "nearest" });
  }

  tabs.forEach(function (tab, i) {
    tab.addEventListener("click", function () { selectTab(tab, false); });
    tab.addEventListener("keydown", function (e) {
      var next = null;
      if (e.key === "ArrowRight") next = tabs[(i + 1) % tabs.length];
      if (e.key === "ArrowLeft") next = tabs[(i - 1 + tabs.length) % tabs.length];
      if (e.key === "Home") next = tabs[0];
      if (e.key === "End") next = tabs[tabs.length - 1];
      if (next) { e.preventDefault(); selectTab(next, true); }
    });
  });

  /* ---------- Godziny: dzisiejszy dzień i „otwarte teraz” ---------- */
  // [otwarcie, zamknięcie] w minutach od północy; indeks = dzień tygodnia (0 = niedziela)
  var HOURS = [
    [9 * 60, 14 * 60],        // niedziela
    [10 * 60 + 30, 19 * 60],  // poniedziałek
    [10 * 60 + 30, 19 * 60],  // wtorek
    [10 * 60 + 30, 19 * 60],  // środa
    [10 * 60 + 30, 19 * 60],  // czwartek
    [10 * 60 + 30, 19 * 60],  // piątek
    [9 * 60, 15 * 60]         // sobota
  ];

  function warsawNow() {
    // Czas w Polsce, niezależnie od strefy czasowej odwiedzającego
    try {
      var parts = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Europe/Warsaw", weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23"
      }).formatToParts(new Date());
      var map = {};
      parts.forEach(function (p) { map[p.type] = p.value; });
      var days = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
      return { day: days[map.weekday], minutes: parseInt(map.hour, 10) * 60 + parseInt(map.minute, 10) };
    } catch (err) {
      var d = new Date();
      return { day: d.getDay(), minutes: d.getHours() * 60 + d.getMinutes() };
    }
  }

  function fmt(min) {
    var h = Math.floor(min / 60), m = min % 60;
    return h + ":" + (m < 10 ? "0" : "") + m;
  }

  var now = warsawNow();
  var row = document.querySelector('.hours tr[data-days="' + now.day + '"]');
  if (row) row.classList.add("is-today");

  var status = document.getElementById("open-status");
  if (status) {
    var today = HOURS[now.day];
    var isOpen = now.minutes >= today[0] && now.minutes < today[1];
    if (isOpen) {
      status.textContent = "Otwarte teraz · do " + fmt(today[1]);
    } else {
      status.classList.add("is-closed");
      if (now.minutes < today[0]) {
        status.textContent = "Zamknięte · otwieramy dziś o " + fmt(today[0]);
      } else {
        var next = HOURS[(now.day + 1) % 7];
        status.textContent = "Zamknięte · otwieramy jutro o " + fmt(next[0]);
      }
    }
    status.hidden = false;
  }

  /* ---------- Mapa ładowana po kliknięciu ---------- */
  var mapBtn = document.getElementById("map-load");
  if (mapBtn) {
    mapBtn.addEventListener("click", function () {
      var iframe = document.createElement("iframe");
      iframe.src = "https://www.google.com/maps?q=" +
        encodeURIComponent("Piercing & Beauty Maria Twarowska, Kopernika 62/3, 90-553 Łódź") +
        "&z=16&output=embed";
      iframe.title = "Mapa dojazdu do studia Piercing & Beauty – Maria Twarowska";
      iframe.loading = "lazy";
      iframe.referrerPolicy = "no-referrer-when-downgrade";
      var map = document.getElementById("map");
      map.innerHTML = "";
      map.appendChild(iframe);
    });
  }

  /* ---------- Rok w stopce ---------- */
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  /* ---------- Delikatne pojawianie się sekcji ---------- */
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var items = document.querySelectorAll(".section-head, .feature, .person, .gallery li, .care-steps li, .care-times, .rating, .contact > *");
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    items.forEach(function (el) {
      el.classList.add("reveal");
      io.observe(el);
    });
  }
})();
