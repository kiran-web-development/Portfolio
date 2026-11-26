import React from 'react';
import { motion } from 'framer-motion';

const MOTION_ELEMENTS = {
  div: motion.div,
  nav: motion.nav,
  section: motion.section,
  header: motion.header,
  footer: motion.footer,
  article: motion.article,
  p: motion.p,
  span: motion.span,
} as const;

type SupportedTag = keyof typeof MOTION_ELEMENTS;

interface FadeInProps {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  x?: number;
  y?: number;
  as?: SupportedTag;
  className?: string;
}

export const FadeIn: React.FC<FadeInProps> = ({
  children,
  delay = 0,
  duration = 0.7,
  x = 0,
  y = 30,
  as = 'div',
  className = '',
}) => {
  const MotionComponent = MOTION_ELEMENTS[as];

  return (
    <MotionComponent
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '50px', amount: 0 }}
      transition={{
        delay,
        duration,
        ease: [0.25, 0.1, 0.25, 1],
      }}
      className={className}
    >
      {children}
    </MotionComponent>
  );
};

export default FadeIn;
