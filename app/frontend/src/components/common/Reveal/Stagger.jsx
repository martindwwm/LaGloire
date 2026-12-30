import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { REVEAL_VARIANTS, staggerContainer } from '../../../utils/motion';

const VIEWPORT_MARGIN = '0px 0px -50px 0px';

/**
 * Conteneur parent orchestrant l'apparition en cascade (staggerChildren)
 * de ses éléments enfants <StaggerItem>.
 */
export function StaggerGroup({
  children,
  stagger = 0.13,
  delayChildren = 0.05,
  as = 'div',
  className = '',
  threshold = 0.14,
}) {
  const prefersReducedMotion = useReducedMotion();
  const [hasEntered, setHasEntered] = useState(false);
  const MotionComponent = motion[as] || motion.div;

  if (prefersReducedMotion) {
    const StaticTag = as;
    return <StaticTag className={className}>{children}</StaticTag>;
  }

  return (
    <MotionComponent
      className={className}
      variants={staggerContainer(stagger, delayChildren)}
      initial="hidden"
      animate={hasEntered ? 'visible' : undefined}
      whileInView="visible"
      onViewportEnter={() => setHasEntered(true)}
      viewport={{ once: true, amount: threshold, margin: VIEWPORT_MARGIN }}
    >
      {children}
    </MotionComponent>
  );
}

/**
 * Élément enfant d'un <StaggerGroup>, héritant automatiquement du déclenchement
 * en cascade de son parent.
 */
export function StaggerItem({
  children,
  variant = 'up',
  as = 'div',
  className = '',
  ...rest
}) {
  const MotionComponent = motion[as] || motion.div;
  const itemVariants = REVEAL_VARIANTS[variant] || REVEAL_VARIANTS.up;

  return (
    <MotionComponent className={className} variants={itemVariants} {...rest}>
      {children}
    </MotionComponent>
  );
}
