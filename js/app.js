// صفحة فيكس — تفاعلات الصفحة
(function () {
  "use strict";

  var header = document.getElementById("header");
  var nav = document.getElementById("nav");
  var navToggle = document.getElementById("navToggle");
  var form = document.getElementById("bookingForm");
  var formNote = document.getElementById("formNote");
  var yearEl = document.getElementById("year");

  var WHATSAPP_NUMBER = "201000000000";

  /* ---------- سنة الفوتر ---------- */
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---------- ظل الهيدر عند التمرير ---------- */
  function onScroll() {
    if (!header) return;
    header.classList.toggle("is-stuck", window.scrollY > 8);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- قائمة الموبايل ---------- */
  function closeNav() {
    if (!nav || !navToggle) return;
    nav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  }

  if (navToggle && nav) {
    navToggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) closeNav();
    });

    document.addEventListener("click", function (event) {
      if (!nav.classList.contains("is-open")) return;
      if (nav.contains(event.target) || navToggle.contains(event.target)) return;
      closeNav();
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeNav();
    });
  }

  /* ---------- ظهور تدريجي للأقسام ---------- */
  var revealTargets = document.querySelectorAll(".card, .steps li, .price-table, .faq details, .why-card, .booking-form");
  revealTargets.forEach(function (el) { el.classList.add("reveal"); });

  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12 });

    revealTargets.forEach(function (el, index) {
      el.style.transitionDelay = (index % 3) * 60 + "ms";
      observer.observe(el);
    });
  } else {
    revealTargets.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* ---------- التحقق من الفورم ---------- */
  var rules = {
    name: function (value) {
      if (!value) return "اكتب اسمك عشان نعرف نناديك إيه.";
      if (value.length < 3) return "الاسم قصير جداً.";
      return "";
    },
    phone: function (value) {
      var digits = value.replace(/[^\d]/g, "");
      if (!value) return "رقم الموبايل مطلوب.";
      if (digits.length < 10) return "الرقم مش كامل، اكتب 11 رقماً.";
      if (!/^01\d{9}$/.test(digits)) return "اكتب الرقم بالشكل 01xxxxxxxxx.";
      return "";
    },
    device: function (value) {
      if (!value) return "اكتب نوع الجهاز والموديل.";
      return "";
    },
    issue: function (value) {
      if (!value) return "اختر المشكلة من القائمة.";
      return "";
    }
  };

  function setFieldError(field, message) {
    var wrapper = field.closest(".field");
    var errorEl = document.querySelector('[data-error-for="' + field.name + '"]');
    if (wrapper) wrapper.classList.toggle("has-error", Boolean(message));
    if (errorEl) errorEl.textContent = message;
  }

  function validateField(field) {
    var rule = rules[field.name];
    if (!rule) return "";
    var message = rule(field.value.trim());
    setFieldError(field, message);
    return message;
  }

  if (form) {
    var fields = ["name", "phone", "device", "issue"].map(function (name) {
      return form.elements[name];
    });

    fields.forEach(function (field) {
      field.addEventListener("blur", function () { validateField(field); });
      field.addEventListener("input", function () {
        if (field.closest(".field").classList.contains("has-error")) validateField(field);
      });
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      formNote.classList.remove("ok");
      formNote.textContent = "";

      var firstInvalid = null;
      fields.forEach(function (field) {
        var message = validateField(field);
        if (message && !firstInvalid) firstInvalid = field;
      });

      if (firstInvalid) {
        firstInvalid.focus();
        formNote.textContent = "فيه بيانات ناقصة فوق، صحّحها وبعدين ابعت.";
        return;
      }

      var name = form.elements.name.value.trim();
      var phone = form.elements.phone.value.trim();
      var device = form.elements.device.value.trim();
      var issue = form.elements.issue.value;
      var notes = form.elements.notes.value.trim();

      var lines = [
        "حجز صيانة — فيكس",
        "الاسم: " + name,
        "الموبايل: " + phone,
        "الجهاز: " + device,
        "المشكلة: " + issue
      ];
      if (notes) lines.push("ملاحظات: " + notes);

      var url = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(lines.join("\n"));

      formNote.textContent = "تمام يا " + name + "، فتحنا لك رسالة واتساب فيها تفاصيل الحجز — ابعتها وهنرد عليك بتأكيد الموعد.";
      formNote.classList.add("ok");

      var win = window.open(url, "_blank", "noopener");
      if (!win) {
        formNote.textContent = "تمام يا " + name + "، بس المتصفح منع فتح واتساب. كلمنا على " + WHATSAPP_NUMBER + " وابعت نفس التفاصيل.";
      }
    });
  }
})();
