"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import clsx from "clsx";

const testimonials = [
  {
    quote: "A Codex Fluency salvou minha redação, eu tinha feito outras vezes o FCE e faltou tão pouco, mas esse aprendizado ajudou tanto que, honestamente, podia ter me esforçado menos para a prova.",
    author: "Andrew Y. Macedo",
    role: "Estudante de Astronomia UFRJ"
  },
  {
    quote: "Estudar Codex Fluency refinou muito o meu conhecimento da língua inglesa. Graças ao vasto vocabulário, eu fui capaz de ir muito bem no Linguaskill, obtendo o nível C1, em particular estando bem seguro na minha escrita de textos.",
    author: "Ian M. Pacheco",
    role: "Graduando de Matemática UFF"
  },
  {
    quote: "A Codex Fluency ajudou muito na minha pronúncia. Sempre tive dificuldade.",
    author: "Bernardo N.",
    role: "Engenheiro da Computação"
  }
];

export default function TestimonialSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  const prev = () => setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="w-full py-32 px-8 bg-[#f5efe9]/60 backdrop-blur-md text-charcoal flex flex-col items-center justify-center relative overflow-hidden">
      <button aria-label="Depoimento anterior" className="absolute top-1/2 left-4 md:left-16 -translate-y-1/2 cursor-pointer z-10 p-2 hover:bg-black/5 rounded-full transition-colors" onClick={prev}>
        <ChevronLeft className="w-8 h-8 text-charcoal/50 hover:text-charcoal transition-colors" />
      </button>
      
      <div className="max-w-4xl w-full text-center px-8 md:px-12">
        <h2 className="font-script text-gold-light text-2xl md:text-3xl mb-8">O que Dizem Nossos Alunos</h2>
        
        <div className="relative h-72 md:h-56 flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div 
              key={currentIndex}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0 flex flex-col items-center justify-center"
            >
              <p className="font-serif italic text-xl md:text-3xl lg:text-4xl text-charcoal mb-8 leading-relaxed md:leading-tight">
                &quot;{testimonials[currentIndex].quote}&quot;
              </p>
              <p className="font-sans text-xs md:text-sm tracking-widest uppercase font-semibold text-charcoal/80">
                — {testimonials[currentIndex].author}, {testimonials[currentIndex].role}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
        
        <div className="flex gap-2 justify-center mt-8">
          {testimonials.map((_, idx) => (
            <button 
              aria-label={`Ir para depoimento ${idx + 1}`}
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={clsx(
                "w-2 h-2 rounded-full transition-all duration-500",
                currentIndex === idx ? "w-8 bg-gold" : "bg-charcoal/20 hover:bg-charcoal/40"
              )}
            />
          ))}
        </div>
      </div>

      <button aria-label="Próximo depoimento" className="absolute top-1/2 right-4 md:right-16 -translate-y-1/2 cursor-pointer z-10 p-2 hover:bg-black/5 rounded-full transition-colors" onClick={next}>
        <ChevronRight className="w-8 h-8 text-charcoal/50 hover:text-charcoal transition-colors" />
      </button>
    </section>
  );
}
