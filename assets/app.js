/* BRIDGE Field Guide & Evidence Hub (V2)
   Lightweight client-side navigation, faceted filtering, copy-template helper, and zero-tracker mailto helper.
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

  // Faceted pill + live search filter (Glossary, References, Media & Reading)
  var searchInput = document.querySelector("[data-filter-input]");
  var countEl = document.querySelector("[data-filter-count]");
  var pills = Array.prototype.slice.call(document.querySelectorAll("[data-filter-pill]"));
  var items = Array.prototype.slice.call(document.querySelectorAll("[data-filter-item]"));

  if (items.length > 0 && (searchInput || pills.length > 0)) {
    var activeCategory = "all";

    var applyFilters = function () {
      var q = searchInput ? searchInput.value.trim().toLowerCase() : "";
      var visible = 0;

      items.forEach(function (el) {
        var cat = (el.getAttribute("data-category") || "all").toLowerCase();
        var catMatch = activeCategory === "all" || cat === activeCategory;
        var textMatch = !q || el.textContent.toLowerCase().indexOf(q) !== -1;
        var show = catMatch && textMatch;
        el.classList.toggle("is-hidden", !show);
        if (show) visible += 1;
      });

      if (countEl) {
        countEl.textContent =
          q || activeCategory !== "all"
            ? "Showing " + visible + " of " + items.length + " matching entries."
            : "Showing all " + items.length + " entries.";
      }
    };

    if (searchInput) {
      searchInput.addEventListener("input", applyFilters);
    }

    pills.forEach(function (pill) {
      pill.addEventListener("click", function () {
        activeCategory = (pill.getAttribute("data-filter-pill") || "all").toLowerCase();
        pills.forEach(function (p) {
          p.setAttribute("aria-pressed", String(p === pill));
        });
        applyFilters();
      });
    });

    applyFilters();
  }

  // Copy-to-clipboard buttons (e.g., Neutral EHR Chart Note template)
  var copyBtns = document.querySelectorAll("[data-copy-target]");
  copyBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var targetId = btn.getAttribute("data-copy-target");
      var target = document.getElementById(targetId);
      if (!target) return;
      var text = target.textContent.trim();
      var origLabel = btn.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () {
          btn.textContent = "Copied to Clipboard";
          setTimeout(function () {
            btn.textContent = origLabel;
          }, 2200);
        });
      }
    });
  });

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
