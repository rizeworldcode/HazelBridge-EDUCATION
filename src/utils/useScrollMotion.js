import { useEffect } from 'react';

const HEADING_SELECTOR = 'main .section-heading, main h1, main .network__title';
const CARD_SELECTOR = [
  'main article',
  'main .process__card',
  'main .advantage__card',
  'main .advantage__bottom-card',
  'main .network__stat-card',
  'main .upgrad-hl__card',
  'main .upgrad-acc__card',
  'main .upgrad-path__card',
  'main .doc-steps__card',
  'main .faq__item',
  'main .faq__static-card',
  'main .part-split__card',
  'main .cred-std__card',
].join(', ');
const PILL_SELECTOR = [
  'main .hero__recognition-pill',
  'main .upgrad-hero__pill',
  'main .uni-partners__country',
  'main .regional-paths__tag',
  'main .upgrad-grid__tag',
].join(', ');

/**
 * Attaches lightweight IntersectionObserver scroll-reveal animations
 * across headings, cards, and badge pills without altering any page content.
 */
export function useScrollMotion(pageKey) {
  useEffect(() => {
    if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') {
      return undefined;
    }

    document.documentElement.classList.add('has-motion');

    const targets = [];

    document.querySelectorAll(HEADING_SELECTOR).forEach((el) => {
      el.classList.add('hb-reveal-heading');
      targets.push(el);
    });

    document.querySelectorAll(CARD_SELECTOR).forEach((el, idx) => {
      el.classList.add('hb-reveal-card');
      el.style.setProperty('--hb-stagger', String(idx % 4));
      targets.push(el);
    });

    document.querySelectorAll(PILL_SELECTOR).forEach((el, idx) => {
      el.classList.add('hb-reveal-pill');
      el.style.setProperty('--hb-stagger', String(idx % 5));
      targets.push(el);
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-inview');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' },
    );

    targets.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.92) {
        el.classList.add('is-inview');
      } else {
        observer.observe(el);
      }
    });

    return () => {
      observer.disconnect();
    };
  }, [pageKey]);
}
