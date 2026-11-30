"use client";

import { useEffect, useState } from "react";

function formatBrasiliaTime(date: Date): string {
  return new Intl.DateTimeFormat("pt-BR", {
    timeZone: "America/Sao_Paulo",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(date);
}

export function MentorClock() {
  const [time, setTime] = useState<string>("--:--");

  useEffect(() => {
    const update = () => setTime(formatBrasiliaTime(new Date()));
    update();
    const id = window.setInterval(update, 30_000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <p
      className="font-display text-[56px] sm:text-[68px] font-bold leading-[0.9] tracking-[-0.03em] text-ink tabular-nums"
      aria-label={`Horário local em Cordeiro, RJ: ${time} BRT`}
    >
      {time} <span className="text-[28px] sm:text-[34px] font-serif font-normal text-muted-serif tracking-normal">BRT</span>
    </p>
  );
}
