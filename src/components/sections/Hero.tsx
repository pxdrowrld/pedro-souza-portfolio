import { Link } from 'react-router'
import Button from '../ui/Button'
import { lazy, Suspense, useRef } from 'react'
import { FiArrowDown, FiArrowUpRight, FiGithub } from 'react-icons/fi'
import SplitText from '../reactbits/SplitText/SplitText'
import BlurText from '../reactbits/BlurText/BlurText'
import ShinyText from '../reactbits/ShinyText/ShinyText'
import StarBorder from '../reactbits/StarBorder/StarBorder'
import Magnet from '../reactbits/Magnet/Magnet'
import CircularText from '../reactbits/CircularText/CircularText'
import { profile } from '../../data/profile'
import { useIsTouch, useNearViewport, useTheme, useThemeColors } from '../../hooks'
import { useLiteFx } from '../../lib/effects'
import { resolutionFor, useQuality } from '../../lib/quality'

// WebGL/canvas pesados ficam em chunks separados e só carregam com o hero visível
const LightRays = lazy(() => import('../reactbits/LightRays/LightRays'))
const DitherVeil = lazy(() => import('../reactbits/DitherVeil/DitherVeil'))

const art = `${import.meta.env.BASE_URL}art/orb.webp`

export default function Hero({ ready = true }: { ready?: boolean }) {
  const ref = useRef<HTMLElement>(null)
  const visible = useNearViewport(ref, '0px')
  const lite = useLiteFx()
  const quality = useQuality()
  const touch = useIsTouch()
  const { theme } = useTheme()
  const colors = useThemeColors()

  return (
    <section id="inicio" ref={ref} className="relative flex min-h-[100svh] items-center overflow-hidden">
      {/* a luz some em transparência (máscara), não em cor sólida: a textura do fundo continua sem emenda */}
      <div className="absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,#000_calc(100%-12rem),transparent)]" aria-hidden="true">
        {!lite && visible && (
          <Suspense fallback={null}>
            <LightRays
              raysOrigin="top-center"
              raysColor={theme === 'light' ? '#6366f1' : '#e6e9ff'}
              raysSpeed={0.8}
              lightSpread={1.05}
              rayLength={1.9}
              intensity={1.25}
              glow={0.9}
              haze={0.32}
              followMouse={!touch}
              mouseInfluence={0.08}
              noiseAmount={0.08}
              distortion={0.04}
              maxDevicePixelRatio={resolutionFor(quality, 1)}
              key={quality}
            />
          </Suspense>
        )}
        {lite && (
          // Modo leve: a luz que vem de cima vira um degradê estático (sem WebGL)
          <div className="absolute inset-0 bg-[radial-gradient(60%_70%_at_50%_-10%,rgba(230,233,255,0.16),rgba(199,210,254,0.05)_45%,transparent_75%)]" />
        )}
      </div>

      {/* Arte pontilhada: o cursor "queima" o pontilhado e revela a cor (só em telas grandes) */}
      <div className="pointer-events-auto absolute top-1/2 right-[3%] hidden aspect-square w-[min(32vw,460px)] -translate-y-1/2 [mask-image:radial-gradient(closest-side,#000_70%,transparent)] lg:block invert-on-light" aria-hidden="true">
        {!lite && visible && !touch && (
          <Suspense fallback={null}>
            <DitherVeil key={quality} dpr={resolutionFor(quality, Math.min(window.devicePixelRatio || 1, 2))} src={art} pattern="bayer" pixelSize={3} palette="duotone" inkColor="#0d0e12" paperColor="#c7d2fe" revealRadius={120} rim={0.6} rimColor="#f0abfc" />
          </Suspense>
        )}
      </div>

      <div className="container-x pointer-events-none relative z-10 w-full pt-24 [&_a]:pointer-events-auto">
        <ShinyText
          text="Portfólio · 2026"
          color={theme === 'light' ? '#5b5e6b' : undefined}
          shineColor={theme === 'light' ? '#16171d' : undefined}
          speed={3}
          className="mb-6 inline-block rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 font-mono text-xs tracking-[0.25em] uppercase"
        />

        <h1 className="sr-only">{profile.name} — {profile.keywords.join(', ')}</h1>
        <div aria-hidden="true">
          {ready ? <SplitText
            text={profile.name}
            tag="p"
            className="lit font-display text-[clamp(3.2rem,11vw,8.5rem)] leading-[0.95] font-bold tracking-[-0.05em]"
            splitType="chars"
            effect="rise"
            delay={40}
            duration={0.9}
            trigger="load"
            hoverEffect="wave"
            textAlign="left"
          /> : <p className="font-display text-[clamp(3.2rem,11vw,8.5rem)] leading-[0.95] font-bold tracking-[-0.05em] opacity-0">{profile.name}</p>}
        </div>

        <div aria-hidden="true" className="mt-6 min-h-[1.5em]">
          {ready && <BlurText
            text={profile.keywords.join(' • ')}
            animateBy="words"
            direction="bottom"
            trigger="load"
            delay={180}
            className="text-[clamp(1.1rem,2.6vw,1.6rem)] font-medium tracking-tight text-white/70"
          />}
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <Magnet padding={60} magnetStrength={4}>
            <StarBorder as={Link} to="/projetos" color={colors.accent} theme={theme} duration={5} radius={14} className="cta">
              Ver projetos
            </StarBorder>
          </Magnet>
          <span className="hidden h-10 w-px bg-white/15 sm:block" />
          <Magnet padding={60} magnetStrength={4}>
            <Button href={profile.socials.github} target="_blank" rel="noreferrer">
              <FiGithub aria-hidden="true" /> GitHub
            </Button>
          </Magnet>
          {profile.cvUrl && (
            <Button href={profile.cvUrl} download>Baixar CV</Button>
          )}
        </div>
      </div>

      {/* Selo giratório que leva para "Sobre" */}
      <Link to="/sobre" aria-label="PEDRO SOUZA • AI ENGINEER • ir para Sobre" className="absolute right-6 bottom-6 hidden size-32 text-white md:block lg:right-10 lg:bottom-10">
        {/* o selo gira num laço contínuo: só existe com o topo na tela */}
        {visible && (
          <CircularText text="PEDRO SOUZA • AI ENGINEER • " spinDuration={18} onHover="speedUp" size={128} fontSize={12} fontWeight={700} letterSpacing={2} color={colors.fg}>
            <FiArrowUpRight size={28} className="rotate-90" />
          </CircularText>
        )}
      </Link>

      <Link to="/sobre" aria-label="Ir para sobre mim" className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce text-white/60 hover:text-white md:hidden">
        <FiArrowDown size={22} />
      </Link>
    </section>
  )
}
