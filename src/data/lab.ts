/**
 * Números reais dos 4 projetos, medidos no código local em 10/12/2026.
 * - linhas: código próprio sem linhas em branco (sem node_modules, builds,
 *   docs nem componentes React Bits copiados): 12.286 + 6.910 + 2.002 + 16.845
 * - testes: casos automatizados (Vitest / pytest / unittest):
 *   Corvelus 341 + ViceClips 274 + Narrador 252
 * Atualize aqui quando os projetos crescerem.
 */
export const labStats = [
  { value: 38, suffix: ' mil', label: 'linhas de código' },
  { value: 867, suffix: '', label: 'testes automatizados' },
  { value: 100, suffix: '%', label: 'da IA roda local' },
] as const

/** Etapas reais do ViceClips (README do projeto), mostradas como um terminal */
export const pipelineLog = [
  { mark: '$', text: 'vice_clips rodar', tone: 'cmd' },
  { mark: '↓', text: 'baixando o áudio da live · yt-dlp', tone: 'step' },
  { mark: '◎', text: 'ouvindo na GPU · Whisper', tone: 'step' },
  { mark: '★', text: 'Gemma dá nota aos momentos', tone: 'step' },
  { mark: '▣', text: 'montando corte 9:16 com legenda', tone: 'step' },
  { mark: '✓', text: 'pronto · nada saiu do PC', tone: 'done' },
] as const
