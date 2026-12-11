import { FiLock } from 'react-icons/fi'
import BorderGlow from '../reactbits/BorderGlow/BorderGlow'
import DecryptedText from '../reactbits/DecryptedText/DecryptedText'
import FadeContent from '../reactbits/FadeContent/FadeContent'
import ShinyText from '../reactbits/ShinyText/ShinyText'
import ParticleText from '../reactbits/ParticleText/ParticleText'
import WhenVisible from '../ui/WhenVisible'
import LightLayer from '../ui/LightLayer'
import { useIsTouch, useThemeColors } from '../../hooks'
import { useLiteFx } from '../../lib/effects'
import { useQuality } from '../../lib/quality'
import ProjectPreview from './ProjectPreview'
import { projects } from '../../data/projects'

/** "#rrggbb" -> "h s l" (formato que o BorderGlow espera) */
function hexToHslTriplet(hex: string) {
  const n = parseInt(hex.slice(1), 16)
  const r = ((n >> 16) & 255) / 255, g = ((n >> 8) & 255) / 255, b = (n & 255) / 255
  const max = Math.max(r, g, b), min = Math.min(r, g, b), l = (max + min) / 2
  let h = 0, s = 0
  if (max !== min) {
    const d = max - min
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min)
    h = max === r ? (g - b) / d + (g < b ? 6 : 0) : max === g ? (b - r) / d + 2 : (r - g) / d + 4
    h *= 60
  }
  return `${Math.round(h)} ${Math.round(s * 100)} ${Math.max(55, Math.round(l * 100))}`
}

export default function Projects() {
  const touch = useIsTouch()
  const colors = useThemeColors()
  const lite = useLiteFx()
  const quality = useQuality()
  return (
    <section id="projetos" className="section isolate max-sm:overflow-x-clip">
      <LightLayer origin="top-right" intensity={1.5} opacity={0.75} />
      <div className="container-x">
        <p className="mb-3 font-mono text-xs tracking-[0.3em] text-white/45 uppercase">04 — Trabalho</p>
        <h2 className={lite ? 'lit font-display text-[clamp(3.5rem,13vw,10rem)] leading-none font-bold tracking-[-0.05em]' : 'sr-only'}>Projetos</h2>
        {!lite && (
        <WhenVisible className="-mx-5 h-[clamp(140px,20vw,240px)] sm:mx-0" style={{ contain: 'strict' }} keepMounted>
          <div aria-hidden="true" className="h-full">
            <ParticleText
              text="Projetos"
              fontFamily="Poppins, sans-serif"
              fontWeight={700}
              fontSize="clamp(3.5rem, 13vw, 10rem)"
              color={colors.fg}
              highlightColor={colors.accent}
              particleSize={touch ? 1.6 : 2}
              density={(touch ? 3 : 2) + (quality === 'high' ? 0 : quality === 'medium' ? 1 : 2)}
              intro="gather"
              pointerRepel={touch ? 0 : 1}
              clickBurst
              className="!min-h-0"
            />
          </div>
        </WhenVisible>
        )}
        <div className="mb-14" />

        <div className="dark-island grid gap-10">
          {projects.map((p, i) => (
            <FadeContent key={p.id} effect="develop" duration={1}>
              <BorderGlow
                glowColor={hexToHslTriplet(p.glow)}
                colors={p.colors}
                backgroundColor="#101116"
                borderRadius={24}
                glowIntensity={0.9}
                className="w-full"
              >
                <article className={`grid items-center gap-8 p-6 md:p-10 lg:grid-cols-2 ${i % 2 ? 'lg:[&>*:first-child]:order-2' : ''}`}>
                  <ProjectPreview kind={p.preview} glow={p.glow} />

                  <div>
                    <div className="mb-4 flex flex-wrap items-center gap-3">
                      <span className="font-mono text-xs tracking-[0.2em] text-white/45 uppercase">{String(i + 1).padStart(2, '0')} · {p.category}</span>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px]">
                        <span className="h-1.5 w-1.5 animate-pulse rounded-full" style={{ background: p.colors[0] }} />
                        <ShinyText text={p.status} speed={2.5} />
                      </span>
                    </div>

                    <h3 className="font-display text-[clamp(2rem,4vw,2.75rem)] leading-tight font-bold tracking-tight text-white">
                      <span className="lit">
                      <DecryptedText text={p.name} animateOn="inViewHover" sequential revealDirection="start" speed={40} />
                      </span>
                      {p.provisional && (
                        <span className="ml-3 align-middle text-xs font-normal tracking-normal text-white/45">(nome provisório)</span>
                      )}
                    </h3>

                    <p className="mt-4 leading-relaxed text-white/65">{p.summary}</p>

                    <ul className="mt-5 space-y-2">
                      {p.highlights.map((h) => (
                        <li key={h} className="flex gap-3 text-sm text-white/75">
                          <span className="mt-2 h-1 w-3 shrink-0 rounded-full" style={{ background: p.colors[0] }} />
                          {h}
                        </li>
                      ))}
                    </ul>

                    <ul className="mt-6 flex flex-wrap gap-2" aria-label="Tecnologias">
                      {p.stack.map((s) => (
                        <li key={s} className="rounded-md border border-white/10 px-2.5 py-1 text-xs text-white/70">{s}</li>
                      ))}
                    </ul>

                    <p className="mt-7 inline-flex items-center gap-2 text-xs text-white/40">
                      <FiLock aria-hidden="true" /> Privado
                    </p>
                  </div>
                </article>
              </BorderGlow>
            </FadeContent>
          ))}
        </div>
      </div>
    </section>
  )
}
