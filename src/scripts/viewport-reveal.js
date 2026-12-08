(() => {
  if (!('IntersectionObserver' in window)) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const registered = new WeakSet();

  function settle(element) {
    observer.unobserve(element);
    delete element.dataset.revealState;
    element.style.removeProperty('--reveal-delay');
  }

  const observer = new IntersectionObserver((entries) => {
    const entering = entries
      .filter(({ target, isIntersecting }) =>
        isIntersecting && target.dataset.revealState === 'pending')
      .sort((first, second) => first.boundingClientRect.top - second.boundingClientRect.top ||
        first.boundingClientRect.left - second.boundingClientRect.left);
    const stagger = Math.min(70, 280 / Math.max(1, entering.length - 1));

    entering.forEach(({ target }, index) => {
      if (reducedMotion.matches || target.matches(':focus-within')) {
        settle(target);
        return;
      }

      observer.unobserve(target);
      target.style.setProperty('--reveal-delay', `${index * stagger}ms`);
      target.dataset.revealState = 'entering';
    });
  }, { rootMargin: '-48px 0px -16px' });

  function observeContent() {
    if (reducedMotion.matches) return;

    for (const element of document.querySelectorAll('#main-content [data-reveal]')) {
      if (registered.has(element)) continue;
      registered.add(element);
      if (element.matches(':focus-within')) continue;

      element.dataset.revealState = 'pending';
      observer.observe(element);
    }
  }

  function finishAnimation(event) {
    if (event.animationName === 'portfolio-reveal' && event.target.dataset?.revealState === 'entering') {
      settle(event.target);
    }
  }

  // The first render may run before deferred modules finish loading.
  window.addEventListener('pagereveal', observeContent, { once: true });
  document.addEventListener('DOMContentLoaded', observeContent, { once: true });
  document.addEventListener('animationend', finishAnimation);
  document.addEventListener('animationcancel', finishAnimation);

  document.addEventListener('focusin', ({ target }) => {
    const element = target.closest?.('[data-reveal-state]');
    if (element) settle(element);
  });

  window.addEventListener('pagehide', () => {
    document.querySelectorAll('[data-reveal-state="entering"]').forEach(settle);
  });

  reducedMotion.addEventListener('change', () => {
    if (reducedMotion.matches) {
      document.querySelectorAll('[data-reveal-state]').forEach(settle);
    } else {
      observeContent();
    }
  });
})();
