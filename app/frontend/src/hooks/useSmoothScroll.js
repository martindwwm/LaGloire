import { useCallback, useEffect } from 'react';
import {
  initSmoothScroll,
  scrollToElement,
  scrollToY,
} from '../utils/smoothScroll';

/**
 * Initialise le moteur de défilement fluide (inertie molette + ancres avec easing)
 * et expose un helper de navigation qui centre proprement chaque section.
 */
export function useSmoothScroll() {
  useEffect(() => {
    const cleanup = initSmoothScroll();
    return cleanup;
  }, []);

  const scrollToSection = useCallback((sectionId, event) => {
    if (event) event.preventDefault();

    const cleanId = sectionId.replace(/^#/, '');
    if (!cleanId || cleanId === 'hero') {
      scrollToY(0);
      return;
    }

    const target = document.getElementById(cleanId);
    if (target) {
      scrollToElement(target);
    }
  }, []);

  const scrollToTop = useCallback(() => {
    scrollToY(0);
  }, []);

  return { scrollToSection, scrollToTop };
}
