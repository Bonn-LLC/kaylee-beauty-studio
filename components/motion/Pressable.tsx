'use client';

import { motion } from 'motion/react';
import type { MouseEventHandler, ReactNode } from 'react';
import { springSnappy } from './tokens';

type PressableProps = {
  children: ReactNode;
  className?: string;
  onClick?: MouseEventHandler<HTMLButtonElement>;
  disabled?: boolean;
  type?: 'button' | 'submit';
  ariaLabel?: string;
};

/**
 * Nút có feedback vật lý: hover phóng to nhẹ, bấm lún xuống bằng spring.
 * Dùng cho CTA và các nút quan trọng.
 */
export default function Pressable({
  children,
  className,
  onClick,
  disabled,
  type = 'button',
  ariaLabel,
}: PressableProps) {
  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      className={className}
      whileHover={disabled ? undefined : { scale: 1.02 }}
      whileTap={disabled ? undefined : { scale: 0.96 }}
      transition={springSnappy}
    >
      {children}
    </motion.button>
  );
}
