"use client";

import { ComponentProps, lazy, Suspense } from "react";

// Lazy load motion để giảm initial bundle size
const MotionDiv = lazy(() =>
  import("motion/react").then((mod) => ({ default: mod.motion.div }))
);
const MotionButton = lazy(() =>
  import("motion/react").then((mod) => ({ default: mod.motion.button }))
);
const MotionH1 = lazy(() =>
  import("motion/react").then((mod) => ({ default: mod.motion.h1 }))
);
const MotionP = lazy(() =>
  import("motion/react").then((mod) => ({ default: mod.motion.p }))
);

// Optimized variants - sử dụng transform thay vì top/left để tận dụng GPU
export const optimizedFadeInUp = {
  hidden: { 
    opacity: 0, 
    y: 20,
    // Không dùng scale để tránh reflow
  },
  show: { 
    opacity: 1, 
    y: 0,
    transition: {
      duration: 0.4, // Giảm từ 0.6s xuống 0.4s
      ease: [0.25, 0.1, 0.25, 1], // Cubic bezier tối ưu
    }
  }
};

export const optimizedFadeIn = {
  hidden: { opacity: 0 },
  show: { 
    opacity: 1,
    transition: {
      duration: 0.3,
      ease: "easeOut"
    }
  }
};

export const optimizedSlideIn = {
  hidden: { opacity: 0, x: -20 },
  show: { 
    opacity: 1, 
    x: 0,
    transition: {
      duration: 0.4,
      ease: [0.25, 0.1, 0.25, 1]
    }
  }
};

// Container với stagger tối ưu
export const optimizedStaggerContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08, // Giảm từ 0.1s xuống 0.08s
      delayChildren: 0.1,
    }
  }
};

// Wrapper components với fallback - chỉ lấy className
type MotionDivProps = ComponentProps<typeof MotionDiv>;

export function OptimizedMotionDiv({ className, children, ...motionProps }: MotionDivProps) {
  return (
    <Suspense fallback={<div className={className as string}>{children as React.ReactNode}</div>}>
      <MotionDiv className={className} {...motionProps}>
        {children}
      </MotionDiv>
    </Suspense>
  );
}

export function OptimizedMotionButton({ className, children, ...motionProps }: ComponentProps<typeof MotionButton>) {
  return (
    <Suspense fallback={<button className={className as string}>{children as React.ReactNode}</button>}>
      <MotionButton className={className} {...motionProps}>
        {children}
      </MotionButton>
    </Suspense>
  );
}

export function OptimizedMotionH1({ className, children, ...motionProps }: ComponentProps<typeof MotionH1>) {
  return (
    <Suspense fallback={<h1 className={className as string}>{children as React.ReactNode}</h1>}>
      <MotionH1 className={className} {...motionProps}>
        {children}
      </MotionH1>
    </Suspense>
  );
}

export function OptimizedMotionP({ className, children, ...motionProps }: ComponentProps<typeof MotionP>) {
  return (
    <Suspense fallback={<p className={className as string}>{children as React.ReactNode}</p>}>
      <MotionP className={className} {...motionProps}>
        {children}
      </MotionP>
    </Suspense>
  );
}

// Hook để disable animations khi user prefer reduced motion
export function useReducedMotion() {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

// Optimized viewport options - chỉ trigger animation khi thực sự cần
export const optimizedViewport = {
  once: true, // Chỉ animate 1 lần
  margin: "0px 0px -100px 0px", // Trigger sớm hơn 100px
  amount: 0.2, // Chỉ cần 20% element visible
};
