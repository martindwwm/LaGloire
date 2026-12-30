/**
 * Animations de défilement programmées (ancres, retour en haut) avec easing
 * et centrage intelligent sous la barre de navigation sticky.
 */

import {
  clamp,
  easeInOutQuart,
  getMaxScroll,
  prefersReducedMotion,
  state,
  stopAnimation,
  syncWithWindow,
  writeScroll,
} from './smoothScrollState';

const SCROLL_KEYS = ['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '];

function handleKeyInterrupt(event) {
  if (state.tween && SCROLL_KEYS.includes(event.key)) {
    stopAnimation();
    syncWithWindow();
  }
}

function attachInterruptGuards() {
  if (state.interruptGuardsAttached) return;
  window.addEventListener('touchstart', stopAnimation, { passive: true });
  window.addEventListener('keydown', handleKeyInterrupt, { passive: true });
  state.interruptGuardsAttached = true;
}

/** Fait défiler la fenêtre jusqu'à une position verticale avec easing. */
export function scrollToY(targetY, { duration } = {}) {
  if (typeof window === 'undefined') return;

  const destination = clamp(Math.round(targetY), 0, getMaxScroll());
  if (prefersReducedMotion()) {
    writeScroll(destination);
    syncWithWindow();
    return;
  }

  stopAnimation();
  attachInterruptGuards();

  const start = window.scrollY;
  const distance = destination - start;
  if (Math.abs(distance) < 1) return;

  const totalDuration = duration ?? clamp(Math.abs(distance) * 0.72, 850, 1550);
  const startTime = performance.now();
  const tween = {};
  state.tween = tween;

  const step = (now) => {
    if (state.tween !== tween) return;
    const progress = Math.min((now - startTime) / totalDuration, 1);
    const y = start + distance * easeInOutQuart(progress);

    writeScroll(y);
    state.current = y;
    state.target = y;

    if (progress < 1) {
      state.frame = requestAnimationFrame(step);
    } else {
      writeScroll(destination);
      syncWithWindow();
      state.frame = null;
      state.tween = null;
    }
  };

  state.frame = requestAnimationFrame(step);
}

/** Centre ou aligne une section sous la barre de navigation sticky. */
export function scrollToElement(sectionElement, { duration } = {}) {
  if (!sectionElement || typeof window === 'undefined') return;

  const header = document.querySelector('header');
  const navHeight = header ? header.getBoundingClientRect().height : 84;
  const availableHeight = window.innerHeight - navHeight;

  const contentBlock = sectionElement.firstElementChild || sectionElement;
  const contentRect = contentBlock.getBoundingClientRect();
  const contentTop = contentRect.top + window.scrollY;
  const contentHeight = contentRect.height;

  const targetY =
    contentHeight > 0 && contentHeight <= availableHeight - 48
      ? contentTop - (navHeight + (availableHeight - contentHeight) / 2)
      : contentTop - (navHeight + 28);

  scrollToY(targetY, { duration });
}
