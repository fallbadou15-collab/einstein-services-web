(() => {
  const intro = document.getElementById("siteIntro");
  if (!intro || !document.documentElement.classList.contains("site-intro-pending")) {
    return;
  }

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  const visibleDuration = prefersReducedMotion ? 350 : 1350;

  window.setTimeout(() => {
    intro.classList.add("is-leaving");
    document.documentElement.classList.remove("site-intro-pending");
    window.setTimeout(() => intro.remove(), 400);
  }, visibleDuration);
})();
