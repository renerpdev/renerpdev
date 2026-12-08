import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

gsap.registerPlugin(ScrollTrigger);
const media = gsap.matchMedia();

media.add('(prefers-reduced-motion: no-preference)', () => {
  const hero = document.querySelector<HTMLElement>('[data-hero]');
  const art = hero?.querySelector<HTMLElement>('[data-hero-art]');
  const canvas = art?.querySelector<HTMLCanvasElement>('[data-hero-canvas]');
  const progressBar = document.querySelector<HTMLElement>('[data-reading-progress]');
  const scroll = { progress: 0 };

  if (hero) {
    gsap.to(scroll, {
      progress: 1,
      ease: 'none',
      scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: 0.35 },
    });
  }

  if (progressBar) {
    gsap.to(progressBar, {
      scaleX: 1,
      ease: 'none',
      scrollTrigger: { start: 0, end: 'max', scrub: true },
    });
  }

  document.querySelectorAll<HTMLElement>('[data-artwork-motion]').forEach((artwork) => {
    gsap.fromTo(artwork, { yPercent: -6 }, {
      yPercent: 6,
      ease: 'none',
      scrollTrigger: { trigger: artwork.parentElement, start: 'top bottom', end: 'bottom top', scrub: 0.45 },
    });
  });

  if (!hero || !art || !canvas) return;

  let active = true;
  let stopScene: (() => void) | undefined;
  const sceneGate = new IntersectionObserver(([entry]) => {
    if (!entry?.isIntersecting) return;
    sceneGate.disconnect();
    void import('./hero-scene')
      .then(({ mountHeroScene }) => {
        if (active) stopScene = mountHeroScene({ hero, art, canvas, getScrollProgress: () => scroll.progress });
      })
      .catch(() => {
        art.removeAttribute('data-scene-ready');
      });
  });
  sceneGate.observe(art);

  return () => {
    active = false;
    sceneGate.disconnect();
    stopScene?.();
  };
});

media.add('(prefers-reduced-motion: no-preference) and (pointer: fine)', () => {
  const lenis = new Lenis({
    autoRaf: false,
    smoothWheel: true,
    syncTouch: false,
    lerp: 0.11,
    stopInertiaOnNavigate: true,
  });
  const tick = (seconds: number) => lenis.raf(seconds * 1000);
  const unsubscribe = lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);

  return () => {
    gsap.ticker.remove(tick);
    unsubscribe();
    lenis.destroy();
  };
});
