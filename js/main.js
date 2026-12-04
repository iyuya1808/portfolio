// Scroll motion lives in CSS (animation-timeline). Browsers without it get a light
// IntersectionObserver fallback below (no scroll-position reads). This file also filters
// the index and counts up the page-view total.
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!reduced && !CSS.supports('animation-timeline: view()') && 'IntersectionObserver' in window) {
  const targets = document.querySelectorAll('[data-reveal], .usage, .toolset, .uses > div, .profile, .contact__inner, .section__lead, .story__bio, .entry, .icons li, .timeline__group, .feature__stage img');
  const io = new IntersectionObserver((list) => {
    for (const item of list) if (item.isIntersecting) { item.target.classList.add('is-in'); io.unobserve(item.target); }
  }, { rootMargin: '0px 0px -12% 0px' });
  for (const el of targets) io.observe(el);
  document.documentElement.classList.add('io');
}

// Index filter: buttons stay hidden without JS, so the full list is always readable.
const filter = document.querySelector('.filter');
const entries = [...document.querySelectorAll('.index [data-kind]')];
if (filter && entries.length) {
  const buttons = [...filter.querySelectorAll('button')];
  for (const button of buttons) {
    const kind = button.dataset.filter;
    const matches = (entry) => kind === 'all' || entry.dataset.kind === kind;
    button.querySelector('.filter__n').textContent = entries.filter(matches).length;
    button.addEventListener('click', () => {
      for (const other of buttons) other.setAttribute('aria-pressed', String(other === button));
      for (const entry of entries) entry.hidden = !matches(entry);
    });
  }
  filter.hidden = false;
}

const total = document.querySelector('[data-pv="total"]');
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
