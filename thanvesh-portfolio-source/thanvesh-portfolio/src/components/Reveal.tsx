import { motion, type HTMLMotionProps } from 'framer-motion';
import type { ReactNode } from 'react';

interface RevealProps extends Omit<HTMLMotionProps<'div'>, 'children'> {
  children: ReactNode;
  delay?: number;
  y?: number;
  /** Use "li" when the reveal wraps a list item, so the markup stays valid. */
  as?: 'div' | 'li';
}

/** Fades and lifts content in once it scrolls into view. Content is visible immediately for reduced-motion users. */
export function Reveal({ children, delay = 0, y = 28, as = 'div', ...rest }: RevealProps) {
  const motionProps = {
    initial: { opacity: 0, y },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-80px' },
    transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  };

  if (as === 'li') {
    return (
      <motion.li {...motionProps} {...(rest as HTMLMotionProps<'li'>)}>
        {children}
      </motion.li>
    );
  }

  return (
    <motion.div {...motionProps} {...rest}>
      {children}
    </motion.div>
  );
}
