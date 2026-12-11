import type { ProjectPreview as Kind } from '../../data/projects'

/**
 * Capturas reais de cada projeto (tiradas em 10/12/2026, só com dados fictícios ou de
 * demonstração). A base esmaecida mostra um trecho do sistema, não ele inteiro.
 */
const shots: Record<Kind, { src: string; alt: string }> = {
  workspace: { src: 'img/projetos/corvelus.webp', alt: 'Tela inicial do Corvelus AI, com o painel de contexto do modelo local' },
  clips: { src: 'img/projetos/viceclips.webp', alt: 'Fluxo de captura do ViceClips: fila de lives, etapas da análise e ciclo diário' },
  clinic: { src: 'img/projetos/clinica.webp', alt: 'Página inicial do portal do paciente da Clínica-Escola CEUMA' },
  narrator: { src: 'img/projetos/narrador.webp', alt: 'Tela de leitura do Vellyun AI com uma campanha de demonstração' },
}

const SHOT_WIDTH = 1120
const SHOT_HEIGHT = 700

export default function ProjectPreview({ kind, glow }: { kind: Kind; glow: string }) {
  const shot = shots[kind]
  return (
    <div
      className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/10 bg-[#0b0c10]"
      style={{ backgroundImage: `radial-gradient(120% 90% at 85% 0%, ${glow}55, transparent 60%)` }}
    >
      <div className="flex h-7 items-center gap-1.5 border-b border-white/5 px-3" aria-hidden="true">
        <span className="h-2 w-2 rounded-full bg-white/20" />
        <span className="h-2 w-2 rounded-full bg-white/20" />
        <span className="h-2 w-2 rounded-full bg-white/20" />
      </div>
      <img
        src={`${import.meta.env.BASE_URL}${shot.src}`}
        alt={shot.alt}
        width={SHOT_WIDTH}
        height={SHOT_HEIGHT}
        loading="lazy"
        decoding="async"
        draggable={false}
        className="absolute inset-x-0 top-7 h-[calc(100%-1.75rem)] w-full object-cover object-top select-none [mask-image:linear-gradient(to_bottom,#000_55%,transparent_100%)]"
      />
    </div>
  )
}
