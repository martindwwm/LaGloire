import { useEffect, useState } from 'react';
import { NAV_SECTION_IDS, SECTION_IDS } from '../config/site';

/**
 * Suit la progression globale du scroll, l'état condensé de la navbar
 * et la section actuellement centrée dans le viewport (scroll-spy).
 */
export function useScrollSpy() {
  const [activeSection, setActiveSection] = useState(SECTION_IDS.hero);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    let rafId = null;

    const updateScrollMetrics = () => {
      const scrollY = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress =
        docHeight > 0 ? Math.min(Math.max(scrollY / docHeight, 0), 1) : 0;

      setScrollProgress(progress);
      setIsScrolled(scrollY > 28);

      // Ligne de visée au centre vertical de la zone visible (50% de l'écran)
      const probeLine = scrollY + window.innerHeight * 0.5;
      const allIds = [SECTION_IDS.hero, ...NAV_SECTION_IDS];
      let currentId = SECTION_IDS.hero;

      for (const id of allIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= probeLine) {
          currentId = id;
        }
      }

      // En tout bas de page, active la dernière section (Contact)
      if (docHeight > 0 && scrollY >= docHeight - 12) {
        currentId = allIds[allIds.length - 1];
      }

      setActiveSection(currentId);
      rafId = null;
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateScrollMetrics);
      }
    };

    updateScrollMetrics();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return { activeSection, scrollProgress, isScrolled };
}
