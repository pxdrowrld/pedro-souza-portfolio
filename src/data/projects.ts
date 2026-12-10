export type ProjectPreview = 'workspace' | 'clips' | 'clinic' | 'narrator'

export interface Project {
  id: string
  name: string
  /** Indica que o nome ainda é provisório */
  provisional?: boolean
  category: string
  summary: string
  highlights: string[]
  stack: string[]
  status: string
  glow: string
  /** Cores (HSL) usadas na borda animada do card */
  colors: string[]
  preview: ProjectPreview
}

/**
 * Os projetos NÃO possuem links de propósito: todos estão em desenvolvimento
 * e são exibidos apenas como vitrine, sem acesso público.
 */
export const projects: Project[] = [
  {
    id: 'corvelus',
    name: 'Corvelus AI',
    category: 'AI Workspace',
    summary: 'IA de código local.',
    highlights: [
      'Roda 100% no PC, via Ollama',
      'Lê PDF e DOCX como contexto',
      'Detecta o hardware e indica o modelo',
    ],
    stack: ['Electron', 'React', 'TypeScript', 'Vite', 'Ollama', 'Vitest'],
    status: 'Em desenvolvimento',
    glow: '#6d5bd0',
    colors: ['#8b7cf6', '#c084fc', '#38bdf8'],
    preview: 'workspace',
  },
  {
    id: 'viceclips',
    name: 'ViceClips',
    category: 'Automação de vídeos curtos',
    summary: 'Lives viram cortes verticais. Sozinho.',
    highlights: [
      'Transcrição na GPU com Whisper',
      'Gemma local escolhe os melhores momentos',
      'Acha a webcam e monta em 9:16 com legenda',
    ],
    stack: ['Python', 'Whisper', 'Gemma · Ollama', 'OpenCV', 'FFmpeg', 'yt-dlp', 'YouTube API'],
    status: 'Em desenvolvimento',
    glow: '#c2410c',
    colors: ['#f97316', '#f43f5e', '#facc15'],
    preview: 'clips',
  },
  {
    id: 'clinica-escola',
    name: 'Clínica Escola',
    category: 'Agendamento acadêmico',
    summary: 'Agendamento da clínica-escola CEUMA.',
    highlights: [
      '8 áreas de atendimento, do CPF ao comprovante',
      'Acessibilidade: texto ampliado e leitura em voz alta',
      'Jornada completa testada no navegador',
    ],
    stack: ['React', 'Vite', 'Motion', 'React Bits', 'Playwright'],
    status: 'Em desenvolvimento',
    glow: '#0f766e',
    colors: ['#2dd4bf', '#34d399', '#60a5fa'],
    preview: 'clinic',
  },
  {
    id: 'narrador',
    name: 'Narrador AI',
    provisional: true,
    category: 'Ficção interativa',
    summary: 'Histórias narradas por IA local.',
    highlights: [
      'Narração por modelo local (Ollama / KoboldCpp)',
      'Campanhas com personagens, mundo e memória',
      'Ilustrações geradas via ComfyUI',
    ],
    stack: ['Python', 'SQLite', 'React', 'TypeScript', 'Vite', 'Ollama', 'ComfyUI'],
    status: 'Em desenvolvimento',
    glow: '#a21caf',
    colors: ['#e879f9', '#818cf8', '#f472b6'],
    preview: 'narrator',
  },
]
