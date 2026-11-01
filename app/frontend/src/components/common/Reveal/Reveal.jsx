import { motion, useReducedMotion } from 'framer-motion';
import {
  REVEAL_VARIANTS,
  SPRING_GENTLE,
  staggerContainer,
} from '../../../utils/motion';

/**
 * Conteneur d'animation au scroll propulsé par Framer Motion.
 * Respecte automatiquement la préférence système « mouvement réduit ».
 */
export function Reveal({
  children,
  variant = 'up',
  delay = 0,
  as = 'div',
  className = '',
  threshold = 0.16,
}) {
  const prefersReducedMotion = useReducedMotion();
  const MotionComponent = motion[as] || motion.div;

  if (prefersReducedMotion) {
    const StaticTag = as;
    return <StaticTag className={className}>{children}</StaticTag>;
  }

  const baseVariant = REVEAL_VARIANTS[variant] || REVEAL_VARIANTS.up;
  const customVariants = {
    hidden: baseVariant.hidden,
    visible: {
      ...baseVariant.visible,
      transition: {
        ...SPRING_GENTLE,
        delay: delay / 1000,
      },
    },
  };

  return (
    <MotionComponent
      className={className}
      variants={customVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: threshold, margin: '0px 0px -50px 0px' }}
    >
      {children}
    </MotionComponent>
  );
}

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
      whileInView="visible"
      viewport={{ once: true, amount: threshold, margin: '0px 0px -50px 0px' }}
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
