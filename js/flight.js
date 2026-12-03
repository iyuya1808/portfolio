(() => {
  const plane = document.querySelector('.paper-plane');
  const perch = document.querySelector('.cover__flight');
  const cover = document.querySelector('#cover');
  const main = document.querySelector('#main');
  const footer = document.querySelector('.site-footer');
  const contact = document.querySelector('#contact');
  const contactTitle = document.querySelector('#contact-title');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  if (!window.ResizeObserver || !reducedMotion.addEventListener) return;

  const clamp = (value) => Math.max(0, Math.min(1, value));
  const mix = (start, end, progress) => start + (end - start) * progress;
  const ease = (progress) => progress * progress * (3 - 2 * progress);

  let frame = 0;
  let geometry;

  function measure() {
    const scroll = window.scrollY;
    const bounds = perch.getBoundingClientRect();
    const height = window.innerHeight;
    const width = document.documentElement.clientWidth;
    const contactBounds = contact.getBoundingClientRect();
    const titleBounds = contactTitle.getBoundingClientRect();
    const contactTop = contactBounds.top + scroll;
    const titleTop = titleBounds.top + scroll;
    const pageEnd = document.documentElement.scrollHeight - height;
    const takeoffEnd = Math.min(cover.offsetHeight * .59, 480);
    geometry = {
      width, takeoffEnd, pageEnd, titleTop,
      landingStart: Math.max(takeoffEnd, Math.min(contactTop - height * .8, pageEnd - 90), pageEnd - height * .52),
      landingX: titleBounds.left + Math.max(16, bounds.width * .6),
      landingDepth: Math.min(32, (titleTop - contactTop) * .45),
      perch: { x: bounds.x + bounds.width / 2, y: bounds.y + scroll + bounds.height / 2, width: bounds.width },
    };
  }

  function pose(x, y, width, angle, opacity, direction = 1) {
    const scale = width / 240;
    plane.style.transform = `translate3d(${x - 120}px, ${y - 75}px, 0) rotate(${angle}deg) scale(${direction * scale}, ${scale})`;
    plane.style.opacity = opacity;
  }

  function render() {
    frame = 0;
    if (!geometry) measure();
    const {
      width, takeoffEnd, landingStart, pageEnd, titleTop, landingX, landingDepth, perch: rest,
    } = geometry;
    const scroll = window.scrollY;

    if (scroll < takeoffEnd) {
      const t = clamp(scroll / takeoffEnd);
      const lift = Math.sin(t * Math.PI);
      pose(
        mix(rest.x, width * .91, t),
        rest.y - lift * Math.min(24, rest.y * .12) - scroll * .1,
        rest.width,
        -12 + lift * 12,
        1 - ease(clamp((t - .83) / .17)),
      );
      return;
    }

    if (scroll < landingStart) {
      plane.style.opacity = 0;
      return;
    }

    const t = clamp((scroll - landingStart) / Math.max(1, pageEnd - landingStart));
    const glide = 1 - (1 - t) ** 2;
    const landingY = titleTop - scroll - landingDepth;
    pose(
      mix(width + rest.width / 2, landingX, glide),
      landingY - (1 - ease(t)) * landingDepth * .76,
      rest.width,
      mix(-42, -20, glide),
      ease(clamp(t / .13)),
      -1,
    );
  }

  function schedule() {
    if (!frame) frame = requestAnimationFrame(render);
  }

  function invalidate() {
    geometry = null;
    schedule();
  }

  const layout = new ResizeObserver(invalidate);

  function updateMotion() {
    if (reducedMotion.matches) {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', invalidate);
      window.removeEventListener('pageshow', invalidate);
      layout.disconnect();
      cancelAnimationFrame(frame);
      frame = 0;
      plane.classList.remove('is-flying');
      plane.removeAttribute('style');
      return;
    }

    plane.classList.add('is-flying');
    geometry = null;
    render();
    for (const element of [cover, perch, main, footer, contact, contactTitle]) layout.observe(element);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', invalidate);
    window.addEventListener('pageshow', invalidate);
  }

  reducedMotion.addEventListener('change', updateMotion);
  updateMotion();
})();
