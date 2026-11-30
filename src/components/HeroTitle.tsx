"use client";

import { motion, useSpring, useTransform } from "motion/react";
import { WHATSAPP_LINKS } from "@/lib/content";
import { ActionButton } from "./ActionButton";
import { useLenisMotion } from "./MotionProvider";

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

interface CharFlight {
  ch: string;
  x: string;
  y: string;
  rotate: number;
  delay: number;
  scale?: number;
  stiffness?: number;
  damping?: number;
}

const WORD_INGLES: readonly CharFlight[] = [
  { ch: "I", x: "-78vw", y: "-12vh", rotate: -18, delay: 0.0 },
  { ch: "n", x: "-72vw", y: "-9vh", rotate: -15, delay: 0.015 },
  { ch: "g", x: "-66vw", y: "-5vh", rotate: -12, delay: 0.03 },
  { ch: "l", x: "-60vw", y: "-10vh", rotate: -10, delay: 0.045 },
  { ch: "ê", x: "-55vw", y: "-6vh", rotate: -8, delay: 0.06 },
  { ch: "s", x: "-50vw", y: "-3vh", rotate: -6, delay: 0.07 },
];

const WORD_QUE: readonly CharFlight[] = [
  { ch: "q", x: "56vw", y: "-12vh", rotate: 12, delay: 0.035 },
  { ch: "u", x: "64vw", y: "-9vh", rotate: 14, delay: 0.055 },
  { ch: "e", x: "72vw", y: "-6vh", rotate: 16, delay: 0.075 },
];

const WORD_ACOMPANHA: readonly CharFlight[] = [
  { ch: "a", x: "52vw", y: "-5vh", rotate: 9, delay: 0.025 },
  { ch: "c", x: "57vw", y: "-3vh", rotate: 10, delay: 0.038 },
  { ch: "o", x: "62vw", y: "-1vh", rotate: 11, delay: 0.05 },
  { ch: "m", x: "67vw", y: "-4vh", rotate: 12, delay: 0.062 },
  { ch: "p", x: "72vw", y: "-2vh", rotate: 13, delay: 0.074 },
  { ch: "a", x: "77vw", y: "-5vh", rotate: 14, delay: 0.085 },
  { ch: "n", x: "82vw", y: "-2vh", rotate: 15, delay: 0.095 },
  { ch: "h", x: "87vw", y: "-1vh", rotate: 16, delay: 0.104 },
  { ch: "a", x: "92vw", y: "-3vh", rotate: 18, delay: 0.112 },
];

const WORD_O: readonly CharFlight[] = [
  { ch: "o", x: "-86vw", y: "-2vh", rotate: -20, delay: 0.048, stiffness: 360, damping: 23 },
];

const WORD_SEU: readonly CharFlight[] = [
  { ch: "s", x: "-76vw", y: "0vh", rotate: -16, delay: 0.062, stiffness: 360, damping: 23 },
  { ch: "e", x: "-68vw", y: "-2vh", rotate: -13, delay: 0.076, stiffness: 360, damping: 23 },
  { ch: "u", x: "-60vw", y: "0vh", rotate: -10, delay: 0.09, stiffness: 360, damping: 23 },
];

const WORD_NIVEL: readonly CharFlight[] = [
  { ch: "n", x: "64vw", y: "-2vh", rotate: 12, delay: 0.072, stiffness: 360, damping: 22 },
  { ch: "í", x: "69vw", y: "-3vh", rotate: 14, delay: 0.084, stiffness: 360, damping: 22 },
  { ch: "v", x: "74vw", y: "-1vh", rotate: 16, delay: 0.095, stiffness: 360, damping: 22 },
  { ch: "e", x: "78vw", y: "-2vh", rotate: 18, delay: 0.105, stiffness: 360, damping: 22 },
  {
    ch: "l",
    x: "82vw",
    y: "-3vh",
    rotate: 20,
    scale: 1.16,
    delay: 0.114,
    stiffness: 380,
    damping: 20,
  },
  {
    ch: ".",
    x: "86vw",
    y: "-1vh",
    rotate: 22,
    scale: 1.22,
    delay: 0.122,
    stiffness: 380,
    damping: 20,
  },
];

function FlightWord({
  chars,
  ready,
  className,
}: {
  chars: readonly CharFlight[];
  ready: boolean;
  className?: string;
}) {
  return (
    <span className={className ? `inline-block whitespace-nowrap ${className}` : "inline-block whitespace-nowrap"}>
      {chars.map((item, idx) => (
        <motion.span
          key={`${item.ch}-${idx}`}
          className="inline-block will-change-transform"
          initial={{
            x: item.x,
            y: item.y,
            rotate: item.rotate,
            scale: item.scale ?? 1,
            opacity: 0.35,
          }}
          animate={
            ready
              ? {
                  x: "0vw",
                  y: "0vh",
                  rotate: 0,
                  scale: 1,
                  opacity: 1,
                }
              : {
                  x: item.x,
                  y: item.y,
                  rotate: item.rotate,
                  scale: item.scale ?? 1,
                  opacity: 0.35,
                }
          }
          transition={{
            type: "spring",
            stiffness: item.stiffness ?? 340,
            damping: item.damping ?? 24,
            mass: 0.72,
            delay: ready ? item.delay : 0,
          }}
        >
          {item.ch}
        </motion.span>
      ))}
    </span>
  );
}

export function HeroTitle() {
  const { scrollY, heroReady } = useLenisMotion();
  const smoothY = useSpring(scrollY, { stiffness: 220, damping: 32, mass: 0.3 });

  const line1X = useTransform(smoothY, [0, 620], [0, -52]);
  const line2X = useTransform(smoothY, [0, 620], [0, 52]);
  const heroScale = useTransform(smoothY, [0, 640], [1, 0.9]);
  const heroY = useTransform(smoothY, [0, 640], [0, 38]);
  const heroOpacity = useTransform(smoothY, [0, 640], [1, 0.35]);

  return (
    <motion.div
      style={{ scale: heroScale, y: heroY, opacity: heroOpacity }}
      className="relative z-10 mx-auto flex max-w-[680px] flex-col items-center text-center will-change-transform"
    >
      <h1
        id="hero-heading"
        aria-label="Inglês que acompanha o seu nível."
        className="font-display text-[clamp(3.75rem,11vw,7.4rem)] font-bold leading-[0.88] tracking-[-0.04em] text-ink text-balance"
      >
        <motion.span style={{ x: line1X }} className="block" aria-hidden="true">
          <FlightWord chars={WORD_INGLES} ready={heroReady} className="mr-[0.2em]" />
          <FlightWord chars={WORD_QUE} ready={heroReady} />
        </motion.span>

        <motion.span style={{ x: line2X }} className="block" aria-hidden="true">
          <FlightWord chars={WORD_ACOMPANHA} ready={heroReady} />
        </motion.span>

        <span className="relative inline-block whitespace-nowrap overflow-visible" aria-hidden="true">
          <FlightWord chars={WORD_O} ready={heroReady} className="mr-[0.2em]" />
          <FlightWord chars={WORD_SEU} ready={heroReady} className="mr-[0.2em]" />
          <FlightWord chars={WORD_NIVEL} ready={heroReady} />

          {/* Hand-drawn Studio Jade slash anchoring "o seu nível." */}
          <svg
            viewBox="0 0 260 26"
            fill="none"
            className="pointer-events-none absolute -bottom-2.5 left-[-4%] h-[18px] w-[108%] sm:-bottom-3 sm:h-[22px]"
            aria-hidden="true"
          >
            <motion.path
              d="M6 16 C64 7, 168 5, 252 12"
              stroke="#3DBE8B"
              strokeWidth="6.5"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0.4 }}
              animate={heroReady ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0.4 }}
              transition={{ duration: 0.36, delay: heroReady ? 0.2 : 0, ease: EASE_OUT }}
            />
            <motion.path
              d="M36 22 C108 16, 184 15, 234 19"
              stroke="#3DBE8B"
              strokeOpacity="0.6"
              strokeWidth="3.5"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0.4 }}
              animate={heroReady ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0.4 }}
              transition={{ duration: 0.32, delay: heroReady ? 0.26 : 0, ease: EASE_OUT }}
            />
          </svg>
        </span>
      </h1>

      <motion.p
        initial={{ scale: 0.96, opacity: 0.35 }}
        animate={heroReady ? { scale: 1, opacity: 1 } : { scale: 0.96, opacity: 0.35 }}
        transition={{ duration: 0.38, delay: heroReady ? 0.12 : 0, ease: EASE_OUT }}
        className="mt-7 font-serif text-[clamp(1.5rem,3vw,2.05rem)] leading-[1.15] text-ink text-balance"
      >
        Simulações reais da sua rotina, com Natan Valladão.
      </motion.p>

      <motion.p
        initial={{ scale: 0.96, opacity: 0.35 }}
        animate={heroReady ? { scale: 1, opacity: 1 } : { scale: 0.96, opacity: 0.35 }}
        transition={{ duration: 0.38, delay: heroReady ? 0.16 : 0, ease: EASE_OUT }}
        className="mt-4 max-w-[52ch] text-[16px] sm:text-[17px] leading-[1.55] text-ink-secondary"
      >
        Aulas particulares ao vivo (~1h por semana) preparadas em cima do seu trabalho ou prova,
        com correção na hora e guia visual + cola rápida depois de cada encontro.
      </motion.p>

      <motion.div
        initial={{ scale: 0.95, opacity: 0.35 }}
        animate={heroReady ? { scale: 1, opacity: 1 } : { scale: 0.95, opacity: 0.35 }}
        transition={{ duration: 0.38, delay: heroReady ? 0.2 : 0, ease: EASE_OUT }}
        className="mt-8 flex flex-col items-center gap-3"
      >
        <ActionButton
          id="hero-cta"
          href={WHATSAPP_LINKS.initialCall}
          label="Agendar conversa inicial"
          variant="jade"
          external
        />
        <p className="text-[13px] font-medium text-ink-secondary">
          25 min no Google Meet · gratuita · direto no WhatsApp
        </p>
      </motion.div>
    </motion.div>
  );
}
