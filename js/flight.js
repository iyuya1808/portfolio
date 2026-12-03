(() => {
  const plane = document.querySelector('.paper-plane');
  const perch = document.querySelector('.cover__flight');
  const cover = document.querySelector('#cover');
  const main = document.querySelector('#main');
  const footer = document.querySelector('.site-footer');
  const headings = ['works', 'media', 'story', 'contact']
    .map((id) => document.querySelector(`#${id} h2`));
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  if (!window.ResizeObserver || !reducedMotion.addEventListener) return;

  const clamp = (value) => Math.max(0, Math.min(1, value));
  const mix = (start, end, progress) => start + (end - start) * progress;
  const ease = (progress) => progress * progress * (3 - 2 * progress);

  let frame = 0;
  let geometry;

  function measure() {
    const y = window.scrollY;
    const bounds = perch.getBoundingClientRect();
    const height = window.innerHeight;
    const width = document.documentElement.clientWidth;
    const small = width < 741;
    const maxScroll = Math.max(0, document.documentElement.scrollHeight - height);
    geometry = {
      height, width, small,
      takeoffEnd: Math.min(cover.offsetHeight * .75, bounds.y + y + bounds.height * .42),
      perch: { x: bounds.x + bounds.width / 2, y: bounds.y + y + bounds.height / 2, width: bounds.width },
      passages: headings.map((heading, index) => {
        const rect = heading.getBoundingClientRect();
        const point = rect.top + y;
        const contact = index === headings.length - 1;
        const end = contact ? Math.min(maxScroll, point - height * .36) : point - height * .26;
        return {
          point, end, contact,
          start: Math.min(point - height * .89, end - Math.min(160, height * .38)),
          right: rect.right,
        };
      }),
    };
  }

  function pose(x, y, width, angle, opacity) {
    plane.style.transform = `translate3d(${x - 120}px, ${y - 75}px, 0) rotate(${angle}deg) scale(${width / 240})`;
    plane.style.opacity = opacity;
  }

  function render() {
    frame = 0;
    if (!geometry) measure();
    const { height, width, small, takeoffEnd, perch: rest, passages } = geometry;
    const scroll = window.scrollY;

    if (scroll < takeoffEnd) {
      const progress = clamp(scroll / takeoffEnd);
      const lift = progress ** 1.45;
      pose(
        mix(rest.x, width + rest.width * .18, lift),
        rest.y - scroll * .52 - height * .36 * lift,
        rest.width * mix(1, .48, lift),
        mix(-12, -33, Math.sin(progress * Math.PI / 2)),
        1 - ease(clamp((progress - .65) / .35)),
      );
      return;
    }

    const passage = passages.find(({ start, end, contact }) => scroll >= start && (contact || scroll <= end));
    if (!passage) {
      plane.style.opacity = 0;
      return;
    }

    const { start, end, point, right, contact } = passage;
    const progress = clamp((scroll - start) / Math.max(1, end - start));
    const glide = contact ? 1 - (1 - progress) ** 2.5 : ease(progress);
    const size = small ? 50 : 84;
    const destination = Math.min(right - size * .63, width - size * .7);
    const x = mix(destination - (small ? 76 : 172), destination, glide);
    const y = point - scroll - (small ? 24 : 33) - Math.sin(glide * Math.PI) * (small ? 12 : 24);
    const opacity = ease(clamp(progress / .22)) * (contact ? 1 : 1 - ease(clamp((progress - .72) / .28)));
    pose(x, y, size, contact ? mix(-14, 5, glide) : mix(-17, -7, glide), opacity);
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
    for (const element of [cover, perch, main, footer, ...headings]) layout.observe(element);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', invalidate);
    window.addEventListener('pageshow', invalidate);
  }

  reducedMotion.addEventListener('change', updateMotion);
  updateMotion();
})();
