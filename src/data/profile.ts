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
  about: {
    lead: 'Estudante de ADS e Engenharia de Software. Construo ferramentas com IA e automação.',
    paragraphs: [] as string[],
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
  languages: 'Inglês · Intermediário',
}

export const navItems = [
  { label: 'Início', ariaLabel: 'Ir para o início', link: '#inicio' },
  { label: 'Sobre', ariaLabel: 'Ir para sobre mim', link: '#sobre' },
  { label: 'Habilidades', ariaLabel: 'Ir para habilidades', link: '#habilidades' },
  { label: 'Projetos', ariaLabel: 'Ir para projetos', link: '#projetos' },
  { label: 'Contato', ariaLabel: 'Ir para contato', link: '#contato' },
]
