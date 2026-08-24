import { useEffect } from 'react';

/**
 * Custom hook to initialize IntersectionObserver for scroll-revealed elements.
 * Adds the 'in-view' class when elements with .reveal, .reveal-stagger, or .reveal-scale enter viewport.
 */
export function useScrollReveal() {
  useEffect(() => {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) return;

    const observerCallback = (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          observer.unobserve(entry.target);
        }
      });
    };

    const observerOptions = {
      root: null,
      rootMargin: '0px 0px -60px 0px',
      threshold: 0.1,
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    const elements = document.querySelectorAll(
      '.reveal, .reveal-stagger, .reveal-scale, .reveal-mask, .reveal-pentagon, .reveal-line, .reveal-sticker'
    );
    elements.forEach((el) => observer.observe(el));

    return () => {
      elements.forEach((el) => observer.unobserve(el));
      observer.disconnect();
    };
  }, []);
}
