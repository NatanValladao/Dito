"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { MotionConfig, useMotionValue, type MotionValue } from "motion/react";
import Lenis from "lenis";

interface LenisMotionContextValue {
  scrollY: MotionValue<number>;
  progress: MotionValue<number>;
  velocity: MotionValue<number>;
  heroReady: boolean;
  markHeroReady: () => void;
  setScrollLocked: (locked: boolean) => void;
}

const LenisMotionContext = createContext<LenisMotionContextValue | null>(null);

export function useLenisMotion(): LenisMotionContextValue {
  const ctx = useContext(LenisMotionContext);
  if (!ctx) {
    throw new Error("useLenisMotion must be used inside MotionProvider");
  }
  return ctx;
}

export function MotionProvider({ children }: { children: ReactNode }) {
  const scrollY = useMotionValue(0);
  const progress = useMotionValue(0);
  const velocity = useMotionValue(0);
  const [heroReady, setHeroReady] = useState(false);

  const lenisRef = useRef<Lenis | null>(null);
  const scrollLockedRef = useRef(false);

  const markHeroReady = useCallback(() => {
    setHeroReady(true);
  }, []);

  const setScrollLocked = useCallback((locked: boolean) => {
    scrollLockedRef.current = locked;
    if (!lenisRef.current) return;
    if (locked) lenisRef.current.stop();
    else lenisRef.current.start();
  }, []);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
      syncTouch: false,
      anchors: true,
      respectReducedMotion: false,
    });
    lenisRef.current = lenis;

    if (scrollLockedRef.current) {
      lenis.stop();
    }

    const syncFromLenis = (instance: Lenis) => {
      scrollY.set(instance.scroll);
      progress.set(instance.progress);
      velocity.set(instance.velocity);
    };

    syncFromLenis(lenis);
    const unsubscribe = lenis.on("scroll", syncFromLenis);

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    return () => {
      unsubscribe();
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [progress, scrollY, velocity]);

  return (
    <LenisMotionContext.Provider
      value={{ scrollY, progress, velocity, heroReady, markHeroReady, setScrollLocked }}
    >
      <MotionConfig reducedMotion="never">{children}</MotionConfig>
    </LenisMotionContext.Provider>
  );
}
