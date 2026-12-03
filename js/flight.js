(() => {
  const cover = document.querySelector('#cover');
  const perch = cover.querySelector('.cover__flight');
  const plane = perch.querySelector('.paper-plane');
  const contact = document.querySelector('#contact');
  const contactTitle = contact.querySelector('h2');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  if (!window.ResizeObserver || !window.IntersectionObserver || !reducedMotion.addEventListener) return;

  const clamp = (value) => Math.max(0, Math.min(1, value));
  const radiansToDegrees = 180 / Math.PI;
  // In the illustration, the nose sits above and to the right of its center.
  const noseTilt = Math.atan2(47, 105) * radiansToDegrees;

  let frame = 0;
  let route;

  function measure() {
    const bounds = perch.getBoundingClientRect();
    const width = document.documentElement.clientWidth;
    route = {
      distance: width - bounds.left + bounds.width,
      lift: Math.min(26, width * .055),
      duration: Math.min(cover.offsetHeight * .56, 430),
    };
  }

  function render() {
    frame = 0;
    if (!route) measure();

    const scroll = Math.max(0, window.scrollY);
    const progress = clamp(scroll / route.duration);
    plane.style.visibility = progress === 1 ? 'hidden' : '';
    if (progress === 1) return;

    const glide = progress + .16 * Math.sin(Math.PI * progress);
    const wave = Math.PI * glide;
    const y = -route.lift * Math.sin(wave);
    const heading = Math.atan2(-route.lift * Math.PI * Math.cos(wave), route.distance) * radiansToDegrees;
    plane.style.transform = `translate3d(${route.distance * glide}px, ${scroll + y}px, 0) rotate(${heading + noseTilt}deg)`;
  }

  function schedule() {
    if (!frame) frame = requestAnimationFrame(render);
  }

  function invalidate() {
    route = null;
    schedule();
  }

  const layout = new ResizeObserver(invalidate);
  const approach = new IntersectionObserver(([entry]) => {
    if (entry.intersectionRatio >= .8) {
      contact.classList.add('has-arrival');
    } else if (entry.rootBounds && entry.boundingClientRect.top >= entry.rootBounds.bottom) {
      contact.classList.remove('has-arrival');
    }
  }, { rootMargin: '0px 0px -14% 0px', threshold: .8 });

  function updateMotion() {
    if (reducedMotion.matches) {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', invalidate);
      window.removeEventListener('pageshow', invalidate);
      layout.disconnect();
      approach.disconnect();
      cancelAnimationFrame(frame);
      frame = 0;
      plane.removeAttribute('style');
      contact.classList.remove('has-arrival');
      return;
    }

    route = null;
    render();
    layout.observe(cover);
    layout.observe(perch);
    approach.observe(contactTitle);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', invalidate);
    window.addEventListener('pageshow', invalidate);
  }

  reducedMotion.addEventListener('change', updateMotion);
  updateMotion();
})();
