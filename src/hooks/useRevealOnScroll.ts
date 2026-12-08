import { useEffect, type RefObject } from 'react';

/**
 * Fügt allen Elementen, die auf `selector` passen (innerhalb von `rootRef`),
 * die Klasse "show" hinzu, sobald sie zu 80 % in den Viewport gescrollt sind.
 */
export function useRevealOnScroll(rootRef: RefObject<HTMLElement | null>, selector: string): void {
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const elements = Array.from(root.querySelectorAll<HTMLElement>(selector));
    if (!elements.length) return;

    const check = () => {
      for (const el of elements) {
        if (el.getBoundingClientRect().top < window.innerHeight * 0.8) {
          el.classList.add('show');
        }
      }
    };

    window.addEventListener('scroll', check);
    check();
    return () => window.removeEventListener('scroll', check);
  }, [rootRef, selector]);
}
