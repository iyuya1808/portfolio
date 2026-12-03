(() => {
  const cover = document.querySelector('#cover');
  const airspace = cover.querySelector('.cover__airspace');
  const clouds = cover.querySelector('.cover__clouds');
  const perch = cover.querySelector('.cover__flight');
  const plane = perch.querySelector('.paper-plane');
  const trail = airspace.querySelector('.flight-trail path');
  const toggle = cover.querySelector('.cloud-toggle');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  if (!window.ResizeObserver || !window.IntersectionObserver || !reducedMotion.addEventListener) return;

  const clamp = (value) => Math.max(0, Math.min(1, value));
  const radiansToDegrees = 180 / Math.PI;
  const noseTilt = Math.atan2(47, 105) * radiansToDegrees;

  let frame = 0;
  let route;
  let coverVisible = false;
  let cloudsEnabled = true;

  function measure() {
    const { width } = perch.getBoundingClientRect();
    const x = perch.offsetLeft + width / 2;
    const distance = cover.clientWidth + width - x;
    const climb = Math.min(44, distance * .18);
    route = {
      x,
      y: perch.offsetTop + perch.offsetHeight / 2,
      distance,
      climb,
      angle: noseTilt - Math.atan2(climb, distance) * radiansToDegrees,
      duration: Math.min(cover.offsetHeight * .36, 210),
      cloudLimit: Math.min(cover.offsetHeight * .62, 490),
    };
  }

  function drawTrail(progress) {
    const { x, y, distance, climb } = route;
    const end = Math.max(0, progress - 19 / distance);
    const start = Math.max(0, end - Math.min(70, distance * .3) / distance);
    trail.setAttribute('d', `M${x + distance * start} ${y - climb * start} L${x + distance * end} ${y - climb * end}`);
    trail.style.opacity = Math.min(.85, progress * 5, (1 - progress) * 5);
  }

  function render() {
    frame = 0;
    if (!route) measure();

    const scroll = Math.max(0, window.scrollY);
    const progress = clamp(scroll / route.duration);
    clouds.style.transform = `translateY(${Math.min(scroll, route.cloudLimit) * .72}px)`;
    if (progress === 1) {
      airspace.style.visibility = 'hidden';
      return;
    }

    airspace.style.visibility = '';
    airspace.style.transform = `translateY(${scroll}px)`;
    const { distance, climb, angle } = route;
    plane.style.transform = `translate3d(${distance * progress}px, ${-climb * progress}px, 0) rotate(${angle}deg)`;
    drawTrail(progress);
  }

  function schedule() {
    if (!frame) frame = requestAnimationFrame(render);
  }

  function invalidate() {
    route = null;
    schedule();
  }

  function updateClouds() {
    toggle.setAttribute('aria-pressed', String(cloudsEnabled));
    cover.classList.toggle('is-drifting', cloudsEnabled && coverVisible && !reducedMotion.matches);
  }

  const layout = new ResizeObserver(invalidate);
  const skyView = new IntersectionObserver(([entry]) => {
    coverVisible = entry.isIntersecting;
    updateClouds();
  });
  function updateMotion() {
    toggle.hidden = reducedMotion.matches;
    if (reducedMotion.matches) {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', invalidate);
      window.removeEventListener('pageshow', invalidate);
      layout.disconnect();
      skyView.disconnect();
      cancelAnimationFrame(frame);
      frame = 0;
      plane.removeAttribute('style');
      airspace.removeAttribute('style');
      clouds.removeAttribute('style');
      trail.removeAttribute('d');
      cover.classList.remove('is-drifting');
      return;
    }

    route = null;
    render();
    layout.observe(cover);
    layout.observe(perch);
    skyView.observe(cover);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', invalidate);
    window.addEventListener('pageshow', invalidate);
  }

  toggle.addEventListener('click', () => {
    cloudsEnabled = !cloudsEnabled;
    updateClouds();
  });
  reducedMotion.addEventListener('change', updateMotion);
  updateMotion();
})();
