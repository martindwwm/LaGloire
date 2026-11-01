/**
 * Presets et variantes d'animation Framer Motion partagés sur l'application.
 * Centralise la physique des ressorts et les courbes pour garantir
 * une signature de mouvement homogène, fluide et organique.
 */

export const EASE_OUT_EXPO = [0.16, 1, 0.3, 1];

export const SPRING_SOFT = {
  type: 'spring',
  stiffness: 65,
  damping: 18,
  mass: 0.9,
};

export const SPRING_GENTLE = {
  type: 'spring',
  stiffness: 52,
  damping: 20,
  mass: 1,
};

export const SPRING_SNAPPY = {
  type: 'spring',
  stiffness: 320,
  damping: 28,
  mass: 0.8,
};

/**
 * Variante de conteneur parent orchestrant l'apparition en cascade (stagger)
 * de ses enfants directs.
 */
export const staggerContainer = (staggerChildren = 0.12, delayChildren = 0.06) => ({
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren,
      delayChildren,
    },
  },
});

/** Variantes directionnelles pour les éléments enfants ou autonomes. */
export const REVEAL_VARIANTS = {
  up: {
    hidden: { opacity: 0, y: 32, filter: 'blur(4px)' },
    visible: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: SPRING_GENTLE,
    },
  },
  left: {
    hidden: { opacity: 0, x: -36, filter: 'blur(4px)' },
    visible: {
      opacity: 1,
      x: 0,
      filter: 'blur(0px)',
      transition: SPRING_GENTLE,
    },
  },
  right: {
    hidden: { opacity: 0, x: 36, filter: 'blur(4px)' },
    visible: {
      opacity: 1,
      x: 0,
      filter: 'blur(0px)',
      transition: SPRING_GENTLE,
    },
  },
  scale: {
    hidden: { opacity: 0, scale: 0.92, y: 18, filter: 'blur(4px)' },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: SPRING_SOFT,
    },
  },
};
