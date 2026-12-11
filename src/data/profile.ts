/**
 * ============================================================
 *  EDITE AQUI: todos os seus dados pessoais ficam neste arquivo.
 *  Troque os textos entre aspas pelos seus. Nada mais precisa mudar.
 * ============================================================
 */

export const profile = {
  name: 'Pedro Souza',
  handle: 'pedro souza',
  /** Palavras que giram no topo */
  roles: ['Automation', 'AI Engineer', 'Local AI Focus'],
  /** Palavras-chave curtas abaixo do nome */
  keywords: ['Automation', 'AI Engineer', 'Local AI Focus'],
  email: 'pdrsouz.neto@gmail.com',
  /** Foto para o cartão de perfil (coloque em /public e escreva o caminho, ex.: 'avatar.png') */
  avatarUrl: 'avatar.webp',
  githubUser: 'pxdrowrld',
  /** Caminho do CV dentro da pasta /public (deixe '' para esconder o botão) */
  cvUrl: '',
  socials: {
    github: 'https://github.com/pxdrowrld',
    linkedin: 'https://www.linkedin.com/in/pedrosndev/',
    instagram: 'https://www.instagram.com/pxdrosouz/',
  },
  /** Título profissional (igual ao LinkedIn) */
  headline: 'Software Engineer · Developer · IA · Machine Learning',
  location: 'São Luís, Maranhão',
  about: {
    lead: 'Software Engineer em formação, com foco em Inteligência Artificial e Machine Learning.',
    paragraphs: [
      'Sempre fui curioso com tecnologia. Gosto de aprender coisas novas, entender como elas funcionam e colocar isso em prática nos meus projetos.',
      'Hoje aprofundo meus estudos em IA, Machine Learning e desenvolvimento de software, com um objetivo claro: evoluir sempre e construir minha carreira como desenvolvedor.',
    ],
  },
  institution: {
    short: 'CEUMA',
    full: 'Universidade CEUMA',
    /** Logo oficial em alta (SVG/PNG branco) dentro de /public, ex.: 'ceuma.svg'. Vazio = usa o nome em tipografia */
    logo: '',
  },
  /** period vazio = mostra "Em andamento" */
  education: [
    { course: 'Engenharia de Software', degree: 'Bacharelado', period: '' },
    { course: 'Análise e Desenvolvimento de Sistemas', degree: 'Tecnólogo', period: '' },
  ],
  languages: ['Português (pt-BR) — Fluente', 'Inglês — C1 (Avançado)'],
}

export const navItems = [
  { label: 'Início', ariaLabel: 'Ir para o início', link: '#inicio' },
  { label: 'Sobre', ariaLabel: 'Ir para sobre mim', link: '#sobre' },
  { label: 'Habilidades', ariaLabel: 'Ir para habilidades', link: '#habilidades' },
  { label: 'Certificações', ariaLabel: 'Ir para certificações', link: '#certificacoes' },
  { label: 'Projetos', ariaLabel: 'Ir para projetos', link: '#projetos' },
  { label: 'Contato', ariaLabel: 'Ir para contato', link: '#contato' },
]
