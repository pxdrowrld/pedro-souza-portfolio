import LogoLoop from '../reactbits/LogoLoop/LogoLoop'
import OrbitImages from '../reactbits/OrbitImages/OrbitImages'
import MagicBento, { type MagicBentoItem } from '../reactbits/MagicBento/MagicBento'
import CountUp from '../reactbits/CountUp/CountUp'
import SectionTitle from '../ui/SectionTitle'
import WhenVisible from '../ui/WhenVisible'
import LightLayer from '../ui/LightLayer'
import { skills } from '../../data/skills'
import { useIsTouch, useReducedMotion, useThemeColors } from '../../hooks'
import { useLiteFx } from '../../lib/effects'

const groups = [
  { name: 'Front-end', description: 'Interfaces rápidas e animadas', span: 2 },
  { name: 'Back-end', description: 'APIs, dados e serviços', span: 2 },
  { name: 'IA & Dados', description: 'LLMs, modelos e mídia', span: 2 },
  { name: 'Ferramentas', description: 'Do código ao deploy', span: 2 },
] as const

const orbit = ['react', 'typescript', 'python', 'electron', 'ollama', 'nodedotjs', 'opencv', 'sqlite', 'ffmpeg', 'vite'].map(
  (n) => ({ src: `${import.meta.env.BASE_URL}orbit/${n}.svg`, alt: n }),
)

export default function Skills() {
  const reduced = useReducedMotion()
  const touch = useIsTouch()
  const colors = useThemeColors()
  const lite = useLiteFx()

  const logos = skills.map((s) => ({
    node: <s.icon aria-hidden="true" />,
    title: s.name,
    ariaLabel: s.name,
    hoverColor: s.color,
  }))

  const bento: MagicBentoItem[] = groups.map((g) => ({
    id: g.name,
    title: g.name,
    description: g.description,
    colSpan: g.span,
    visual: (
      <ul className="flex flex-wrap gap-2 p-1">
        {skills.filter((s) => s.group === g.name).map((s) => (
          <li key={s.name} className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-sm text-white/85">
            <s.icon aria-hidden="true" style={{ color: s.color }} /> {s.name}
          </li>
        ))}
      </ul>
    ),
  }))

  return (
    <section id="habilidades" className="section isolate">
      <LightLayer origin="top-left" intensity={1.5} opacity={0.75} />
      <div className="container-x">
        <SectionTitle eyebrow="02 — Stack" center>Habilidades</SectionTitle>

        <WhenVisible className="fx-layer relative mx-auto -mt-4 mb-6 h-[clamp(300px,42vw,460px)] w-full max-w-3xl" keepMounted>
          <OrbitImages
            images={orbit}
            altPrefix="Tecnologia"
            shape="ellipse"
            radiusX={340}
            radiusY={120}
            rotation={-8}
            duration={reduced ? 0 : 40}
            paused={reduced}
            itemSize={72}
            showPath
            pathColor="rgba(255,255,255,0.14)"
            depth={0.4}
            hoverScale={1.15}
            draggable={!touch}
            responsive
            fill
            centerContent={
              <div className="text-center">
                <CountUp to={skills.length} duration={2} className="font-display text-6xl font-bold text-white" />
                <p className="text-sm text-white/55">tecnologias</p>
              </div>
            }
          />
        </WhenVisible>
      </div>

      <div className="mb-14 text-white/70">
        <LogoLoop
          logos={logos}
          speed={reduced ? 0 : 60}
          logoHeight={36}
          gap={64}
          pauseOnHover
          scaleOnHover
          fadeOut
          fadeOutColor={colors.bg}
          labels="hover"
          ariaLabel="Tecnologias que utilizo"
        />
      </div>

      <div className="container-x dark-island-cards">
        <MagicBento
          items={bento}
          columns={4}
          rowHeight={190}
          gap={14}
          radius={20}
          glowColor="#a78bfa"
          enableBorderGlow
          enableSpotlight={!touch}
          enableStars={false}
          enableTilt={false}
          enableMagnetism={!touch}
          clickEffect
          disableAnimations={lite}
        />
      </div>
    </section>
  )
}
