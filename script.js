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

  // =========================================================================
  // NetEase 2026 Annual Report Showcase (After Hours)
  // =========================================================================
  const vinylStage = document.getElementById("vinylStage");
  if (vinylStage) {
    const RECORDS = {
      jay: {
        artist: "周杰伦 · Jay Chou",
        monogram: "JAY",
        sub: "七里香",
        genre: "R&B · MANDOPOP · HIP-HOP",
        quote: "「把旋律折进夜色里，单曲循环是最诚实的情绪坐标」",
        tracks: "飘移 · 七里香 · 晴天 · 我落泪情绪零碎 · 以父之名 · 夜的第七章",
        accent: "#e0315a",
        accent2: "#6c5ce7",
        glow: "rgba(224, 49, 90, 0.28)",
        glow2: "rgba(108, 92, 231, 0.22)"
      },
      khalil: {
        artist: "方大同 · Khalil Fong",
        monogram: "SOUL",
        sub: "特别的人",
        genre: "SOUL · NEO-R&B",
        quote: "「温柔克制的灵魂乐，总能把浮躁按回慢拍」",
        tracks: "特别的人 · 麦恩莉 · Love Song · 三人游",
        accent: "#f59e0b",
        accent2: "#ec4899",
        glow: "rgba(245, 158, 11, 0.26)",
        glow2: "rgba(236, 72, 153, 0.2)"
      },
      david: {
        artist: "陶喆 · David Tao",
        monogram: "DT",
        sub: "流沙",
        genre: "CLASSIC R&B · GROOVE",
        quote: "「像流沙一样松弛的律动，百听不厌的 R&B 启蒙」",
        tracks: "小镇姑娘 · 普通朋友 · 找自己 · 流沙 · 寂寞的季节",
        accent: "#38bdf8",
        accent2: "#6366f1",
        glow: "rgba(56, 189, 248, 0.26)",
        glow2: "rgba(99, 102, 241, 0.22)"
      },
      leehom: {
        artist: "王力宏 · Wang Leehom",
        monogram: "WLH",
        sub: "花田错",
        genre: "CHINKED-OUT · R&B",
        quote: "「前奏一响，就能把自己瞬间拉回那一年的风里」",
        tracks: "心跳 · 唯一 · 你不知道的事 · 花田错 · 大城小爱",
        accent: "#f43f5e",
        accent2: "#fb923c",
        glow: "rgba(244, 63, 94, 0.26)",
        glow2: "rgba(251, 146, 60, 0.2)"
      },
      ronghao: {
        artist: "李荣浩 · Ronghao Li",
        monogram: "LRH",
        sub: "喜剧之王",
        genre: "INDIE POP · BLUES R&B",
        quote: "「带点慵懒与自嘲的都市夜色，适合一个人散步时听」",
        tracks: "喜剧之王 · 恋人 · 李白 · 不将就 · 不说",
        accent: "#6366f1",
        accent2: "#06b6d4",
        glow: "rgba(99, 102, 241, 0.28)",
        glow2: "rgba(6, 182, 212, 0.2)"
      },
      jj: {
        artist: "林俊杰 · JJ Lin",
        monogram: "JJ",
        sub: "新地球",
        genre: "MANDOPOP · R&B",
        quote: "「清澈又极具穿透力的声线，总在副歌处击中情绪」",
        tracks: "可惜没如果 · 新地球 · 爱笑的眼睛 · 记得",
        accent: "#10b981",
        accent2: "#3b82f6",
        glow: "rgba(16, 185, 129, 0.25)",
        glow2: "rgba(59, 130, 246, 0.22)"
      },
      eason: {
        artist: "陈奕迅 · Eason Chan",
        monogram: "DUO",
        sub: "葡萄成熟时",
        genre: "CANTOPOP · STORYTELLING",
        quote: "「每一句都是故事，越到深夜越能听懂其中的留白」",
        tracks: "浮夸 · 无条件 · 葡萄成熟时 · 不要说话 · 明年今日",
        accent: "#a855f7",
        accent2: "#ec4899",
        glow: "rgba(168, 85, 247, 0.28)",
        glow2: "rgba(236, 72, 153, 0.2)"
      },
      cuihua: {
        artist: "翠花不太脆 · Bepoop",
        monogram: "RAP",
        sub: "甘南",
        genre: "HIP-HOP · STORY RAP",
        quote: "「把远方、人情和故事写进节拍里，越听越上头」",
        tracks: "如果 · 门阀 · 鹿港 · 甘南",
        accent: "#f97316",
        accent2: "#eab308",
        glow: "rgba(249, 115, 22, 0.26)",
        glow2: "rgba(234, 179, 8, 0.18)"
      }
    };

    const CHAPTERS = ["vinyl", "cinema", "books", "offline"];
    const toggleBtn = document.getElementById("vinylToggleBtn");
    const playBtn = document.getElementById("vinylPlayBtn");
    const playLabel = document.getElementById("vinylPlayLabel");
    const artistEl = document.getElementById("vinylArtist");
    const quoteEl = document.getElementById("vinylQuote");
    const tracksEl = document.getElementById("vinylTracks");
    const genreEl = document.getElementById("vinylGenre");
    const monogramEl = document.getElementById("vinylMonogram");
    const labelSubEl = document.getElementById("vinylLabelSub");
    const counterEl = document.getElementById("reportCounter");
    const prevBtn = document.getElementById("reportPrevBtn");
    const nextBtn = document.getElementById("reportNextBtn");
    const recordChips = Array.from(vinylStage.querySelectorAll("[data-record]"));
    const tabs = Array.from(vinylStage.querySelectorAll("[data-vinyl-tab]"));
    const panels = Array.from(vinylStage.querySelectorAll("[data-vinyl-panel]"));

    let isPlaying = true;
    let activeChapterIdx = 0;

    function setPlaying(next) {
      isPlaying = next;
      vinylStage.classList.toggle("is-playing", isPlaying);
      if (toggleBtn) toggleBtn.setAttribute("aria-pressed", String(isPlaying));
      if (playBtn) playBtn.setAttribute("aria-pressed", String(isPlaying));
      if (playLabel) {
        playLabel.innerHTML = isPlaying
          ? '<span class="t-zh" lang="zh-CN">旋转中 · 暂停</span><span class="t-en bi-sep" lang="en">Spinning · Pause</span>'
          : '<span class="t-zh" lang="zh-CN">已暂停 · 播放</span><span class="t-en bi-sep" lang="en">Paused · Spin</span>';
      }
    }

    function selectRecord(key) {
      const rec = RECORDS[key];
      if (!rec) return;
      vinylStage.style.setProperty("--vinyl-accent", rec.accent);
      vinylStage.style.setProperty("--vinyl-accent-2", rec.accent2);
      vinylStage.style.setProperty("--vinyl-glow", rec.glow);
      vinylStage.style.setProperty("--vinyl-glow-2", rec.glow2);
      if (artistEl) artistEl.textContent = rec.artist;
      if (quoteEl) quoteEl.textContent = rec.quote;
      if (tracksEl) tracksEl.textContent = rec.tracks;
      if (genreEl) genreEl.textContent = rec.genre;
      if (monogramEl) monogramEl.textContent = rec.monogram;
      if (labelSubEl) labelSubEl.textContent = rec.sub;

      recordChips.forEach((chip) => {
        const active = chip.getAttribute("data-record") === key;
        chip.classList.toggle("is-selected", active);
        chip.setAttribute("aria-pressed", String(active));
      });
      setPlaying(true);
    }

    function setChapter(target) {
      const idx = CHAPTERS.indexOf(target);
      if (idx === -1) return;
      activeChapterIdx = idx;
      tabs.forEach((t) => {
        t.setAttribute("aria-selected", String(t.getAttribute("data-vinyl-tab") === target));
      });
      panels.forEach((p) => {
        p.hidden = p.getAttribute("data-vinyl-panel") !== target;
      });
      if (counterEl) {
        counterEl.textContent = "0" + (idx + 1) + " / 0" + CHAPTERS.length;
      }
    }

    if (toggleBtn) toggleBtn.addEventListener("click", () => setPlaying(!isPlaying));
    if (playBtn) playBtn.addEventListener("click", () => setPlaying(!isPlaying));

    recordChips.forEach((chip) => {
      chip.addEventListener("click", () => selectRecord(chip.getAttribute("data-record")));
    });

    tabs.forEach((tab) => {
      tab.addEventListener("click", () => setChapter(tab.getAttribute("data-vinyl-tab")));
    });

    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        const nextIdx = (activeChapterIdx - 1 + CHAPTERS.length) % CHAPTERS.length;
        setChapter(CHAPTERS[nextIdx]);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        const nextIdx = (activeChapterIdx + 1) % CHAPTERS.length;
        setChapter(CHAPTERS[nextIdx]);
      });
    }
  }
})();
