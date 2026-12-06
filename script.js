/* ==========================================================================
   PROJECT GALLERY DATA
   Add real project map objects to this array when ready, e.g.:
   {
     src: 'assets/project/smart-city-land-use.png',
     alt: 'Land use spatial analysis map for the Smart City graduation project',
     caption: 'Land Use & Urban Development Layers'
   }
   When empty, no gallery is rendered.
   ========================================================================== */
const PROJECT_IMAGES = [
  {
    src: "assets/project/00-project-board.jpeg",
    alt: "Project board combining the network analysis maps of the smart city, made in ArcGIS Pro",
    caption: "Project board with the network analysis maps",
  },
  {
    src: "assets/project/01-cut-and-fill-map.jpeg",
    alt: "Cut and fill map with contour lines",
    caption: "Cut and fill map with contour lines",
  },
  {
    src: "assets/project/02-route-restaurant-to-residential-buildings.jpeg",
    alt: "Road network analysis map showing a route from the restaurant to the residential buildings",
    caption:
      "Road network analysis: route from the restaurant to the residential buildings",
  },
  {
    src: "assets/project/03-route-villa-to-stadium.jpeg",
    alt: "Road network analysis map showing a route from the villa to the stadium",
    caption: "Road network analysis: route from the villa to the stadium",
  },
  {
    src: "assets/project/04-service-area-hospital.jpeg",
    alt: "Network analysis map showing the service area of the hospital in distance bands",
    caption: "Network analysis: service area for the hospital",
  },
  {
    src: "assets/project/05-service-area-hotel.jpeg",
    alt: "Network analysis map showing the service area of the hotel in distance bands",
    caption: "Network analysis: service area for the hotel",
  },
];

(function () {
  "use strict";

  const reducedMotionQuery = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  );
  const prefersReducedMotion = () => reducedMotionQuery.matches;

  /* ------------------------------------------------------------------------
     1. Mobile Navigation Toggle
     ------------------------------------------------------------------------ */
  const navToggle = document.getElementById("nav-toggle");
  const navMenu = document.getElementById("nav-menu");
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));

  function setMenuOpen(isOpen) {
    if (!navToggle || !navMenu) return;
    navToggle.setAttribute("aria-expanded", String(isOpen));
    navToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation menu" : "Open navigation menu",
    );
    navMenu.classList.toggle("is-open", isOpen);
  }

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      const expanded = navToggle.getAttribute("aria-expanded") === "true";
      setMenuOpen(!expanded);
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        if (navMenu.classList.contains("is-open")) {
          setMenuOpen(false);
        }
      });
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && navMenu.classList.contains("is-open")) {
        setMenuOpen(false);
        navToggle.focus();
      }
    });

    document.addEventListener("click", (event) => {
      if (
        navMenu.classList.contains("is-open") &&
        !navMenu.contains(event.target) &&
        !navToggle.contains(event.target)
      ) {
        setMenuOpen(false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     2. Active-Section Highlight (IntersectionObserver)
     ------------------------------------------------------------------------ */
  const trackedSections = [
    "hero",
    "about",
    "experience",
    "project",
    "credentials",
    "contact",
  ]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  function setActiveNavLink(sectionId) {
    navLinks.forEach((link) => {
      const targetId = link.getAttribute("href")?.slice(1);
      link.classList.toggle("is-active", targetId === sectionId);
    });
  }

  if ("IntersectionObserver" in window && trackedSections.length > 0) {
    const visibleRatios = new Map();

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          visibleRatios.set(
            entry.target.id,
            entry.isIntersecting ? entry.intersectionRatio : 0,
          );
        });

        let bestId = "";
        let bestRatio = 0;

        visibleRatios.forEach((ratio, id) => {
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = id;
          }
        });

        if (bestId === "hero") {
          setActiveNavLink("");
        } else if (bestId) {
          setActiveNavLink(bestId);
        }
      },
      {
        rootMargin: "-20% 0px -45% 0px",
        threshold: [0, 0.15, 0.35, 0.6],
      },
    );

    trackedSections.forEach((section) => sectionObserver.observe(section));
  }

  /* ------------------------------------------------------------------------
     3. Subtle Fade-and-Rise Entrance Animations (Reduced Motion Aware)
     ------------------------------------------------------------------------ */
  const revealElements = Array.from(document.querySelectorAll(".reveal"));

  function revealAllImmediately() {
    revealElements.forEach((el) => el.classList.add("is-visible"));
  }

  if (revealElements.length > 0) {
    if (prefersReducedMotion() || !("IntersectionObserver" in window)) {
      revealAllImmediately();
    } else {
      const revealObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        {
          rootMargin: "0px 0px -40px 0px",
          threshold: 0.1,
        },
      );

      revealElements.forEach((el) => revealObserver.observe(el));

      reducedMotionQuery.addEventListener("change", (event) => {
        if (event.matches) {
          revealAllImmediately();
          revealObserver.disconnect();
        }
      });
    }
  }

  /* ------------------------------------------------------------------------
     4. Back-to-Top Button
     ------------------------------------------------------------------------ */
  const backToTopBtn = document.getElementById("back-to-top");

  if (backToTopBtn) {
    const toggleBackToTop = () => {
      const shouldShow = window.scrollY > 420;
      backToTopBtn.hidden = !shouldShow;
    };

    window.addEventListener("scroll", toggleBackToTop, { passive: true });
    toggleBackToTop();

    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion() ? "auto" : "smooth",
      });
    });
  }

  /* ------------------------------------------------------------------------
     5. Conditional Project Gallery & Lightbox
     ------------------------------------------------------------------------ */
  const galleryRoot = document.getElementById("project-gallery-root");
  const lightbox = document.getElementById("lightbox");
  const lightboxImage = document.getElementById("lightbox-image");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxClose = document.getElementById("lightbox-close");
  const lightboxPrev = document.getElementById("lightbox-prev");
  const lightboxNext = document.getElementById("lightbox-next");

  let currentImageIndex = 0;
  let lastTriggerButton = null;

  function renderLightboxSlide(index) {
    if (!PROJECT_IMAGES.length || !lightboxImage || !lightboxCaption) return;
    currentImageIndex = (index + PROJECT_IMAGES.length) % PROJECT_IMAGES.length;
    const item = PROJECT_IMAGES[currentImageIndex];

    lightboxImage.src = item.src || "";
    lightboxImage.alt = item.alt || "";
    lightboxCaption.textContent = item.caption || item.alt || "";

    const hasMultiple = PROJECT_IMAGES.length > 1;
    if (lightboxPrev) lightboxPrev.hidden = !hasMultiple;
    if (lightboxNext) lightboxNext.hidden = !hasMultiple;
  }

  function openLightbox(index, triggerEl) {
    if (!lightbox || !PROJECT_IMAGES.length) return;
    lastTriggerButton = triggerEl || null;
    renderLightboxSlide(index);
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    if (lightboxClose) lightboxClose.focus();
  }

  function closeLightbox() {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    document.body.style.overflow = "";
    if (lightboxImage) lightboxImage.src = "";
    if (lastTriggerButton && typeof lastTriggerButton.focus === "function") {
      lastTriggerButton.focus();
    }
  }

  function buildProjectGallery() {
    if (
      !galleryRoot ||
      !Array.isArray(PROJECT_IMAGES) ||
      PROJECT_IMAGES.length === 0
    ) {
      return;
    }

    const wrap = document.createElement("div");
    wrap.className = "project-gallery-wrap";

    const heading = document.createElement("h3");
    heading.className = "project-gallery-heading";
    heading.textContent = "Project Maps & Visuals";
    wrap.appendChild(heading);

    const grid = document.createElement("div");
    grid.className = "project-gallery-grid";

    PROJECT_IMAGES.forEach((item, index) => {
      if (!item || !item.src) return;

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "gallery-item-btn";
      btn.setAttribute(
        "aria-label",
        `Open map preview: ${item.caption || item.alt || `Project image ${index + 1}`}`,
      );

      const img = document.createElement("img");
      img.className = "gallery-thumb";
      img.src = item.src;
      img.alt = item.alt || "";
      img.width = 1600;
      img.height = 1000;
      img.loading = "lazy";
      btn.appendChild(img);

      if (item.caption) {
        const cap = document.createElement("span");
        cap.className = "gallery-caption";
        cap.textContent = item.caption;
        btn.appendChild(cap);
      }

      btn.addEventListener("click", () => openLightbox(index, btn));
      grid.appendChild(btn);
    });

    if (grid.children.length > 0) {
      wrap.appendChild(grid);
      galleryRoot.appendChild(wrap);
    }
  }

  buildProjectGallery();

  if (lightbox) {
    lightboxClose?.addEventListener("click", closeLightbox);
    lightboxPrev?.addEventListener("click", () =>
      renderLightboxSlide(currentImageIndex - 1),
    );
    lightboxNext?.addEventListener("click", () =>
      renderLightboxSlide(currentImageIndex + 1),
    );

    lightbox.addEventListener("click", (event) => {
      if (event.target.hasAttribute("data-lightbox-close")) {
        closeLightbox();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (lightbox.hidden) return;
      if (event.key === "Escape") {
        closeLightbox();
      } else if (event.key === "ArrowLeft" && PROJECT_IMAGES.length > 1) {
        renderLightboxSlide(currentImageIndex - 1);
      } else if (event.key === "ArrowRight" && PROJECT_IMAGES.length > 1) {
        renderLightboxSlide(currentImageIndex + 1);
      } else if (event.key === "Tab") {
        const focusable = [lightboxClose, lightboxPrev, lightboxNext].filter(
          (el) => el && !el.hidden && !el.disabled,
        );
        if (focusable.length === 0) return;

        const firstEl = focusable[0];
        const lastEl = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === firstEl) {
          event.preventDefault();
          lastEl.focus();
        } else if (!event.shiftKey && document.activeElement === lastEl) {
          event.preventDefault();
          firstEl.focus();
        }
      }
    });
  }
})();
