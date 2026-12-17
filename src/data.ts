export type Projeto = {
  titulo: string;
  tag: string;
  descricao: string;
  url?: string;
  destaque?: boolean;
};

export type Skill = {
  nome: string;
  icone: string;
  /** Ícones escuros (ex.: GitHub) precisam ser invertidos no fundo preto */
  inverter?: boolean;
};

export type GrupoSkills = {
  id: string;
  titulo: string;
  nivel: string;
  tom: "azul" | "violeta" | "neutro" | "claro";
  itens: Skill[];
};

const devicon = (nome: string, variante = "original") =>
  `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${nome}/${nome}-${variante}.svg`;

export const projetos: Projeto[] = [
  {
    titulo: "Art Without Any Walls",
    tag: "TCC",
    descricao:
      "Plataforma focada na divulgação artística criada para TCC. Criada para facilitar a divulgação dos trabalhos artísticos, a plataforma busca conter o máximo de categorias possíveis para acolher diversos tipos de arte.",
    url: "https://awaw-frontend.vercel.app/",
      destaque: true,
  },
  {
    titulo: "Site para Gráfica",
    tag: "Site institucional",
    descricao:
      "Site institucional desenvolvido para a empresa Ideal Design Gráfica, com o objetivo de apresentar seus serviços, fortalecer sua presença digital e facilitar o contato com clientes interessados nos produtos oferecidos pela empresa.",
    url: "https://halls499.github.io/Site-ideal/",
  },
  {
    titulo: "QuizMania",
    tag: "Web app",
    descricao:
      "Aplicação web de quiz interativo com perguntas de diversas categorias, como ciência, história, tecnologia, esportes e entretenimento. O projeto foi desenvolvido para explorar lógica de programação, manipulação de eventos e criação de interfaces dinâmicas utilizando JavaScript.",
    url: "https://halls499.github.io/QuizMania/",
  },
  {
    titulo: "Site da Turma de Desenvolvimento de Sistemas (2024–2026)",
    tag: "Site · Educação",
    descricao:
      "Site desenvolvido para organizar e disponibilizar atividades, conteúdos e materiais produzidos pela turma de Desenvolvimento de Sistemas ao longo do curso. O projeto tem como objetivo centralizar informações acadêmicas e facilitar o acesso aos trabalhos realizados durante o período letivo.",
    url: "https://halls499.github.io/1DS/",
    destaque: true,
  },
  {
    titulo: "SuporTec",
    tag: "SaaS B2B",
    descricao:
      "Sistema SaaS B2B de gestão e suporte de TI, projetado com arquitetura multi-usuário (cliente e técnico). Permite que clientes abram chamados, acompanhem o status em tempo real e avaliem o atendimento, enquanto os técnicos contam com um painel completo para gerenciar solicitações, atualizar fluxos de trabalho e prestar suporte especializado.",
    url: "https://supor-tec.vercel.app/",
    destaque: true,
  }
];

export const grupos: GrupoSkills[] = [
  {
    id: "facilidade",
    titulo: "Linguagens que tenho facilidade",
    nivel: "Facilidade",
    tom: "azul",
    itens: [
      { nome: "HTML", icone: devicon("html5") },
      { nome: "CSS", icone: devicon("css3") },
      { nome: "MySQL", icone: devicon("mysql") },
    ],
  },
  {
    id: "intermediario",
    titulo: "Linguagens que tenho conhecimento intermediário",
    nivel: "Intermediário",
    tom: "violeta",
    itens: [
      { nome: "React", icone: devicon("react") },
      { nome: "JavaScript", icone: devicon("javascript") },
    ],
  },
  {
    id: "estudar",
    titulo: "Linguagens que pretendo estudar",
    nivel: "No radar",
    tom: "neutro",
    itens: [
      { nome: "Python", icone: devicon("python") },
      { nome: "Java", icone: devicon("java") },
      { nome: "C++", icone: devicon("cplusplus") },
      { nome: "PHP", icone: devicon("php") },
      { nome: "MongoDB", icone: devicon("mongodb") },
    ],
  },
  {
    id: "ferramentas",
    titulo: "Ferramentas que utilizo",
    nivel: "Ferramentas",
    tom: "claro",
    itens: [
      { nome: "VS Code", icone: devicon("vscode") },
      { nome: "GitHub", icone: devicon("github"), inverter: true },
      { nome: "MySQL Workbench", icone: devicon("mysql") },
    ],
  },
];

export const links = {
  instagram: "https://instagram.com/halls.raulzito",
  github: "https://github.com/hallsraulzito",
};

export const navegacao = [
  { id: "home", rotulo: "Home" },
  { id: "sobre", rotulo: "Sobre" },
  { id: "projetos", rotulo: "Projetos" },
  { id: "habilidades", rotulo: "Habilidades" },
  { id: "contato", rotulo: "Contato" },
];
