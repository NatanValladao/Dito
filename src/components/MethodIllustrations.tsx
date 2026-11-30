"use client";

import { motion } from "motion/react";

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

const ILLUSTRATION_LABELS = [
  "Ilustração de caderno de pauta e lupa",
  "Ilustração de conversa ao vivo com ondas de voz",
  "Ilustração de guia visual e lista de revisão",
] as const;

export function MethodIllustration({ index }: { index: number }) {
  const label = ILLUSTRATION_LABELS[index] ?? ILLUSTRATION_LABELS[0];

  if (index === 0) {
    return (
      <motion.svg
        viewBox="0 0 180 150"
        width={180}
        height={150}
        fill="none"
        role="img"
        aria-label={label}
        initial={{ scale: 0.92, rotate: -3 }}
        whileInView={{ scale: 1, rotate: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
        className="dito-img-nudge h-[112px] w-[134px] sm:h-[140px] sm:w-[168px]"
      >
        <rect
          x="24"
          y="20"
          width="96"
          height="108"
          rx="14"
          fill="#FFFDF9"
          stroke="#0F171A"
          strokeWidth="4.5"
        />
        <motion.line
          x1="44"
          y1="48"
          x2="98"
          y2="48"
          stroke="#0F171A"
          strokeWidth="4.5"
          strokeLinecap="round"
          initial={{ pathLength: 1 }}
          whileInView={{ pathLength: [0, 1] }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.4, delay: 0.1, ease: EASE_OUT }}
        />
        <motion.line
          x1="44"
          y1="68"
          x2="88"
          y2="68"
          stroke="#0F171A"
          strokeWidth="4.5"
          strokeLinecap="round"
          initial={{ pathLength: 1 }}
          whileInView={{ pathLength: [0, 1] }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.36, delay: 0.18, ease: EASE_OUT }}
        />
        <motion.line
          x1="44"
          y1="88"
          x2="74"
          y2="88"
          stroke="#0F171A"
          strokeWidth="4.5"
          strokeLinecap="round"
          initial={{ pathLength: 1 }}
          whileInView={{ pathLength: [0, 1] }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.32, delay: 0.25, ease: EASE_OUT }}
        />
        <motion.g
          style={{ transformOrigin: "122px 88px" }}
          animate={{ rotate: [0, -6, 4, 0], x: [0, -3, 2, 0] }}
          transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
        >
          <circle cx="122" cy="88" r="26" fill="#FFFDF9" stroke="#0F171A" strokeWidth="4.5" />
          <line
            x1="141"
            y1="107"
            x2="158"
            y2="124"
            stroke="#0F171A"
            strokeWidth="6"
            strokeLinecap="round"
          />
        </motion.g>
      </motion.svg>
    );
  }

  if (index === 1) {
    const bars = [
      { x: 56, y1: 54, y2: 70, dur: 1.1, delay: 0 },
      { x: 72, y1: 44, y2: 80, dur: 1.35, delay: 0.15 },
      { x: 88, y1: 50, y2: 74, dur: 1.2, delay: 0.3 },
      { x: 104, y1: 40, y2: 84, dur: 1.45, delay: 0.45 },
    ];

    return (
      <motion.svg
        viewBox="0 0 180 150"
        width={180}
        height={150}
        fill="none"
        role="img"
        aria-label={label}
        initial={{ scale: 0.92, rotate: 2 }}
        whileInView={{ scale: 1, rotate: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
        className="dito-img-nudge h-[112px] w-[134px] sm:h-[140px] sm:w-[168px]"
      >
        <path
          d="M22 38C22 29 29 22 38 22H128C137 22 144 29 144 38V86C144 95 137 102 128 102H70L42 124V102H38C29 102 22 95 22 86V38Z"
          fill="#FFFDF9"
          stroke="#0F171A"
          strokeWidth="4.5"
          strokeLinejoin="round"
        />
        {bars.map((b) => (
          <motion.line
            key={b.x}
            x1={b.x}
            y1={b.y1}
            x2={b.x}
            y2={b.y2}
            stroke="#0F171A"
            strokeWidth="5"
            strokeLinecap="round"
            style={{ transformOrigin: `${b.x}px 62px` }}
            animate={{ scaleY: [0.65, 1.18, 0.78, 1] }}
            transition={{
              duration: b.dur,
              delay: b.delay,
              repeat: Infinity,
              repeatType: "mirror",
              ease: "easeInOut",
            }}
          />
        ))}
        <motion.path
          d="M155 48C163 56 163 72 155 80"
          stroke="#0F171A"
          strokeWidth="4.5"
          strokeLinecap="round"
          animate={{ opacity: [0.45, 1, 0.45], x: [0, 2, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.svg>
    );
  }

  return (
    <motion.svg
      viewBox="0 0 180 150"
      width={180}
      height={150}
      fill="none"
      role="img"
      aria-label={label}
      initial={{ scale: 0.92, rotate: -2 }}
      whileInView={{ scale: 1, rotate: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ type: "spring", stiffness: 260, damping: 20 }}
      className="dito-img-nudge h-[112px] w-[134px] sm:h-[140px] sm:w-[168px]"
    >
      <motion.rect
        x="44"
        y="18"
        width="98"
        height="114"
        rx="14"
        fill="#FFFDF9"
        stroke="#0F171A"
        strokeWidth="4.5"
        style={{ transformOrigin: "93px 75px" }}
        whileInView={{ rotate: [3, 0] }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ type: "spring", stiffness: 240, damping: 18 }}
      />
      <motion.rect
        x="26"
        y="34"
        width="98"
        height="100"
        rx="14"
        fill="#FFFDF9"
        stroke="#0F171A"
        strokeWidth="4.5"
        style={{ transformOrigin: "75px 84px" }}
        whileInView={{ rotate: [-3, 0] }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.08 }}
      />
      <motion.path
        d="M46 66L55 75L71 57"
        stroke="#0F171A"
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 1 }}
        whileInView={{ pathLength: [0, 1] }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.35, delay: 0.15, ease: EASE_OUT }}
      />
      <line
        x1="82"
        y1="67"
        x2="106"
        y2="67"
        stroke="#0F171A"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      <motion.path
        d="M46 98L55 107L71 89"
        stroke="#0F171A"
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 1 }}
        whileInView={{ pathLength: [0, 1] }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.35, delay: 0.3, ease: EASE_OUT }}
      />
      <line
        x1="82"
        y1="99"
        x2="102"
        y2="99"
        stroke="#0F171A"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
    </motion.svg>
  );
}
