/**
 * Moteur de défilement fluide (sans dépendance).
 *
 * - Molette souris : inertie par interpolation linéaire (lerp) à chaque frame.
 * - Ancres / boutons : délégués à `smoothScrollTween`.
 */

import {
  canScrollNatively,
  clamp,
  getMaxScroll,
  LERP_FACTOR,
  normalizeWheelDelta,
  prefersReducedMotion,
  SCROLL_LOCK_ATTRIBUTE,
  state,
  STOP_THRESHOLD,
  stopAnimation,
  syncWithWindow,
  writeScroll,
} from './smoothScrollState';

export { scrollToElement, scrollToY } from './smoothScrollTween';

function lerpLoop() {
  state.current += (state.target - state.current) * LERP_FACTOR;

  if (Math.abs(state.target - state.current) < STOP_THRESHOLD) {
    state.current = state.target;
    writeScroll(state.current);
    state.frame = null;
    return;
  }

  writeScroll(state.current);
  state.frame = requestAnimationFrame(lerpLoop);
}

function handleWheel(event) {
  if (event.ctrlKey || event.defaultPrevented) return;
  if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
  if (document.documentElement.hasAttribute(SCROLL_LOCK_ATTRIBUTE)) return;
  if (canScrollNatively(event.target, event.deltaY || 0)) return;

  event.preventDefault();

  if (state.tween) stopAnimation();
  if (state.frame === null) syncWithWindow();

  state.target = clamp(
    state.target + normalizeWheelDelta(event),
    0,
    getMaxScroll()
  );

  if (state.frame === null) state.frame = requestAnimationFrame(lerpLoop);
}

function handleScroll() {
  // Pendant une animation d'ancre (tween), on ne coupe jamais l'animation
  // à cause d'un arrondi sous-pixel de window.scrollY.
  if (state.tween) return;

  if (Math.abs(window.scrollY - state.lastWritten) > 4) {
    stopAnimation();
    syncWithWindow();
  }
}

/**
 * Active l'inertie de la molette. Retourne une fonction de nettoyage.
 * @returns {() => void}
 */
export function initSmoothScroll() {
  if (typeof window === 'undefined' || state.enabled) return () => {};

  const hasFinePointer = window.matchMedia(
    '(hover: hover) and (pointer: fine)'
  ).matches;
  if (!hasFinePointer || prefersReducedMotion()) return () => {};

  state.enabled = true;
  syncWithWindow();
  document.documentElement.classList.add('has-smooth-scroll');
  window.addEventListener('wheel', handleWheel, { passive: false });
  window.addEventListener('scroll', handleScroll, { passive: true });

  return () => {
    stopAnimation();
    state.enabled = false;
    document.documentElement.classList.remove('has-smooth-scroll');
    window.removeEventListener('wheel', handleWheel);
    window.removeEventListener('scroll', handleScroll);
  };
}
