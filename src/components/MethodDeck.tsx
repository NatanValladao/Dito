"use client";

import { useRef } from "react";
import clsx from "clsx";
import { motion, useScroll, useTransform } from "motion/react";
import { MethodIllustration } from "./MethodIllustrations";

export interface MethodStepItem {
  number: string;
  title: string;
  description: string;
  surface: "jade" | "ochre" | "coral";
}

const METHOD_SURFACE_CLASSES = {
  jade: "bg-jade text-ink",
  ochre: "bg-ochre text-ink",
  coral: "bg-coral text-ink",
} as const;

function StickyMethodCard({
  step,
  index,
  isLast,
}: {
  step: MethodStepItem;
  index: number;
  isLast: boolean;
}) {
  const cardRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start start", "end start"],
  });

  const scale = useTransform(scrollYProgress, [0, 1], isLast ? [1, 1] : [1, 0.93]);
  const y = useTransform(scrollYProgress, [0, 1], isLast ? [0, 0] : [0, -14]);
  const scrimOpacity = useTransform(scrollYProgress, [0, 1], isLast ? [0, 0] : [0, 0.1]);

  return (
    <motion.article
      ref={cardRef}
      style={{
        top: `${96 + index * 24}px`,
        scale,
        y,
      }}
      className={clsx(
        "group relative lg:sticky overflow-hidden rounded-[24px] sm:rounded-[28px] p-7 sm:p-11 lg:px-14 lg:py-12 shadow-[0_14px_36px_rgba(15,23,26,0.08)] will-change-transform origin-top",
        METHOD_SURFACE_CLASSES[step.surface]
      )}
    >
      <motion.div
        style={{ opacity: scrimOpacity }}
        className="pointer-events-none absolute inset-0 bg-dark"
        aria-hidden="true"
      />

      <div className="relative z-10 grid grid-cols-1 items-center gap-8 md:grid-cols-[200px_1fr] lg:grid-cols-[240px_1fr] lg:gap-14">
        <div className="flex items-center justify-between md:flex-col md:items-center md:justify-center gap-4">
          <MethodIllustration index={index} />
          <span
            className="font-display text-[40px] md:text-[22px] font-bold leading-none tracking-[-0.03em] text-ink/80 tabular-nums"
            aria-hidden="true"
          >
            {step.number}
          </span>
        </div>

        <div>
          <h3 className="font-display text-[clamp(2.25rem,3.8vw,3.4rem)] font-bold leading-[0.96] tracking-[-0.03em] text-ink">
            {step.title}
          </h3>
          <p className="mt-4 max-w-[58ch] text-[17px] sm:text-[18px] leading-[1.6] text-ink/90">
            {step.description}
          </p>
        </div>
      </div>
    </motion.article>
  );
}

export function MethodDeck({ steps }: { steps: readonly MethodStepItem[] }) {
  return (
    <div className="mt-14 flex flex-col gap-6 sm:gap-8">
      {steps.map((step, index) => (
        <StickyMethodCard
          key={step.number}
          step={step}
          index={index}
          isLast={index === steps.length - 1}
        />
      ))}
    </div>
  );
}
