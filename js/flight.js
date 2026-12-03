(() => {
  const plane = document.querySelector('.paper-plane');
  const perch = document.querySelector('.cover__flight');
  const cover = document.querySelector('#cover');
  const main = document.querySelector('#main');
  const footer = document.querySelector('.site-footer');
  const workIndex = document.querySelector('.work-index');
  const contact = document.querySelector('#contact-title');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  if (!window.ResizeObserver || !reducedMotion.addEventListener) return;

  const clamp = (value) => Math.max(0, Math.min(1, value));
  const mix = (start, end, progress) => start + (end - start) * progress;
  const ease = (progress) => progress * progress * (3 - 2 * progress);

  let frame = 0;
  let geometry;

  function curve(start, controlA, controlB, end, t) {
    const rest = 1 - t;
    return rest ** 3 * start + 3 * rest ** 2 * t * controlA
      + 3 * rest * t ** 2 * controlB + t ** 3 * end;
  }

  function measure() {
    const scroll = window.scrollY;
    const bounds = perch.getBoundingClientRect();
    const height = window.innerHeight;
    const width = document.documentElement.clientWidth;
    const gutter = width - workIndex.getBoundingClientRect().right;
    const contactBounds = contact.getBoundingClientRect();
    const contactTop = contactBounds.top + scroll;
    const pageEnd = document.documentElement.scrollHeight - height;
    const takeoffEnd = cover.offsetHeight * .84;
    geometry = {
      height, width, gutter, takeoffEnd, pageEnd, contactTop,
      edge: width - gutter * .48,
      cruiseSize: Math.min(51, gutter * .64),
      landingX: contactBounds.right - Math.min(46, gutter),
      landingStart: Math.max(takeoffEnd, pageEnd - Math.min(height * .7, 530)),
      perch: { x: bounds.x + bounds.width / 2, y: bounds.y + scroll + bounds.height / 2, width: bounds.width },
    };
  }

  function pose(x, y, width, angle) {
    plane.style.transform = `translate3d(${x - 120}px, ${y - 75}px, 0) rotate(${angle}deg) scale(${width / 240})`;
  }

  function render() {
    frame = 0;
    if (!geometry) measure();
    const {
      height, width, gutter, takeoffEnd, edge, cruiseSize, landingStart,
      pageEnd, contactTop, landingX, perch: rest,
    } = geometry;
    const scroll = window.scrollY;

    if (scroll < takeoffEnd) {
      const t = clamp(scroll / takeoffEnd);
      const bank = Math.min(width * .23, 310);
      pose(
        curve(rest.x, rest.x - bank, edge, edge, t),
        curve(rest.y, height * .02, height * .24, height * .41, t),
        mix(rest.width, cruiseSize, ease(t)),
        curve(-12, -106, -34, 46, t),
      );
      return;
    }

    // A wide rise and dip fit inside the viewport, while the wing stays in the gutter.
    const phase = (scroll - takeoffEnd) * 2 * Math.PI / (height * 2.65);
    const x = edge - gutter * .15 * Math.sin(phase / 2) ** 2;
    const y = height * (.41 + .19 * Math.sin(phase));
    const angle = 20 + 26 * Math.cos(phase);
    const approach = ease(clamp((scroll - landingStart) / Math.max(1, pageEnd - landingStart)));
    const landingY = Math.max(24, contactTop - scroll - 30);

    pose(
      mix(x, landingX, approach ** 3),
      mix(y, landingY, approach),
      mix(cruiseSize, Math.min(58, cruiseSize * 1.25), approach),
      mix(angle, 9, approach),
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
    for (const element of [cover, perch, main, footer, contact, workIndex]) layout.observe(element);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', invalidate);
    window.addEventListener('pageshow', invalidate);
  }

  reducedMotion.addEventListener('change', updateMotion);
  updateMotion();
})();
