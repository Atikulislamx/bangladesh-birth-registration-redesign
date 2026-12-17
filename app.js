/* Bangladesh Birth Registration Redesign — prototype interactions.
   Demo only: nothing is collected, stored, or transmitted. */
(function () {
  "use strict";

  var BN_DIGITS = "০১২৩৪৫৬৭৮৯";
  function toEnglishDigits(value) {
    return String(value).replace(/[০-৯]/g, function (d) {
      return String(BN_DIGITS.indexOf(d));
    });
  }

  /* Decorative QR-style pattern (does not encode data) */
  var QR_PATTERN = [
    "1110101",
    "1011101",
    "1110010",
    "0001011",
    "1011100",
    "0100011",
    "1110101"
  ];
  document.querySelectorAll("[data-qr]").forEach(function (qr) {
    QR_PATTERN.forEach(function (row) {
      row.split("").forEach(function (cell) {
        var i = document.createElement("i");
        if (cell === "1") i.className = "on";
        qr.appendChild(i);
      });
    });
  });

  /* Text-size toggle */
  var toggle = document.getElementById("text-size-toggle");
  if (toggle) {
    toggle.addEventListener("click", function () {
      var large = document.body.classList.toggle("large-text");
      toggle.setAttribute("aria-pressed", String(large));
      toggle.textContent = large ? "লেখা স্বাভাবিক করুন" : "লেখা বড় করুন";
    });
  }

  /* Demo dialog for prototype-only actions */
  var dialog = document.getElementById("demo-dialog");
  var dialogText = document.getElementById("demo-dialog-text");
  var dialogClose = document.getElementById("demo-dialog-close");
  document.querySelectorAll("[data-demo]").forEach(function (el) {
    el.addEventListener("click", function (event) {
      event.preventDefault();
      if (dialog && typeof dialog.showModal === "function") {
        dialogText.textContent = el.getAttribute("data-demo");
        dialog.showModal();
      } else {
        window.alert(el.getAttribute("data-demo"));
      }
    });
  });
  if (dialogClose && dialog) {
    dialogClose.addEventListener("click", function () { dialog.close(); });
  }

  /* Homepage service search */
  var search = document.getElementById("service-search");
  var grid = document.getElementById("service-grid");
  var noResults = document.getElementById("no-results");
  if (search && grid) {
    search.addEventListener("input", function () {
      var query = search.value.trim();
      var visible = 0;
      grid.querySelectorAll(".service-card").forEach(function (card) {
        var match = !query || card.textContent.indexOf(query) !== -1;
        card.style.display = match ? "" : "none";
        if (match) visible += 1;
      });
      if (noResults) noResults.style.display = visible === 0 ? "block" : "none";
    });
  } else if (search) {
    search.addEventListener("keydown", function (event) {
      if (event.key === "Enter") window.location.href = "index.html#services";
    });
  }

  /* Tabs (inner page) */
  var tabVerify = document.getElementById("tab-verify");
  var tabStatus = document.getElementById("tab-status");
  var panelVerify = document.getElementById("panel-verify");
  var panelStatus = document.getElementById("panel-status");
  function selectTab(which) {
    var verify = which === "verify";
    tabVerify.setAttribute("aria-selected", String(verify));
    tabStatus.setAttribute("aria-selected", String(!verify));
    panelVerify.hidden = !verify;
    panelStatus.hidden = verify;
  }
  if (tabVerify && tabStatus) {
    tabVerify.addEventListener("click", function () { selectTab("verify"); });
    tabStatus.addEventListener("click", function () { selectTab("status"); });
    if (window.location.hash === "#status") selectTab("status");
  }

  function setError(input, errorEl, message) {
    if (message) {
      errorEl.textContent = "⚠ " + message;
      errorEl.classList.add("show");
      input.setAttribute("aria-invalid", "true");
      return false;
    }
    errorEl.textContent = "";
    errorEl.classList.remove("show");
    input.removeAttribute("aria-invalid");
    return true;
  }

  /* Certificate verification (demo) */
  var verifyForm = document.getElementById("verify-form");
  if (verifyForm) {
    verifyForm.addEventListener("submit", function (event) {
      event.preventDefault();
      var brn = document.getElementById("brn");
      var dob = document.getElementById("dob");
      var result = document.getElementById("verify-result");

      var brnDigits = toEnglishDigits(brn.value).replace(/\D/g, "");
      var okBrn = setError(
        brn,
        document.getElementById("brn-error"),
        brnDigits.length === 17 ? "" : "১৭ ডিজিটের সঠিক নম্বর দিন"
      );

      var dobValue = toEnglishDigits(dob.value).trim();
      var dobMatch = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(dobValue);
      var dobValid = false;
      if (dobMatch) {
        var day = Number(dobMatch[1]);
        var month = Number(dobMatch[2]);
        var year = Number(dobMatch[3]);
        var date = new Date(year, month - 1, day);
        dobValid =
          date.getFullYear() === year &&
          date.getMonth() === month - 1 &&
          date.getDate() === day &&
          year >= 1900 &&
          date <= new Date();
      }
      var okDob = setError(
        dob,
        document.getElementById("dob-error"),
        dobValid ? "" : "সঠিক জন্ম তারিখ দিন (দিন/মাস/বছর)"
      );

      if (okBrn && okDob) {
        result.classList.add("show");
        result.scrollIntoView({ behavior: "smooth", block: "nearest" });
      } else {
        result.classList.remove("show");
        (okBrn ? dob : brn).focus();
      }
    });
  }

  /* Application status (demo) */
  var statusForm = document.getElementById("status-form");
  if (statusForm) {
    statusForm.addEventListener("submit", function (event) {
      event.preventDefault();
      var appNo = document.getElementById("app-no");
      var value = toEnglishDigits(appNo.value).trim().toUpperCase();
      var valid = /^BDR-\d{4}-\d{6}$/.test(value);
      var ok = setError(
        appNo,
        document.getElementById("app-error"),
        valid ? "" : "সঠিক আবেদন নম্বর দিন (যেমন: BDR-2026-000123)"
      );
      document.getElementById("status-result").hidden = !ok;
      document.getElementById("current-step").hidden = !ok;
      if (!ok) appNo.focus();
    });
  }
})();
