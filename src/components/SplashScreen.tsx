"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { DitoMark } from "./Icons";
import { useLenisMotion } from "./MotionProvider";

const EASE_OUT = [0.16, 1, 0.3, 1] as const;
const EASE_PEEL = [0.77, 0, 0.175, 1] as const;

const ACOUSTIC_BARS = [
  { height: 14, peak: 1.45, rest: 0.55, delay: 0.0 },
  { height: 22, peak: 1.2, rest: 0.85, delay: 0.05 },
  { height: 18, peak: 1.5, rest: 0.65, delay: 0.1 },
  { height: 26, peak: 1.15, rest: 0.95, delay: 0.15 },
] as const;

const CADENCE_BEATS = [
  { text: "pauta do seu nicho.", tone: "text-on-dark-muted" },
  { text: "simulação ao vivo.", tone: "text-ochre" },
  { text: "no seu nível.", tone: "text-on-dark" },
] as const;

export function SplashScreen() {
  const { markHeroReady, setScrollLocked } = useLenisMotion();
  const [phase, setPhase] = useState<"playing" | "exiting" | "done">("playing");
  const [beat, setBeat] = useState(0);
  const exitingRef = useRef(false);

  const triggerExit = useCallback(
    (immediateHero: boolean) => {
      if (exitingRef.current) return;
      exitingRef.current = true;
      setScrollLocked(false);
      setPhase("exiting");

      if (immediateHero) {
        markHeroReady();
      } else {
        window.setTimeout(markHeroReady, 140);
      }

      window.setTimeout(() => {
        setPhase("done");
      }, 690);
    },
    [markHeroReady, setScrollLocked]
  );

  useEffect(() => {
    setScrollLocked(true);

    const b1 = window.setTimeout(() => setBeat(1), 330);
    const b2 = window.setTimeout(() => setBeat(2), 660);
    const exitTimer = window.setTimeout(() => triggerExit(false), 1180);
    // Hard safety unmount so the overlay can never strand a visitor
    const safetyTimer = window.setTimeout(() => {
      setScrollLocked(false);
      markHeroReady();
      setPhase("done");
    }, 2200);

    const onSkipKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === "Enter" || e.key === " ") {
        triggerExit(true);
      }
    };
    const onSkipWheel = () => triggerExit(true);

    window.addEventListener("keydown", onSkipKey);
    window.addEventListener("wheel", onSkipWheel, { passive: true, once: true });

    return () => {
      window.clearTimeout(b1);
      window.clearTimeout(b2);
      window.clearTimeout(exitTimer);
      window.clearTimeout(safetyTimer);
      window.removeEventListener("keydown", onSkipKey);
      window.removeEventListener("wheel", onSkipWheel);
      setScrollLocked(false);
    };
  }, [markHeroReady, setScrollLocked, triggerExit]);

  if (phase === "done") return null;

  const isExiting = phase === "exiting";
  const currentBeat = CADENCE_BEATS[beat] ?? CADENCE_BEATS[2];

  return (
    <>
      <noscript>
        <style>{".dito-splash-root{display:none!important}"}</style>
      </noscript>

      <div
        aria-hidden="true"
        onClick={() => triggerExit(true)}
        className="dito-splash-root fixed inset-0 z-[100] cursor-pointer select-none overflow-hidden"
      >
        {/* Back Sheet: Solar Ochre */}
        <motion.div
          initial={{ y: "0%" }}
          animate={isExiting ? { y: "-104%" } : { y: "0%" }}
          transition={{ duration: 0.54, delay: 0.11, ease: EASE_PEEL }}
          className={`absolute inset-0 bg-ochre will-change-transform ${
            isExiting ? "rounded-b-[28px] sm:rounded-b-[36px]" : ""
          }`}
        />

        {/* Middle Sheet: Studio Jade */}
        <motion.div
          initial={{ y: "0%" }}
          animate={isExiting ? { y: "-104%" } : { y: "0%" }}
          transition={{ duration: 0.52, delay: 0.055, ease: EASE_PEEL }}
          className={`absolute inset-0 bg-jade will-change-transform ${
            isExiting ? "rounded-b-[28px] sm:rounded-b-[36px]" : ""
          }`}
        />

        {/* Front Sheet: Deep Petrol-Ink Desk */}
        <motion.div
          initial={{ y: "0%" }}
          animate={isExiting ? { y: "-104%" } : { y: "0%" }}
          transition={{ duration: 0.5, delay: 0, ease: EASE_PEEL }}
          className={`relative flex h-full w-full flex-col items-center justify-center bg-dark px-6 text-on-dark will-change-transform ${
            isExiting ? "rounded-b-[28px] sm:rounded-b-[36px]" : ""
          }`}
        >
          <div className="flex flex-col items-center gap-6">
            {/* Brand Lockup: Acoustic Bars + Speech-Cut D + Wordmark */}
            <div className="flex items-center gap-4 sm:gap-5">
              {/* 4-bar Acoustic Soundcheck */}
              <div className="flex h-8 items-center gap-1" aria-hidden="true">
                {ACOUSTIC_BARS.map((bar, idx) => (
                  <motion.span
                    key={idx}
                    style={{ height: `${bar.height}px` }}
                    className="w-[3px] rounded-full bg-jade origin-center"
                    initial={{ scaleY: 0.35, opacity: 0.4 }}
                    animate={{
                      scaleY: [0.35, bar.peak, 0.55, bar.rest],
                      opacity: [0.4, 1, 1, 0.9],
                    }}
                    transition={{
                      duration: 0.48,
                      delay: bar.delay,
                      ease: EASE_OUT,
                    }}
                  />
                ))}
              </div>

              {/* Speech-Cut D Mark */}
              <motion.div
                initial={{ clipPath: "inset(0 100% 0 0)", scale: 0.9 }}
                animate={{ clipPath: "inset(0 0% 0 0)", scale: 1 }}
                transition={{ duration: 0.36, delay: 0.06, ease: EASE_OUT }}
              >
                <DitoMark className="h-14 w-14 sm:h-16 sm:w-16 text-jade" />
              </motion.div>

              {/* Wordmark slicing out of the Speech-Cut notch */}
              <motion.span
                initial={{ clipPath: "inset(0 100% 0 0)", x: -18 }}
                animate={{ clipPath: "inset(0 0% 0 0)", x: 0 }}
                transition={{ duration: 0.38, delay: 0.18, ease: EASE_OUT }}
                className="font-display text-[56px] sm:text-[72px] font-bold leading-none tracking-[-0.04em] text-on-dark"
              >
                dito
              </motion.span>
            </div>

            {/* 3-Beat Kinetic Editorial Cadence */}
            <div className="relative flex h-[64px] sm:h-[76px] w-full min-w-[300px] items-center justify-center overflow-hidden">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.div
                  key={beat}
                  initial={{ y: "150%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  exit={{ y: "-150%", opacity: 0 }}
                  transition={{ duration: 0.2, ease: EASE_OUT }}
                  className="absolute inset-x-0 flex flex-col items-center py-1.5"
                >
                  <span
                    className={`font-serif italic text-[28px] sm:text-[36px] leading-none tracking-[-0.01em] ${currentBeat.tone}`}
                  >
                    {currentBeat.text}
                  </span>

                  {beat === 2 && (
                    <svg
                      viewBox="0 0 140 16"
                      fill="none"
                      className="mt-1.5 h-[10px] w-[152px] sm:w-[192px]"
                    >
                      <motion.path
                        d="M4 10 C38 4, 96 3, 136 8"
                        stroke="#3DBE8B"
                        strokeWidth="4.5"
                        strokeLinecap="round"
                        initial={{ pathLength: 0, opacity: 0 }}
                        animate={{ pathLength: 1, opacity: 1 }}
                        transition={{ duration: 0.26, delay: 0.08, ease: EASE_OUT }}
                      />
                    </svg>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <span className="absolute bottom-7 right-7 font-display text-[12px] font-bold uppercase tracking-[0.05em] text-on-dark-muted/65">
            clique para pular
          </span>
        </motion.div>
      </div>
    </>
  );
}
