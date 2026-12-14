/**
 * Fonte única de conteúdo do portfólio.
 * Tudo que aparece no site sai daqui — edite este arquivo para atualizar textos,
 * links, habilidades e projetos sem mexer nos componentes.
 */
import type { ImageMetadata } from 'astro';

import foxPainel from '../assets/projects/fox-painel.png';
import foxOs from '../assets/projects/fox-os.png';
import foxVendas from '../assets/projects/fox-vendas.png';
import corridaPercurso from '../assets/projects/corrida-percurso.png';
import corridaMapa from '../assets/projects/corrida-percurso-mapa.png';
import corridaLogin from '../assets/projects/corrida-login.png';
import memoriaTabuleiro from '../assets/projects/memoria-tabuleiro.png';
import memoriaInicio from '../assets/projects/memoria-inicio.png';
import pedidosInicio from '../assets/projects/pedidos-inicio.png';
import pedidosRelatorio from '../assets/projects/pedidos-relatorio.png';

export interface SocialLink {
  label: string;
  href: string;
  icon: 'github' | 'linkedin' | 'mail';
  handle: string;
}

export interface TimelineItem {
  kind: 'Formação' | 'Estágio';
  period: string;
  title: string;
  org: string;
  place: string;
  description: string;
}

export interface SkillGroup {
  title: string;
  description: string;
  items: string[];
}

export interface Screenshot {
  src: ImageMetadata;
  alt: string;
  caption: string;
}

export interface ProjectLink {
  label: string;
  href: string;
  kind: 'repo' | 'demo' | 'site';
}

export interface Project {
  name: string;
  category: string;
  status: string;
  summary: string;
  features: string[];
  stack: string[];
  links: ProjectLink[];
  screenshots: Screenshot[];
  /** Repositório privado: o código não fica visível para quem visita. */
  privateRepo?: boolean;
  /** Destaque ocupa a largura toda e mostra mais detalhes. */
  featured?: boolean;
}

/** Repositórios menores: estudos, trabalhos da faculdade e projetos em equipe. */
export interface Repo {
  name: string;
  description: string;
  stack: string[];
  href: string;
  tag: string;
}

export const profile = {
  name: 'Elias Sena',
  firstName: 'Elias',
  role: 'Desenvolvedor Front-end e Back-end',
  location: 'Caxias, Maranhão',
  tagline: 'Construo sistemas que resolvem problemas reais de empresas, da interface ao servidor.',
  goal: 'Ajudar empresas a funcionar melhor com sistemas bem construídos.',
  about: [
    'Sou Elias Sena, desenvolvedor front-end e back-end de Caxias, no Maranhão. Trabalho nas duas pontas de uma aplicação: a interface que as pessoas usam e o servidor que guarda os dados e as regras do negócio.',
    'Estudo Análise e Desenvolvimento de Sistemas na UNIFACEMA. Fiz dois estágios prestados ao Governo do Estado do Maranhão, em Caxias: em 2025 na Secretaria Municipal de Educação, Ciências e Tecnologia e em 2026 na Secretaria Adjunta de Lazer.',
    'Meu principal projeto é o Fox Sistema Óptico, um sistema de gestão para óticas que já está publicado, com ordens de serviço, vendas, financeiro e nota fiscal. É esse o trabalho que quero fazer: sistemas que resolvem o dia a dia das empresas.',
  ],
  siteUrl: 'https://eliassena06.github.io',
  // Campos vazios não aparecem no site.
  email: 'eliassenadev@gmail.com',
  github: 'https://github.com/Eliassena06',
  linkedin: '',
  /** Chave gratuita do https://web3forms.com — sem ela o formulário abre o app de e-mail. */
  web3formsKey: '',
};

/**
 * Números do GitHub (contados nos repositórios em dez/2026).
 * As contribuições do último ano são lidas no build — veja src/data/github.ts.
 */
export const githubStats = {
  repositories: 11,
  commits: 528,
  teamProjects: 2,
  /** Commits de autoria do Elias em cada repositório. */
  commitsByRepo: [
    { name: 'Fox Sistema Óptico', commits: 353 },
    { name: 'Brasil Trail Run', commits: 148 },
    { name: 'Sistema de Pedidos', commits: 12 },
    { name: 'Outros 8 repositórios', commits: 15 },
  ],
};

/** Números exibidos logo abaixo do "Sobre" — todos verificáveis. */
export const highlights = [
  { value: 2, suffix: '', label: 'Estágios no Governo do Estado' },
  { value: githubStats.repositories, suffix: '', label: 'Repositórios no GitHub' },
  { value: githubStats.commits, suffix: '+', label: 'Commits escritos por mim' },
  { value: githubStats.teamProjects, suffix: '', label: 'Projetos feitos em equipe' },
];

export const timeline: TimelineItem[] = [
  {
    kind: 'Formação',
    period: 'Graduação',
    title: 'Análise e Desenvolvimento de Sistemas',
    org: 'UNIFACEMA — Centro Universitário de Ciências e Tecnologia do Maranhão',
    place: 'Caxias, MA',
    description:
      'Curso tecnólogo voltado a analisar, projetar e desenvolver sistemas. Foi onde construí a base em lógica, front-end e banco de dados.',
  },
  {
    kind: 'Estágio',
    period: '2026',
    title: 'Estagiário',
    org: 'Secretaria Adjunta de Lazer',
    place: 'Caxias, MA',
    description: 'Estágio prestado ao Governo do Estado do Maranhão.',
  },
  {
    kind: 'Estágio',
    period: '2025',
    title: 'Estagiário',
    org: 'Secretaria Municipal de Educação, Ciências e Tecnologia',
    place: 'Caxias, MA',
    description: 'Estágio prestado ao Governo do Estado do Maranhão.',
  },
];

/** Tecnologias encontradas no código dos repositórios. */
export const skills: SkillGroup[] = [
  {
    title: 'Linguagens',
    description: 'Base de tudo o que eu construo.',
    items: ['JavaScript', 'TypeScript', 'PHP', 'C#', 'HTML5', 'CSS3', 'SQL'],
  },
  {
    title: 'Front-end',
    description: 'Interfaces rápidas e responsivas.',
    items: ['React', 'Tailwind CSS', 'Vite', 'jQuery', 'Leaflet', 'MapLibre GL', 'PWA'],
  },
  {
    title: 'Back-end',
    description: 'APIs, autenticação e regras de negócio.',
    items: ['Node.js', 'Express', 'Laravel', 'Prisma ORM', 'APIs REST', 'JWT', 'Autenticação em dois fatores'],
  },
  {
    title: 'Banco de dados',
    description: 'Modelagem, normalização e migrações.',
    items: ['PostgreSQL', 'MySQL', 'SQLite', 'Migrações SQL', 'Modelagem e normalização'],
  },
  {
    title: 'Integrações',
    description: 'Serviços que o sistema conversa.',
    items: ['Mercado Pago', 'Asaas', 'WhatsApp Cloud API', 'NFC-e e NF-e', 'Resend', 'API do Claude'],
  },
  {
    title: 'Ferramentas e plataformas',
    description: 'Do código ao deploy, na web, no desktop e no celular.',
    items: ['Git e GitHub', 'GitHub Actions', 'Docker', 'Fly.io', 'Render', 'Playwright', 'Electron', '.NET MAUI', 'UML'],
  },
];

export const projects: Project[] = [
  {
    name: 'Fox Sistema Óptico',
    category: 'Sistema de gestão para óticas',
    status: 'Publicado',
    featured: true,
    summary:
      'Sistema web completo para óticas, do primeiro atendimento à entrega dos óculos. Reúne ordens de serviço, vendas, estoque, financeiro e nota fiscal num lugar só, funcionando como SaaS: cada ótica tem a sua conta, a sua equipe e o seu plano.',
    features: [
      'Ordem de serviço com a receita do cliente, o laboratório e cada etapa até a entrega',
      'Vendas com Pix, cartão, dinheiro e crediário na mesma venda',
      'Financeiro com contas a pagar e a receber, caixa, DRE, comissões e metas',
      'Estoque com entrada pela compra, baixa pela venda e histórico de cada movimento',
      'NFC-e e NF-e emitidas a partir da própria venda',
      'Avisos pelo WhatsApp e atendimento com IA',
      'Login com autenticação em dois fatores, controle de acesso por equipe e LGPD',
      'Mais de 130 arquivos de testes automatizados, com testes de interface em Playwright',
    ],
    stack: ['React', 'Vite', 'Tailwind CSS', 'Node.js', 'PostgreSQL', 'Docker', 'Fly.io', 'Playwright'],
    links: [
      { label: 'Ver demonstração', href: 'https://foxsistemaoptico.com.br/demonstracao', kind: 'demo' },
      { label: 'Site', href: 'https://foxsistemaoptico.com.br', kind: 'site' },
    ],
    privateRepo: true,
    screenshots: [
      { src: foxPainel, alt: 'Painel do Fox Sistema Óptico com faturamento do mês, indicadores e formas de pagamento', caption: 'Painel' },
      { src: foxOs, alt: 'Lista de ordens de serviço do Fox com filtros por etapa e valores', caption: 'Ordens de serviço' },
      { src: foxVendas, alt: 'Tela de vendas do Fox com totais vendidos, recebidos e a receber', caption: 'Vendas' },
    ],
  },
  {
    name: 'Brasil Trail Run',
    category: 'Plataforma de inscrições para corridas',
    status: 'Full stack',
    summary:
      'Plataforma de inscrições para corridas de trail run: calendário de eventos, ficha de inscrição, pagamento online e um painel para a organização acompanhar tudo.',
    features: [
      'Cadastro e login de atletas com JWT, senha criptografada e reCAPTCHA',
      'Inscrição por modalidade, de 3 a 15 km, com cupons de desconto',
      'Pagamento pelo Mercado Pago, com confirmação automática por webhook',
      'Mapa do percurso gerado a partir de arquivos GPX, com altimetria',
      'Painel administrativo com eventos, inscritos, exportação em CSV, resultados e estornos',
    ],
    stack: ['TypeScript', 'Node.js', 'Express', 'Prisma ORM', 'PostgreSQL', 'Mercado Pago', 'Tailwind CSS', 'MapLibre GL'],
    links: [],
    privateRepo: true,
    screenshots: [
      { src: corridaPercurso, alt: 'Página da modalidade de 15 km com distância, desnível e altitude', caption: 'Modalidade' },
      { src: corridaMapa, alt: 'Descrição da modalidade e mapa do percurso de 15 km', caption: 'Mapa do percurso' },
      { src: corridaLogin, alt: 'Tela de login do Brasil Trail Run com CPF e senha', caption: 'Login' },
    ],
  },
  {
    name: 'Sistema de Pedidos',
    category: 'Gestão de pedidos e entregas',
    status: 'Web e desktop',
    summary:
      'Sistema para organizar pedidos de transporte e de alimentação: rotas com escolas e horários, locais com quantidade, controle da água usada no abastecimento e relatório das entregas. Roda no navegador e também como aplicativo para Windows.',
    features: [
      'Pedidos de transporte com rotas, escolas e horários, e de alimentação com locais e quantidades',
      'Status de cada pedido, marcação de entrega e impressão da lista',
      'Relatório de entregas com busca e totais do dia, da semana e da água usada',
      'Aplicativo desktop para Windows com Electron e versão instalável como PWA',
    ],
    stack: ['JavaScript', 'Node.js', 'SQLite', 'Electron', 'PWA', 'HTML5', 'CSS3'],
    links: [{ label: 'Código', href: 'https://github.com/Eliassena06/sistema_pedidos', kind: 'repo' }],
    screenshots: [
      { src: pedidosInicio, alt: 'Tela inicial do Sistema de Pedidos com o formulário de novo pedido de transporte ou alimentação', caption: 'Novo pedido' },
      { src: pedidosRelatorio, alt: 'Lista de pedidos cadastrados e relatório de entregas com totais de hoje, da semana e da água', caption: 'Relatório de entregas' },
    ],
  },
  {
    name: 'Pokémon Memorize',
    category: 'Jogo da memória',
    status: 'Projeto acadêmico',
    summary:
      'Jogo da memória com temática Pokémon e visual retrô, feito na disciplina de Desenvolvimento Front-End do curso de ADS.',
    features: [
      'Tela de boas-vindas e tabuleiro com cartas embaralhadas a cada partida',
      'Animação de virar carta e contagem de pares encontrados',
      'Trilha sonora com controle de volume e efeitos para cada jogada',
    ],
    stack: ['HTML5', 'CSS3', 'JavaScript'],
    links: [{ label: 'Código', href: 'https://github.com/Eliassena06/Pokemon-Memory-Card-Game', kind: 'repo' }],
    screenshots: [
      { src: memoriaTabuleiro, alt: 'Tabuleiro do jogo da memória com duas cartas viradas', caption: 'Tabuleiro' },
      { src: memoriaInicio, alt: 'Tela inicial do Pokémon Memorize com o botão para começar', caption: 'Tela inicial' },
    ],
  },
];

export const otherRepos: Repo[] = [
  {
    name: 'PIE — Plataforma de Incentivo ao Empreendedorismo',
    description: 'Plataforma para artesãos com produtos, eventos, oficinas, clientes, estoque, fornecedores e vendas, com perfis de administrador e de usuário.',
    stack: ['PHP', 'Laravel', 'MySQL', 'Docker'],
    href: 'https://github.com/Eliassena06/PIE-BackEnd-1',
    tag: 'Em equipe',
  },
  {
    name: 'Minha Pokédex',
    description: 'Aplicativo para cadastrar Pokémon com nome, tipo, imagem e poderes, salvos num banco local.',
    stack: ['C#', '.NET MAUI', 'SQLite'],
    href: 'https://github.com/Eliassena06/pokedex',
    tag: 'Mobile',
  },
  {
    name: 'Biblioteca em C#',
    description: 'Aplicação de console com as classes Livro e Biblioteca, praticando programação orientada a objetos.',
    stack: ['C#', '.NET 8', 'POO'],
    href: 'https://github.com/Eliassena06/tdePOOC-',
    tag: 'Faculdade',
  },
  {
    name: 'Banco de dados de uma escola',
    description: 'Modelo conceitual, normalização, script SQL de criação e consultas.',
    stack: ['SQL', 'Modelagem', 'Normalização'],
    href: 'https://github.com/Eliassena06/provpraticappbd',
    tag: 'Faculdade',
  },
  {
    name: 'Modelagem UML',
    description: 'Diagramas de casos de uso e de classes feitos numa prova prática de análise e projeto orientados a objetos.',
    stack: ['UML', 'Draw.io'],
    href: 'https://github.com/Eliassena06/APOOPROVAPR-TICA',
    tag: 'Faculdade',
  },
  {
    name: 'Modelagem do WhatsApp',
    description: 'Modelagem de um app de mensagens: diagramas de casos de uso, classes, atividade, sequência e máquina de estados.',
    stack: ['UML', 'Casos de uso'],
    href: 'https://github.com/Eliassena06/ModelagemWhatsApp',
    tag: 'Faculdade',
  },
];

const lastSegment = (url: string) => url.replace(/\/$/, '').split('/').pop() ?? '';

export const socials: SocialLink[] = [
  profile.github
    ? { label: 'GitHub', href: profile.github, icon: 'github' as const, handle: `@${lastSegment(profile.github)}` }
    : null,
  profile.linkedin
    ? { label: 'LinkedIn', href: profile.linkedin, icon: 'linkedin' as const, handle: `in/${lastSegment(profile.linkedin)}` }
    : null,
  profile.email
    ? { label: 'E-mail', href: `mailto:${profile.email}`, icon: 'mail' as const, handle: profile.email }
    : null,
].filter((s): s is SocialLink => s !== null);

export const navItems = [
  { id: 'sobre', label: 'Sobre' },
  { id: 'trajetoria', label: 'Trajetória' },
  ...(skills.length ? [{ id: 'habilidades', label: 'Habilidades' }] : []),
  ...(projects.length ? [{ id: 'projetos', label: 'Projetos' }] : []),
  { id: 'github', label: 'GitHub' },
  { id: 'contato', label: 'Contato' },
];
