/* BRIDGE Field Guide & Evidence Hub
   Lightweight client-side navigation, live filtering, and zero-tracker mailto helper.
   Zero cookies, zero analytics, zero login walls. */

(function () {
  "use strict";

  // Mobile navigation toggle
  var toggle = document.querySelector("[data-nav-toggle]");
  var nav = document.querySelector("[data-nav-links]");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var expanded = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!expanded));
      nav.classList.toggle("is-open", !expanded);
    });
  }

  // Live filter for Glossary and Running Reference Guide pages
  var searchInput = document.querySelector("[data-filter-input]");
  var countEl = document.querySelector("[data-filter-count]");
  if (searchInput) {
    var items = Array.prototype.slice.call(document.querySelectorAll("[data-filter-item]"));
    var updateFilter = function () {
      var q = searchInput.value.trim().toLowerCase();
      var visible = 0;
      items.forEach(function (el) {
        var text = el.textContent.toLowerCase();
        var match = !q || text.indexOf(q) !== -1;
        el.classList.toggle("is-hidden", !match);
        if (match) visible += 1;
      });
      if (countEl) {
        countEl.textContent = q
          ? "Showing " + visible + " of " + items.length + " matching entries."
          : "Showing all " + items.length + " entries.";
      }
    };
    searchInput.addEventListener("input", updateFilter);
    updateFilter();
  }

  // Print button helper
  var printBtns = document.querySelectorAll("[data-print-page]");
  printBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      window.print();
    });
  });

  // Privacy-separated optional Stay-in-Touch form (zero third-party tracking; composes email draft)
  var form = document.querySelector("[data-stay-in-touch-form]");
  if (form) {
    var status = document.querySelector("[data-form-status]");
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var email = (form.querySelector("#sit-email").value || "").trim();
      var firstName = (form.querySelector("#sit-name").value || "").trim();
      var role = (form.querySelector("#sit-role").value || "").trim();
      var consent = form.querySelector("#sit-consent").checked;

      if (!email || !consent) {
        if (status) {
          status.textContent = "Please enter an email address and confirm the consent checkbox to prepare your message.";
        }
        return;
      }

      var lines = [
        "BRIDGE Field Guide & Evidence Hub: Optional Stay-in-Touch",
        "",
        "Email: " + email,
        "First name: " + (firstName || "(not provided)"),
        "Clinical role or organization: " + (role || "(not provided)"),
        "Consent confirmed: Yes, The Wizard Nexus may contact me if related professional trainings or clinical resources become available.",
        "",
        "(No private client information or personal clinical disclosures included.)"
      ];

      var subject = encodeURIComponent("BRIDGE Field Guide Hub: Stay in Touch");
      var body = encodeURIComponent(lines.join("\n"));
      window.location.href = "mailto:connect@thewizardnexus.com?subject=" + subject + "&body=" + body;

      if (status) {
        status.textContent = "Your email client has been opened with a pre-filled opt-in message to connect@thewizardnexus.com. No data was stored in this browser.";
      }
    });
  }
})();
