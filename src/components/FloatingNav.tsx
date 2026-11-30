"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { NAV_LINKS, SITE, WHATSAPP_LINKS } from "@/lib/content";
import { ActionButton } from "./ActionButton";
import { ArrowRight, CloseIcon, DitoMark, MenuDots } from "./Icons";

export function FloatingNav() {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-5 md:top-7 z-50 flex justify-center px-4 pointer-events-none">
      <div className="relative pointer-events-auto">
        <nav
          aria-label="Navegação principal"
          className="flex items-center gap-3 rounded-[14px] bg-card p-2 pl-4 shadow-[0_12px_32px_rgba(15,23,26,0.10)] border border-border-subtle/70"
        >
          <a
            href="#inicio"
            onClick={() => setOpen(false)}
            className="dito-press flex items-center gap-2 text-ink pr-1"
            aria-label="Dito — voltar ao início"
          >
            <DitoMark className="h-6 w-6" />
            <span className="font-display text-[22px] font-bold leading-none tracking-[-0.03em]">
              dito
            </span>
          </a>

          <button
            ref={triggerRef}
            type="button"
            aria-expanded={open}
            aria-controls="dito-menu-panel"
            onClick={() => setOpen((prev) => !prev)}
            className="dito-press flex items-center gap-2.5 rounded-[10px] bg-paper px-4 py-2.5 font-display text-[15px] font-bold uppercase tracking-[0.04em] text-ink cursor-pointer"
          >
            <span>{open ? "Fechar" : "Menu"}</span>
            {open ? <CloseIcon className="h-3.5 w-3.5" /> : <MenuDots className="h-3.5 w-3.5" />}
          </button>
        </nav>

        <AnimatePresence>
          {open && (
            <>
              <motion.div
                key="nav-backdrop"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
                onClick={() => setOpen(false)}
                className="fixed inset-0 -z-10 bg-dark/30"
                aria-hidden="true"
              />

              <motion.div
                id="dito-menu-panel"
                key="nav-panel"
                initial={{ opacity: 0, scale: 0.95, y: -6 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97, y: -4 }}
                transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
                style={{ transformOrigin: "top center" }}
                className="absolute left-1/2 top-[calc(100%+12px)] -translate-x-1/2 w-[min(92vw,540px)] rounded-[22px] bg-card p-6 sm:p-8 shadow-[0_24px_60px_rgba(15,23,26,0.20)] border border-border-subtle"
              >
                <div className="flex flex-col gap-1.5 border-b border-border-subtle pb-6">
                  {NAV_LINKS.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="dito-press group flex items-baseline justify-between rounded-xl px-3 py-2 font-display text-[32px] sm:text-[42px] font-bold leading-[1.02] tracking-[-0.03em] text-ink hover:bg-paper"
                    >
                      <span>{item.label}</span>
                      <span className="inline-flex items-center gap-1.5 font-serif text-[20px] font-normal text-muted-serif opacity-0 transition-opacity duration-150 group-hover:opacity-100">
                        <span>ir</span>
                        <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1.5" />
                      </span>
                    </a>
                  ))}
                </div>

                <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <ActionButton
                    href={WHATSAPP_LINKS.initialCall}
                    label="Agendar conversa inicial"
                    variant="jade"
                    external
                  />
                  <div className="text-[13px] text-ink-secondary">
                    <p className="font-medium text-ink">{SITE.brand} · {SITE.byline}</p>
                    <p>{SITE.phoneDisplay}</p>
                  </div>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
