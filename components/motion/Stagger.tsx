"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";
import { easeOutExpo } from "./tokens";
import { useSiteReady } from "../SitePreloader";

type GroupProps = {
  children: ReactNode;
  className?: string;
  /** delay trước khi item đầu tiên chạy */
  delay?: number;
  /** khoảng cách giữa các item (giây) */
  gap?: number;
};

/**
 * Grid/list hiện dần từng item nối đuôi nhau khi cuộn tới.
 * Dùng kèm <StaggerItem> cho từng phần tử con.
 */
export function StaggerGroup({
  children,
  className,
  delay = 0,
  gap = 0.14,
}: GroupProps) {
  const reduce = useReducedMotion();
  const ready = useSiteReady();
  if (reduce) return <div className={className}>{children}</div>;
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView={ready ? "show" : undefined}
      viewport={{ once: true, amount: 0.12 }}
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: gap, delayChildren: delay } },
      }}
    >
      {children}
    </motion.div>
  );
}

type ItemProps = {
  children: ReactNode;
  className?: string;
  y?: number;
};

export function StaggerItem({ children, className, y = 26 }: ItemProps) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;
  return (
    <motion.div
      className={className}
      variants={{
        hidden: { opacity: 0, y },
        show: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.9, ease: easeOutExpo },
        },
      }}
    >
      {children}
    </motion.div>
  );
}
