"use client";

import { useEffect } from "react";
import clsx from "clsx";
import { motion, useMotionValue, useSpring, useTransform, type MotionValue } from "motion/react";
import type { HeroFloatCard } from "@/lib/content";
import { useLenisMotion } from "./MotionProvider";

const FLOAT_TONE_CLASSES = {
  dark: "bg-dark text-on-dark border border-on-dark/10",
  card: "bg-card text-ink border border-border-subtle",
  jade: "bg-jade text-ink border border-ink/10",
  ochre: "bg-ochre text-ink border border-ink/10",
  stone: "bg-stone text-ink border border-border-subtle",
} as const;

const CARD_MOTION = [
  { dx: -62, dy: -115, dr: -7, depth: 18, delay: 0.08 },
  { dx: -54, dy: 105, dr: 6, depth: 14, delay: 0.12 },
  { dx: 64, dy: -135, dr: 8, depth: 20, delay: 0.16 },
  { dx: 74, dy: 88, dr: -6, depth: 15, delay: 0.19 },
  { dx: 52, dy: -92, dr: 7, depth: 12, delay: 0.22 },
] as const;

function FloatCardItem({
  card,
  index,
  ready,
  scrollY,
  smoothPointerX,
  smoothPointerY,
}: {
  card: HeroFloatCard;
  index: number;
  ready: boolean;
  scrollY: MotionValue<number>;
  smoothPointerX: MotionValue<number>;
  smoothPointerY: MotionValue<number>;
}) {
  const cfg = CARD_MOTION[index % CARD_MOTION.length];

  const scrollDx = useTransform(scrollY, [0, 720], [0, cfg.dx]);
  const scrollDy = useTransform(scrollY, [0, 720], [0, cfg.dy]);
  const rotate = useTransform(scrollY, [0, 720], [0, cfg.dr]);
  const scale = useTransform(scrollY, [0, 720], [1, 0.93]);

  const pointerDx = useTransform(smoothPointerX, [-0.5, 0.5], [-cfg.depth, cfg.depth]);
  const pointerDy = useTransform(smoothPointerY, [-0.5, 0.5], [-cfg.depth * 0.75, cfg.depth * 0.75]);

  const x = useTransform(() => scrollDx.get() + pointerDx.get());
  const y = useTransform(() => scrollDy.get() + pointerDy.get());

  return (
    <motion.div
      aria-hidden="true"
      initial={{ opacity: 0, y: 38, scale: 0.9 }}
      animate={ready ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 38, scale: 0.9 }}
      transition={{
        type: "spring",
        stiffness: 250,
        damping: 22,
        delay: ready ? cfg.delay : 0,
      }}
      style={{ x, y, rotate, scale }}
      className={clsx("hidden lg:block absolute z-10 pointer-events-none will-change-transform", card.positionClass)}
    >
      <div
        className={clsx(
          "dito-float-card pointer-events-auto flex flex-col gap-1.5 rounded-2xl p-4 shadow-[0_14px_30px_rgba(15,23,26,0.08)]",
          FLOAT_TONE_CLASSES[card.tone],
          card.tilt
        )}
      >
        <p className="font-display text-[22px] font-bold leading-[1.02] tracking-[-0.02em]">
          {card.title}
        </p>
        <p
          className={clsx(
            "text-[13px] leading-[1.4]",
            card.tone === "dark"
              ? "text-on-dark/80"
              : card.tone === "jade" || card.tone === "ochre"
                ? "text-ink font-medium"
                : "text-ink-secondary"
          )}
        >
          {card.sub}
        </p>
      </div>
    </motion.div>
  );
}

export function HeroFloatCards({ cards }: { cards: readonly HeroFloatCard[] }) {
  const { scrollY, heroReady } = useLenisMotion();
  const smoothScrollY = useSpring(scrollY, { stiffness: 180, damping: 28, mass: 0.35 });

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothPointerX = useSpring(pointerX, { stiffness: 130, damping: 22 });
  const smoothPointerY = useSpring(pointerY, { stiffness: 130, damping: 22 });

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const onPointerMove = (e: PointerEvent) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      pointerX.set(nx);
      pointerY.set(ny);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", onPointerMove);
  }, [pointerX, pointerY]);

  return (
    <>
      {cards.map((card, index) => (
        <FloatCardItem
          key={card.id}
          card={card}
          index={index}
          ready={heroReady}
          scrollY={smoothScrollY}
          smoothPointerX={smoothPointerX}
          smoothPointerY={smoothPointerY}
        />
      ))}
    </>
  );
}
