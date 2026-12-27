(function () {
  "use strict";

  const VALID_MODES = new Set(["en", "zh", "bi"]);
  const TITLES = {
    en: "Wei Xiong (熊伟) — Personal Homepage",
    zh: "熊伟 (Wei Xiong) — 个人主页",
    bi: "熊伟 (Wei Xiong) — 个人主页 / Personal Homepage"
  };

  const root = document.documentElement;
  const topnav = document.getElementById("topnav");
  const navLinks = Array.from(document.querySelectorAll('.topnav nav a[href^="#"]'));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  // URL-only language mode (?lang=en|zh|bi), defaulting to English
  let mode = "en";
  try {
    const q = new URLSearchParams(window.location.search).get("lang");
    if (VALID_MODES.has(q)) mode = q;
  } catch (e) {}

  root.setAttribute("data-lang-mode", mode);
  root.setAttribute("lang", mode === "en" ? "en" : "zh-CN");
  document.title = TITLES[mode];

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
