export default function Footer() {
  return (
    <footer className="w-full bg-charcoal text-ivory py-16 px-8 md:px-16 lg:px-32">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 border-b border-ivory/10 pb-16">
        <div className="flex flex-col">
          <h2 className="font-serif text-3xl mb-6">Codex Fluency</h2>
          <p className="font-sans text-ivory/70 max-w-sm mb-4">
            English Strategy & Practice. Consultoria de idioma e treinamento especializado do nível Básico (A1) ao Avançado (C2).
          </p>
          <p className="font-sans text-ivory/50 max-w-sm text-sm">
            Cordeiro/RJ — Atendimento Online p/ todo Brasil
          </p>
        </div>
        
        <div className="flex flex-col">
          <h3 className="font-script text-gold-light text-2xl mb-4">Contato</h3>
          <a href="mailto:natan.valladão@gmail.com" className="font-sans text-ivory/70 hover:text-gold transition-colors mb-2 block">
            natan.valladão@gmail.com
          </a>
          <a href="https://wa.me/5521984055465" target="_blank" rel="noopener noreferrer" className="font-sans text-ivory/70 hover:text-gold transition-colors block">
            +55 21 98405-5465
          </a>
        </div>

        <div className="flex flex-col">
          <h3 className="font-script text-gold-light text-2xl mb-4">Explore</h3>
          <ul className="space-y-2 font-sans text-ivory/70">
            <li><a href="#" className="hover:text-gold transition-colors">Metodologia</a></li>
            <li><a href="#" className="hover:text-gold transition-colors">Serviços</a></li>
            <li><a href="#" className="hover:text-gold transition-colors">Agende sua Diagnose</a></li>
          </ul>
        </div>
      </div>
      
      <div className="pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-ivory/40 font-sans uppercase tracking-widest">
        <p>&copy; {new Date().getFullYear()} Codex Fluency. All rights reserved.</p>
        <div className="flex gap-4 mt-4 md:mt-0">
          <a href="#" className="hover:text-ivory">Privacy Policy</a>
          <a href="#" className="hover:text-ivory">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
