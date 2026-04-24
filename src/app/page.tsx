"use client";


import * as Scrollytelling from "@bsmnt/scrollytelling";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import InquiryForm from "@/components/InquiryForm";
import TestimonialSlider from "@/components/TestimonialSlider";

const services = [
  { 
    title: "Conversação Especializada", 
    desc: "Vá além da gramática passiva. Nosso foco é o treinamento intensivo em oratória, garantindo que você desenvolva fluência, estratégia e uma fala assertiva." 
  },
  { 
    title: "Desenvolvimento de Carreira", 
    desc: "Inglês voltado para resultados reais: prepare-se para impactar em entrevistas, liderar reuniões e destacar-se no exigente ambiente corporativo." 
  },
  { 
    title: "Suporte Acadêmico", 
    desc: "Um plano de desenvolvimento completo do Básico (A1) ao Avançado (C2). Complementamos a teoria escolar com prática real e fluência para todas as idades." 
  },
  { 
    title: "Consultoria de Idioma", 
    desc: "Presencialmente em Cordeiro/RJ ou online para todo o Brasil. Agende sua diagnose conosco e descubra como iniciar o seu protocolo definitivo de fluência." 
  }
];

export default function Home() {
  return (
    <Scrollytelling.Root scrub={1}>
      <main className="w-full bg-charcoal text-ivory relative selection:bg-gold selection:text-charcoal font-sans">
        <Navigation />

        {/* 500vh deep scroll space for our entire theatrical sequence */}
        <div className="relative w-full h-[500vh]">
          
          {/* Main Sticky Canvas */}
          <div className="sticky top-0 w-full h-screen overflow-hidden">
            
            {/* SCENE 1: Cinematic Typographic Video Mask */}
            <Scrollytelling.Animation tween={{ start: 6, end: 9, to: { opacity: 0, y: -50 } }}>
              <div className="absolute inset-0 w-full h-full flex items-center justify-center bg-transparent overflow-hidden origin-center">
                
                {/* 1. Background video shrinks slightly */}
                <Scrollytelling.Animation tween={{ start: 0, end: 6, to: { scale: 1 } }}>
                  <video 
                    src="https://res.cloudinary.com/dbe2dazyf/video/upload/q_auto/f_auto/v1776989862/Hero_dtit12.mp4"
                    poster="https://res.cloudinary.com/dbe2dazyf/video/upload/q_auto/f_auto/v1776989862/Hero_dtit12.jpg"
                    autoPlay loop muted playsInline 
                    className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                    style={{ transform: "scale(1.15)" }}
                  />
                </Scrollytelling.Animation>

                {/* 2. Classic Text that fades out as the mask comes in */}
                <Scrollytelling.Animation tween={{ start: 0, end: 6, to: { opacity: 0, scale: 0.8 } }}>
                  <div className="absolute inset-0 w-full h-full z-10 flex flex-col items-center justify-center text-center px-4 pointer-events-none">
                    <h1 className="font-rawgly text-5xl sm:text-6xl md:text-7xl lg:text-[7rem] leading-none text-balance tracking-tighter py-4 text-ivory drop-shadow-xl z-20">
                      CODEX FLUENCY
                    </h1>
                    <h2 className="font-serif text-ivory text-xl md:text-2xl tracking-widest uppercase -mt-4">
                      Valores Clássicos, Pensamentos Modernos
                    </h2>
                  </div>
                </Scrollytelling.Animation>

                {/* 3. Massive SVG Mask Scales Down AND Fades In! */}
                {/* Absolute margins are immune to GSAP transform overrides, guaranteeing a perfectly centered zoom-out mask scale */}
                <Scrollytelling.Animation tween={{ start: 0, end: 6, to: { scale: 1, opacity: 1 } }}>
                  <div className="absolute top-1/2 left-1/2 w-[400vw] h-[400vh] pointer-events-none origin-center" style={{ marginLeft: "-200vw", marginTop: "-200vh", transform: "scale(15)", opacity: 0 }}>
                    <svg aria-hidden="true" role="presentation" className="w-full h-full" preserveAspectRatio="xMidYMid slice" viewBox="0 0 4000 4000">
                      <defs>
                        <mask id="heroTextMask">
                          <rect width="100%" height="100%" fill="white" />
                          <g textAnchor="middle" fill="black">
                            <text x="50%" y="49.4%" dominantBaseline="central" fontSize="70" fontWeight="900" style={{ fontFamily: "var(--font-sans)" }} letterSpacing="-0.03em">
                              CODEX
                            </text>
                            <text x="50%" y="50.6%" dominantBaseline="central" fontSize="70" fontWeight="900" style={{ fontFamily: "var(--font-sans)" }} letterSpacing="-0.03em">
                              FLUENCY
                            </text>
                          </g>
                        </mask>
                      </defs>
                      <rect width="100%" height="100%" fill="#1a1a1a" mask="url(#heroTextMask)" />
                    </svg>
                  </div>
                </Scrollytelling.Animation>
                
              </div>
            </Scrollytelling.Animation>

            {/* SCENE 2: The Maestro Narrative */}
            <Scrollytelling.Animation
              tween={[
                { start: 10, end: 15, to: { opacity: 1, y: 0 } },
                { start: 25, end: 32, to: { opacity: 0, scale: 1.1 } }
              ]}
            >
              <div className="absolute inset-0 flex items-center justify-center px-8 opacity-0 translate-y-[100px] pointer-events-none">
                <h2 className="font-serif text-3xl md:text-5xl lg:text-6xl max-w-4xl leading-snug">
                  A fluência não é apenas falar. <br />
                  <span className="text-gold-light">É sobre nuances, influência e compreensão profunda.</span>
                </h2>
              </div>
            </Scrollytelling.Animation>

            {/* SCENE 3: The Grand Corridor (400vw Horizontal Scrub) */}
            <Scrollytelling.Animation
              tween={[
                { start: 30, end: 35, to: { autoAlpha: 1 } },
                { start: 35, end: 60, to: { xPercent: -75 } },
                { start: 61, end: 65, to: { autoAlpha: 0 } }
              ]}
            >
              <div className="absolute top-0 left-0 h-screen w-[400vw] flex flex-row pointer-events-none invisible opacity-0">
                
                {/* The 4 Rooms (Content + Numerals) */}
                {services.map((service, idx) => (
                  <div key={idx} className="w-[100vw] shrink-0 h-screen relative flex items-center justify-center pointer-events-auto overflow-hidden">
                    
                    {/* Deep Parallax Background Numeral locked to right side of each room */}
                    <div className="absolute inset-0 flex items-center justify-end pr-[5vw] lg:pr-[15vw] pointer-events-none">
                      <Scrollytelling.Animation tween={[{ start: 35, end: 60, to: { x: "-10vw" } }]}>
                        <div className="text-gold-light/30 font-script text-[45vw] leading-none select-none translate-x-[5vw]">
                          {['I', 'II', 'III', 'IV'][idx]}
                        </div>
                      </Scrollytelling.Animation>
                    </div>

                    <div className="relative w-[80vw] lg:w-[60vw] pr-[15vw] lg:pr-[25vw] text-left">
                      <h3 className="font-serif text-5xl md:text-7xl lg:text-8xl mb-8 text-gold">{service.title}</h3>
                      <p className="font-sans text-xl md:text-2xl lg:text-3xl text-white mix-blend-difference leading-relaxed">
                        {service.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </Scrollytelling.Animation>

          </div>
        </div>

        {/* Normal flow content - After Scrollytelling Space */}
        <div className="w-full flex-col min-h-screen relative z-10 bg-ivory">
          <TestimonialSlider />
          <InquiryForm />
          <Footer />
        </div>
      </main>
    </Scrollytelling.Root>
  );
}
