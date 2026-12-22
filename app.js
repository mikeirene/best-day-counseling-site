/**
 * Best Day Counseling — Renders site-config.js and handles UI interactions
 */

(function () {
  const cfg = window.SITE_CONFIG;
  if (!cfg) return;

  const $ = (id) => document.getElementById(id);

  // Safely escape text, then convert *word* into softly highlighted editorial spans
  function renderHighlightedText(text) {
    const escaped = text
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
    return escaped.replace(
      /\*([^*]+)\*/g,
      '<span class="word-highlight">$1</span>'
    );
  }

  // 1. Toggleable & Dismissible "I'm Full" Banner (Jaree Basgall-inspired)
  const bannerEl = $("availability-banner");
  const bannerTextEl = $("availability-banner-text");
  const bannerCloseEl = $("banner-close");
  if (cfg.availabilityBanner && cfg.availabilityBanner.isFull) {
    bannerTextEl.textContent = cfg.availabilityBanner.message;
    bannerEl.hidden = false;
  } else if (bannerEl) {
    bannerEl.hidden = true;
  }

  if (bannerCloseEl && bannerEl) {
    bannerCloseEl.addEventListener("click", () => {
      bannerEl.hidden = true;
    });
  }

  // 2. Brand & Hero
  $("brand-name").textContent = cfg.practice.name;
  $("hero-eyebrow").textContent = cfg.hero.scriptGreeting;
  $("hero-heading").innerHTML = renderHighlightedText(cfg.hero.headline);
  $("hero-subheadline").textContent = cfg.hero.subheadline;
  $("hero-primary-cta").textContent = cfg.hero.primaryCta;
  $("hero-secondary-cta").textContent = cfg.hero.secondaryCta;
  $("hero-meta").textContent = `${cfg.practice.clinicianName}, ${cfg.practice.credentials}  ·  ${cfg.practice.location}`;

  // 3. About
  const headshotEl = $("about-headshot");
  headshotEl.src = cfg.practice.headshotFile;
  headshotEl.alt = cfg.practice.headshotAlt;

  $("about-eyebrow").textContent = cfg.about.scriptEyebrow;
  $("about-heading").textContent = cfg.about.heading;
  $("about-subheading").textContent = cfg.about.subheading;

  const aboutParas = $("about-paragraphs");
  cfg.about.paragraphs.forEach((text) => {
    const p = document.createElement("p");
    p.textContent = text;
    aboutParas.appendChild(p);
  });

  const highlightsEl = $("about-highlights");
  cfg.about.highlights.forEach((item) => {
    const wrap = document.createElement("div");
    const dt = document.createElement("dt");
    dt.textContent = item.label;
    const dd = document.createElement("dd");
    dd.textContent = item.value;
    wrap.append(dt, dd);
    highlightsEl.appendChild(wrap);
  });

  // 4. Services, NPE Spotlight Tab & Populations
  $("services-eyebrow").textContent = cfg.services.scriptEyebrow;
  $("services-heading").textContent = cfg.services.heading;
  $("services-intro").textContent = cfg.services.intro;

  const tabGeneral = $("tab-general");
  const tabNpe = $("tab-npe");
  const panelGeneral = $("panel-general");
  const panelNpe = $("panel-npe");

  function activateServiceTab(target) {
    const showNpe = target === "npe";
    tabGeneral.classList.toggle("is-active", !showNpe);
    tabGeneral.setAttribute("aria-selected", String(!showNpe));
    panelGeneral.hidden = showNpe;

    tabNpe.classList.toggle("is-active", showNpe);
    tabNpe.setAttribute("aria-selected", String(showNpe));
    panelNpe.hidden = !showNpe;
  }

  if (tabGeneral && tabNpe) {
    tabGeneral.addEventListener("click", () => activateServiceTab("general"));
    tabNpe.addEventListener("click", () => activateServiceTab("npe"));
  }

  const specialtiesGrid = $("specialties-grid");
  cfg.services.specialties.forEach((spec) => {
    const card = document.createElement("article");
    card.className = "specialty-card";
    const h3 = document.createElement("h3");
    h3.textContent = spec.title;
    const p = document.createElement("p");
    p.textContent = spec.description;
    card.append(h3, p);

    if (spec.linksToNpeTab) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "card-tab-link";
      btn.textContent = "Learn more about NPE support →";
      btn.addEventListener("click", () => {
        activateServiceTab("npe");
        tabNpe.scrollIntoView({ behavior: "smooth", block: "nearest" });
      });
      card.appendChild(btn);
    }

    specialtiesGrid.appendChild(card);
  });

  // Populate dedicated NPE / Family DNA Surprises tab
  if (cfg.services.npeSpotlight) {
    const npe = cfg.services.npeSpotlight;
    $("npe-eyebrow").textContent = npe.eyebrow;
    $("npe-title").textContent = npe.title;
    $("npe-lead").textContent = npe.lead;

    const npeParas = $("npe-paragraphs");
    npe.paragraphs.forEach((text) => {
      const p = document.createElement("p");
      p.textContent = text;
      npeParas.appendChild(p);
    });

    $("npe-cta").textContent = npe.ctaText;
    $("npe-themes-title").textContent = npe.themesTitle;

    const themesList = $("npe-themes-list");
    npe.themes.forEach((theme) => {
      const li = document.createElement("li");
      li.textContent = theme;
      themesList.appendChild(li);
    });
  }

  $("populations-title").textContent = cfg.services.populationsTitle;
  const popList = $("populations-list");
  cfg.services.populations.forEach((pop) => {
    const li = document.createElement("li");
    li.textContent = pop;
    popList.appendChild(li);
  });

  $("approaches-title").textContent = cfg.services.approachesTitle;
  const appList = $("approaches-list");
  cfg.services.approaches.forEach((approach) => {
    const li = document.createElement("li");
    li.textContent = approach;
    appList.appendChild(li);
  });

  // 5. Payment & Insurance (In-Network Insurance rendered first)
  $("rates-eyebrow").textContent = cfg.rates.scriptEyebrow;
  $("rates-heading").textContent = cfg.rates.heading;
  $("rates-intro").textContent = cfg.rates.intro;

  $("in-network-heading").textContent = cfg.rates.inNetworkHeading;
  $("in-network-intro").textContent = cfg.rates.inNetworkIntro;

  const planList = $("in-network-plans");
  cfg.rates.inNetworkPlans.forEach((plan) => {
    const li = document.createElement("li");
    li.textContent = plan;
    planList.appendChild(li);
  });

  const feeList = $("fee-list");
  cfg.rates.sessionFees.forEach((fee) => {
    const row = document.createElement("div");
    row.className = "fee-item";

    const dt = document.createElement("dt");
    dt.className = "fee-label";
    dt.textContent = fee.label;
    if (fee.note) {
      const note = document.createElement("span");
      note.className = "fee-note";
      note.textContent = fee.note;
      dt.appendChild(note);
    }

    const dd = document.createElement("dd");
    dd.className = "fee-price";
    dd.textContent = fee.price;

    row.append(dt, dd);
    feeList.appendChild(row);
  });

  $("payment-methods").textContent = cfg.rates.paymentMethods;
  $("insurance-heading").textContent = cfg.rates.insuranceHeading;

  const insParas = $("insurance-paragraphs");
  cfg.rates.insuranceParagraphs.forEach((text) => {
    const p = document.createElement("p");
    p.textContent = text;
    insParas.appendChild(p);
  });

  $("gfe-text").textContent = cfg.rates.goodFaithEstimate;

  // 6. Reading Recs (Minimalist Text List Grouped by Topic)
  $("books-eyebrow").textContent = cfg.books.scriptEyebrow;
  $("books-heading").textContent = cfg.books.heading;
  $("books-intro").textContent = cfg.books.intro;

  const booksGroups = $("books-groups");
  cfg.books.groups.forEach((group) => {
    const section = document.createElement("div");
    section.className = "book-group";

    const title = document.createElement("h3");
    title.className = "book-group-title";
    title.textContent = group.topic;

    const ul = document.createElement("ul");
    ul.className = "book-list";

    group.items.forEach((book) => {
      const li = document.createElement("li");
      li.className = "book-item";

      const spanTitle = document.createElement("span");
      spanTitle.className = "book-title";
      spanTitle.textContent = book.title;

      const spanAuthor = document.createElement("span");
      spanAuthor.className = "book-author";
      spanAuthor.textContent = book.author;

      if (book.isPlaceholder || !book.url) {
        const placeholder = document.createElement("div");
        placeholder.className = "book-placeholder";
        placeholder.append(spanTitle, spanAuthor);
        li.appendChild(placeholder);
      } else {
        const a = document.createElement("a");
        a.className = "book-link";
        a.href = book.url;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.append(spanTitle, spanAuthor);
        li.appendChild(a);
      }

      ul.appendChild(li);
    });

    section.append(title, ul);
    booksGroups.appendChild(section);
  });

  // Click-to-Expand Reading Recommendations Toggle
  const booksToggle = $("books-toggle");
  const booksToggleLabel = $("books-toggle-label");
  const booksCollapsible = $("books-collapsible");

  function setBooksExpanded(expanded) {
    if (!booksToggle || !booksCollapsible) return;
    booksCollapsible.hidden = !expanded;
    booksToggle.setAttribute("aria-expanded", String(expanded));
    if (booksToggleLabel) {
      booksToggleLabel.textContent = expanded
        ? "Hide Reading Recommendations"
        : "View Reading Recommendations";
    }
  }

  if (booksToggle && booksCollapsible) {
    booksToggle.addEventListener("click", () => {
      const isExpanded = booksToggle.getAttribute("aria-expanded") === "true";
      setBooksExpanded(!isExpanded);
    });

    // If visitor clicks "Reading Recs" in the nav or footer, expand automatically
    document.querySelectorAll('a[href="#reading-recs"]').forEach((link) => {
      link.addEventListener("click", () => setBooksExpanded(true));
    });
  }

  // 7. Contact & Footer
  $("contact-eyebrow").textContent = cfg.contact.scriptEyebrow;
  $("contact-heading").textContent = cfg.contact.heading;
  $("contact-intro").textContent = cfg.contact.intro;

  const emailLink = $("contact-email-link");
  emailLink.href = `mailto:${cfg.practice.email}`;
  emailLink.textContent = cfg.practice.email;

  $("contact-location").textContent = cfg.practice.location;
  $("contact-privacy-note").textContent = cfg.contact.privacyNote;
  $("web3forms-key").value = cfg.practice.web3formsAccessKey || "";

  $("footer-brand").textContent = cfg.practice.name;
  $("footer-sub").textContent = `${cfg.practice.clinicianName}, ${cfg.practice.credentials} · ${cfg.practice.location}`;
  $("footer-year").textContent = String(new Date().getFullYear());

  // Mobile Navigation Toggle
  const navToggle = $("nav-toggle");
  const siteNav = $("site-nav");
  if (navToggle && siteNav) {
    navToggle.addEventListener("click", () => {
      const isOpen = siteNav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    siteNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        siteNav.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Subtle Scroll Reveal Nicety
  if ("IntersectionObserver" in window) {
    document.documentElement.classList.add("js-reveal-ready");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: "0px 0px 80px 0px" }
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
  }

  // Floating Back-to-Top Button
  const backToTopBtn = $("back-to-top");
  if (backToTopBtn) {
    window.addEventListener(
      "scroll",
      () => {
        backToTopBtn.hidden = window.scrollY < 480;
      },
      { passive: true }
    );
    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // Contact Form Submission (Web3Forms)
  const form = $("contact-form");
  const statusEl = $("form-status");
  const submitBtn = $("contact-submit");

  if (form) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      statusEl.className = "form-status";
      statusEl.textContent = "";

      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      const key = (cfg.practice.web3formsAccessKey || "").trim();
      if (!key || key === "YOUR_WEB3FORMS_ACCESS_KEY") {
        statusEl.className = "form-status is-error";
        statusEl.textContent =
          "The form is almost ready! Add your free Web3Forms access key in site-config.js, or email " +
          cfg.practice.email +
          " directly.";
        return;
      }

      submitBtn.disabled = true;
      submitBtn.textContent = "Sending…";

      try {
        const formData = new FormData(form);
        const response = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          body: formData,
        });
        const result = await response.json();

        if (response.ok && result.success) {
          form.reset();
          statusEl.className = "form-status is-success";
          statusEl.textContent =
            "Thank you for reaching out. Your message has been sent—I’ll be in touch within 1–2 business days.";
        } else {
          throw new Error(result.message || "Submission failed");
        }
      } catch (_err) {
        statusEl.className = "form-status is-error";
        statusEl.textContent =
          "Something went wrong sending your message. Please email " +
          cfg.practice.email +
          " directly.";
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = "Send Message";
      }
    });
  }
})();
