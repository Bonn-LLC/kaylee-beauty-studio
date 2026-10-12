// Token animation dùng chung cho toàn site — giữ cảm giác "mượt" nhất quán.
// Quy tắc hiệu năng: chỉ animate transform + opacity, không animate layout/color.

import type { Transition } from "motion/react";

/** Spring mềm cho entrance / hover lift — cảm giác "buttery" */
export const springSoft: Transition = {
  type: "spring",
  stiffness: 170,
  damping: 22,
};

/** Spring nhanh, nảy nhẹ cho feedback tương tác (tap, chọn ngày, chip) */
export const springSnappy: Transition = {
  type: "spring",
  stiffness: 380,
  damping: 26,
};

/** Easing cho reveal khi cuộn — mượt, dừng hẳn không overshoot */
export const easeOutExpo = [0.22, 1, 0.36, 1] as const;
