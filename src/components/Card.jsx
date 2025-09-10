'use client';

import { motion } from 'framer-motion';

export default function Card({ 
  children, 
  className = '', 
  hover = true,
  glow = true,
  ...props 
}) {
  const baseClasses = 'rounded-lg overflow-hidden';
  const glowClasses = glow ? 'glow-border' : 'bg-white/5 border border-white/10';
  const hoverClasses = hover ? 'hover:scale-105 transition-transform duration-300' : '';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      className={`${baseClasses} ${glowClasses} ${hoverClasses} ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  );
}