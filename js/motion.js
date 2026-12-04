// Scroll reveals run on CSS scroll timelines. This file only adds the fallback
// for browsers without them and counts up the page-view total once it is visible.
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const timelines = CSS.supports?.('animation-timeline: view()');

if (!reduced && !timelines && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('is-in');
      io.unobserve(entry.target);
    }
  }, { rootMargin: '0px 0px -12% 0px' });
  for (const el of document.querySelectorAll('.reveal-title, .media-card__frame, .story__frame, .chart__plot')) io.observe(el);
}

const total = document.querySelector('.chart__number');
if (total && !reduced && 'IntersectionObserver' in window) {
  const text = total.textContent;
  const target = Number(text.replace(/[^\d]/g, ''));
  const suffix = text.replace(/[\d,]/g, '');
  if (target > 0) {
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      total.setAttribute('aria-label', text);
      const start = performance.now();
      const duration = 1600;
      const step = (now) => {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 4);
        total.textContent = Math.round(target * eased).toLocaleString('en-US') + suffix;
        if (t < 1) requestAnimationFrame(step);
        else { total.textContent = text; total.removeAttribute('aria-label'); }
      };
      requestAnimationFrame(step);
    }, { threshold: 0.6 });
    io.observe(total);
  }
}
