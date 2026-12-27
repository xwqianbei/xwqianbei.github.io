(function () {
  "use strict";

  const STORAGE_KEY = "xw-lang-mode";
  const VALID_MODES = new Set(["bi", "zh", "en"]);
  const TITLES = {
    bi: "熊伟 (Wei Xiong) — 个人主页 / Personal Homepage",
    zh: "熊伟 (Wei Xiong) — 个人主页",
    en: "Wei Xiong (熊伟) — Personal Homepage"
  };

  const root = document.documentElement;
  const langButtons = Array.from(document.querySelectorAll("[data-lang-btn]"));
  const topnav = document.getElementById("topnav");
  const navLinks = Array.from(document.querySelectorAll('.topnav nav a[href^="#"]'));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  function applyLanguageMode(mode, persist) {
    const normalized = VALID_MODES.has(mode) ? mode : "bi";
    root.setAttribute("data-lang-mode", normalized);
    root.setAttribute("lang", normalized === "en" ? "en" : "zh-CN");
    document.title = TITLES[normalized];

    langButtons.forEach((btn) => {
      const isActive = btn.getAttribute("data-lang-btn") === normalized;
      btn.setAttribute("aria-pressed", isActive ? "true" : "false");
    });

    if (persist) {
      try {
        window.localStorage.setItem(STORAGE_KEY, normalized);
      } catch (e) {
        // Ignore storage restrictions
      }
      try {
        const url = new URL(window.location.href);
        url.searchParams.set("lang", normalized);
        window.history.replaceState(null, "", url.toString());
      } catch (e) {
        // Ignore history restrictions on file:// URLs
      }
    }
  }

  // Sync button pressed state with initial attribute applied in <head>
  const initialMode = root.getAttribute("data-lang-mode") || "bi";
  applyLanguageMode(initialMode, false);

  langButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      applyLanguageMode(btn.getAttribute("data-lang-btn"), true);
    });
  });

  // Sticky topbar shadow state
  function syncScrollShadow() {
    if (!topnav) return;
    topnav.classList.toggle("is-scrolled", window.scrollY > 12);
  }

  window.addEventListener("scroll", syncScrollShadow, { passive: true });
  syncScrollShadow();

  // Scroll-spy active nav indicator
  if ("IntersectionObserver" in window && sections.length) {
    const linkById = new Map(
      navLinks.map((link) => [link.getAttribute("href").slice(1), link])
    );

    let activeId = sections[0].id;

    const setActive = (id) => {
      if (!id || !linkById.has(id)) return;
      activeId = id;
      navLinks.forEach((link) => {
        const current = link.getAttribute("href") === "#" + id;
        link.classList.toggle("is-active", current);
        if (current) {
          link.setAttribute("aria-current", "location");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActive(visible[0].target.id);
        }
      },
      {
        rootMargin: "-90px 0px -60% 0px",
        threshold: 0
      }
    );

    sections.forEach((section) => observer.observe(section));
    setActive(activeId);
  }
})();
