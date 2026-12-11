import React from 'react';
import { motion } from 'framer-motion';

interface Reveal3DProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: 'up' | 'left' | 'right' | 'zoom';
}

const Reveal3D: React.FC<Reveal3DProps> = ({
  children,
  className = '',
  delay = 0,
  direction = 'up',
}) => {
  const initialOffsets = (() => {
    switch (direction) {
      case 'left':
        return { opacity: 0, x: -24, y: 8, scale: 0.985 };
      case 'right':
        return { opacity: 0, x: 24, y: 8, scale: 0.985 };
      case 'zoom':
        return { opacity: 0, x: 0, y: 16, scale: 0.96 };
      case 'up':
      default:
        return { opacity: 0, x: 0, y: 22, scale: 0.985 };
    }
  })();

  return (
    <motion.div
      initial={initialOffsets}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.55,
        delay: delay / 1000,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export default Reveal3D;
