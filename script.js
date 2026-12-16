(function () {
  "use strict";

  /* ── 1. THEME TOGGLE (DARK DEFAULT, PERSISTED) ─────────────────────────── */
  const root = document.documentElement;
  const themeBtn = document.getElementById("theme-toggle");
  const sunIcon = document.getElementById("icon-sun");
  const moonIcon = document.getElementById("icon-moon");

  function applyTheme(mode) {
    root.setAttribute("data-theme", mode);
    const isDark = mode === "dark";
    if (sunIcon) sunIcon.style.display = isDark ? "block" : "none";
    if (moonIcon) moonIcon.style.display = isDark ? "none" : "block";
    if (themeBtn) {
      const label = "Switch to " + (isDark ? "light" : "dark") + " mode";
      themeBtn.setAttribute("aria-label", label);
      themeBtn.setAttribute("title", label);
    }
  }

  let savedTheme = "dark";
  try {
    savedTheme = localStorage.getItem("iamjovani-theme") || "dark";
  } catch (_) {}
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
      cmd: "lnkd.in/p/emW2G92r  —  AWS Cognito Post #01",
      copy: "https://lnkd.in/p/emW2G92r",
      extLabel: "Open LinkedIn Post ↗",
      extHref: "https://lnkd.in/p/emW2G92r",
      external: true
    },
    github: {
      cmd: "github.com/iamjovani  —  Projects & Code",
      copy: "https://github.com/iamjovani",
      extLabel: "Open GitHub ↗",
      extHref: "https://github.com/iamjovani",
      external: true
    },
    email: {
      cmd: "jovani.17@hotmail.com  —  Direct Contact",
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

  /* ── 4. HERO INTERACTIVE FOCUS CARD ────────────────────────────────────── */
  const FOCUS_TABS = [
    {
      title: "AWS Identity & Cognito",
      unit: "Post #01 focus · managed auth & least-privilege access",
      ticks: ["0%", "25%", "50%", "75%", "100%"],
      rows: [
        { name: "AWS Cognito", sub: "User Pools", val: "Post #01", pct: 96, accent: true },
        { name: "IAM & Roles", sub: "least privilege", val: "Core", pct: 88 },
        { name: "OAuth2 / JWT", sub: "token flow", val: "Active", pct: 82 },
        { name: "API Auth", sub: "authorizers", val: "Active", pct: 76 }
      ],
      footnote: "Documenting real cloud identity and auth patterns on LinkedIn (@iamjovani)."
    },
    {
      title: "Cloud Architecture",
      unit: "AWS certified · expanding into Microsoft Azure",
      ticks: ["0%", "25%", "50%", "75%", "100%"],
      rows: [
        { name: "Security", sub: "IAM, Cognito", val: "Priority", pct: 95, accent: true },
        { name: "Reliability", sub: "resilient design", val: "Core", pct: 86 },
        { name: "Cost Clarity", sub: "right-sizing", val: "Core", pct: 80 },
        { name: "Azure", sub: "multi-cloud", val: "Learning", pct: 55 }
      ],
      footnote: "Grounded in cloud architecture best practices across AWS and Azure."
    },
    {
      title: "Full-Stack & AI Systems",
      unit: "application code behind cloud architecture",
      ticks: ["0%", "25%", "50%", "75%", "100%"],
      rows: [
        { name: "Python & APIs", sub: "Flask, backend", val: "Primary", pct: 94, accent: true },
        { name: "JavaScript", sub: "web & UI", val: "Core", pct: 88 },
        { name: "Java & SQL", sub: "services, data", val: "Core", pct: 84 },
        { name: "ML & AI", sub: "neural nets", val: "Applied", pct: 78 }
      ],
      footnote: "Architecture backed by practical full-stack, database, and AI builds."
    },
    {
      title: "Credentials",
      unit: "academic foundation & cloud certification",
      ticks: ["BSc", "AWS", "MSc"],
      rows: [
        { name: "AWS SAA", sub: "Amazon Web Services", val: "Certified", pct: 100, accent: true },
        { name: "MSc CS", sub: "Univ. of East London", val: "Earned", pct: 100 },
        { name: "BSc CS", sub: "UWI", val: "Earned", pct: 100 },
        { name: "Azure", sub: "Microsoft Cloud", val: "Learning", pct: 45 }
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
          '<div class="b-bench-row">' +
          '<div class="b-bench-label"><strong>' + r.name + "</strong><span>" + r.sub + "</span></div>" +
          '<div class="b-bench-track"><div class="b-bench-bar' +
          (r.accent ? " is-accent" : "") +
          '" style="width:' + r.pct + '%"></div></div>' +
          '<div class="b-bench-val' + (r.accent ? " is-accent" : "") + '">' + r.val + "</div>" +
          "</div>"
        );
      })
      .join("");

    const ticksHtml = data.ticks
      .map(function (t) {
        return "<span>" + t + "</span>";
      })
      .join("");

    benchBody.innerHTML =
      '<div class="b-bench-head"><h3>' + data.title + "</h3><p>" + data.unit + "</p></div>" +
      '<div class="b-bench-rows">' + rowsHtml + "</div>" +
      '<div class="b-bench-ticks">' + ticksHtml + "</div>" +
      '<div class="b-bench-foot">' +
      "<p>" + data.footnote + "</p>" +
      '<div class="b-bench-actions">' +
      '<button type="button" id="bench-replay">▶ replay</button>' +
      '<a href="https://lnkd.in/p/emW2G92r" target="_blank" rel="noopener noreferrer">read post #01 ↗</a>' +
      "</div></div>";

    const replayBtn = document.getElementById("bench-replay");
    if (replayBtn) {
      replayBtn.addEventListener("click", function () {
        renderBench(activeFocusIdx);
      });
    }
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
