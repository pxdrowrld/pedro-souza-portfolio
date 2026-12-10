import ScrollReveal from '../components/reactbits/ScrollReveal/ScrollReveal'
import SpotlightCard from '../components/reactbits/SpotlightCard/SpotlightCard'
import CountUp from '../components/reactbits/CountUp/CountUp'
import AnimatedContent from '../components/reactbits/AnimatedContent/AnimatedContent'
import FadeContent from '../components/reactbits/FadeContent/FadeContent'
import ProfileCard from '../components/reactbits/ProfileCard/ProfileCard'
import Education from './Education'
import LightLayer from '../ui/LightLayer'
import SectionTitle from '../ui/SectionTitle'
import Corners from '../ui/Corners'
import { profile } from '../data/profile'
import { projects } from '../data/projects'
import { skills } from '../data/skills'
import { scrollToSection, useIsTouch } from '../hooks'

const stats = [
  { value: projects.length, label: 'projetos' },
  { value: skills.length, label: 'tecnologias' },
  { value: projects.filter((p) => p.stack.some((s) => /LLM|TTS|Whisper|Ollama/.test(s))).length, label: 'com IA' },
]

export default function About() {
  const touch = useIsTouch()
  const avatar = profile.avatarUrl ? `${import.meta.env.BASE_URL}${profile.avatarUrl}` : ''

  return (
    <section id="sobre" className="section isolate">
      <LightLayer origin="top-right" intensity={1.4} opacity={0.7} />
      <div className="container-x">
        <SectionTitle eyebrow="01 — Sobre">Sobre mim</SectionTitle>

        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,340px)_minmax(0,1fr)]">
          <FadeContent effect="develop" duration={1} className="mx-auto w-full max-w-[340px]">
            <ProfileCard
              name={profile.name}
              title={profile.keywords[1]}
              handle={profile.githubUser}
              status="Disponível"
              statusColor="#34d399"
              contactText="Contato"
              avatarUrl={avatar}
              showUserInfo
              enableTilt={!touch}
              onContactClick={() => scrollToSection('contato')}
            />
          </FadeContent>

          <div className="grid gap-8">
            <FadeContent effect="focus" duration={1}>
              <SpotlightCard className="relative !overflow-visible !rounded-none border border-white/10 !p-8 md:!p-10" spotlightColor="rgba(199,210,254,0.18)">
                <Corners />
                <ScrollReveal
                  baseOpacity={0.12}
                  enableBlur
                  blurStrength={6}
                  baseRotation={0}
                  textClassName="text-[clamp(1.25rem,2.4vw,1.75rem)] leading-snug font-normal text-white"
                  wordAnimationEnd="center center"
                >
                  {profile.about.lead}
                </ScrollReveal>
              </SpotlightCard>
            </FadeContent>

            <AnimatedContent distance={40} stagger={0.1} duration={0.8} className="grid grid-cols-3 gap-4">
              {stats.map((s) => (
                <div key={s.label} className="border-t border-white/10 pt-4">
                  <CountUp to={s.value} duration={2} className="font-display text-4xl font-bold tracking-tight text-white tabular-nums md:text-5xl" />
                  <p className="mt-1 text-sm text-white/55">{s.label}</p>
                </div>
              ))}
            </AnimatedContent>
          </div>
        </div>

        <Education />
      </div>
    </section>
  )
}
