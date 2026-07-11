import React from 'react';
import { motion } from 'framer-motion';

export const LeafAnimation: React.FC = () => {
  const leaves = Array.from({ length: 12 });
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {leaves.map((_, index) => {
        const size = Math.random() * 20 + 15; // 15px to 35px
        const delay = Math.random() * 8;
        const duration = Math.random() * 12 + 10; // 10s to 22s
        const startX = Math.random() * 100; // 0% to 100%
        const rot = Math.random() * 360;

        return (
          <motion.svg
            key={index}
            className="absolute text-primary/10 fill-current"
            style={{
              top: '-10%',
              left: `${startX}%`,
              width: size,
              height: size,
              rotate: rot,
            }}
            animate={{
              y: ['0vh', '120vh'],
              x: ['0px', `${Math.sin(index) * 40}px`, `${Math.cos(index) * 20}px`],
              rotate: [rot, rot + 360],
            }}
            transition={{
              duration: duration,
              repeat: Infinity,
              delay: delay,
              ease: 'linear',
            }}
            viewBox="0 0 24 24"
          >
            <path d="M2 22C2 22 6 18 12 17C18 16 22 13 22 8C22 3 19 2 17 2C12 2 8 6 7 12C6 18 2 22 2 22Z" />
          </motion.svg>
        );
      })}
    </div>
  );
};
