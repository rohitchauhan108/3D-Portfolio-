import React from 'react';
import { motion } from 'motion/react';

type SupportedTag = 'div' | 'section' | 'header' | 'nav' | 'p' | 'h1' | 'h2' | 'h3' | 'span' | 'article';

const motionTagCache: Record<SupportedTag, React.ComponentType<Record<string, unknown>>> = {
  div: motion.create('div'),
  section: motion.create('section'),
  header: motion.create('header'),
  nav: motion.create('nav'),
  p: motion.create('p'),
  h1: motion.create('h1'),
  h2: motion.create('h2'),
  h3: motion.create('h3'),
  span: motion.create('span'),
  article: motion.create('article'),
};

interface FadeInProps {
  children: React.ReactNode;
  as?: SupportedTag;
  delay?: number;
  duration?: number;
  x?: number;
  y?: number;
  className?: string;
  style?: React.CSSProperties;
}

export function FadeIn({
  children,
  as = 'div',
  delay = 0,
  duration = 0.7,
  x = 0,
  y = 30,
  className = '',
  style,
}: FadeInProps) {
  const MotionComponent = motionTagCache[as];

  return (
    <MotionComponent
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '50px', amount: 0 }}
      transition={{
        duration,
        delay,
        ease: [0.25, 0.1, 0.25, 1],
      }}
      className={className}
      style={style}
    >
      {children}
    </MotionComponent>
  );
}
