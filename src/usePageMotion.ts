import type { RefObject } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function usePageMotion(scope: RefObject<HTMLElement | null>) {
  useGSAP(() => {
    const media = gsap.matchMedia(scope);
    let showIntro = !location.hash && window.scrollY === 0 &&
      window.matchMedia('(prefers-reduced-motion: no-preference)').matches;
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const select = gsap.utils.selector(scope);
      const entrance = { opacity: 0, y: 22, duration: 0.65, ease: 'power3.out' };

      const heroDelay = showIntro ? 0.8 : 0;
      if (showIntro) {
        showIntro = false;
        gsap.timeline()
          .set('.intro', { display: 'grid' })
          .from('.intro-mark', { opacity: 0, scale: 0.65, rotation: -18, duration: 0.55, ease: 'back.out(1.5)' })
          .from('.intro-track > div', { scaleX: 0, duration: 0.7, ease: 'power2.inOut' }, 0.05)
          .to('.intro', { opacity: 0, duration: 0.3, ease: 'power2.inOut' }, 0.75)
          .set('.intro', { display: 'none' });
      }

      gsap.timeline({ delay: heroDelay })
        .from('.hero-copy > *', { ...entrance, stagger: 0.09 })
        .from('.hero-art', { ...entrance, scale: 0.94, duration: 0.9 }, 0.1)
        .from('.hero-foot', { opacity: 0, duration: 0.5 }, 0.45);

      gsap.fromTo('.data-flow path', { strokeDashoffset: 14 }, {
        strokeDashoffset: -102, delay: heroDelay, duration: 1.35, ease: 'power1.inOut',
        stagger: 0.32, repeat: 1, repeatDelay: 0.4,
        scrollTrigger: { trigger: '.hero-art', start: 'top 90%', once: true },
      });

      const header = document.querySelector('.site-header');
      function revealOnScroll(element: Element, delay = 0) {
        const reveal = (y: number) => gsap.timeline({ paused: true })
          .set(element, { opacity: 0, y })
          .to(element, { opacity: 1, y: 0, duration: 0.75, ease: 'power2.out' }, delay);
        const down = reveal(-32);
        const up = reveal(32);

        ScrollTrigger.create({
          trigger: element,
          start: 'top bottom',
          end: () => 'bottom ' + (header?.clientHeight ?? 0) + 'px',
          onEnter: () => {
            up.pause();
            down.restart();
          },
          onEnterBack: () => {
            down.pause();
            up.restart();
          },
        });
      }

      for (const element of select('.section-heading, .tech-layout > :first-child, .contact-layout > *')) {
        revealOnScroll(element);
      }

      for (const group of select('.service-grid, .tech-list, .steps')) {
        // Stagger items in the same row, but let stacked cards enter individually.
        let column = 0;
        let previousTop: number | undefined;
        for (const item of group.querySelectorAll<HTMLElement>(':scope > *')) {
          column = previousTop === item.offsetTop ? column + 1 : 0;
          previousTop = item.offsetTop;
          revealOnScroll(item, column * 0.1);
        }
      }
    });
    return () => media.revert();
  }, { scope });
}
