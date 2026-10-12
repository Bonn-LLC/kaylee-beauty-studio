"use client";

import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import type { ReactNode } from "react";
import { easeOutExpo } from "../components/motion/tokens";

/**
 * Đã mount lần đầu chưa. Cố ý để ở phạm vi module chứ không phải useRef:
 * template.tsx bị remount mỗi lần đổi route nên ref sẽ reset và mất mốc này.
 */
let appHasMounted = false;

/**
 * Hiệu ứng chuyển trang: fade + trượt nhẹ mỗi khi đổi route.
 * MotionConfig reducedMotion="user" tắt mọi animation cho người dùng
 * đã bật "giảm chuyển động" trong hệ điều hành.
 *
 * Lưu ý: KHÔNG đặt initial={false} lên <AnimatePresence>. Cờ đó đi vào
 * PresenceContext nên lan xuống toàn bộ cây con bên trong và tắt mọi animation
 * lúc mount của trang (hero, Reveal, Stagger). Muốn bỏ fade ở lần tải đầu thì
 * đặt initial={false} trực tiếp lên motion.div bên dưới.
 */
export default function Template({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  // Sau lần tải đầu tiên, mỗi lần đổi route mới chạy hiệu ứng chuyển trang.
  useEffect(() => {
    appHasMounted = true;
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence mode="wait">
        <motion.div
          key={pathname}
          initial={appHasMounted ? { opacity: 0, y: 14 } : false}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0, ease: easeOutExpo }}
        >
          {children}
        </motion.div>
      </AnimatePresence>
    </MotionConfig>
  );
}
