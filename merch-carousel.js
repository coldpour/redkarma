document.querySelectorAll('[data-merch-carousel]').forEach((carousel) => {
  const list = carousel.querySelector('.merch-track');
  const controls = carousel.querySelector('.merch-carousel-controls');
  const previous = controls.querySelector('[data-step="-1"]');
  const next = controls.querySelector('[data-step="1"]');
  const desktopItems = Array.from(list.children);
  let items = desktopItems;
  const mobile = window.matchMedia('(max-width: 768px)');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (items.length < 2) return;
  const update = () => {
    const limit = list.scrollWidth - list.clientWidth;
    controls.hidden = limit < 2;
    previous.disabled = list.scrollLeft < 2;
    next.disabled = list.scrollLeft >= limit - 2;
  };
  const reorder = () => {
    // Keep reading and keyboard order aligned with the visible carousel.
    items = mobile.matches
      ? [...desktopItems].sort((a, b) => Number(a.dataset.mobileOrder) - Number(b.dataset.mobileOrder))
      : desktopItems;
    list.append(...items);
    list.scrollLeft = 0;
    update();
  };
  mobile.addEventListener('change', reorder);
  reorder();
  controls.querySelectorAll('button').forEach((button) => {
    button.addEventListener('click', () => {
      const step = items[1].offsetLeft - items[0].offsetLeft;
      list.scrollBy({ left: Number(button.dataset.step) * step, behavior: reducedMotion.matches ? 'auto' : 'smooth' });
    });
  });
  list.addEventListener('scroll', update, { passive: true });
  if (typeof ResizeObserver === 'function') {
    const observer = new ResizeObserver(update);
    observer.observe(list);
  } else {
    window.addEventListener('resize', update, { passive: true });
  }
  const image = carousel.querySelector('img');
  if (image) {
    const showFallback = () => { image.hidden = true; };
    image.addEventListener('error', showFallback, { once: true });
    if (image.complete && !image.naturalWidth) showFallback();
  }
  update();
});
