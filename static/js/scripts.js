/*!
 * Hashimi Portfolio & Blog — Core Frontend Engine
 * Theme management, smart navigation, reading progress, unified scroll reveal,
 * project category filtering, blog search, and subtle particle background.
 */
(function () {
  "use strict";

  const THEME_KEY = "hashimi-theme";
  let particleAnimationId = null;

  /* ==========================================================================
     Theme Management
     ========================================================================== */
  function getSavedTheme() {
    try {
      return (
        localStorage.getItem(THEME_KEY) ||
        (localStorage.getItem("hashimi-about-theme") === "light" ? "light" : "dark")
      );
    } catch (e) {
      return "dark";
    }
  }

  function applyTheme(mode) {
    const isLight = mode === "light";
    document.documentElement.classList.toggle("theme-light", isLight);
    try {
      localStorage.setItem(THEME_KEY, isLight ? "light" : "dark");
      localStorage.removeItem("hashimi-about-theme");
    } catch (e) {}

    window.dispatchEvent(new CustomEvent("themechange", { detail: { theme: mode } }));
  }

  function initThemeToggle() {
    const toggle = document.getElementById("themeToggle");
    if (!toggle) return;

    toggle.addEventListener("click", () => {
      const isCurrentlyLight = document.documentElement.classList.contains("theme-light");
      applyTheme(isCurrentlyLight ? "dark" : "light");
    });
  }

  /* ==========================================================================
     Navigation Scroll & Glassmorphism
     ========================================================================== */
  function initNavScroll() {
    const mainNav = document.getElementById("mainNav");
    if (!mainNav) return;

    let lastScrollTop = 0;
    const threshold = 40;

    function handleScroll() {
      const currentScroll = window.pageYOffset || document.documentElement.scrollTop;

      if (currentScroll > threshold) {
        mainNav.classList.add("is-scrolled", "is-fixed");
      } else {
        mainNav.classList.remove("is-scrolled", "is-fixed");
      }

      const menuExpanded = mainNav.querySelector(".navbar-collapse.show");
      if (currentScroll > 240 && !menuExpanded) {
        if (currentScroll > lastScrollTop && currentScroll - lastScrollTop > 12) {
          mainNav.style.transform = "translateY(-100%)";
        } else if (lastScrollTop - currentScroll > 12) {
          mainNav.style.transform = "translateY(0)";
        }
      } else {
        mainNav.style.transform = "translateY(0)";
      }

      lastScrollTop = Math.max(0, currentScroll);
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
  }

  /* ==========================================================================
     Active Navbar Link Highlighting
     ========================================================================== */
  function initActiveNavLinks() {
    const navLinks = document.querySelectorAll("#mainNav .nav-link");
    if (!navLinks.length) return;

    const currentPath = window.location.pathname.replace(/\/+$/, "") || "/";
    const isArticleRoute =
      currentPath.startsWith("/post/") ||
      currentPath.startsWith("/new-post") ||
      currentPath.startsWith("/edit-post");

    navLinks.forEach((link) => {
      const href = link.getAttribute("href");
      if (!href || href.startsWith("#") || href.startsWith("javascript:")) return;

      try {
        const parsed = new URL(link.href, window.location.origin);
        const linkPath = parsed.pathname.replace(/\/+$/, "") || "/";
        const hasHash = Boolean(parsed.hash);

        let isActive = false;
        if (!hasHash && linkPath === currentPath) {
          isActive = true;
        } else if (!hasHash && isArticleRoute && linkPath === "/blog") {
          isActive = true;
        }

        if (isActive) {
          link.classList.add("active");
          link.setAttribute("aria-current", "page");
        } else {
          link.classList.remove("active");
          link.removeAttribute("aria-current");
        }
      } catch (e) {}
    });
  }

  /* ==========================================================================
     Mobile Navbar Auto-Close on Link Click
     ========================================================================== */
  function initMobileNavAutoClose() {
    const navCollapse = document.getElementById("navbarResponsive");
    if (!navCollapse) return;

    navCollapse.querySelectorAll("a.nav-link").forEach((link) => {
      link.addEventListener("click", () => {
        if (navCollapse.classList.contains("show") && window.bootstrap?.Collapse) {
          const instance = window.bootstrap.Collapse.getOrCreateInstance(navCollapse);
          instance.hide();
        }
      });
    });
  }

  /* ==========================================================================
     Reading Progress Bar
     ========================================================================== */
  function initReadingProgress() {
    const progressBar = document.getElementById("readingProgress");
    if (!progressBar) return;

    function updateProgress() {
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      const clamped = Math.min(100, Math.max(0, progress));

      progressBar.style.width = clamped + "%";
      progressBar.setAttribute("aria-valuenow", Math.round(clamped));
    }

    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    updateProgress();
  }

  /* ==========================================================================
     Scroll To Top Button
     ========================================================================== */
  function initScrollToTop() {
    const scrollBtn = document.getElementById("scrollToTopBtn");
    if (!scrollBtn) return;

    function checkScroll() {
      const scrolled = window.pageYOffset || document.documentElement.scrollTop;
      scrollBtn.classList.toggle("is-visible", scrolled > 300);
    }

    window.addEventListener("scroll", checkScroll, { passive: true });
    checkScroll();

    scrollBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ==========================================================================
     Contact Email Copy Button
     ========================================================================== */
  function initContactCopy() {
    const copyBtn = document.getElementById("copyEmailBtn");
    if (!copyBtn || copyBtn.dataset.bound === "true") return;
    copyBtn.dataset.bound = "true";

    copyBtn.addEventListener("click", async () => {
      const email = copyBtn.dataset.email || "engineerhashimi9@gmail.com";
      const label = copyBtn.querySelector("span");
      const icon = copyBtn.querySelector("i");
      const originalText = label ? label.textContent : "Copy Email";

      try {
        await navigator.clipboard.writeText(email);
        copyBtn.classList.add("is-copied");
        if (label) label.textContent = "Copied!";
        if (icon) icon.className = "fas fa-check";

        setTimeout(() => {
          copyBtn.classList.remove("is-copied");
          if (label) label.textContent = originalText;
          if (icon) icon.className = "fas fa-copy";
        }, 2200);
      } catch (err) {
        if (label) label.textContent = email;
        setTimeout(() => {
          if (label) label.textContent = originalText;
        }, 2200);
      }
    });
  }

  /* ==========================================================================
     Smooth Anchor Link Scrolling
     ========================================================================== */
  function initSmoothAnchors() {
    document
      .querySelectorAll('a[href^="#"]:not([href="#"]):not([data-bs-toggle])')
      .forEach((anchor) => {
        anchor.addEventListener("click", function (e) {
          const targetId = this.getAttribute("href");
          try {
            const targetElem = document.querySelector(targetId);
            if (targetElem) {
              e.preventDefault();
              const navHeight = document.getElementById("mainNav")?.offsetHeight || 72;
              const targetPos =
                targetElem.getBoundingClientRect().top + window.pageYOffset - navHeight - 16;
              window.scrollTo({ top: targetPos, behavior: "smooth" });
            }
          } catch (err) {}
        });
      });
  }

  /* ==========================================================================
     Unified Scroll Reveal Animations (with subtle grid stagger)
     ========================================================================== */
  function initScrollReveal() {
    const revealTargets = document.querySelectorAll("[data-reveal], .reveal");
    if (!revealTargets.length) return;

    const showElement = (el) => {
      el.classList.add("is-visible", "is-revealed");
    };

    if (!("IntersectionObserver" in window)) {
      revealTargets.forEach(showElement);
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        let batchIdx = 0;
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const delay = Math.min(batchIdx * 65, 260);
            entry.target.style.transitionDelay = delay + "ms";
            showElement(entry.target);
            obs.unobserve(entry.target);
            batchIdx += 1;
          }
        });
      },
      {
        threshold: 0.08,
        rootMargin: "0px 0px -30px 0px",
      }
    );

    revealTargets.forEach((el, idx) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.92) {
        el.style.transitionDelay = Math.min(idx * 50, 200) + "ms";
        showElement(el);
      } else {
        observer.observe(el);
      }
    });
  }

  /* ==========================================================================
     Cursor-Tracking Radial Spotlight on Glass Cards
     ========================================================================== */
  function initCardSpotlight() {
    if (!window.matchMedia("(hover: hover)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const cards = document.querySelectorAll(
      ".spotlight-card, .project-card-glass, .highlight-pillar-card, .domain-mini-card, .skill-group-card, .glass-card, .blog-grid-card, .contact-glass-card"
    );
    if (!cards.length) return;

    cards.forEach((card) => {
      card.addEventListener("pointermove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty("--mouse-x", x + "px");
        card.style.setProperty("--mouse-y", y + "px");
      });
    });
  }

  /* ==========================================================================
     Subtle Particle Canvas Background Animation
     ========================================================================== */
  function initParticleCanvas() {
    const canvas = document.getElementById("particleCanvas");
    if (!canvas) return;
    if (window.getComputedStyle(canvas).display === "none") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let particles = [];
    const maxParticles = window.innerWidth < 768 ? 24 : 48;
    const connectDistance = window.innerWidth < 768 ? 90 : 125;

    function getThemeColors() {
      const isLight = document.documentElement.classList.contains("theme-light");
      if (isLight) {
        return {
          particle1: "rgba(124, 58, 237, 0.35)",
          particle2: "rgba(8, 145, 178, 0.32)",
          line: "124, 58, 237",
          lineAlpha: 0.08,
        };
      }
      return {
        particle1: "rgba(6, 182, 212, 0.55)",
        particle2: "rgba(124, 58, 237, 0.55)",
        line: "6, 182, 212",
        lineAlpha: 0.12,
      };
    }

    let colors = getThemeColors();

    window.addEventListener("themechange", () => {
      colors = getThemeColors();
    });

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = width + "px";
      canvas.style.height = height + "px";

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    class Particle {
      constructor() {
        this.reset(true);
      }

      reset(init = false) {
        this.x = init ? Math.random() * width : Math.random() > 0.5 ? 0 : width;
        this.y = init ? Math.random() * height : Math.random() * height;
        this.radius = Math.random() * 1.7 + 1.0;
        this.vx = (Math.random() - 0.5) * 0.4;
        this.vy = (Math.random() - 0.5) * 0.4;
        this.colorType = Math.random() > 0.5 ? 1 : 2;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = this.colorType === 1 ? colors.particle1 : colors.particle2;
        ctx.fill();
      }
    }

    function initParticles() {
      particles = [];
      for (let i = 0; i < maxParticles; i++) {
        particles.push(new Particle());
      }
    }

    function animate() {
      ctx.clearRect(0, 0, width, height);

      const len = particles.length;
      for (let i = 0; i < len; i++) {
        const p1 = particles[i];
        p1.update();
        p1.draw();

        for (let j = i + 1; j < len; j++) {
          const p2 = particles[j];
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < connectDistance) {
            const alpha = (1 - dist / connectDistance) * colors.lineAlpha;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(${colors.line}, ${alpha})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      particleAnimationId = requestAnimationFrame(animate);
    }

    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        if (particleAnimationId) cancelAnimationFrame(particleAnimationId);
      } else {
        particleAnimationId = requestAnimationFrame(animate);
      }
    });

    let resizeTimeout;
    window.addEventListener("resize", () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(() => {
        resize();
        initParticles();
      }, 200);
    });

    resize();
    initParticles();
    animate();
  }

  /* ==========================================================================
     DOM Initialization
     ========================================================================== */
  document.addEventListener("DOMContentLoaded", () => {
    applyTheme(getSavedTheme());
    initThemeToggle();
    initNavScroll();
    initActiveNavLinks();
    initMobileNavAutoClose();
    initReadingProgress();
    initScrollToTop();
    initContactCopy();
    initSmoothAnchors();
    initScrollReveal();
    initCardSpotlight();
    initParticleCanvas();
  });
})();
