(function () {
  "use strict";

  /* ── 1. THEME TOGGLE (RESPECTS SYSTEM LIGHT PREF, PERSISTED) ───────────── */
  const root = document.documentElement;
  const themeBtn = document.getElementById("theme-toggle");
  const sunIcon = document.getElementById("icon-sun");
  const moonIcon = document.getElementById("icon-moon");
  const themeLabel = document.getElementById("theme-label");

  function applyTheme(mode) {
    root.setAttribute("data-theme", mode);
    const isDark = mode === "dark";
    if (sunIcon) sunIcon.style.display = isDark ? "block" : "none";
    if (moonIcon) moonIcon.style.display = isDark ? "none" : "block";
    if (themeLabel) themeLabel.textContent = isDark ? "Light" : "Dark";
    if (themeBtn) {
      const label = "Switch to " + (isDark ? "light" : "dark") + " mode";
      themeBtn.setAttribute("aria-label", label);
      themeBtn.setAttribute("title", label);
    }
  }

  let savedTheme = null;
  try {
    savedTheme = localStorage.getItem("iamjovani-theme");
  } catch (_) {}
  if (!savedTheme) {
    const prefersLight =
      window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: light)").matches;
    savedTheme = prefersLight ? "light" : "dark";
  }
  applyTheme(savedTheme);

  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
      try {
        localStorage.setItem("iamjovani-theme", next);
      } catch (_) {}
    });
  }

  /* ── 2. MOBILE MENU DRAWER ─────────────────────────────────────────────── */
  const mobileBtn = document.getElementById("mobile-toggle");
  const mobileDrawer = document.getElementById("mobile-drawer");

  if (mobileBtn && mobileDrawer) {
    mobileBtn.addEventListener("click", function () {
      const expanded = mobileBtn.getAttribute("aria-expanded") === "true";
      mobileBtn.setAttribute("aria-expanded", String(!expanded));
      mobileBtn.textContent = expanded ? "☰" : "✕";
      mobileDrawer.hidden = expanded;
    });

    mobileDrawer.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        mobileBtn.setAttribute("aria-expanded", "false");
        mobileBtn.textContent = "☰";
        mobileDrawer.hidden = true;
      });
    });
  }

  /* ── 3. HERO SLAB SWITCHER & COPY BUTTON ───────────────────────────────── */
  const SLABS = {
    linkedin: {
      cmd: "lnkd.in/p/emW2G92r · AWS Cognito Post #01",
      copy: "https://lnkd.in/p/emW2G92r",
      extLabel: "Open LinkedIn Post ↗",
      extHref: "https://lnkd.in/p/emW2G92r",
      external: true
    },
    github: {
      cmd: "github.com/iamjovani · Projects & Code",
      copy: "https://github.com/iamjovani",
      extLabel: "Open GitHub ↗",
      extHref: "https://github.com/iamjovani",
      external: true
    },
    email: {
      cmd: "jovani.17@hotmail.com · Direct Contact",
      copy: "jovani.17@hotmail.com",
      extLabel: "Send email ↗",
      extHref: "mailto:jovani.17@hotmail.com",
      external: false
    }
  };

  let activeSlab = "linkedin";
  const slabCode = document.getElementById("hero-slab-code");
  const slabCopyBtn = document.getElementById("hero-slab-copy");
  const slabExtLink = document.getElementById("hero-slab-ext");

  document.querySelectorAll("[data-slab]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      activeSlab = btn.getAttribute("data-slab");
      document.querySelectorAll("[data-slab]").forEach(function (b) {
        const isActive = b === btn;
        b.classList.toggle("active", isActive);
        b.setAttribute("aria-selected", String(isActive));
      });
      const cfg = SLABS[activeSlab];
      if (slabCode && cfg) slabCode.textContent = cfg.cmd;
      if (slabExtLink && cfg) {
        slabExtLink.textContent = cfg.extLabel;
        slabExtLink.setAttribute("href", cfg.extHref);
        if (cfg.external) {
          slabExtLink.setAttribute("target", "_blank");
          slabExtLink.setAttribute("rel", "noopener noreferrer");
        } else {
          slabExtLink.removeAttribute("target");
          slabExtLink.removeAttribute("rel");
        }
      }
    });
  });

  if (slabCopyBtn) {
    slabCopyBtn.addEventListener("click", function () {
      if (!navigator.clipboard) return;
      navigator.clipboard.writeText(SLABS[activeSlab].copy).then(function () {
        slabCopyBtn.textContent = "Copied ✓";
        setTimeout(function () {
          slabCopyBtn.textContent = "Copy";
        }, 1800);
      });
    });
  }

  /* ── 4. HERO INTERACTIVE ARCHITECTURE MANIFEST CARD ────────────────────── */
  const FOCUS_TABS = [
    {
      title: "AWS Identity & Cognito",
      unit: "Post #01 · managed auth & least-privilege boundaries",
      rows: [
        { name: "AWS Cognito", detail: "User pools & hosted authentication", badge: "Post #01", accent: true },
        { name: "OAuth2 / JWT", detail: "Stateless token verification at API edge", badge: "Pattern" },
        { name: "IAM Roles", detail: "Scoped least-privilege service access", badge: "Core" },
        { name: "Write-up", detail: "Published on LinkedIn (@iamjovani)", badge: "Live" }
      ],
      footnote: "Documenting real cloud identity and auth patterns on LinkedIn (@iamjovani)."
    },
    {
      title: "Cloud Architecture",
      unit: "AWS certified today · expanding into Microsoft Azure",
      rows: [
        { name: "AWS Cloud", detail: "Solutions Architect – Associate certified", badge: "Certified", accent: true },
        { name: "Microsoft Azure", detail: "Mapping IAM, compute & identity patterns", badge: "Learning" },
        { name: "Security First", detail: "Clear trust boundaries from day one", badge: "Principle" },
        { name: "Cost Clarity", detail: "Managed services & right-sized defaults", badge: "Principle" }
      ],
      footnote: "Grounded in cloud architecture best practices across AWS and Azure."
    },
    {
      title: "Engineering Stack",
      unit: "Core go-to languages & frameworks behind the cloud builds",
      rows: [
        { name: "TypeScript & JS", detail: "Full-stack web apps & typed UI architecture", badge: "Primary", accent: true },
        { name: "React", detail: "Component-driven interfaces & web apps", badge: "Primary" },
        { name: "C#", detail: "Backend services, APIs & enterprise systems", badge: "Primary" },
        { name: "SQL & Cloud", detail: "Relational data, AWS & Azure integration", badge: "Core" }
      ],
      footnote: "Day-to-day builds centered on React, TypeScript, JavaScript, and C#."
    },
    {
      title: "Verified Credentials",
      unit: "Academic foundation & cloud certification",
      rows: [
        { name: "AWS SAA", detail: "Amazon Web Services", badge: "Certified", accent: true },
        { name: "MSc CS", detail: "University of East London", badge: "Earned" },
        { name: "BSc CS", detail: "The University of the West Indies", badge: "Earned" },
        { name: "Azure Track", detail: "Microsoft Cloud Architecture", badge: "In Progress" }
      ],
      footnote: "MSc & BSc in Computer Science, AWS Certified SAA, and learning Azure."
    }
  ];

  let activeFocusIdx = 0;
  const benchBody = document.getElementById("bench-body");

  function renderBench(idx) {
    if (!benchBody) return;
    const data = FOCUS_TABS[idx];
    const rowsHtml = data.rows
      .map(function (r) {
        return (
          '<div class="b-spec-row">' +
          '<div class="b-spec-name">' + r.name + "</div>" +
          '<div class="b-spec-detail">' + r.detail + "</div>" +
          '<span class="b-spec-pill' + (r.accent ? " is-accent" : "") + '">' + r.badge + "</span>" +
          "</div>"
        );
      })
      .join("");

    benchBody.innerHTML =
      '<div class="b-bench-head"><h3>' + data.title + "</h3><p>" + data.unit + "</p></div>" +
      '<div class="b-spec-rows">' + rowsHtml + "</div>" +
      '<div class="b-bench-foot">' +
      "<p>" + data.footnote + "</p>" +
      '<div class="b-bench-actions">' +
      '<a href="adr-001-cognito-auth.html">read ADR-001 →</a>' +
      "</div></div>";
  }

  document.querySelectorAll("[data-bench]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      activeFocusIdx = Number(btn.getAttribute("data-bench"));
      document.querySelectorAll("[data-bench]").forEach(function (b) {
        const isActive = b === btn;
        b.classList.toggle("active", isActive);
        b.setAttribute("aria-selected", String(isActive));
      });
      renderBench(activeFocusIdx);
    });
  });

  renderBench(0);

  /* ── 5. STICKY RAIL ACTIVE STATE ON HOVER / CLICK ──────────────────────── */
  const railLinks = document.querySelectorAll(".b-kit-rail a");
  document.querySelectorAll(".b-tile[data-rail]").forEach(function (tile) {
    tile.addEventListener("mouseenter", function () {
      const id = tile.getAttribute("data-rail");
      railLinks.forEach(function (a) {
        a.classList.toggle("active", a.getAttribute("data-rail-link") === id);
      });
    });
  });
  railLinks.forEach(function (a) {
    a.addEventListener("click", function () {
      railLinks.forEach(function (other) {
        other.classList.toggle("active", other === a);
      });
    });
  });
})();
