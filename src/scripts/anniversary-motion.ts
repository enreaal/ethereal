import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function animateStory(story: HTMLElement) {
  const motion = gsap.matchMedia();
  motion.add('(prefers-reduced-motion: no-preference)', () => {
    let animation: gsap.Context | undefined;

    function syncStory() {
      animation?.revert();
      if (!story.matches(':target')) return;

      animation = gsap.context(() => {
        for (const section of story.querySelectorAll<HTMLElement>(':scope > section')) {
          const heading = section.querySelector('h1, h2');
          const details = section.querySelectorAll('.intro, .memories li, .album-grid img, .little-things li, .closing p, .video-placeholder');
          if (!heading) continue;

          const reveal = gsap.timeline({
            defaults: { duration: .72, ease: 'power2.out' },
            scrollTrigger: { trigger: section, start: 'top 72%', once: true },
          });
          reveal.from(heading, { y: 18, opacity: .7, immediateRender: false, clearProps: 'transform,opacity' });
          reveal.from(details, {
            y: section.classList.contains('sign-off') ? 8 : 15,
            scale: section.getAttribute('aria-labelledby') === 'album-title' ? .96 : 1,
            opacity: .65,
            stagger: .12,
            immediateRender: false,
            clearProps: 'transform,opacity',
          }, .16);
        }
      }, story);
    }

    syncStory();
    window.addEventListener('hashchange', syncStory);
    return () => {
      window.removeEventListener('hashchange', syncStory);
      animation?.revert();
    };
  });
}
