// Helper: fades a block in when it scrolls into view.
import { motion } from 'framer-motion';

/** Gently fades its children into view once, on scroll. */
export default function Reveal({ children, delay = 0, y = 12, className = '', as = 'div' }) {
  const M = motion[as];
  return (
    <M
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay, ease: 'easeOut' }}
    >
      {children}
    </M>
  );
}
