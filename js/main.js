/* =========================================================
   AutoCare Garage — main.js
   Vanilla JS. Fitur:
   1) Auto-format pesan WhatsApp pada semua CTA
   2) Countdown timer promo harian (reset tiap tengah malam)
   3) Accordion FAQ (smooth open/close, aksesibel)
   ========================================================= */

(function () {
  "use strict";

  /* =======================================================
     0. KONFIGURASI
     ======================================================= */
  var WA_NUMBER = "6281234567890"; // format internasional tanpa "+" dan tanpa "0" di depan

  var DEFAULT_MESSAGE = "Halo Admin, saya tertarik dengan Promo Servis Berkala di Landing Page. " + "Mohon info detail paket, harga, dan jadwal yang tersedia. Terima kasih!";

  /* =======================================================
     1. AUTO-FORMAT PESAN WHATSAPP
     Semua elemen .js-wa akan otomatis mendapat href yang
     sudah terisi pesan (dari data-msg atau pesan default).
     ======================================================= */
  function buildWaLink(message) {
    return "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(message);
  }

  function initWhatsAppLinks() {
    var links = document.querySelectorAll(".js-wa");

    for (var i = 0; i < links.length; i++) {
      (function (el) {
        var msg = (el.getAttribute("data-msg") || "").trim() || DEFAULT_MESSAGE;

        el.setAttribute("href", buildWaLink(msg));
        el.setAttribute("target", "_blank");
        el.setAttribute("rel", "noopener noreferrer");

        // Lapisan pengaman: pastikan pesan tetap benar walau href diubah manual
        el.addEventListener("click", function (event) {
          var finalMsg = (el.getAttribute("data-msg") || "").trim() || DEFAULT_MESSAGE;
          var finalUrl = buildWaLink(finalMsg);

          if (el.getAttribute("href") !== finalUrl) {
            event.preventDefault();
            window.open(finalUrl, "_blank", "noopener");
          }
        });
      })(links[i]);
    }
  }

  /* =======================================================
     2. COUNTDOWN TIMER PROMO HARIAN
     Target: 23:59:59 hari ini. Jika sudah lewat,
     otomatis bergulir ke 23:59:59 hari berikutnya.
     ======================================================= */
  function initCountdown() {
    var elH = document.getElementById("cd-h");
    var elM = document.getElementById("cd-m");
    var elS = document.getElementById("cd-s");

    if (!elH || !elM || !elS) return;

    var timerId = null;

    function getTargetTime() {
      var now = new Date();
      var target = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 23, 59, 59, 999);

      // Jika waktu target sudah terlewati, pakai akhir hari berikutnya
      if (target.getTime() <= now.getTime()) {
        target.setDate(target.getDate() + 1);
      }
      return target;
    }

    function pad(value) {
      return value < 10 ? "0" + value : String(value);
    }

    function tick() {
      var now = new Date();
      var target = getTargetTime();
      var diff = target.getTime() - now.getTime();

      if (diff < 0) diff = 0;

      var totalSeconds = Math.floor(diff / 1000);
      var hours = Math.floor(totalSeconds / 3600);
      var minutes = Math.floor((totalSeconds % 3600) / 60);
      var seconds = totalSeconds % 60;

      elH.textContent = pad(hours);
      elM.textContent = pad(minutes);
      elS.textContent = pad(seconds);

      // Saat hitungan habis, jadwalkan ulang ke hari berikutnya
      if (diff <= 0) {
        clearInterval(timerId);
        timerId = setInterval(tick, 1000);
      }
    }

    tick();
    timerId = setInterval(tick, 1000);

    // Hemat resource: hentikan timer saat tab tidak aktif
    document.addEventListener("visibilitychange", function () {
      if (document.hidden) {
        clearInterval(timerId);
        timerId = null;
      } else if (!timerId) {
        tick();
        timerId = setInterval(tick, 1000);
      }
    });
  }

  /* =======================================================
     3. ACCORDION FAQ
     Satu item terbuka pada satu waktu (accordion eksklusif).
     ======================================================= */
  function initAccordion() {
    var buttons = document.querySelectorAll(".faq__q");
    if (!buttons.length) return;

    function closeItem(item) {
      var panel = item.querySelector(".faq__a");
      var button = item.querySelector(".faq__q");

      item.classList.remove("is-open");
      panel.style.maxHeight = "0px";
      if (button) button.setAttribute("aria-expanded", "false");
    }

    function openItem(item) {
      var panel = item.querySelector(".faq__a");
      var button = item.querySelector(".faq__q");

      item.classList.add("is-open");
      panel.style.maxHeight = panel.scrollHeight + "px";
      if (button) button.setAttribute("aria-expanded", "true");
    }

    for (var i = 0; i < buttons.length; i++) {
      (function (button) {
        button.addEventListener("click", function () {
          var item = button.closest(".faq__item");
          if (!item) return;

          var isOpen = item.classList.contains("is-open");

          // Tutup semua item lain
          var opened = document.querySelectorAll(".faq__item.is-open");
          for (var j = 0; j < opened.length; j++) {
            if (opened[j] !== item) closeItem(opened[j]);
          }

          // Toggle item yang diklik
          if (isOpen) {
            closeItem(item);
          } else {
            openItem(item);
          }
        });
      })(buttons[i]);
    }

    // Pastikan tinggi panel tetap akurat saat layar di-resize / rotasi
    var resizeTimer = null;
    window.addEventListener("resize", function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function () {
        var opened = document.querySelectorAll(".faq__item.is-open");
        for (var k = 0; k < opened.length; k++) {
          var panel = opened[k].querySelector(".faq__a");
          if (panel) panel.style.maxHeight = panel.scrollHeight + "px";
        }
      }, 150);
    });
  }

  /* =======================================================
     4. FOOTER YEAR (otomatis)
     ======================================================= */
  function initYear() {
    var el = document.getElementById("year");
    if (el) el.textContent = new Date().getFullYear();
  }

  /* =======================================================
     6. MOBILE MENU
     ======================================================= */
  function initMobileMenu() {
    var toggle = document.querySelector(".nav-toggle");
    var nav = document.getElementById("nav");
    if (!toggle || !nav) return;

    function closeMenu() {
      nav.classList.remove("nav--open");
      toggle.setAttribute("aria-expanded", "false");
    }

    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("nav--open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    nav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", closeMenu);
    });

    document.addEventListener("click", function (e) {
      if (!nav.classList.contains("nav--open")) return;
      if (!nav.contains(e.target) && !toggle.contains(e.target)) closeMenu();
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeMenu();
    });
  }

  /* =======================================================
     7. ACTIVE NAV LINK
     ======================================================= */
  function initActiveNav() {
    var path = location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll(".nav__link").forEach(function (link) {
      var href = (link.getAttribute("href") || "").split("/").pop();
      if (href === path) {
        link.classList.add("is-active");
        link.setAttribute("aria-current", "page");
      }
    });
  }

  /* =======================================================
     8. GALLERY FILTER (khusus galeri.html)
     ======================================================= */
  function initGalleryFilter() {
    var buttons = document.querySelectorAll(".filter__btn");
    if (!buttons.length) return;

    var items = document.querySelectorAll("[data-cat]");

    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        buttons.forEach(function (b) {
          b.classList.remove("is-active");
        });
        btn.classList.add("is-active");

        var cat = btn.getAttribute("data-filter");
        items.forEach(function (item) {
          var show = cat === "all" || item.getAttribute("data-cat") === cat;
          item.style.display = show ? "" : "none";
        });
      });
    });
  }

  /* =======================================================
     9. FORM BOOKING → WHATSAPP (khusus kontak.html)
     ======================================================= */
  function initContactForm() {
    var form = document.getElementById("contact-form");
    if (!form) return;

    form.addEventListener("submit", function (e) {
      e.preventDefault();

      var get = function (n) {
        var el = form.elements[n];
        return el && el.value ? el.value.trim() : "";
      };

      var nama = get("nama");
      var wa = get("telepon");
      var kendaraan = get("kendaraan");
      var layanan = get("layanan");
      var pesan = get("pesan");

      var text = "Halo Admin AutoCare, saya " + (nama || "(nama)") + ".\n\n";
      text += "Saya mau booking dengan detail:\n";
      if (wa) text += "📱 WA: " + wa + "\n";
      if (kendaraan) text += "🚗 Kendaraan: " + kendaraan + "\n";
      if (layanan) text += "🔧 Layanan: " + layanan + "\n";
      if (pesan) text += "\nCatatan: " + pesan + "\n";
      text += "\nMohon dibantu info jadwal & harga. Terima kasih!";

      var url = "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(text);
      window.open(url, "_blank", "noopener");
    });
  }

  /* =======================================================
     10. INIT (versi baru — gabungkan dengan init lama)
     ======================================================= */

  /* =======================================================
     5. INIT SEMUA
     ======================================================= */
  function init() {
    initWhatsAppLinks();
    initCountdown();
    initAccordion();
    initYear();
    initMobileMenu();
    initActiveNav();
    initGalleryFilter();
    initContactForm();
  }

  // Jalankan setelah DOM siap
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
