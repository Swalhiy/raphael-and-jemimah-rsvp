(() => {
  const config = window.EVENT_CONFIG || {};

  // -------------------------------------------------------------------------
  // Toast Helper
  // -------------------------------------------------------------------------
  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("show");
    }, 2600);
  }

  // -------------------------------------------------------------------------
  // RSVP Deadline Text
  // -------------------------------------------------------------------------
  const deadlineEl = document.getElementById("rsvpDeadlineText");
  if (deadlineEl && config.rsvpDeadline && config.rsvpDeadline.trim()) {
    deadlineEl.textContent = `Kindly RSVP by ${config.rsvpDeadline.trim()}`;
  }

  // -------------------------------------------------------------------------
  // Google Form Embed + New-Tab Fallback Link
  // -------------------------------------------------------------------------
  const directLink = document.getElementById("rsvpDirectLink");
  const iframe = document.getElementById("googleFormIframe");
  const placeholder = document.getElementById("formPlaceholder");

  function buildEmbedUrl(rawUrl) {
    try {
      const url = new URL(rawUrl);
      url.searchParams.set("embedded", "true");
      return url.toString();
    } catch {
      return rawUrl.includes("?")
        ? `${rawUrl}&embedded=true`
        : `${rawUrl}?embedded=true`;
    }
  }

  const formUrl = (config.googleFormUrl || "").trim();

  if (formUrl) {
    if (directLink) {
      directLink.href = formUrl;
    }
    if (iframe && placeholder) {
      iframe.src = buildEmbedUrl(formUrl);
      iframe.hidden = false;
      placeholder.hidden = true;
    }
  } else if (directLink) {
    directLink.addEventListener("click", (event) => {
      event.preventDefault();
      showToast("Add your Google Form URL in config.js to activate this button.");
    });
  }

  // -------------------------------------------------------------------------
  // Live Countdown Timer (Saturday, 13 February 2027 at 12:00 PM SAST)
  // -------------------------------------------------------------------------
  const targetDate = new Date(config.eventDateISO || "2027-02-13T12:00:00+02:00");
  const daysEl = document.getElementById("cd-days");
  const hoursEl = document.getElementById("cd-hours");
  const minsEl = document.getElementById("cd-mins");
  const secsEl = document.getElementById("cd-secs");

  function pad(num) {
    return String(num).padStart(2, "0");
  }

  function updateCountdown() {
    const now = new Date();
    const diff = targetDate.getTime() - now.getTime();

    if (diff <= 0) {
      if (daysEl) daysEl.textContent = "00";
      if (hoursEl) hoursEl.textContent = "00";
      if (minsEl) minsEl.textContent = "00";
      if (secsEl) secsEl.textContent = "00";
      return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const mins = Math.floor((diff / (1000 * 60)) % 60);
    const secs = Math.floor((diff / 1000) % 60);

    if (daysEl) daysEl.textContent = String(days);
    if (hoursEl) hoursEl.textContent = pad(hours);
    if (minsEl) minsEl.textContent = pad(mins);
    if (secsEl) secsEl.textContent = pad(secs);
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);

  // -------------------------------------------------------------------------
  // Interactive Colour Swatches (Click to Copy Hex)
  // -------------------------------------------------------------------------
  const swatches = document.querySelectorAll(".swatch-card");
  swatches.forEach((btn) => {
    btn.addEventListener("click", async () => {
      const hex = btn.dataset.color || "";
      const name = btn.dataset.name || "Colour";
      try {
        await navigator.clipboard.writeText(hex);
        showToast(`${name} (${hex}) copied to clipboard`);
      } catch {
        showToast(`${name}: ${hex}`);
      }
    });
  });

  // -------------------------------------------------------------------------
  // Add to Calendar (.ics Download)
  // -------------------------------------------------------------------------
  const calBtn = document.getElementById("addToCalendarBtn");
  if (calBtn) {
    calBtn.addEventListener("click", () => {
      const ev = config.calendarEvent || {};
      const title = ev.title || "Raphael & Jemimah — Lobola Day Celebration";
      const description =
        ev.description ||
        "Lobola Day Celebration for Raphael Chitambira & Jemimah Kandemiiri.";
      const location = ev.location || "77 Rennie Road, Benoni North AH";
      const startDT = ev.startDateTimeUTC || "20270213T100000Z";
      const endDT = ev.endDateTimeUTC || "20270213T170000Z";

      const ics = [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "PRODID:-//RaphaelAndJemimah//LobolaDay//EN",
        "BEGIN:VEVENT",
        `DTSTART:${startDT}`,
        `DTEND:${endDT}`,
        `SUMMARY:${title}`,
        `DESCRIPTION:${description}`,
        `LOCATION:${location}`,
        "END:VEVENT",
        "END:VCALENDAR",
      ].join("\r\n");

      const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "raphael-and-jemimah-lobola-day.ics";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      showToast("Calendar invite downloaded");
    });
  }

  // -------------------------------------------------------------------------
  // Banking Details Copy Buttons
  // -------------------------------------------------------------------------
  document.querySelectorAll(".copy-mini-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const value = btn.dataset.copy || "";
      const label = btn.dataset.label || "Detail";
      try {
        await navigator.clipboard.writeText(value);
        showToast(`${label} copied: ${value}`);
      } catch {
        showToast(`${label}: ${value}`);
      }
    });
  });

  const copyAllBankBtn = document.getElementById("copyBankDetailsBtn");
  if (copyAllBankBtn) {
    copyAllBankBtn.addEventListener("click", async () => {
      const detailsText = [
        "Account Holder: Mr RT Chitambira",
        "Account Number: 10013131561",
        "Bank: INVESTEC BANK LIMITED",
        "Branch Name: INVESTEC BANK GRAYSTON DRIVE",
        "Branch Code: 580105",
        "SWIFT/BIC Code: IVESZAJJXXX",
      ].join("\n");
      try {
        await navigator.clipboard.writeText(detailsText);
        showToast("All banking details copied to clipboard");
      } catch {
        showToast("Banking details ready to copy");
      }
    });
  }

  // -------------------------------------------------------------------------
  // Subtle Scroll Reveal
  // -------------------------------------------------------------------------
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("visible"));
  }
})();
