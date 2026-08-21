(() => {
  const previews = [...document.querySelectorAll("[data-scroll-preview]")];

  if (!previews.length) return;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const visiblePreviews = new Set();

  const loadPreview = (video) => {
    if (video.dataset.loaded === "true") return;

    const source = video.querySelector("source[data-src]");
    if (!source) return;

    source.src = source.dataset.src;
    video.dataset.loaded = "true";
    video.load();
  };

  const playPreview = (video) => {
    if (reducedMotion.matches || document.hidden) return;

    loadPreview(video);
    video.play().catch(() => {
      // The poster remains visible if a browser blocks autoplay.
    });
  };

  const pausePreview = (video) => {
    video.pause();
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      const video = entry.target;

      if (entry.isIntersecting) {
        visiblePreviews.add(video);
        playPreview(video);
      } else {
        visiblePreviews.delete(video);
        pausePreview(video);
      }
    });
  }, {
    rootMargin: "240px 0px",
    threshold: 0.08,
  });

  previews.forEach((video) => observer.observe(video));

  document.addEventListener("visibilitychange", () => {
    visiblePreviews.forEach((video) => {
      if (document.hidden) {
        pausePreview(video);
      } else {
        playPreview(video);
      }
    });
  });

  reducedMotion.addEventListener("change", () => {
    visiblePreviews.forEach((video) => {
      if (reducedMotion.matches) {
        pausePreview(video);
        video.currentTime = 0;
      } else {
        playPreview(video);
      }
    });
  });
})();
