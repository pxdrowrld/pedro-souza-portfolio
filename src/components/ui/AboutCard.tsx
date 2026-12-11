import { useRef, type PointerEvent } from 'react'
import { profile } from '../../data/profile'

/** Coordenadas de São Luís (detalhe de "ficha técnica" no rodapé do cartão) */
const COORDS = '2°31′S 44°18′W'

/**
 * Cartão "dossiê" do Sobre: aba de arquivo no topo, cantos chanfrados, um feixe de luz
 * vertical na borda esquerda e iniciais gigantes em contorno ao fundo.
 * A luz segue o ponteiro por variáveis CSS (sem re-render).
 */
export default function AboutCard() {
  const ref = useRef<HTMLDivElement>(null)

  const handleMove = (e: PointerEvent<HTMLDivElement>) => {
    const el = ref.current
    if (!el || e.pointerType !== 'mouse') return
    const r = el.getBoundingClientRect()
    el.style.setProperty('--mx', `${e.clientX - r.left}px`)
    el.style.setProperty('--my', `${e.clientY - r.top}px`)
  }

  return (
    <article className="about-card dark-island">
      <p className="about-tab">
        <span className="about-tab-dot" aria-hidden="true" />
        <span className="sm:hidden">{profile.headline.split(' · ')[0]}</span>
        <span className="hidden sm:inline">{profile.headline}</span>
      </p>

      <div className="about-shell">
        <div ref={ref} onPointerMove={handleMove} className="about-body">
          <span className="about-beam" aria-hidden="true"><span className="about-beam-sweep" /></span>
          <span className="about-mark" aria-hidden="true">PS</span>

          <p className="lit relative font-display text-[clamp(1.5rem,2.9vw,2.25rem)] leading-[1.12] font-semibold tracking-[-0.02em]">
            {profile.about.lead}
          </p>

          <div className="relative mt-8 grid gap-6 md:grid-cols-2 md:gap-8">
            {profile.about.paragraphs.map((t, i) => (
              <div key={t}>
                <span className="mb-2 flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] text-[var(--accent)]/70">
                  {String(i + 1).padStart(2, '0')}
                  <span className="h-px w-6 bg-[var(--accent)]/40" aria-hidden="true" />
                </span>
                <p className="text-[15px] leading-relaxed text-white/65">{t}</p>
              </div>
            ))}
          </div>

          <footer className="relative mt-9 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-dashed border-white/10 pt-5 font-mono text-[11px] tracking-[0.15em] text-white/45 uppercase">
            <span>{profile.location}</span>
            <span>{profile.institution.full}</span>
            <span className="text-white/30">{COORDS}</span>
          </footer>
        </div>
      </div>
    </article>
  )
}
