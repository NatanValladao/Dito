"use client";

import { useRef, type ReactNode } from "react";
import { motion, useScroll, useTransform } from "motion/react";

interface SheetSectionProps {
  id: string;
  ariaLabelledBy?: string;
  className?: string;
  as?: "section" | "footer";
  children: ReactNode;
}

export function SheetSection({
  id,
  ariaLabelledBy,
  className,
  as = "section",
  children,
}: SheetSectionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "start 0.72"],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [0.965, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [42, 0]);

  const Component = as === "footer" ? motion.footer : motion.section;

  return (
    <Component
      ref={ref}
      id={id}
      aria-labelledby={ariaLabelledBy}
      style={{ scale, y }}
      className={className}
    >
      {children}
    </Component>
  );
}
