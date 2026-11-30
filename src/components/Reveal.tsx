"use client";

import { useRef, type ReactNode } from "react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";

interface RevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function Reveal({ children, delay = 0, className }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "start 0.72"],
  });

  // Stagger slight progress offset for sibling cards without ever hiding content at opacity: 0
  const startOffset = Math.min(0.28, delay * 1.4);
  const ranged = useTransform(scrollYProgress, [startOffset, 1], [0, 1], { clamp: true });
  const smooth = useSpring(ranged, { stiffness: 170, damping: 24, mass: 0.45 });

  const y = useTransform(smooth, [0, 1], [48, 0]);
  const scale = useTransform(smooth, [0, 1], [0.94, 1]);

  return (
    <motion.div
      ref={ref}
      style={{ y, scale }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
