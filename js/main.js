/**
 * ============================================================================
 * PORTFOLIO INTERACTIONS & RENDERING (Vanilla ES6+)
 * ============================================================================
 * Handles global navigation, social links, image fallbacks, project grid
 * rendering & filtering, project detail pages, lightbox, shop, and about page.
 */

(function () {
  "use strict";

  const prefersReducedMotion = () =>
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------------------
     Helpers: Escaping & Image Colored-Block Fallback
     ------------------------------------------------------------------------ */
  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  const FALLBACK_PALETTE = [
    "#111827",
    "#172033",
    "#13262f",
    "#1e1b2e",
    "#231a18",
    "#16222e"
  ];

  function hashString(str) {
    let hash = 0;
    for (let i = 0; i < str.length; i += 1) {
      hash = (hash << 5) - hash + str.charCodeAt(i);
      hash |= 0;
    }
    return Math.abs(hash);
  }

  function createColoredBlockDataUri(label, width = 1200, height = 900) {
    const bg = FALLBACK_PALETTE[hashString(label || "art") % FALLBACK_PALETTE.length];
    const safeLabel = escapeHtml((label || "Artwork").slice(0, 42));
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
      <rect width="100%" height="100%" fill="${bg}"/>
      <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle"
        font-family="system-ui, -apple-system, sans-serif" font-size="${Math.round(width * 0.022)}"
        fill="#ffffff" opacity="0.72">${safeLabel}</text>
    </svg>`;
    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
  }

  function attachImageFallback(img, label, width = 1200, height = 900) {
    if (!img) return;
    const apply = () => {
      if (img.dataset.fallbackApplied === "1") return;
      img.dataset.fallbackApplied = "1";
      img.src = createColoredBlockDataUri(label || img.alt, width, height);
    };
    img.addEventListener("error", apply);
    if (img.complete && img.naturalWidth === 0 && img.getAttribute("src")) {
      apply();
    }
  }

  function applyFallbacksInContainer(container) {
    if (!container) return;
    container.querySelectorAll("img").forEach((img) => {
      const w = Number(img.getAttribute("width")) || 1200;
      const h = Number(img.getAttribute("height")) || 900;
      attachImageFallback(img, img.dataset.fallbackLabel || img.alt, w, h);
    });
  }

  /* ------------------------------------------------------------------------
     Social Icons (Inline SVG, 18px)
     ------------------------------------------------------------------------ */
  const SOCIAL_ICONS = {
    behance: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M3 7h5.2a2.6 2.6 0 0 1 0 5.2H3V7z"/>
      <path d="M3 12.2h5.7a2.8 2.8 0 0 1 0 5.6H3v-5.6z"/>
      <path d="M14.5 9h5"/>
      <path d="M21 14.5a3.5 3.5 0 1 0-.9 2.3"/>
      <path d="M13.5 14.5H21"/>
    </svg>`,
    linkedin: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/>
      <rect x="2" y="9" width="4" height="12"/>
      <circle cx="4" cy="4" r="2"/>
    </svg>`,
    instagram: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
    </svg>`,
    github: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
    </svg>`,
    email: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <rect x="2" y="4" width="20" height="16" rx="2"/>
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
    </svg>`
  };

  function buildSocialLinksMarkup() {
    const socials = (typeof SITE !== "undefined" && SITE.socials) || {};
    const email = typeof SITE !== "undefined" && SITE.email ? SITE.email : "";

    const items = [
      { key: "behance", label: "Behance", href: socials.behance, external: true },
      { key: "linkedin", label: "LinkedIn", href: socials.linkedin, external: true },
      { key: "instagram", label: "Instagram", href: socials.instagram, external: true },
      { key: "github", label: "GitHub", href: socials.github, external: true },
      { key: "email", label: "Email", href: email ? `mailto:${email}` : "", external: false }
    ];

    return items
      .filter((item) => Boolean(item.href))
      .map((item) => {
        const attrs = item.external ? ` target="_blank" rel="noopener noreferrer"` : "";
        return `<a class="social-link" href="${escapeHtml(item.href)}" aria-label="${item.label}"${attrs}>${SOCIAL_ICONS[item.key]}</a>`;
      })
      .join("");
  }

  function hydrateGlobalChrome() {
    if (typeof SITE === "undefined") return;

    document.querySelectorAll("[data-site-name]").forEach((el) => {
      el.textContent = SITE.name;
    });

    const currentYear = Number(SITE.year) || new Date().getFullYear();
    document.querySelectorAll("[data-footer-copy]").forEach((el) => {
      el.textContent = `© ${currentYear} ${SITE.name}`;
    });

    const socialMarkup = buildSocialLinksMarkup();
    document.querySelectorAll("[data-social-links]").forEach((container) => {
      container.innerHTML = socialMarkup;
    });

    // Set canonical URL dynamically on deployed HTTP/HTTPS hosts
    if (/^https?:$/i.test(window.location.protocol)) {
      const canonicalHref = `${window.location.origin}${window.location.pathname}${window.location.search}`;
      let canonical = document.querySelector('link[rel="canonical"]');
      if (!canonical) {
        canonical = document.createElement("link");
        canonical.rel = "canonical";
        document.head.appendChild(canonical);
      }
      canonical.href = canonicalHref;
    }
  }

  /* ------------------------------------------------------------------------
     Sticky Header Border, Scroll-to-Top, Mobile Menu, Page Transitions
     ------------------------------------------------------------------------ */
  function initScrollChrome() {
    const header = document.getElementById("site-header");
    const scrollTopBtn = document.getElementById("scroll-top-btn");

    const onScroll = () => {
      const y = window.scrollY || window.pageYOffset;
      if (header) {
        header.classList.toggle("is-scrolled", y > 4);
      }
      if (scrollTopBtn) {
        scrollTopBtn.classList.toggle("is-visible", y > 600);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    if (scrollTopBtn) {
      scrollTopBtn.addEventListener("click", () => {
        window.scrollTo({
          top: 0,
          behavior: prefersReducedMotion() ? "auto" : "smooth"
        });
      });
    }
  }

  function initMobileMenu() {
    const toggle = document.getElementById("menu-toggle");
    const menu = document.getElementById("mobile-menu");
    if (!toggle || !menu) return;

    const setMenuOpen = (open) => {
      menu.classList.toggle("is-open", open);
      menu.setAttribute("aria-hidden", String(!open));
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      document.body.classList.toggle("menu-open", open);
    };

    toggle.addEventListener("click", () => {
      const isOpen = menu.classList.contains("is-open");
      setMenuOpen(!isOpen);
    });

    menu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setMenuOpen(false));
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && menu.classList.contains("is-open")) {
        setMenuOpen(false);
        toggle.focus();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth >= 768 && menu.classList.contains("is-open")) {
        setMenuOpen(false);
      }
    });
  }

  function initPageTransitions() {
    window.addEventListener("pageshow", () => {
      document.body.classList.remove("is-leaving");
    });

    document.addEventListener("click", (event) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const link = event.target.closest("a[href]");
      if (!link) return;

      const href = link.getAttribute("href");
      if (
        !href ||
        href.startsWith("#") ||
        href.startsWith("mailto:") ||
        href.startsWith("tel:") ||
        link.target === "_blank" ||
        link.hasAttribute("download")
      ) {
        return;
      }

      // Skip external URLs
      if (/^https?:\/\//i.test(href)) {
        try {
          const url = new URL(href);
          if (url.origin !== window.location.origin) return;
        } catch {
          return;
        }
      }

      if (prefersReducedMotion()) return;

      event.preventDefault();
      document.body.classList.add("is-leaving");
      window.setTimeout(() => {
        window.location.href = href;
      }, 170);
    });
  }

  /* ------------------------------------------------------------------------
     Work Page (Home): 24-Project Grid + Category Filter + Reveal Observer
     ------------------------------------------------------------------------ */
  function observeProjectCards(grid) {
    const cards = Array.from(grid.querySelectorAll(".project-card"));
    if (!cards.length) return;

    if (prefersReducedMotion() || !("IntersectionObserver" in window)) {
      cards.forEach((card) => card.classList.add("reveal-visible"));
      return;
    }

    cards.forEach((card) => card.classList.add("reveal-pending"));

    let revealBatch = 0;
    const revealCard = (card) => {
      if (!card.classList.contains("reveal-pending")) return;
      const delay = (revealBatch % 6) * 45;
      revealBatch += 1;
      card.style.transitionDelay = `${delay}ms`;
      card.classList.remove("reveal-pending");
      card.classList.add("reveal-visible");
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting && entry.boundingClientRect.top > window.innerHeight + 40) return;
          revealCard(entry.target);
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.02, rootMargin: "0px 0px 40px 0px" }
    );

    const sweepVisible = () => {
      let remaining = 0;
      cards.forEach((card) => {
        if (!card.classList.contains("reveal-pending")) return;
        if (card.getBoundingClientRect().top <= window.innerHeight + 40) {
          revealCard(card);
          observer.unobserve(card);
        } else {
          remaining += 1;
        }
      });
      if (remaining === 0) {
        window.removeEventListener("scroll", sweepVisible);
      }
    };

    cards.forEach((card) => observer.observe(card));
    window.addEventListener("scroll", sweepVisible, { passive: true });
    sweepVisible();
  }

  function renderProjectGrid(grid, category) {
    const list =
      category === "all"
        ? PROJECTS
        : PROJECTS.filter((p) => (p.category || "").toLowerCase() === category);

    if (!list.length) {
      grid.innerHTML = `<p class="empty-state">No projects found in this category yet.</p>`;
      return;
    }

    grid.innerHTML = list
      .map(
        (project, idx) => `
      <article class="project-card">
        <a class="project-link" href="project.html?slug=${encodeURIComponent(project.slug)}">
          <div class="project-thumb-wrap">
            <img
              class="project-thumb"
              src="${escapeHtml(project.thumbnail)}"
              alt="${escapeHtml(project.title)}"
              data-fallback-label="${escapeHtml(project.title)}"
              width="1200"
              height="900"
              loading="${idx < 3 ? "eager" : "lazy"}"
              decoding="async"
            />
            <div class="project-overlay">
              <h2 class="project-title">${escapeHtml(project.title)}</h2>
            </div>
          </div>
        </a>
      </article>`
      )
      .join("");

    applyFallbacksInContainer(grid);
    observeProjectCards(grid);
  }

  function initShowreel() {
    const video = document.getElementById("bg-showreel-video");
    const roleEl = document.getElementById("hero-intro-role");
    const titleEl = document.getElementById("hero-intro-title");
    const subtitleEl = document.getElementById("hero-intro-subtitle");
    const scrollCue = document.getElementById("hero-scroll-cue");

    if (typeof SITE !== "undefined" && SITE.hero) {
      if (roleEl && SITE.hero.role) {
        roleEl.textContent = SITE.hero.role;
      }
      if (titleEl && SITE.hero.title) {
        titleEl.textContent = SITE.hero.title;
      }
      if (subtitleEl && (SITE.hero.subtitleLine1 || SITE.hero.subtitleLine2)) {
        const line1 = escapeHtml(SITE.hero.subtitleLine1 || "");
        const line2 = escapeHtml(SITE.hero.subtitleLine2 || "");
        subtitleEl.innerHTML = line2 ? `${line1}<br />${line2}` : line1;
      }
    }

    if (scrollCue) {
      scrollCue.addEventListener("click", (event) => {
        const target = document.getElementById("work-section");
        if (!target) return;
        event.preventDefault();
        target.scrollIntoView({
          behavior: prefersReducedMotion() ? "auto" : "smooth",
          block: "start"
        });
      });
    }

    if (!video) return;

    const showreelSrc =
      (typeof SITE !== "undefined" && SITE.showreel && SITE.showreel.src) ||
      video.dataset.src ||
      "";

    video.muted = true;
    video.defaultMuted = true;
    video.loop = true;
    video.playsInline = true;

    if (prefersReducedMotion()) {
      video.autoplay = false;
      video.pause();
      return;
    }

    // Defer loading the large showreel MP4 until after initial page paint
    const startShowreel = () => {
      if (!showreelSrc) return;
      if (!video.getAttribute("src")) {
        video.setAttribute("preload", "metadata");
        video.setAttribute("src", showreelSrc);
        video.load();
      }
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {});
      }
    };

    if (document.readyState === "complete") {
      window.setTimeout(startShowreel, 80);
    } else {
      window.addEventListener("load", () => window.setTimeout(startShowreel, 80), { once: true });
    }
  }

  function initWorkPage() {
    initShowreel();
    const grid = document.getElementById("project-grid");
    if (!grid || typeof PROJECTS === "undefined") return;

    const filterBtns = Array.from(document.querySelectorAll(".filter-btn"));
    const params = new URLSearchParams(window.location.search);
    const initialFilter = (params.get("category") || "all").toLowerCase();
    const validFilters = new Set(filterBtns.map((b) => b.dataset.filter));
    let activeFilter = validFilters.has(initialFilter) ? initialFilter : "all";

    const updateActiveButtons = (filter) => {
      filterBtns.forEach((btn) => {
        const isMatch = btn.dataset.filter === filter;
        btn.classList.toggle("is-active", isMatch);
        btn.setAttribute("aria-selected", String(isMatch));
      });
    };

    updateActiveButtons(activeFilter);
    renderProjectGrid(grid, activeFilter);

    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextFilter = btn.dataset.filter || "all";
        if (nextFilter === activeFilter) return;
        activeFilter = nextFilter;
        updateActiveButtons(activeFilter);

        if (prefersReducedMotion()) {
          renderProjectGrid(grid, activeFilter);
          return;
        }

        grid.classList.add("is-filtering");
        window.setTimeout(() => {
          renderProjectGrid(grid, activeFilter);
          grid.classList.remove("is-filtering");
        }, 170);
      });
    });
  }

  /* ------------------------------------------------------------------------
     Project Detail Page + Lightbox (Keyboard + Swipe)
     ------------------------------------------------------------------------ */
  function getVideoMimeType(url) {
    if (/\.mp4(\?.*)?$/i.test(url)) return ' type="video/mp4"';
    if (/\.webm(\?.*)?$/i.test(url)) return ' type="video/webm"';
    if (/\.ogg(\?.*)?$/i.test(url)) return ' type="video/ogg"';
    return "";
  }

  function formatVideoBlock(block, projectTitle) {
    const src = block.src || "";
    const isDirectVideo = /\.(mp4|webm|ogg|mov)(\?.*)?$/i.test(src);

    let mediaMarkup = "";
    if (isDirectVideo) {
      const posterAttr = block.poster ? ` poster="${escapeHtml(block.poster)}"` : "";
      const primarySource = `<source src="${escapeHtml(src)}"${getVideoMimeType(src)} />`;
      const fallbackSource = block.fallbackSrc
        ? `<source src="${escapeHtml(block.fallbackSrc)}"${getVideoMimeType(block.fallbackSrc)} />`
        : "";
      mediaMarkup = `<video controls preload="metadata" playsinline${posterAttr}>
        ${primarySource}
        ${fallbackSource}
        Sorry, your browser does not support embedded videos.
      </video>`;
    } else {
      mediaMarkup = `<iframe
        src="${escapeHtml(src)}"
        title="${escapeHtml(block.alt || projectTitle)}"
        loading="lazy"
        allow="fullscreen; picture-in-picture"
        allowfullscreen
      ></iframe>`;
    }

    return `
      <figure class="media-block media-block-video">
        <div class="video-frame">${mediaMarkup}</div>
        ${block.caption ? `<figcaption class="media-caption">${escapeHtml(block.caption)}</figcaption>` : ""}
      </figure>
    `;
  }

  function initLightbox(items) {
    const modal = document.getElementById("lightbox");
    const imgEl = document.getElementById("lightbox-img");
    const captionEl = document.getElementById("lightbox-caption");
    const counterEl = document.getElementById("lightbox-counter");
    const closeBtn = document.getElementById("lightbox-close");
    const prevBtn = document.getElementById("lightbox-prev");
    const nextBtn = document.getElementById("lightbox-next");

    if (!modal || !imgEl || !items.length) return;

    let currentIndex = 0;
    let lastFocused = null;
    let touchStartX = 0;
    let touchStartY = 0;

    const showAt = (index) => {
      currentIndex = (index + items.length) % items.length;
      const item = items[currentIndex];
      imgEl.dataset.fallbackApplied = "";
      imgEl.src = item.src;
      imgEl.alt = item.alt || "";
      attachImageFallback(imgEl, item.alt || "Artwork", 1200, 900);
      captionEl.textContent = item.caption || "";
      counterEl.textContent = items.length > 1 ? `${currentIndex + 1} / ${items.length}` : "";
      const single = items.length <= 1;
      prevBtn.hidden = single;
      nextBtn.hidden = single;
    };

    const open = (index, trigger) => {
      lastFocused = trigger || document.activeElement;
      showAt(index);
      modal.classList.add("is-open");
      modal.setAttribute("aria-hidden", "false");
      document.body.classList.add("lightbox-open");
      closeBtn.focus();
    };

    const close = () => {
      modal.classList.remove("is-open");
      modal.setAttribute("aria-hidden", "true");
      document.body.classList.remove("lightbox-open");
      if (lastFocused && typeof lastFocused.focus === "function") {
        lastFocused.focus();
      }
    };

    document.querySelectorAll(".media-trigger[data-lightbox-index]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.lightboxIndex);
        open(idx, btn);
      });
    });

    closeBtn.addEventListener("click", close);
    prevBtn.addEventListener("click", () => showAt(currentIndex - 1));
    nextBtn.addEventListener("click", () => showAt(currentIndex + 1));

    modal.addEventListener("click", (event) => {
      if (event.target === modal) {
        close();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (!modal.classList.contains("is-open")) return;
      if (event.key === "Escape") close();
      if (event.key === "ArrowLeft" && items.length > 1) showAt(currentIndex - 1);
      if (event.key === "ArrowRight" && items.length > 1) showAt(currentIndex + 1);
    });

    modal.addEventListener(
      "touchstart",
      (event) => {
        if (event.touches.length !== 1) return;
        touchStartX = event.touches[0].clientX;
        touchStartY = event.touches[0].clientY;
      },
      { passive: true }
    );

    modal.addEventListener(
      "touchend",
      (event) => {
        if (!modal.classList.contains("is-open") || items.length <= 1) return;
        if (!event.changedTouches.length) return;
        const dx = event.changedTouches[0].clientX - touchStartX;
        const dy = event.changedTouches[0].clientY - touchStartY;
        if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
          showAt(dx < 0 ? currentIndex + 1 : currentIndex - 1);
        }
      },
      { passive: true }
    );
  }

  function updateProjectMetaTags(project) {
    const siteName = (typeof SITE !== "undefined" && SITE.name) || "Portfolio";
    const fallbackDesc =
      (typeof SITE !== "undefined" && SITE.tagline && `${project.title} — ${SITE.tagline}`) ||
      project.title;
    const desc = project.description || fallbackDesc;
    document.title = `${project.title} — ${siteName}`;

    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) descMeta.setAttribute("content", desc);

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute("content", `${project.title} — ${siteName}`);

    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute("content", desc);

    const ogImg = document.querySelector('meta[property="og:image"]');
    if (ogImg && project.thumbnail) ogImg.setAttribute("content", project.thumbnail);

    const twTitle = document.querySelector('meta[name="twitter:title"]');
    if (twTitle) twTitle.setAttribute("content", `${project.title} — ${siteName}`);

    const twDesc = document.querySelector('meta[name="twitter:description"]');
    if (twDesc) twDesc.setAttribute("content", desc);
  }

  function initProjectPage() {
    const container = document.getElementById("project-detail");
    if (!container || typeof PROJECTS === "undefined") return;

    const params = new URLSearchParams(window.location.search);
    const slug = params.get("slug");
    const projectIndex = PROJECTS.findIndex((p) => p.slug === slug);

    if (projectIndex === -1) {
      const siteName = (typeof SITE !== "undefined" && SITE.name) || "Portfolio";
      document.title = `Project not found — ${siteName}`;
      container.innerHTML = `
        <div class="not-found">
          <h1>Project not found</h1>
          <p>The project you are looking for may have moved or the link is incomplete.</p>
          <a class="text-action-link" href="index.html">Back to Work</a>
        </div>
      `;
      return;
    }

    const project = PROJECTS[projectIndex];
    updateProjectMetaTags(project);

    const lightboxItems = [];
    const mediaHtml = (project.media || [])
      .map((block) => {
        if (block.type === "image") {
          const lbIndex = lightboxItems.length;
          lightboxItems.push({
            src: block.src,
            alt: block.alt || project.title,
            caption: block.caption || ""
          });
          return `
            <figure class="media-block media-block-image">
              <button
                type="button"
                class="media-trigger"
                data-lightbox-index="${lbIndex}"
                aria-label="Open image in viewer: ${escapeHtml(block.alt || project.title)}"
              >
                <img
                  src="${escapeHtml(block.src)}"
                  alt="${escapeHtml(block.alt || project.title)}"
                  data-fallback-label="${escapeHtml(block.alt || project.title)}"
                  width="1200"
                  height="900"
                  loading="lazy"
                  decoding="async"
                />
              </button>
              ${block.caption ? `<figcaption class="media-caption">${escapeHtml(block.caption)}</figcaption>` : ""}
            </figure>
          `;
        }

        if (block.type === "video") {
          return formatVideoBlock(block, project.title);
        }

        if (block.type === "pdf") {
          return `
            <div class="media-block media-block-pdf">
              <div class="pdf-card-info">
                <span class="pdf-badge">Production Book &bull; PDF${block.size ? ` (${escapeHtml(block.size)})` : ""}</span>
                <h2 class="pdf-title">${escapeHtml(block.title || project.title)}</h2>
                ${block.caption ? `<p class="pdf-caption">${escapeHtml(block.caption)}</p>` : ""}
              </div>
              <a
                class="pdf-open-btn"
                href="${escapeHtml(block.src)}"
                target="_blank"
                rel="noopener noreferrer"
              >Open PDF Book &#8594;</a>
            </div>
          `;
        }

        if (block.type === "text") {
          return `<p class="media-block media-block-text">${escapeHtml(block.content)}</p>`;
        }

        if (block.type === "gallery") {
          const items = block.items || [];
          const cols = block.columns === 3 || items.length === 3 ? "cols-3" : "cols-2";
          const galleryItemsHtml = items
            .map((item) => {
              const lbIndex = lightboxItems.length;
              lightboxItems.push({
                src: item.src,
                alt: item.alt || project.title,
                caption: item.caption || ""
              });
              return `
                <figure class="gallery-item">
                  <button
                    type="button"
                    class="media-trigger"
                    data-lightbox-index="${lbIndex}"
                    aria-label="Open image in viewer: ${escapeHtml(item.alt || project.title)}"
                  >
                    <img
                      src="${escapeHtml(item.src)}"
                      alt="${escapeHtml(item.alt || project.title)}"
                      data-fallback-label="${escapeHtml(item.alt || project.title)}"
                      width="1200"
                      height="900"
                      loading="lazy"
                      decoding="async"
                    />
                  </button>
                  ${item.caption ? `<figcaption class="media-caption">${escapeHtml(item.caption)}</figcaption>` : ""}
                </figure>
              `;
            })
            .join("");

          return `<div class="media-block media-block-gallery ${cols}">${galleryItemsHtml}</div>`;
        }

        return "";
      })
      .join("");

    const total = PROJECTS.length;
    const prevProject = PROJECTS[(projectIndex - 1 + total) % total];
    const nextProject = PROJECTS[(projectIndex + 1) % total];

    container.innerHTML = `
      <header class="project-header">
        <h1 class="project-detail-title">${escapeHtml(project.title)}</h1>
      </header>

      <div class="project-media-stack">
        ${mediaHtml}
      </div>

      <nav class="project-pagination" aria-label="Project navigation">
        <a class="pager-link is-prev" href="project.html?slug=${encodeURIComponent(prevProject.slug)}">
          <img
            class="pager-thumb"
            src="${escapeHtml(prevProject.thumbnail)}"
            alt=""
            data-fallback-label="${escapeHtml(prevProject.title)}"
            width="160"
            height="120"
            loading="lazy"
          />
          <span class="pager-text">
            <span class="pager-label">Previous project</span>
            <span class="pager-title">${escapeHtml(prevProject.title)}</span>
          </span>
        </a>

        <a class="back-to-work" href="index.html">Back to Work</a>

        <a class="pager-link is-next" href="project.html?slug=${encodeURIComponent(nextProject.slug)}">
          <span class="pager-text">
            <span class="pager-label">Next project</span>
            <span class="pager-title">${escapeHtml(nextProject.title)}</span>
          </span>
          <img
            class="pager-thumb"
            src="${escapeHtml(nextProject.thumbnail)}"
            alt=""
            data-fallback-label="${escapeHtml(nextProject.title)}"
            width="160"
            height="120"
            loading="lazy"
          />
        </a>
      </nav>
    `;

    applyFallbacksInContainer(container);
    initLightbox(lightboxItems);
  }

  /* ------------------------------------------------------------------------
     About Page
     ------------------------------------------------------------------------ */
  function initAboutPage() {
    const container = document.getElementById("about-section");
    if (!container || typeof SITE === "undefined") return;

    const recognitionHtml =
      Array.isArray(SITE.recognition) && SITE.recognition.length
        ? `
      <div class="about-recognition">
        <h2 class="about-recognition-title">Experience &amp; Leadership</h2>
        <ul class="recognition-list">
          ${SITE.recognition
            .map(
              (item) => `
            <li class="recognition-item">
              <span class="recognition-year">${escapeHtml(item.year)}</span>
              <span>
                <span>${escapeHtml(item.title)}</span>
                ${item.detail ? `<span class="recognition-detail">${escapeHtml(item.detail)}</span>` : ""}
              </span>
            </li>`
            )
            .join("")}
        </ul>
      </div>`
        : "";

    container.innerHTML = `
      <div class="about-layout">
        <div class="about-photo-wrap">
          <img
            class="about-photo"
            src="${escapeHtml(SITE.portrait.src)}"
            alt="${escapeHtml(SITE.portrait.alt)}"
            data-fallback-label="${escapeHtml(SITE.name)}"
            width="800"
            height="1000"
          />
        </div>

        <div class="about-content">
          <h1 class="page-title">About me</h1>

          <p class="about-lead">${escapeHtml(SITE.bioLead)}</p>

          <p class="about-text">${escapeHtml(SITE.bioExpanded)}</p>

          <p class="about-text">
            Studying at ${escapeHtml(SITE.college)}. Based in ${escapeHtml(SITE.location)}.
          </p>

          <p class="about-text">${escapeHtml(SITE.bioHobbies)}</p>

          ${SITE.toolkit ? `<p class="about-text"><strong>Toolkit:</strong> ${escapeHtml(SITE.toolkit)}</p>` : ""}

          <a
            class="about-cv-link"
            href="${escapeHtml(SITE.cvUrl)}"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>Download my CV</span>
            <span aria-hidden="true">&#8594;</span>
          </a>

          <p class="about-availability">${escapeHtml(SITE.availability)}</p>

          <div class="about-contact">
            <a class="about-email" href="mailto:${escapeHtml(SITE.email)}">${escapeHtml(SITE.email)}</a>
            ${SITE.phone ? `<a class="about-email" href="tel:${escapeHtml(SITE.phone.replace(/[^+\d]/g, ""))}">${escapeHtml(SITE.phone)}</a>` : ""}
            <div class="social-links" aria-label="Social links">
              ${buildSocialLinksMarkup()}
            </div>
          </div>

          ${recognitionHtml}
        </div>
      </div>
    `;

    applyFallbacksInContainer(container);
  }

  /* ------------------------------------------------------------------------
     Bootstrap
     ------------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", () => {
    hydrateGlobalChrome();
    initScrollChrome();
    initMobileMenu();
    initPageTransitions();

    const page = document.body.dataset.page;
    if (page === "work") initWorkPage();
    if (page === "project") initProjectPage();
    if (page === "about") initAboutPage();
  });
})();
