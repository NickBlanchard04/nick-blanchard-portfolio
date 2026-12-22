const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const menuButton = document.querySelector(".menu-toggle");
const menuLabel = menuButton?.querySelector(".sr-only");
const mobileMenu = document.querySelector(".mobile-menu");
const mobileMenuLinks = [...document.querySelectorAll(".mobile-menu a")];
const currentYear = document.querySelector("[data-current-year]");
const buildWindow = document.querySelector("[data-build-window]");
const buildStatus = document.querySelector("[data-build-status]");
const progressBar = document.querySelector("[data-progress-bar]");
const progressValue = document.querySelector("[data-progress-value]");
const buildStage = document.querySelector("[data-build-stage]");
const buildDemoFrame = document.querySelector("[data-build-demo-frame]");
const buildDemoToggle = document.querySelector("[data-build-demo-toggle]");
const workMotionToggle = document.querySelector("[data-work-motion-toggle]");

const setMenuState = (open) => {
  if (!menuButton || !menuLabel || !mobileMenu) return;

  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  menuLabel.textContent = open ? "Close menu" : "Open menu";
  mobileMenu.classList.toggle("is-open", open);
  mobileMenu.setAttribute("aria-hidden", String(!open));
  mobileMenu.toggleAttribute("inert", !open);
  document.body.classList.toggle("menu-open", open);
};

menuButton?.addEventListener("click", () => {
  setMenuState(menuButton.getAttribute("aria-expanded") !== "true");
});

mobileMenuLinks.forEach((link) => link.addEventListener("click", () => setMenuState(false)));

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuButton?.getAttribute("aria-expanded") === "true") {
    setMenuState(false);
    menuButton.focus();
  }
});

window.addEventListener("resize", () => {
  if (window.innerWidth >= 768) setMenuState(false);
});

document.querySelectorAll(".faq-list details").forEach((item) => {
  item.addEventListener("toggle", () => {
    if (!item.open) return;

    document.querySelectorAll(".faq-list details").forEach((other) => {
      if (other !== item) other.open = false;
    });
  });
});

const buildSteps = [
  { value: 18, text: "Designing a clear customer path..." },
  { value: 42, text: "Shaping the responsive layout..." },
  { value: 68, text: "Connecting the important actions..." },
  { value: 86, text: "Testing the final details..." },
  { value: 100, text: "Ready to launch." }
];

// Accumulate only visible, unpaused time. Each section sleeps independently.
function runShowcase(section, button, label, render, media) {
  let visible = false;
  let paused = false;
  let elapsed = 0;
  let previous;
  let frame;
  const tick = now => {
    if (previous !== undefined) elapsed += now - previous;
    previous = now;
    render(elapsed);
    frame = requestAnimationFrame(tick);
  };
  const sync = () => {
    cancelAnimationFrame(frame);
    previous = undefined;
    const interacting = !section.contains(button) && section.matches(":focus-within, :hover");
    if (visible && !paused && !document.hidden && (!media || media.matches) && !interacting) {
      frame = requestAnimationFrame(tick);
    }
  };
  const observe = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  });
  observe.observe(section);
  document.addEventListener("visibilitychange", sync);
  media?.addEventListener("change", sync);
  button.hidden = false;
  button.addEventListener("click", () => {
    paused = !paused;
    button.setAttribute("aria-pressed", String(paused));
    button.textContent = (paused ? "Resume" : "Pause") + label;
    if (!label) button.setAttribute("aria-label", button.textContent + " featured website preview");
    sync();
  });
  return sync;
}

function loadPreview() {
  fetch(buildDemoFrame.dataset.src, { credentials: "same-origin" })
    .then((response) => {
      if (!response.ok) throw new Error("Preview unavailable");
      return response.text();
    })
    .then((markup) => {
      const previewDocument = new DOMParser().parseFromString(markup, "text/html");
      const previewBase = previewDocument.createElement("base");
      const previewStyle = previewDocument.createElement("style");

      previewBase.href = new URL(buildDemoFrame.dataset.src, document.baseURI).href;
      previewStyle.textContent = "html{scroll-behavior:auto!important}body{pointer-events:none}";
      previewDocument.head.prepend(previewBase);
      previewDocument.head.append(previewStyle);
      previewDocument.querySelectorAll("script").forEach((script) => script.remove());
      previewDocument.querySelectorAll("video").forEach((video) => {
        video.preload = "none";
        video.removeAttribute("autoplay");
      });

      buildDemoFrame.srcdoc = `<!DOCTYPE html>${previewDocument.documentElement.outerHTML}`;
    })
    .catch(() => {
      // The static capture remains underneath the Before view.
      buildWindow.dataset.demoFallback = "true";
    });
}

function startPreview() {
  const address = buildWindow.querySelector("[data-address]");
  const badge = buildStage.querySelector(".phase-badge");
  const before = buildStage.querySelector(".before-view");
  const overlay = buildStage.querySelector(".build-overlay");
  const upgrade = before.querySelector(".upgrade");
  const scale = () => buildStage.style.setProperty("--build-demo-scale", buildStage.clientWidth / 1265);
  scale();
  new ResizeObserver(scale).observe(buildStage);

  let page;
  let distance = 0;
  buildDemoFrame.addEventListener("load", async () => {
    const doc = buildDemoFrame.contentDocument;
    if (!doc?.querySelector("main")) return;
    const poster = doc.querySelector("main video[poster]")?.poster;
    if (poster) {
      const image = new Image();
      image.src = poster;
      try { await image.decode(); } catch { return; }
    }
    page = buildDemoFrame.contentWindow;
    doc.documentElement.style.scrollBehavior = "auto";
    const measure = () => { distance = Math.max(0, doc.documentElement.scrollHeight - page.innerHeight); };
    measure();
    new ResizeObserver(measure).observe(doc.body);
  }, { once: true });
  if (!navigator.connection?.saveData) loadPreview();

  // Seek decorative effects from the same clock as progress and scrolling.
  buildWindow.dataset.phase = "before";
  const effects = upgrade.getAnimations({ subtree: true });
  effects.forEach(effect => effect.pause());
  const afterStart = 3300 + 4400;
  const duration = afterStart + 750 + 14000 + 1100;
  const clamp = value => Math.max(0, Math.min(1, value));
  let phase;
  const render = elapsed => {
    const t = elapsed % duration;
    const next = t < 3300 ? "before" : t < afterStart ? "loading" : "after";
    if (next !== phase) {
      phase = next;
      buildWindow.dataset.phase = phase;
      const after = phase === "after";
      address.textContent = after ? "mrbacksplash.info" : "facebook.com";
      badge.textContent = after ? "After" : "Before";
      if (after) buildWindow.classList.toggle("is-demo-ready", Boolean(page && distance));
      if (phase === "before") {
        page?.scrollTo(0, 0);
        progressBar.style.width = "0%";
        progressValue.textContent = "0%";
      }
    }
    const fade = clamp((t - afterStart) / 550);
    before.style.opacity = 1 - fade;
    overlay.style.opacity = clamp((t - 3300) / 200) * (1 - fade);
    if (phase === "before") {
      effects.forEach(effect => { effect.currentTime = t; });
    } else if (phase === "loading" || progressValue.textContent !== "100%") {
      const percent = 100 * clamp((t - 3300) / 4400);
      progressBar.style.width = percent + "%";
      const value = Math.round(percent) + "%";
      if (progressValue.textContent !== value) progressValue.textContent = value;
      const status = buildSteps.find(step => percent <= step.value).text;
      if (buildStatus.textContent !== status) buildStatus.textContent = status;
    } else if (page) {
      const progress = clamp((t - afterStart - 750) / 14000);
      page.scrollTo(0, distance * (1 - Math.cos(Math.PI * progress)) / 2);
    }
  };
  render(0);
  runShowcase(buildWindow, buildDemoToggle, "", render);
}

function startLoop(section, button, label, selector, vertical) {
  const desktop = matchMedia("(min-width: 48rem)");
  const tracks = [...section.querySelectorAll(selector)].map((track, index) => {
    const original = track.firstElementChild;
    let size;
    const measure = () => {
      if (vertical && !desktop.matches) return;
      const rect = original.getBoundingClientRect();
      size = vertical ? rect.height : rect.width;
      if (!size) return;
      const count = Math.ceil((vertical ? section.clientHeight : section.clientWidth) / size) + 1;
      while (track.children.length < count) {
        const copy = original.cloneNode(true);
        copy.setAttribute("aria-hidden", "true");
        if (vertical) {
          copy.removeAttribute("data-work-sequence");
          copy.setAttribute("data-work-clone", "");
          copy.querySelectorAll("a").forEach(link => { link.tabIndex = -1; });
        }
        track.append(copy);
      }
    };
    const observer = new ResizeObserver(measure);
    observer.observe(original);
    observer.observe(section);
    measure();
    return elapsed => {
      if (!size) return;
      const offset = (elapsed * (vertical ? 0.067 : 0.033)) % size;
      track.style.transform = vertical
        ? "translateY(" + (index === 1 ? offset - size : -offset) + "px)"
        : "translateX(" + -offset + "px)";
    };
  });
  const sync = runShowcase(section, button, label, time => tracks.forEach(move => move(time)),
    vertical ? desktop : null);
  section.addEventListener("mouseenter", sync);
  section.addEventListener("mouseleave", sync);
  section.addEventListener("focusin", sync);
  section.addEventListener("focusout", () => queueMicrotask(sync));
}

if (buildWindow && !reducedMotion) {
  startPreview();
  startLoop(document.querySelector("#brand-row"), document.querySelector(".brands button"), " logos", ".brand-track", false);
  startLoop(document.querySelector("[data-work-wall]"), workMotionToggle, " portfolio", ".work-column-track", true);
}


document.addEventListener("click", (event) => {
  const link = event.target.closest("a");
  if (!link) return;

  if (link.matches("[data-contact-link]")) {
    window.bbbAnalytics?.track("contact_intent", {
      contact_method: "email",
      placement: link.closest(".site-header") ? "navigation" : link.closest(".hero") ? "hero" : "contact-section"
    });
  }

  if (link.matches("[data-project-card]")) {
    window.bbbAnalytics?.track("portfolio_project_click", {
      project_name: link.querySelector(".project-meta h3, .project-meta strong")?.textContent.trim() || "Selected work",
      placement: document.body.classList.contains("examples-page") ? "examples-gallery" : "homepage-work-wall"
    });
  }
});

const initializeMotion = () => {
  if (reducedMotion || !window.gsap || !window.ScrollTrigger) return;

  const { gsap, ScrollTrigger } = window;
  gsap.registerPlugin(ScrollTrigger);
  document.body.classList.add("motion-ready");

  if (document.querySelector(".hero-badge")) {
    const heroTimeline = gsap.timeline({ defaults: { ease: "power3.out" } });
    heroTimeline
      .from(".hero-badge", { y: 12, opacity: 0, duration: 0.5 })
      .from(".hero-wordmark", { y: 18, opacity: 0, duration: 0.65 }, "-=0.3")
      .from(".hero-intro, .hero-actions, .hero-benefits", { y: 14, opacity: 0, stagger: 0.08, duration: 0.55 }, "-=0.35");
  }

  gsap.utils.toArray(".process-grid li").forEach((card) => {
    gsap.from(card, {
      y: 34,
      opacity: 0,
      duration: 0.7,
      ease: "power3.out",
      scrollTrigger: { trigger: card, start: "top 88%", once: true }
    });
  });

  if (!buildWindow && !document.body.classList.contains("examples-page")) {
    gsap.utils.toArray("[data-project-card]").forEach((card) => {
      gsap.fromTo(card,
        { scale: 0.92, opacity: 0.36 },
        {
          scale: 1,
          opacity: 1,
          ease: "none",
          scrollTrigger: {
            trigger: card,
            start: "top 96%",
            end: "center 58%",
            scrub: true
          }
        }
      );
    });
  }

  window.addEventListener("load", () => ScrollTrigger.refresh(), { once: true });
};

initializeMotion();

if (currentYear) currentYear.textContent = new Date().getFullYear();
