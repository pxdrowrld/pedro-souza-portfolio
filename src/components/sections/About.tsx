import CountUp from '../reactbits/CountUp/CountUp'
import AnimatedContent from '../reactbits/AnimatedContent/AnimatedContent'
import FadeContent from '../reactbits/FadeContent/FadeContent'
import ProfileCard from '../reactbits/ProfileCard/ProfileCard'
import Education from './Education'
import LightLayer from '../ui/LightLayer'
import SectionTitle from '../ui/SectionTitle'
import AboutCard from '../ui/AboutCard'
import { profile } from '../../data/profile'
import { projects } from '../../data/projects'
import { skills } from '../../data/skills'
import { useIsTouch } from '../../hooks'
import { useNavigate } from 'react-router'

const stats = [
  { value: projects.length, label: 'projetos' },
  { value: skills.length, label: 'tecnologias' },
]

export default function About() {
  const touch = useIsTouch()
  const navigate = useNavigate()
  const avatar = profile.avatarUrl ? `${import.meta.env.BASE_URL}${profile.avatarUrl}` : ''

  return (
    <section id="sobre" className="section isolate">
      <LightLayer origin="top-right" intensity={1.4} opacity={0.7} />
      <div className="container-x">
        <SectionTitle eyebrow="01 — Sobre">Sobre mim</SectionTitle>

        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,340px)_minmax(0,1fr)] [&>*]:min-w-0">
          <FadeContent effect="develop" duration={1} className="dark-island mx-auto w-full max-w-[340px]">
            <ProfileCard
              name={profile.name}
              title="Software Engineer"
              handle={profile.githubUser}
              status="Disponível"
              statusColor="#34d399"
              contactText="Contato"
              avatarUrl={avatar}
              showUserInfo
              enableTilt={!touch}
              onContactClick={() => navigate('/contato')}
            />
          </FadeContent>

          <div className="grid gap-8">
            <AnimatedContent once={false} distance={30} duration={0.9}>
              <AboutCard />
            </AnimatedContent>

            <AnimatedContent once={false} distance={40} stagger={0.1} duration={0.8} className="grid grid-cols-2 gap-4">
              {stats.map((s) => (
                <div key={s.label} className="border-t border-white/10 pt-4 text-center">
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
