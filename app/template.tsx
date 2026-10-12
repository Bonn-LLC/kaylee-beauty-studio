'use client';

import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';
import { easeOutExpo } from '../components/motion/tokens';

/**
 * Hiệu ứng chuyển trang: fade + trượt nhẹ mỗi khi đổi route.
 * MotionConfig reducedMotion="user" tắt mọi animation cho người dùng
 * đã bật "giảm chuyển động" trong hệ điều hành.
 */
export default function Template({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={pathname}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.32, ease: easeOutExpo }}
        >
          {children}
        </motion.div>
      </AnimatePresence>
    </MotionConfig>
  );
}
