import { motion, useReducedMotion } from 'framer-motion';
import { REVEAL_VARIANTS, SPRING_GENTLE } from '../../../utils/motion';

export { StaggerGroup, StaggerItem } from './Stagger';

const VIEWPORT_MARGIN = '0px 0px -50px 0px';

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
      viewport={{ once: true, amount: threshold, margin: VIEWPORT_MARGIN }}
    >
      {children}
    </MotionComponent>
  );
}
