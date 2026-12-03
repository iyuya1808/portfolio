(() => {
  const cover = document.querySelector('#cover');
  const toggle = cover.querySelector('.cloud-toggle');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  if (!window.IntersectionObserver || !reducedMotion.addEventListener) return;

  let coverVisible = false;
  let cloudsEnabled = true;

  function updateClouds() {
    toggle.hidden = reducedMotion.matches;
    toggle.setAttribute('aria-pressed', String(cloudsEnabled));
    cover.classList.toggle('is-drifting', cloudsEnabled && coverVisible && !reducedMotion.matches);
  }

  const observer = new IntersectionObserver(([entry]) => {
    coverVisible = entry.isIntersecting;
    updateClouds();
  });

  observer.observe(cover);
  toggle.addEventListener('click', () => {
    cloudsEnabled = !cloudsEnabled;
    updateClouds();
  });
  reducedMotion.addEventListener('change', updateClouds);
})();
