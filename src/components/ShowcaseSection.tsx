"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import { CHEAT_SHEET_EXAMPLE } from "@/lib/content";
import { useLenisMotion } from "./MotionProvider";

const RING_CIRCUMFERENCE = 2 * Math.PI * 24;

function ShowcaseCards({
  progress,
  isDesktop,
}: {
  progress: MotionValue<number>;
  isDesktop: boolean;
}) {
  const card1Y = useTransform(progress, [0, 1], [20, -18]);
  const card1Rotate = useTransform(progress, [0, 1], [-2, 1.5]);

  const card2Scale = useTransform(progress, [0, 0.5, 1], [0.97, 1.03, 0.99]);
  const card2Rotate = useTransform(progress, [0, 1], [1, -3]);

  const card3Y = useTransform(progress, [0, 1], [-18, 20]);
  const card3Rotate = useTransform(progress, [0, 1], [5.5, 0.5]);

  return (
    <>
      {/* Card 1: Tech & Career Simulations */}
      <motion.div
        style={isDesktop ? { y: card1Y, rotate: card1Rotate } : undefined}
        className="flex will-change-transform"
      >
        <article className="dito-card-lift flex w-full flex-col justify-between gap-6 rounded-[22px] border border-on-dark/12 bg-[#162126] p-6 sm:p-7 lg:-rotate-2">
          <div className="flex flex-wrap gap-2">
            {["TECH", "ENTREVISTAS", "CALLS"].map((tag) => (
              <span
                key={tag}
                className="rounded-md bg-card px-2.5 py-1 font-display text-[12px] font-bold tracking-[0.04em] text-ink"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="border-y border-on-dark/12 py-5">
            <p className="font-display text-[13px] font-bold uppercase tracking-[0.05em] text-jade">
              Cenário simulado · 45 min
            </p>
            <p className="mt-2 font-serif italic text-[23px] sm:text-[25px] leading-[1.2] text-on-dark">
              “Walk me through a production incident you owned — and what you&apos;d change.”
            </p>
            <p className="mt-3 text-[14px] leading-[1.5] text-on-dark-muted">
              Dicas em tempo real para estruturar a resposta sem traduzir frase por frase na cabeça.
            </p>
          </div>

          <div>
            <h3 className="font-display text-[30px] xl:text-[32px] font-bold leading-[0.98] tracking-[-0.02em] text-on-dark">
              Entrevistas e calls internacionais
            </h3>
            <p className="mt-2 text-[14px] leading-[1.5] text-on-dark-muted">
              Para devs, engenheiros e profissionais em processo seletivo ou time remoto.
            </p>
          </div>
        </article>
      </motion.div>

      {/* Card 2 (Centerpiece): Real-fidelity labeled sample cheat sheet */}
      <motion.div
        style={isDesktop ? { scale: card2Scale, rotate: card2Rotate } : undefined}
        className="relative z-10 flex will-change-transform"
      >
        <article className="dito-card-lift flex w-full flex-col justify-between gap-5 rounded-[22px] bg-sheet p-6 sm:p-7 text-ink lg:rotate-[1.5deg] shadow-[0_24px_60px_rgba(0,0,0,0.32)]">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-md bg-paper px-2.5 py-1 font-display text-[12px] font-bold tracking-[0.04em] text-ink">
              EXEMPLO DE MATERIAL
            </span>
            <span className="rounded-md bg-jade px-2.5 py-1 font-display text-[12px] font-bold tracking-[0.04em] text-ink">
              PLANO COMPLETO
            </span>
          </div>

          <div className="divide-y divide-border-subtle border-y border-border-subtle">
            <div className="py-2.5">
              <p className="font-display text-[14px] font-bold uppercase tracking-[0.04em] text-ink">
                {CHEAT_SHEET_EXAMPLE.title}
              </p>
            </div>
            {CHEAT_SHEET_EXAMPLE.rows.map((row) => (
              <div key={row.label} className="py-2.5">
                <p className="text-[12px] font-semibold text-ink-secondary">{row.label}</p>
                <p className="mt-0.5 text-[14px] font-medium leading-[1.38] text-ink">
                  {row.text}
                </p>
              </div>
            ))}
          </div>

          <div>
            <h3 className="font-display text-[32px] xl:text-[34px] font-bold leading-[0.98] tracking-[-0.02em] text-ink">
              Guia visual + cola rápida semanal
            </h3>
            <p className="mt-2 text-[14px] leading-[1.5] text-ink-secondary">
              Entregue após cada aula para deixar aberto na tela durante calls reais.
            </p>
          </div>
        </article>
      </motion.div>

      {/* Card 3: Proficiency Exams & Academic Writing */}
      <motion.div
        style={isDesktop ? { y: card3Y, rotate: card3Rotate } : undefined}
        className="flex will-change-transform"
      >
        <article className="dito-card-lift flex w-full flex-col justify-between gap-6 rounded-[22px] border border-on-dark/12 bg-[#172620] p-6 sm:p-7 lg:-rotate-2">
          <div className="flex flex-wrap gap-2">
            {["FCE", "LINGUASKILL", "ESCRITA"].map((tag) => (
              <span
                key={tag}
                className="rounded-md bg-card px-2.5 py-1 font-display text-[12px] font-bold tracking-[0.04em] text-ink"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="border-y border-on-dark/12 py-5">
            <p className="font-display text-[13px] font-bold uppercase tracking-[0.05em] text-ochre">
              Revisão linha a linha
            </p>
            <p className="mt-2 font-serif text-[23px] sm:text-[25px] leading-[1.2] text-on-dark">
              Writing, Speaking e vocabulário preciso sob o critério real da banca.
            </p>
            <p className="mt-3 text-[14px] leading-[1.5] text-on-dark-muted">
              Alunos já aprovados no Cambridge FCE e nível C1 no Linguaskill.
            </p>
          </div>

          <div>
            <h3 className="font-display text-[30px] xl:text-[32px] font-bold leading-[0.98] tracking-[-0.02em] text-on-dark">
              Provas e textos acadêmicos
            </h3>
            <p className="mt-2 text-[14px] leading-[1.5] text-on-dark-muted">
              Preparação objetiva para quem tem nota mínima e data marcada.
            </p>
          </div>
        </article>
      </motion.div>
    </>
  );
}

export function ShowcaseSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [isDesktop, setIsDesktop] = useState(false);
  const { velocity } = useLenisMotion();

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const sync = () => setIsDesktop(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    mass: 0.4,
  });

  const rawSkew = useTransform(velocity, [-40, 40], [-2.2, 2.2]);
  const smoothSkew = useSpring(rawSkew, { stiffness: 180, damping: 24 });

  const xTransform = useTransform(smoothProgress, [0, 1], ["5.5%", "-5.5%"]);
  const dashOffset = useTransform(
    smoothProgress,
    [0, 1],
    [RING_CIRCUMFERENCE * 0.78, 0]
  );

  return (
    <section
      id="na-mesa"
      aria-labelledby="na-mesa-heading"
      className="relative z-10 bg-dark text-on-dark"
    >
      <div ref={trackRef} className="relative lg:h-[175vh]">
        <div className="mx-auto flex max-w-[1320px] flex-col justify-between px-5 py-20 sm:px-10 lg:px-10 lg:sticky lg:top-0 lg:min-h-screen lg:overflow-x-clip lg:pt-20 lg:pb-10">
          <h2
            id="na-mesa-heading"
            className="text-center font-display text-[52px] sm:text-[72px] lg:text-[84px] font-bold leading-[0.92] tracking-[-0.03em] text-on-dark"
          >
            O que vai{" "}
            <span className="font-serif font-normal text-warm-stone tracking-[-0.01em]">
              para a mesa
            </span>
          </h2>

          <motion.div
            style={isDesktop ? { x: xTransform, skewX: smoothSkew } : undefined}
            className="mt-12 lg:mt-8 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-[1fr_1.12fr_1fr] items-stretch py-2 will-change-transform"
          >
            <ShowcaseCards progress={smoothProgress} isDesktop={isDesktop} />
          </motion.div>

          {/* Circular jade scroll progress indicator */}
          <div className="hidden lg:flex justify-center pt-4" aria-hidden="true">
            <svg width="54" height="54" viewBox="0 0 54 54" fill="none">
              <circle
                cx="27"
                cy="27"
                r="24"
                stroke="#FAF7F2"
                strokeOpacity="0.22"
                strokeWidth="1.5"
              />
              <motion.circle
                cx="27"
                cy="27"
                r="24"
                stroke="#3DBE8B"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeDasharray={RING_CIRCUMFERENCE}
                style={{ strokeDashoffset: dashOffset }}
                transform="rotate(-90 27 27)"
              />
              <rect
                x="21.5"
                y="18.5"
                width="11"
                height="17"
                rx="5.5"
                stroke="#FAF7F2"
                strokeWidth="1.5"
              />
              <line
                x1="27"
                y1="22.5"
                x2="27"
                y2="26.5"
                stroke="#3DBE8B"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
