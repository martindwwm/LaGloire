/**
 * Moteur de défilement fluide (sans dépendance).
 *
 * - Molette souris : inertie par interpolation linéaire (lerp) à chaque frame.
 * - Ancres / boutons : animation avec easing cubique et centrage intelligent
 *   de la section dans l'espace visible sous la navbar sticky.
 */

const LERP_FACTOR = 0.065;
const STOP_THRESHOLD = 0.4;
const SCROLL_LOCK_ATTRIBUTE = 'data-scroll-locked';
const NATIVE_SCROLL_ATTRIBUTE = 'data-native-scroll';

const state = {
  enabled: false,
  current: 0,
  target: 0,
  lastWritten: 0,
  frame: null,
  tween: null,
  interruptGuardsAttached: false,
};

const clamp = (value, min, max) => Math.min(Math.max(value, min), max);
const easeInOutQuart = (t) =>
  t < 0.5 ? 8 * t * t * t * t : 1 - (-2 * t + 2) ** 4 / 2;

const getMaxScroll = () =>
  Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function writeScroll(y) {
  state.lastWritten = y;
  window.scrollTo({ top: y, behavior: 'instant' });
}

function syncWithWindow() {
  state.current = window.scrollY;
  state.target = window.scrollY;
  state.lastWritten = window.scrollY;
}

function stopAnimation() {
  if (state.frame !== null) cancelAnimationFrame(state.frame);
  state.frame = null;
  state.tween = null;
}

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

/** Convertit un delta de molette en pixels, quel que soit son mode. */
function normalizeWheelDelta(event) {
  if (event.deltaMode === 1) return event.deltaY * 16;
  if (event.deltaMode === 2) return event.deltaY * window.innerHeight;
  return event.deltaY;
}

/** Vrai si un ancêtre de la cible peut encore défiler dans la direction demandée. */
function canScrollNatively(target, deltaY) {
  let node = target instanceof Element ? target : null;

  while (node && node !== document.body && node !== document.documentElement) {
    if (node.hasAttribute(NATIVE_SCROLL_ATTRIBUTE)) return true;

    const { overflowY } = window.getComputedStyle(node);
    const isScrollable =
      (overflowY === 'auto' || overflowY === 'scroll') &&
      node.scrollHeight > node.clientHeight;

    if (isScrollable) {
      const atTop = node.scrollTop <= 0;
      const atBottom =
        node.scrollTop + node.clientHeight >= node.scrollHeight - 1;
      if ((deltaY < 0 && !atTop) || (deltaY > 0 && !atBottom)) return true;
    }

    node = node.parentElement;
  }

  return false;
}

function handleWheel(event) {
  if (event.ctrlKey || event.defaultPrevented) return;
  if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
  if (document.documentElement.hasAttribute(SCROLL_LOCK_ATTRIBUTE)) return;
  if (canScrollNatively(event.target, deltaYFromEvent(event))) return;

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

function deltaYFromEvent(event) {
  return event.deltaY || 0;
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

function handleKeyInterrupt(event) {
  const scrollKeys = [
    'ArrowUp',
    'ArrowDown',
    'PageUp',
    'PageDown',
    'Home',
    'End',
    ' ',
  ];
  if (state.tween && scrollKeys.includes(event.key)) {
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

/**
 * Fait défiler la fenêtre jusqu'à une position verticale avec easing.
 * @param {number} targetY
 * @param {{ duration?: number }} [options]
 */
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

  const totalDuration =
    duration ?? clamp(Math.abs(distance) * 0.72, 850, 1550);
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

/**
 * Calcule la position de scroll idéale pour centrer visuellement une section
 * dans l'espace disponible sous la barre de navigation sticky.
 *
 * - Si le contenu de la section tient dans la hauteur disponible sous la navbar,
 *   il est centré verticalement au milieu de cet espace.
 * - Si la section est plus haute que l'écran (ex. mobile), son début est aligné
 *   juste sous la navbar avec une marge de respiration confortable.
 *
 * @param {Element} sectionElement
 * @param {{ duration?: number }} [options]
 */
export function scrollToElement(sectionElement, { duration } = {}) {
  if (!sectionElement || typeof window === 'undefined') return;

  const header = document.querySelector('header');
  const navHeight = header ? header.getBoundingClientRect().height : 84;
  const availableHeight = window.innerHeight - navHeight;

  // On cible le conteneur interne (.container) pour ignorer le padding de section
  const contentBlock =
    sectionElement.firstElementChild || sectionElement;
  const contentRect = contentBlock.getBoundingClientRect();
  const contentTop = contentRect.top + window.scrollY;
  const contentHeight = contentRect.height;

  let targetY;
  if (contentHeight > 0 && contentHeight <= availableHeight - 48) {
    // Centrage vertical parfait dans la zone visible sous la navbar
    const centeredOffset = navHeight + (availableHeight - contentHeight) / 2;
    targetY = contentTop - centeredOffset;
  } else {
    // Section longue : alignement propre sous la navbar avec marge de 28px
    targetY = contentTop - (navHeight + 28);
  }

  scrollToY(targetY, { duration });
}
