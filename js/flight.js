(() => {
  const cover = document.querySelector('#cover');
  const airspace = cover.querySelector('.cover__airspace');
  const clouds = cover.querySelector('.cover__clouds');
  const perch = cover.querySelector('.cover__flight');
  const plane = perch.querySelector('.paper-plane');
  const trail = airspace.querySelector('.flight-trail path');
  const toggle = cover.querySelector('.cloud-toggle');
  const contact = document.querySelector('#contact');
  const contactForm = contact.querySelector('.contact__form');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  if (!window.ResizeObserver || !window.IntersectionObserver || !reducedMotion.addEventListener) return;

  const clamp = (value) => Math.max(0, Math.min(1, value));
  const radiansToDegrees = 180 / Math.PI;
  const noseTilt = Math.atan2(47, 105) * radiansToDegrees;
  const loopEnd = .79;

  let frame = 0;
  let route;
  let coverVisible = false;
  let cloudsEnabled = true;

  function measure() {
    const bounds = perch.getBoundingClientRect();
    const width = cover.clientWidth;
    const height = window.innerHeight;
    route = {
      x: perch.offsetLeft + bounds.width / 2,
      y: perch.offsetTop + bounds.height / 2,
      radius: Math.min(77, width * .088, height * .074),
      drift: width * .038,
      exit: width + bounds.width,
      duration: Math.min(cover.offsetHeight * .62, 490),
    };
  }

  function flightPoint(progress) {
    const { x, y, radius, drift, exit } = route;
    if (progress <= loopEnd) {
      const fraction = progress / loopEnd;
      const theta = fraction * 2 * Math.PI;
      return {
        x: x + radius * Math.sin(theta) + drift * fraction,
        y: y + radius * (Math.cos(theta) - 1),
        dx: radius * 2 * Math.PI * Math.cos(theta) + drift,
        dy: -radius * 2 * Math.PI * Math.sin(theta),
      };
    }
    const fraction = (progress - loopEnd) / (1 - loopEnd);
    return { x: x + drift + (exit - x - drift) * fraction, y, dx: exit - x - drift, dy: 0 };
  }

  function drawTrail(progress) {
    const start = Math.max(0, progress - .23);
    const end = Math.max(0, progress - .033);
    const path = Array.from({ length: 17 }, (_, index) => {
      const point = flightPoint(start + (end - start) * index / 16);
      return `${index ? 'L' : 'M'}${point.x.toFixed(1)} ${point.y.toFixed(1)}`;
    });
    trail.setAttribute('d', path.join(' '));
    trail.style.opacity = Math.min(1, progress * 9, (1 - progress) * 8);
  }

  function render() {
    frame = 0;
    if (!route) measure();

    const scroll = Math.max(0, window.scrollY);
    const progress = clamp(scroll / route.duration);
    clouds.style.transform = `translateY(${Math.min(scroll, route.duration) * .72}px)`;
    if (progress === 1) {
      airspace.style.visibility = 'hidden';
      return;
    }

    airspace.style.visibility = '';
    airspace.style.transform = `translateY(${scroll * .87}px)`;
    const { x, y, dx, dy } = flightPoint(progress);
    const heading = Math.atan2(dy, dx) * radiansToDegrees;
    plane.style.transform = `translate3d(${x - route.x}px, ${y - route.y}px, 0) rotate(${heading + noseTilt}deg)`;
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
  const approach = new IntersectionObserver(([entry]) => {
    if (entry.intersectionRatio >= .72) {
      contact.classList.add('has-arrival');
    } else if (entry.rootBounds && entry.boundingClientRect.top >= entry.rootBounds.bottom) {
      contact.classList.remove('has-arrival');
    }
  }, { rootMargin: '0px 0px -9% 0px', threshold: .72 });

  function updateMotion() {
    toggle.hidden = reducedMotion.matches;
    if (reducedMotion.matches) {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', invalidate);
      window.removeEventListener('pageshow', invalidate);
      layout.disconnect();
      approach.disconnect();
      skyView.disconnect();
      cancelAnimationFrame(frame);
      frame = 0;
      plane.removeAttribute('style');
      airspace.removeAttribute('style');
      clouds.removeAttribute('style');
      trail.removeAttribute('d');
      cover.classList.remove('is-drifting');
      contact.classList.remove('has-arrival');
      return;
    }

    route = null;
    render();
    layout.observe(cover);
    layout.observe(perch);
    skyView.observe(cover);
    approach.observe(contactForm);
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
