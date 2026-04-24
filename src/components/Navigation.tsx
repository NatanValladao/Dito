import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import clsx from "clsx";

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToPercent = (percent: number) => {
    setMobileMenuOpen(false);
    // Since the Scrollytelling layout has a 600vh spacer, the maximum scrollable 
    // vertical distance is exactly 500vh (total height minus window height).
    const maxScroll = window.innerHeight * 5;
    const targetScroll = maxScroll * (percent / 100);
    window.scrollTo({ top: targetScroll, behavior: "smooth" });
  };

  const navItems = [
    { label: "A Abordagem", percent: 15 },
    { label: "Os Serviços", percent: 35 },
    { label: "Depoimentos", percent: 66 },
    { label: "Contato", percent: 85 }
  ];

  return (
    <>
      <nav
        className={clsx(
          "fixed top-0 w-full z-50 transition-colors duration-500 py-6 px-8 md:px-16 flex justify-between items-center pointer-events-none",
          isScrolled ? "bg-ivory shadow-sm py-4" : "bg-transparent text-ivory"
        )}
      >
        <div className="flex items-center gap-4 pointer-events-auto">
          <button aria-label="Abrir menu" className="p-2 hover:bg-black/10 rounded-full transition-colors" onClick={() => setMobileMenuOpen(true)}>
            <Menu className={clsx("w-6 h-6", isScrolled ? "text-charcoal" : "text-ivory")} />
          </button>
        </div>

        <div className="absolute left-1/2 -translate-x-1/2 font-serif text-2xl md:text-3xl tracking-widest font-bold pointer-events-auto">
          <span className={clsx("transition-colors duration-500", isScrolled ? "text-charcoal" : "text-ivory")}>
            CODEX
          </span>
        </div>

        <div className="pointer-events-auto">
          <a
            href="https://wa.me/5521984055465"
            target="_blank"
            rel="noopener noreferrer"
            className={clsx(
              "px-6 py-2 rounded-full border transition-colors duration-500 font-sans uppercase tracking-widest text-xs hidden sm:block font-bold hover:-translate-y-1",
              isScrolled 
                ? "border-charcoal/20 text-charcoal hover:bg-charcoal hover:text-ivory" 
                : "border-ivory/50 text-ivory hover:bg-ivory hover:text-charcoal"
            )}
          >
            Fale Conosco
          </a>
        </div>
      </nav>

      {/* Mobile Menu Overlay with Framer Motion */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 bg-charcoal z-[100] flex flex-col items-center justify-center text-ivory"
          >
            <button 
              className="absolute top-8 right-8 p-4 hover:rotate-90 transition-transform duration-500 text-ivory/60 hover:text-ivory"
              onClick={() => setMobileMenuOpen(false)}
            >
              <X className="w-8 h-8" />
            </button>
            <ul className="flex flex-col gap-10 text-center text-4xl md:text-5xl font-serif">
              {navItems.map((item, idx) => (
                <motion.li 
                  key={item.label}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 15 }}
                  transition={{ delay: 0.05 + (idx * 0.05), duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                >
                  <button 
                    onClick={() => scrollToPercent(item.percent)} 
                    className="hover:text-gold transition-colors block hover:scale-110 active:scale-95 origin-center capitalize pb-2"
                  >
                    {item.label}
                  </button>
                </motion.li>
              ))}
              <motion.li
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 15 }}
                transition={{ delay: 0.25, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="mt-4"
              >
                <a 
                  href="https://wa.me/5521984055465" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  onClick={() => setMobileMenuOpen(false)} 
                  className="text-gold border border-gold hover:bg-gold hover:text-charcoal transition-all duration-300 rounded-full px-8 py-3 text-lg font-sans tracking-widest uppercase font-bold hover:scale-105 inline-block"
                >
                  WhatsApp
                </a>
              </motion.li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
