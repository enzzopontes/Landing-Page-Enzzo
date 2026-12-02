export const WHATSAPP_NUMBER = "5514998671049";
export const DEFAULT_WHATSAPP_MESSAGE =
  "Olá Enzzo, gostaria de um orçamento!";

export function getWhatsAppUrl(message = DEFAULT_WHATSAPP_MESSAGE): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export interface NavLinkItem {
  label: string;
  href: string;
}

export interface ProofItem {
  value: string;
  label: string;
}

export interface ServiceItem {
  number: string;
  title: string;
  description: string;
}

export interface StepItem {
  number: string;
  title: string;
  description: string;
}

export interface ProjectItem {
  title: string;
  category: string;
  status: string;
  description: string;
  deliverables: readonly string[];
  techs: readonly string[];
  url?: string;
  repoUrl?: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export const SITE = {
  brand: "enzzo.dev",
  name: "Enzzo Pontes Baraldo",
  role: "Desenvolvedor Full Stack e Mobile",
  phoneDisplay: "(14) 99867-1049",
  phoneHref: "tel:+5514998671049",
  responseTime: "< 1h",
  links: {
    email: "enzzobaraldo2008@gmail.com" as string | null,
    github: "https://github.com/enzzopontes" as string | null,
    linkedin: "https://www.linkedin.com/in/enzzo-baraldo-31242a411/" as string | null,
    resumePdf: "/Curriculo_Enzzo_Baraldo.pdf" as string | null,
  },
} as const;

export const NAV_LINKS: readonly NavLinkItem[] = [
  { label: "Serviços", href: "#servicos" },
  { label: "Projetos", href: "#projetos" },
  { label: "Como funciona", href: "#como-funciona" },
  { label: "FAQ", href: "#faq" },
  { label: "Contato", href: "#contato" },
];

export const STACK: readonly string[] = [
  "TypeScript",
  "React",
  "Next.js",
  "React Native",
  "Expo",
  "Node.js",
  "Supabase",
  "PostgreSQL",
  "SQLite",
  "Tailwind CSS",
  "Python",
  "Discord.js",
  "Git",
];

export const PROOFS: readonly ProofItem[] = [
  { value: "Web · Mobile · Bots", label: "Atuação principal" },
  { value: "< 1h", label: "Tempo de resposta" },
  { value: "Remoto · Brasil", label: "Atendimento" },
  { value: "ADS · UNIP", label: "Formação em andamento" },
];

export const SERVICES: readonly ServiceItem[] = [
  {
    number: "01",
    title: "Sites profissionais e landing pages",
    description:
      "Páginas rápidas, responsivas e estruturadas para aparecer no Google e apresentar o seu negócio com clareza no celular e no desktop.",
  },
  {
    number: "02",
    title: "Sistemas de vendas e pedidos online",
    description:
      "Cardápios digitais, catálogos e fluxos de compra com carrinho, banco de dados e controle de pedidos para organizar sua operação.",
  },
  {
    number: "03",
    title: "Bots para Discord e automações",
    description:
      "Bots sob medida com Discord.js, Node.js ou Python para automatizar atendimento, gerenciar rotinas e engajar comunidades.",
  },
  {
    number: "04",
    title: "Aplicações web sob medida",
    description:
      "Sistemas completos com autenticação, banco de dados, integrações e painel administrativo para necessidades específicas do projeto.",
  },
];

export const HOW_IT_WORKS_STEPS: readonly StepItem[] = [
  {
    number: "01",
    title: "Você me chama no WhatsApp",
    description:
      "Conversamos sobre o que você precisa construir, quais problemas quer resolver e qual é o prazo esperado.",
  },
  {
    number: "02",
    title: "Alinho escopo e orçamento",
    description:
      "Avalio as funcionalidades necessárias, defino a arquitetura ideal e apresento uma proposta objetiva, sem compromisso.",
  },
  {
    number: "03",
    title: "Desenvolvo e entrego no ar",
    description:
      "Construo a solução, valido em diferentes tamanhos de tela e entrego em produção, pronta para uso.",
  },
];

export const PROJECTS: readonly ProjectItem[] = [
  {
    title: "Batata Top — Delivery Web & App Mobile",
    category: "Full Stack & Mobile",
    status: "Em produção · 2024 – Atual",
    description:
      "Plataforma web de pedidos e aplicativo mobile de um delivery de batata recheada, compartilhando o mesmo banco PostgreSQL para manter cardápio, pedidos e usuários sincronizados.",
    deliverables: [
      "Cardápio digital, carrinho, checkout e painel administrativo em Next.js",
      "App mobile em React Native e Expo com login OTP e seleção de endereço por geolocalização",
      "Checkout via Mercado Pago integrado por API routes do Next.js",
    ],
    techs: [
      "Next.js",
      "React",
      "React Native",
      "Expo",
      "Supabase",
      "PostgreSQL",
      "Mercado Pago",
      "Tailwind CSS",
    ],
    url: "https://batatatop.vercel.app",
    repoUrl: "https://github.com/enzzopontes/mara-site",
  },
  {
    title: "Nexus Estudos — Portal para ADS",
    category: "Aplicação Web",
    status: "Em produção",
    description:
      "Plataforma web mobile-first criada para organizar os estudos de Análise e Desenvolvimento de Sistemas em um só lugar.",
    deliverables: [
      "Interface otimizada para uso no celular",
      "Módulos de diagramas UML, simulados e flashcards",
      "Organização centralizada das matérias do curso",
    ],
    techs: ["React", "Tailwind CSS", "Vercel"],
    url: "https://nexusestudos.vercel.app",
  },
  {
    title: "Bots Discord para Comunidades Roleplay",
    category: "Automação & Backend",
    status: "Em produção · 2025 – Atual",
    description:
      "Bots sob medida para servidores de roleplay (~300 membros) operados em modelo de assinatura e hospedados em produção na Discloud.",
    deliverables: [
      "Sistema de tickets com transcrições em HTML",
      "Registro de membros, recrutamento e painel de gerência (exoneração e blacklist)",
      "Advertências automatizadas com escalonamento por tempo e persistência em SQLite",
    ],
    techs: [
      "Python",
      "discord.py",
      "Node.js",
      "discord.js",
      "SQLite",
      "Discloud",
    ],
    repoUrl: "https://github.com/enzzopontes",
  },
  {
    title: "Ponto de Apoio — Controle Financeiro",
    category: "Sistema Web",
    status: "Em produção",
    description:
      "Aplicação web desenvolvida para controle operacional de contas e organização financeira no dia a dia do trabalho.",
    deliverables: [
      "Registro e acompanhamento de contas em interface direta",
      "Fluxo web responsivo acessível em desktop e celular",
      "Deploy contínuo em produção na Vercel",
    ],
    techs: ["TypeScript", "React", "Tailwind CSS", "Vercel"],
    url: "https://pontodeapoio.vercel.app",
    repoUrl: "https://github.com/enzzopontes/ponto-de-apoio-site",
  },
];

export const TESTIMONIAL = {
  quote:
    "O Enzzo entregou um site incrível para a Batata Top! Superou minhas expectativas e me ajudou a organizar as vendas e gerenciar os pedidos online. Recomendo muito!",
  author: "Maraysis Pontes",
  role: "Proprietária — Batata Top",
} as const;

export const FAQS: readonly FAQItem[] = [
  {
    question: "Quanto custa um site ou projeto?",
    answer:
      "O valor varia conforme o escopo e a complexidade do que você precisa. Me chame no WhatsApp para eu analisar sua necessidade e enviar um orçamento direto, sem compromisso.",
  },
  {
    question: "Quanto tempo leva para o projeto ficar pronto?",
    answer:
      "O prazo depende da complexidade. Uma landing page costuma ficar pronta mais rápido, enquanto sistemas com painel administrativo e banco de dados levam mais etapas. Sempre alinho o cronograma antes de iniciar.",
  },
  {
    question: "Posso pagar parcelado?",
    answer:
      "Sim. Combino opções de pagamento e parcelamento diretamente durante o fechamento do orçamento.",
  },
  {
    question: "Você atende fora da sua cidade?",
    answer:
      "Sim, atendo clientes de todo o Brasil de forma remota, com acompanhamento contínuo pelo WhatsApp.",
  },
  {
    question: "Você oferece suporte após a entrega?",
    answer:
      "Sim. Continuo disponível para suporte e manutenção após colocar o projeto no ar, combinando os detalhes com você na etapa de orçamento.",
  },
  {
    question: "Como funciona a comunicação durante o projeto?",
    answer:
      "Converso diretamente com você pelo WhatsApp para tirar dúvidas, mostrar entregas parciais e alinhar ajustes ao longo do desenvolvimento.",
  },
];
