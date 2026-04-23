"use client";
import { useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function InquiryForm() {
  const ref = useRef<HTMLAnchorElement>(null);
  
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  
  const springConfig = { stiffness: 300, damping: 20, mass: 0.5 };
  const springX = useSpring(x, springConfig);
  const springY = useSpring(y, springConfig);

  const handleMouse = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const { clientX, clientY } = e;
    const { height, width, left, top } = ref.current!.getBoundingClientRect();
    const middleX = clientX - (left + width / 2);
    const middleY = clientY - (top + height / 2);
    x.set(middleX * 0.4);
    y.set(middleY * 0.4); 
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <section className="w-full min-h-[100vh] py-32 md:py-48 flex flex-col items-center justify-center bg-ivory text-charcoal px-4 overflow-hidden relative">
      
      {/* Decorative neoclassical background lighting (using zero-cost radial gradients instead of expensive blur filters) */}
      <div 
        className="absolute inset-0 pointer-events-none" 
        style={{ 
          background: 'radial-gradient(circle at 25% 25%, rgba(195, 157, 99, 0.15) 0%, transparent 50%), radial-gradient(circle at 75% 75%, rgba(26, 26, 26, 0.05) 0%, transparent 50%)' 
        }}
      ></div>

      <div className="relative z-10 flex flex-col items-center justify-center text-center w-full h-full">
        <motion.div
           initial={{ opacity: 0, y: 50 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 1, delay: 0.2 }}
        >
          <h2 className="font-script text-gold text-4xl md:text-5xl lg:text-6xl mb-6">Uma Experiência Distinta</h2>
          <h3 className="font-serif text-5xl md:text-7xl lg:text-[7rem] leading-none mb-20 md:mb-32 max-w-5xl tracking-tight text-balance">A Excelência Aguarda</h3>
        </motion.div>
        
        {/* The Monolith Orb */}
        <motion.a 
          href="https://wa.me/5521984055465"
          target="_blank"
          rel="noopener noreferrer"
          ref={ref}
          onMouseMove={handleMouse}
          onMouseLeave={reset}
          style={{ x: springX, y: springY }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.95 }}
          className="relative flex items-center justify-center w-64 h-64 md:w-80 md:h-80 lg:w-[400px] lg:h-[400px] rounded-full bg-charcoal text-ivory shadow-2xl hover:shadow-[0_0_120px_rgba(26,26,26,0.3)] transition-shadow duration-700 group cursor-pointer z-20"
        >
          {/* Outer rotating/pulsing ring */}
          <div className="absolute inset-0 rounded-full border border-gold opacity-50 group-hover:scale-[1.3] group-hover:opacity-0 transition-all duration-1000 ease-out"></div>
          <div className="absolute inset-[-10px] rounded-full border border-charcoal/30 opacity-0 group-hover:scale-[1.6] group-hover:opacity-20 transition-all duration-1000 delay-100 ease-out text-transparent pointer-events-none"></div>
          
          <span className="font-sans uppercase tracking-[0.3em] md:tracking-[0.4em] text-xs md:text-sm font-bold text-center px-8 z-10 group-hover:text-gold transition-colors duration-500">
            Fale Direto<br />No WhatsApp
          </span>
        </motion.a>

        <motion.p 
          className="mt-24 md:mt-32 font-sans text-charcoal/40 text-xs md:text-sm tracking-widest uppercase relative z-10"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 1 }}
        >
          Nenhuma Automação. Atendimento Exclusivo.
        </motion.p>
      </div>
    </section>
  );
}
