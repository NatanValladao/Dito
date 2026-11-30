export const SITE = {
  brand: "Dito",
  byline: "por Natan Valladão",
  domain: "https://natanvalladao.com.br",
  email: "natan.valladao@gmail.com",
  phoneDisplay: "+55 21 98405-5465",
  whatsappNumber: "5521984055465",
  location: "Cordeiro, RJ · Online para todo o Brasil",
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const WHATSAPP_LINKS = {
  initialCall: buildWhatsAppUrl(
    "Oi Natan, vi o site da Dito e quero agendar a conversa inicial gratuita para entender qual plano faz sentido para o meu inglês."
  ),
  completo: buildWhatsAppUrl(
    "Oi Natan, quero agendar a conversa inicial gratuita — tenho interesse no Plano Completo (R$ 600/mês)."
  ),
  essencial: buildWhatsAppUrl(
    "Oi Natan, quero conversar sobre o Plano Essencial (R$ 350/mês) de aulas particulares de inglês."
  ),
  direct: buildWhatsAppUrl(
    "Oi Natan, vi o site da Dito e queria tirar uma dúvida sobre as aulas particulares."
  ),
} as const;

export const NAV_LINKS = [
  { href: "#na-mesa", label: "O que vai para a mesa" },
  { href: "#metodo", label: "Como funciona" },
  { href: "#planos", label: "Planos e valores" },
  { href: "#depoimentos", label: "Depoimentos" },
  { href: "#contato", label: "Fale com o Natan" },
] as const;

export interface HeroFloatCard {
  id: string;
  title: string;
  sub: string;
  tone: "dark" | "card" | "jade" | "ochre" | "stone";
  tilt: string;
  positionClass: string;
}

export const HERO_FLOAT_CARDS: readonly HeroFloatCard[] = [
  {
    id: "tech-sim",
    title: "System Design em inglês",
    sub: "Defesa de arquitetura com dicas ao vivo.",
    tone: "dark",
    tilt: "-rotate-3",
    positionClass: "top-[14%] left-[3%] xl:left-[5%] w-[216px] xl:w-[236px]",
  },
  {
    id: "guia",
    title: "Guia visual + cola rápida",
    sub: "Aberto na segunda tela durante calls reais.",
    tone: "card",
    tilt: "rotate-2",
    positionClass: "bottom-[16%] left-[4%] xl:left-[6%] w-[212px] xl:w-[230px]",
  },
  {
    id: "linguaskill",
    title: "Linguaskill nível C1",
    sub: "Ian M. Pacheco · Matemática UFF",
    tone: "jade",
    tilt: "rotate-3",
    positionClass: "top-[13%] right-[3%] xl:right-[5%] w-[218px] xl:w-[238px]",
  },
  {
    id: "fce",
    title: "Redação no Cambridge FCE",
    sub: "Andrew Y. Macedo · Astronomia UFRJ",
    tone: "ochre",
    tilt: "-rotate-2",
    positionClass: "top-[47%] right-[2.5%] xl:right-[4.5%] w-[222px] xl:w-[242px]",
  },
  {
    id: "pricing",
    title: "A partir de R$ 350/mês",
    sub: "Planos Essencial e Completo · sem fidelidade.",
    tone: "stone",
    tilt: "rotate-2",
    positionClass: "bottom-[8%] right-[5%] xl:right-[7%] w-[210px] xl:w-[224px]",
  },
] as const;

export const INTRO_COPY = {
  headingStart: "Você lê documentação o dia inteiro,",
  headingAccent: "mas trava quando abre o microfone.",
  body: "Quem trabalha com tecnologia, engenharia ou pesquisa geralmente já consome inglês todo dia. O bloqueio aparece na entrevista internacional, na reunião com time de fora ou na redação do exame — lugares onde livro genérico de escola não chega. Na Dito, cada semana parte de uma situação real que você precisa resolver, com correção direta e material organizado para consultar depois.",
  cta: "Ver planos e valores",
} as const;

export const CHEAT_SHEET_EXAMPLE = {
  title: "Cola rápida · Discordar em reunião técnica",
  rows: [
    {
      label: "Evite traduzir literal",
      text: "“I don't agree with this architecture.”",
    },
    {
      label: "Use na call",
      text: "“I see the trade-off here, though latency becomes a risk at scale.”",
    },
    {
      label: "Para ganhar tempo",
      text: "“Let me check the edge cases before we lock that in.”",
    },
  ],
} as const;

export const METHOD_STEPS = [
  {
    number: "01",
    title: "Pauta do seu nicho",
    description:
      "Antes do encontro, estudo o vocabulário e o contexto real da sua semana — arquitetura de software, entrevistas técnicas, negociações ou a estrutura exata da sua prova.",
    surface: "jade" as const,
  },
  {
    number: "02",
    title: "Simulação ao vivo",
    description:
      "Cerca de uma hora no Google Meet simulando a situação difícil de verdade. Quando você trava ou traduz ao pé da letra, entro com a expressão certa e ajusto a pronúncia na hora.",
    surface: "ochre" as const,
  },
  {
    number: "03",
    title: "Guia visual e cola rápida",
    description:
      "Depois da aula, você recebe um guia visual com tudo o que corrigimos, a revisão da sua tarefa semanal e uma cola enxuta para deixar aberta na tela nas suas próximas calls.",
    surface: "coral" as const,
  },
] as const;

export const PRICING_TIERS = {
  completo: {
    name: "Plano Completo",
    badge: "Mais escolhido",
    price: 600,
    priceFormatted: "R$ 600",
    cadence: "/mês · sem fidelidade",
    audience: "Para quem tem entrevista, reunião internacional ou prova marcada.",
    items: [
      { included: true, text: "1 sessão individual ao vivo por semana (~1h)" },
      { included: true, text: "Preparo prévio no seu nicho (tech, carreira ou exame)" },
      { included: true, text: "Simulações difíceis com dicas e correção ao vivo" },
      { included: true, text: "Correção de tarefas e textos entre aulas" },
      { included: true, text: "Guia visual da aula + cola rápida toda semana" },
    ],
    cta: "Agendar conversa inicial",
    href: WHATSAPP_LINKS.completo,
  },
  essencial: {
    name: "Plano Essencial",
    price: 350,
    priceFormatted: "R$ 350",
    cadence: "/mês · sem fidelidade",
    audience: "Para quem já se vira bem e quer manter o inglês ativo toda semana.",
    items: [
      { included: true, text: "1 aula individual ao vivo por semana (45 min)" },
      { included: true, text: "Conversação guiada com correção na hora" },
      { included: true, text: "Online para todo o Brasil ou presencial em Cordeiro/RJ" },
      {
        included: false,
        text: "Sem preparo de nicho, correção de tarefas nem guia visual pós-aula",
      },
    ],
    cta: "Conversar no WhatsApp",
    href: WHATSAPP_LINKS.essencial,
  },
} as const;

export const INITIAL_CALL_STEPS = [
  "1. Entendo sua rotina e meta",
  "2. Fazemos 10 min de simulação real",
  "3. Indico qual plano faz sentido — sem pressão",
] as const;

export const TESTIMONIALS = [
  {
    tag: "Cambridge FCE",
    quote:
      "Salvou minha redação. Eu tinha feito outras vezes o FCE e faltou tão pouco, mas esse aprendizado ajudou tanto que, honestamente, podia ter me esforçado menos para a prova.",
    author: "Andrew Y. Macedo",
    role: "Astronomia · UFRJ",
  },
  {
    tag: "Linguaskill C1",
    quote:
      "Refinou muito o meu conhecimento da língua inglesa. Graças ao vasto vocabulário, fui capaz de ir muito bem no Linguaskill, obtendo o nível C1 e ficando bem seguro na minha escrita de textos.",
    author: "Ian M. Pacheco",
    role: "Matemática · UFF",
  },
  {
    tag: "Pronúncia",
    quote: "Ajudou muito na minha pronúncia. Sempre tive dificuldade.",
    author: "Bernardo N.",
    role: "Engenheiro da Computação",
  },
] as const;

export const MENTOR_COPY = {
  headingStart: "Fale direto",
  headingAccent: "com o Natan.",
  bio: "Dou aula de inglês desde os 17 anos. Trabalhei dois anos remotamente em equipe internacional 100% em inglês, faço tradução acadêmica em engenharia e direito e também atuo com desenvolvimento de software. Você conversa direto comigo no WhatsApp, sem robô nem formulário.",
  availabilityTitle: "Agenda individual",
  availabilityBody:
    "Atendo poucos alunos individuais por vez para manter o preparo semanal de cada aula em dia.",
} as const;
