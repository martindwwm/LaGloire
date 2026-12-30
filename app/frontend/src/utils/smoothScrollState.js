/**
 * État interne et utilitaires bas niveau du moteur de défilement fluide.
 */

export const LERP_FACTOR = 0.065;
export const STOP_THRESHOLD = 0.4;
export const SCROLL_LOCK_ATTRIBUTE = 'data-scroll-locked';
const NATIVE_SCROLL_ATTRIBUTE = 'data-native-scroll';

export const state = {
  enabled: false,
  current: 0,
  target: 0,
  lastWritten: 0,
  frame: null,
  tween: null,
  interruptGuardsAttached: false,
};

export const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

export const easeInOutQuart = (t) =>
  t < 0.5 ? 8 * t * t * t * t : 1 - (-2 * t + 2) ** 4 / 2;

export const getMaxScroll = () =>
  Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

export const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function writeScroll(y) {
  state.lastWritten = y;
  window.scrollTo({ top: y, behavior: 'instant' });
}

export function syncWithWindow() {
  state.current = window.scrollY;
  state.target = window.scrollY;
  state.lastWritten = window.scrollY;
}

export function stopAnimation() {
  if (state.frame !== null) cancelAnimationFrame(state.frame);
  state.frame = null;
  state.tween = null;
}

/** Convertit un delta de molette en pixels, quel que soit son mode. */
export function normalizeWheelDelta(event) {
  if (event.deltaMode === 1) return event.deltaY * 16;
  if (event.deltaMode === 2) return event.deltaY * window.innerHeight;
  return event.deltaY;
}

/** Vrai si un ancêtre de la cible peut encore défiler dans la direction demandée. */
export function canScrollNatively(target, deltaY) {
  let node = target instanceof Element ? target : null;

  while (node && node !== document.body && node !== document.documentElement) {
    if (node.hasAttribute(NATIVE_SCROLL_ATTRIBUTE)) return true;

    const { overflowY } = window.getComputedStyle(node);
    const isScrollable =
      (overflowY === 'auto' || overflowY === 'scroll') &&
      node.scrollHeight > node.clientHeight;

    if (isScrollable) {
      const atTop = node.scrollTop <= 0;
      const atBottom = node.scrollTop + node.clientHeight >= node.scrollHeight - 1;
      if ((deltaY < 0 && !atTop) || (deltaY > 0 && !atBottom)) return true;
    }

    node = node.parentElement;
  }

  return false;
}
