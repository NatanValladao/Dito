import clsx from "clsx";
import { ActionButton } from "@/components/ActionButton";
import { FloatingNav } from "@/components/FloatingNav";
import { HeroFloatCards } from "@/components/HeroFloatCards";
import { HeroTitle } from "@/components/HeroTitle";
import { DitoMark } from "@/components/Icons";
import { MentorClock } from "@/components/MentorClock";
import { MethodDeck } from "@/components/MethodDeck";
import { Reveal } from "@/components/Reveal";
import { SheetSection } from "@/components/SheetSection";
import { ShowcaseSection } from "@/components/ShowcaseSection";
import { SplashScreen } from "@/components/SplashScreen";
import {
  HERO_FLOAT_CARDS,
  INITIAL_CALL_STEPS,
  INTRO_COPY,
  MENTOR_COPY,
  METHOD_STEPS,
  NAV_LINKS,
  PRICING_TIERS,
  SITE,
  TESTIMONIALS,
  WHATSAPP_LINKS,
} from "@/lib/content";

export default function HomePage() {
  return (
    <div id="dito-page-root" className="relative min-h-screen bg-paper text-ink">
      <SplashScreen />
      <FloatingNav />

      <main>
        {/* Scope sticky hero to hero/intro/showcase so it unsticks before #metodo and never peeks behind #planos */}
        <div className="relative">
          {/* 1. HERO — Sticky warm linen canvas framed by perimeter artifact cards */}
          <section
            id="inicio"
            aria-labelledby="hero-heading"
            className="relative lg:sticky lg:top-0 z-0 flex min-h-[100svh] items-center justify-center overflow-hidden bg-paper px-5 pt-28 pb-20 sm:px-10"
          >
            {/* Desktop floating perimeter context cards */}
            <HeroFloatCards cards={HERO_FLOAT_CARDS} />

            {/* Centered Hero Thesis & Primary Action (naked H1 — zero eyebrow above heading) */}
            <HeroTitle />
          </section>

          {/* 2. OVERLAPPING INTRO SHEET — Asymmetric editorial layout */}
          <SheetSection
            id="intro"
            ariaLabelledBy="intro-heading"
            className="relative z-10 -mt-8 rounded-t-[24px] sm:rounded-t-[32px] rounded-b-[24px] sm:rounded-b-[32px] bg-sheet px-6 py-20 sm:px-14 lg:px-28 lg:py-28 will-change-transform origin-top"
          >
            <div className="mx-auto max-w-[1200px]">
              <Reveal>
                <h2
                  id="intro-heading"
                  className="max-w-[23ch] font-display text-[clamp(2.85rem,5.2vw,4.6rem)] font-bold leading-[0.94] tracking-[-0.03em] text-ink text-balance"
                >
                  {INTRO_COPY.headingStart}{" "}
                  <span className="font-serif font-normal text-muted-serif underline decoration-border-subtle decoration-2 underline-offset-[0.14em] tracking-[-0.01em]">
                    {INTRO_COPY.headingAccent}
                  </span>
                </h2>
              </Reveal>

              <Reveal delay={0.09} className="mt-12 lg:mt-16 flex justify-end">
                <div className="w-full max-w-[540px]">
                  <p className="text-[17px] sm:text-[18px] leading-[1.65] text-ink-secondary">
                    {INTRO_COPY.body}
                  </p>
                  <div className="mt-7">
                    <ActionButton href="#planos" label={INTRO_COPY.cta} variant="sweep" />
                  </div>
                </div>
              </Reveal>
            </div>
          </SheetSection>

          {/* 3. PINNED DARK PETROL-INK SHOWCASE */}
          <ShowcaseSection />
        </div>

        {/* 4. 3 COLOR-CODED STACKING METHOD CARDS */}
        <section
          id="metodo"
          aria-labelledby="metodo-heading"
          className="relative z-10 -mt-6 rounded-t-[24px] sm:rounded-t-[32px] bg-paper px-5 py-24 sm:px-12 lg:px-24 lg:py-28"
        >
          <div className="mx-auto max-w-[1160px]">
            <Reveal className="mx-auto max-w-[920px] text-center">
              <h2
                id="metodo-heading"
                className="font-display text-[clamp(3rem,5.4vw,4.75rem)] font-bold leading-[0.94] tracking-[-0.03em] text-ink text-balance"
              >
                Como funciona{" "}
                <span className="font-serif font-normal text-muted-serif tracking-[-0.01em]">
                  toda semana
                </span>
              </h2>
              <p className="mx-auto mt-4 max-w-[54ch] text-[17px] leading-[1.55] text-ink-secondary">
                Cada semana gira em torno do que você precisa falar, defender ou escrever em inglês.
              </p>
            </Reveal>

            <MethodDeck steps={METHOD_STEPS} />
          </div>
        </section>

        {/* 5. TRANSPARENT TWO-TIER PRICING SHEET */}
        <SheetSection
          id="planos"
          ariaLabelledBy="planos-heading"
          className="relative z-20 rounded-[24px] sm:rounded-[32px] bg-sheet px-5 py-24 sm:px-12 lg:px-24 lg:py-28 will-change-transform origin-top"
        >
          <div className="mx-auto max-w-[1160px]">
            <Reveal className="mx-auto max-w-[920px] text-center">
              <h2
                id="planos-heading"
                className="font-display text-[clamp(3rem,5.4vw,4.75rem)] font-bold leading-[0.94] tracking-[-0.03em] text-ink text-balance"
              >
                Dois planos,{" "}
                <span className="font-serif font-normal text-muted-serif tracking-[-0.01em]">
                  sem fidelidade.
                </span>
              </h2>
              <p className="mx-auto mt-4 max-w-[58ch] text-[17px] leading-[1.55] text-ink-secondary">
                Mensalidade renovada mês a mês. Você testa o formato primeiro numa conversa gratuita
                de 25 a 30 minutos no Google Meet.
              </p>
            </Reveal>

            <div className="mt-14 grid grid-cols-1 gap-7 lg:grid-cols-2">
              {/* Left Anchor: Plano Completo (R$ 600) */}
              <Reveal delay={0} className="flex">
                <article className="dito-card-lift flex w-full flex-col justify-between gap-8 rounded-[24px] bg-dark p-7 sm:p-10 text-on-dark shadow-[0_20px_50px_rgba(15,23,26,0.16)]">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <h3 className="font-display text-[36px] font-bold leading-none tracking-[-0.02em]">
                        {PRICING_TIERS.completo.name}
                      </h3>
                      <span className="rounded-full bg-jade px-3.5 py-1.5 font-display text-[12px] font-bold uppercase tracking-[0.05em] text-ink">
                        {PRICING_TIERS.completo.badge}
                      </span>
                    </div>

                    <div className="mt-6 flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                      <span className="whitespace-nowrap shrink-0 font-display text-[56px] sm:text-[72px] font-bold leading-[0.9] tracking-[-0.03em] tabular-nums">
                        {PRICING_TIERS.completo.priceFormatted}
                      </span>
                      <span className="text-[15px] sm:text-[16px] text-on-dark-muted">
                        {PRICING_TIERS.completo.cadence}
                      </span>
                    </div>

                    <p className="mt-5 font-serif text-[25px] leading-[1.2] text-on-dark-muted">
                      {PRICING_TIERS.completo.audience}
                    </p>

                    <ul className="mt-7 space-y-3 border-t border-on-dark/12 pt-6">
                      {PRICING_TIERS.completo.items.map((item) => (
                        <li key={item.text} className="flex items-start gap-3 text-[16px] leading-[1.5]">
                          <span
                            className="mt-0.5 font-display text-[18px] font-bold leading-none text-jade"
                            aria-hidden="true"
                          >
                            +
                          </span>
                          <span>{item.text}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <ActionButton
                      href={PRICING_TIERS.completo.href}
                      label={PRICING_TIERS.completo.cta}
                      variant="jade"
                      external
                    />
                  </div>
                </article>
              </Reveal>

              {/* Right Option: Plano Essencial (R$ 350) */}
              <Reveal delay={0.09} className="flex">
                <article className="dito-card-lift flex w-full flex-col justify-between gap-8 rounded-[24px] border border-border-subtle bg-paper p-7 sm:p-10 text-ink">
                  <div>
                    <h3 className="font-display text-[36px] font-bold leading-none tracking-[-0.02em]">
                      {PRICING_TIERS.essencial.name}
                    </h3>

                    <div className="mt-6 flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                      <span className="whitespace-nowrap shrink-0 font-display text-[56px] sm:text-[72px] font-bold leading-[0.9] tracking-[-0.03em] tabular-nums">
                        {PRICING_TIERS.essencial.priceFormatted}
                      </span>
                      <span className="text-[15px] sm:text-[16px] text-ink-secondary">
                        {PRICING_TIERS.essencial.cadence}
                      </span>
                    </div>

                    <p className="mt-5 font-serif text-[25px] leading-[1.2] text-muted-serif">
                      {PRICING_TIERS.essencial.audience}
                    </p>

                    <ul className="mt-7 space-y-3 border-t border-border-subtle pt-6">
                      {PRICING_TIERS.essencial.items.map((item) => (
                        <li
                          key={item.text}
                          className={clsx(
                            "flex items-start gap-3 text-[16px] leading-[1.5]",
                            item.included ? "text-ink" : "text-ink-secondary"
                          )}
                        >
                          <span
                            className={clsx(
                              "mt-0.5 font-display text-[18px] font-bold leading-none",
                              item.included ? "text-ink" : "text-muted-serif"
                            )}
                            aria-hidden="true"
                          >
                            {item.included ? "+" : "–"}
                          </span>
                          <span>{item.text}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <ActionButton
                      href={PRICING_TIERS.essencial.href}
                      label={PRICING_TIERS.essencial.cta}
                      variant="sweep"
                      external
                    />
                  </div>
                </article>
              </Reveal>
            </div>

            {/* First-step friction remover */}
            <Reveal delay={0.14}>
              <div className="mt-8 flex flex-col gap-3 rounded-[18px] bg-stone px-6 py-5 lg:flex-row lg:items-center lg:justify-between">
                <p className="font-display text-[16px] font-bold uppercase tracking-[0.03em] text-ink">
                  Como é a conversa inicial (25–30 min · gratuita):
                </p>
                <div className="flex flex-wrap gap-x-5 gap-y-1.5 text-[15px] font-medium text-ink-secondary">
                  {INITIAL_CALL_STEPS.map((step) => (
                    <span key={step}>{step}</span>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </SheetSection>

        {/* 6. VERIFIED STUDENT TESTIMONIALS */}
        <section
          id="depoimentos"
          aria-labelledby="depoimentos-heading"
          className="relative z-20 bg-paper px-5 py-24 sm:px-12 lg:px-24"
        >
          <div className="mx-auto max-w-[1160px]">
            <Reveal>
              <h2
                id="depoimentos-heading"
                className="font-display text-[clamp(2.85rem,5vw,4.5rem)] font-bold leading-[0.94] tracking-[-0.03em] text-ink"
              >
                Quem já passou{" "}
                <span className="font-serif font-normal text-muted-serif tracking-[-0.01em]">
                  pelas aulas
                </span>
              </h2>
            </Reveal>

            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
              {TESTIMONIALS.map((item, index) => (
                <Reveal
                  key={item.author}
                  delay={index === 0 ? 0 : index === 1 ? 0.09 : 0.15}
                  className="flex"
                >
                  <figure className="dito-card-lift flex w-full flex-col justify-between gap-7 rounded-[22px] border border-border-subtle bg-sheet p-7 sm:p-8">
                    <div>
                      <span className="inline-block rounded-md bg-paper px-2.5 py-1 font-display text-[12px] font-bold uppercase tracking-[0.04em] text-ink">
                        {item.tag}
                      </span>
                      <blockquote className="mt-5 font-serif text-[24px] sm:text-[26px] leading-[1.28] text-ink">
                        “{item.quote}”
                      </blockquote>
                    </div>

                    <figcaption className="border-t border-border-subtle pt-4">
                      <p className="text-[15px] font-bold text-ink">{item.author}</p>
                      <p className="text-[13px] text-ink-secondary">{item.role}</p>
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* 7. SPLIT MENTOR & CONTACT FOOTER */}
      <SheetSection
        as="footer"
        id="contato"
        className="relative z-20 rounded-t-[24px] sm:rounded-t-[32px] bg-sheet px-5 pt-16 pb-12 sm:px-12 lg:px-16 lg:pt-20 will-change-transform origin-top"
      >
        <div className="mx-auto max-w-[1280px]">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.65fr_1fr]">
            {/* Left Dark Mentor Card */}
            <Reveal className="flex">
              <div className="grid w-full grid-cols-1 items-center gap-7 rounded-[24px] bg-dark p-6 sm:p-8 md:grid-cols-[230px_1fr] lg:p-9 text-on-dark">
                <div className="overflow-hidden rounded-[18px] bg-stone/10">
                  <img
                    src="/images/natan-portrait.jpg"
                    alt="Retrato de Natan Valladão, professor de inglês da Dito"
                    width={500}
                    height={620}
                    className="aspect-[4/4.6] w-full object-cover object-top"
                  />
                </div>

                <div className="flex flex-col gap-4">
                  <h2 className="font-display text-[clamp(2.5rem,4vw,3.35rem)] font-bold leading-[0.94] tracking-[-0.03em] text-on-dark">
                    {MENTOR_COPY.headingStart}{" "}
                    <span className="font-serif font-normal text-warm-stone tracking-[-0.01em]">
                      {MENTOR_COPY.headingAccent}
                    </span>
                  </h2>

                  <p className="text-[15px] sm:text-[16px] leading-[1.6] text-on-dark-muted">
                    {MENTOR_COPY.bio}
                  </p>

                  <div className="pt-1">
                    <ActionButton
                      href={WHATSAPP_LINKS.direct}
                      label="Chamar no WhatsApp"
                      variant="jade"
                      external
                    />
                  </div>

                  <div className="flex flex-wrap gap-x-6 gap-y-2 pt-1 text-[14px] font-medium text-on-dark">
                    <a
                      href={`mailto:${SITE.email}`}
                      className="underline decoration-on-dark/40 hover:decoration-jade"
                    >
                      {SITE.email}
                    </a>
                    <a
                      href={WHATSAPP_LINKS.direct}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline decoration-on-dark/40 hover:decoration-jade"
                    >
                      {SITE.phoneDisplay}
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Right Warm Stone Location & Live Clock Card */}
            <Reveal delay={0.09} className="flex">
              <div className="flex w-full flex-col justify-between gap-8 rounded-[24px] bg-stone p-7 sm:p-9 text-ink">
                <div>
                  <MentorClock />
                  <p className="mt-3 text-[15px] font-medium text-ink">{SITE.location}</p>
                </div>

                <div className="border-t border-border-subtle pt-5">
                  <h3 className="font-display text-[20px] font-bold tracking-[-0.01em] text-ink">
                    {MENTOR_COPY.availabilityTitle}
                  </h3>
                  <p className="mt-1.5 text-[14px] leading-[1.55] text-ink-secondary">
                    {MENTOR_COPY.availabilityBody}
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Bottom Bar */}
          <div className="mt-12 flex flex-col gap-6 border-t border-border-subtle pt-8 md:flex-row md:items-center md:justify-between">
            <a href="#inicio" className="flex items-center gap-2.5 text-ink">
              <DitoMark className="h-7 w-7" />
              <span className="font-display text-[32px] font-bold leading-none tracking-[-0.03em]">
                dito
              </span>
              <span className="font-serif text-[21px] text-muted-serif">
                · {SITE.byline}
              </span>
            </a>

            <nav aria-label="Links do rodapé" className="flex flex-wrap gap-x-6 gap-y-2 text-[14px] font-medium text-ink-secondary">
              {NAV_LINKS.map((link) => (
                <a key={link.href} href={link.href} className="hover:text-ink transition-colors">
                  {link.label}
                </a>
              ))}
            </nav>

            <p className="text-[13px] text-ink-secondary">
              © 2026 Dito · natanvalladao.com.br
            </p>
          </div>
        </div>
      </SheetSection>
    </div>
  );
}
