const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

for (const disclosure of document.querySelectorAll('.disclosure')) {
  const summary = disclosure.querySelector('summary');
  const body = disclosure.querySelector('.disclosure__body');
  if (!body.animate) continue;

  let animation;
  let expanding;

  function finish() {
    disclosure.open = expanding;
    body.inert = false;
    body.classList.remove('is-moving');
    animation?.cancel();
    animation = undefined;
  }

  summary.addEventListener('click', (event) => {
    if (reducedMotion.matches) return;
    event.preventDefault();

    const start = disclosure.open ? body.getBoundingClientRect().height : 0;
    expanding = animation ? !expanding : !disclosure.open;
    animation?.cancel();
    disclosure.open = true;
    body.inert = !expanding;
    body.classList.add('is-moving');
    const end = expanding ? body.getBoundingClientRect().height : 0;

    animation = body.animate([{ height: `${start}px` }, { height: `${end}px` }], {
      duration: 245,
      easing: 'cubic-bezier(.22, .74, .22, 1)',
      fill: 'both',
    });
    animation.onfinish = finish;
  });

  reducedMotion.addEventListener?.('change', () => {
    if (reducedMotion.matches && animation) finish();
  });
}
