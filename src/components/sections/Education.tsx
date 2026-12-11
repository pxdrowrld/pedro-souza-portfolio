import PixelCard from '../reactbits/PixelCard/PixelCard'
import DecryptedText from '../reactbits/DecryptedText/DecryptedText'
import AnimatedContent from '../reactbits/AnimatedContent/AnimatedContent'
import LightLayer from '../ui/LightLayer'
import { profile } from '../../data/profile'
import { useLiteFx } from '../../lib/effects'

/** Gêmeo estático do PixelCard para o modo leve (mesmo visual, sem canvas) */
function PlainCard({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative overflow-hidden rounded-[18px] bg-[linear-gradient(180deg,#17151c_0%,#0f0e13_100%)] shadow-[0_24px_48px_-24px_rgba(0,0,0,0.85),0_8px_18px_-10px_rgba(0,0,0,0.6)] ring-1 ring-white/10">
      {children}
    </div>
  )
}

type CourseCardProps = { course: string; degree: string; period: string; index: number; lite: boolean }

/** Cartão de curso: PixelCard com efeito no modo completo, cartão estático no modo leve */
function CourseCard({ course, degree, period, index, lite }: CourseCardProps) {
  const body = (
    <div className="relative p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-[11px] tracking-[0.2em] text-white/45 uppercase">0{index + 1} · {degree}</span>
        <span className="font-mono text-xs text-white/50">{period || 'Em andamento'}</span>
      </div>
      <p className="mt-3 text-xl font-semibold text-white md:text-2xl">
        <DecryptedText text={course} animateOn="inViewHover" sequential speed={30} />
      </p>
    </div>
  )
  if (lite) return <div className="dark-island"><PlainCard>{body}</PlainCard></div>
  return (
    <div className="dark-island">
      <PixelCard colors={['#e8ecff', '#c7d2fe', '#ffd9b0']} gap={7} speed={28} radius={18} origin="pointer" className="!h-auto !w-full !place-items-stretch">
        {body}
      </PixelCard>
    </div>
  )
}

/** Formação: a luz entra pelo canto e cai sobre a instituição; os cursos ficam numa linha do tempo acesa. */
export default function Education() {
  const { institution: inst } = profile
  const lite = useLiteFx()
  return (
    <div className="mt-20">
      <h3 className="mb-6 font-mono text-xs tracking-[0.3em] text-white/45 uppercase">Formação</h3>

      <div className="dark-island relative isolate overflow-hidden rounded-[28px] border border-white/10 bg-[#0a0b0f]">
        <LightLayer origin="top-left" warm intensity={1.6} opacity={0.85} className="[mask-image:none]" />
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60%_80%_at_0%_0%,rgba(255,228,196,0.07),transparent_60%)]" />

        <div className="grid gap-10 p-7 md:p-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] lg:gap-16">
          {/* Instituição */}
          <div className="flex flex-col justify-between gap-8">
            <div>
              <p className="text-sm text-white/45">{inst.full}</p>
              {inst.logo ? (
                <img src={`${import.meta.env.BASE_URL}${inst.logo}`} alt={inst.full} className="mt-4 h-20 w-auto md:h-28" loading="lazy" decoding="async" />
              ) : (
                <p className="lit mt-2 font-display text-[clamp(3.5rem,7.2vw,6.25rem)] leading-[0.85] font-bold tracking-[-0.06em]">{inst.short}</p>
              )}
            </div>
            <div className="flex flex-wrap items-center gap-3 text-sm">
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-300/20 bg-emerald-300/[0.06] px-3 py-1.5 text-emerald-200/90">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-300" /> Em andamento
              </span>
              {profile.languages.map((l) => (
                <span key={l} className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-white/70">{l}</span>
              ))}
            </div>
          </div>

          {/* Cursos em linha do tempo */}
          <AnimatedContent distance={50} stagger={0.15} duration={0.9} className="relative grid gap-5 pl-8">
            <span className="absolute top-2 bottom-2 left-[7px] w-px bg-gradient-to-b from-white/70 via-[var(--accent)]/40 to-transparent" aria-hidden="true" />
            {profile.education.map((e, i) => (
              <div key={e.course} className="relative">
                <span className="absolute top-7 -left-8 h-[15px] w-[15px] rounded-full border border-white/60 bg-[#0a0b0f] shadow-[0_0_18px_rgba(232,236,255,0.6)]" aria-hidden="true">
                  <span className="absolute inset-[4px] rounded-full bg-white" />
                </span>
                <CourseCard course={e.course} degree={e.degree} period={e.period} index={i} lite={lite} />
              </div>
            ))}
          </AnimatedContent>
        </div>
      </div>
    </div>
  )
}
