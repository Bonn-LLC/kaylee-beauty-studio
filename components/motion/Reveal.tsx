'use client';

import { motion, useReducedMotion } from 'motion/react';
import type { ReactNode } from 'react';
import { easeOutExpo } from './tokens';

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** delay giây trước khi bắt đầu reveal */
  delay?: number;
  /** khoảng trượt lên (px) */
  y?: number;
  /** chỉ chạy 1 lần khi cuộn tới */
  once?: boolean;
};

/**
 * Bọc 1 section/block: tự fade + trượt lên khi cuộn tới.
 * Tôn trọng prefers-reduced-motion (hiện ngay, không animation).
 */
export default function Reveal({
  children,
  className,
  delay = 0,
  y = 28,
  once = true,
}: RevealProps) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount: 0.2 }}
      transition={{ duration: 0.7, ease: easeOutExpo, delay }}
    >
      {children}
    </motion.div>
  );
}
