import { lazy, Suspense, useState } from 'react'
import { FiCheck, FiCopy, FiGithub, FiInstagram, FiLinkedin, FiMail } from 'react-icons/fi'
import TextPressure from '../reactbits/TextPressure/TextPressure'
import GradientText from '../reactbits/GradientText/GradientText'
import Magnet from '../reactbits/Magnet/Magnet'
import Dock from '../reactbits/Dock/Dock'
import AnimatedContent from '../reactbits/AnimatedContent/AnimatedContent'
import GlareHover from '../reactbits/GlareHover/GlareHover'
import WhenVisible from '../ui/WhenVisible'
import { profile } from '../../data/profile'
import { useIsTouch, useThemeColors } from '../../hooks'
import { useLiteFx } from '../../lib/effects'
import { resolutionFor, useQuality } from '../../lib/quality'

// Abre como um link comum (window.open é bloqueado em alguns navegadores e visualizadores)
const Prism = lazy(() => import('../reactbits/Prism/Prism'))

const open = (url: string, newTab = true) => {
  const a = document.createElement('a')
  a.href = url
  if (newTab) { a.target = '_blank'; a.rel = 'noopener noreferrer' }
  document.body.appendChild(a)
  a.click()
  a.remove()
}

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const touch = useIsTouch()
  const colors = useThemeColors()
  const lite = useLiteFx()
  const quality = useQuality()

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  const dockItems = [
    { icon: <FiMail size={20} />, label: 'E-mail', onClick: () => open(`mailto:${profile.email}`, false) },
    { icon: <FiGithub size={20} />, label: 'GitHub', onClick: () => open(profile.socials.github) },
    { icon: <FiLinkedin size={20} />, label: 'LinkedIn', onClick: () => open(profile.socials.linkedin) },
    { icon: <FiInstagram size={20} />, label: 'Instagram', onClick: () => open(profile.socials.instagram) },
  ]

  return (
    <section id="contato" className="section isolate overflow-hidden pb-10">
      {/* Prisma: a luz que sobe do chão no fim da sala escura */}
      {!lite && (
        <WhenVisible className="light-layer !-z-10 opacity-70 ![mask-image:radial-gradient(55%_38%_at_50%_58%,#000_25%,transparent_75%)]" margin="0px">
          <Suspense fallback={null}>
            <Prism animationType="rotate" timeScale={0.25} height={3.2} baseWidth={5.2} scale={3.4} glow={0.9} noise={0.15} colors={['#e8ecff', '#9fb4ff', '#ffd9b0']} saturation={0.6} dpr={resolutionFor(quality, 0.75)} offset={{ y: 140 }} />
          </Suspense>
        </WhenVisible>
      )}
      <div className="container-x relative text-center">
        <p className="mb-6 font-mono text-xs tracking-[0.3em] text-white/45 uppercase">05 — Contato</p>
        <h2 className="sr-only">Entre em contato</h2>
        <div className="fx-layer relative mx-auto h-[clamp(90px,16vw,200px)] max-w-5xl" aria-hidden="true">
          {lite ? (
            <p className="lit flex h-full items-center justify-center font-display text-[clamp(2.25rem,8.5vw,7rem)] leading-none font-bold tracking-[-0.04em]">ENTRE EM CONTATO</p>
          ) : (
            <TextPressure text="ENTRE EM CONTATO" textColor={colors.fg} minFontSize={36} weight width italic={false} alpha={false} idle="wave" />
          )}
        </div>

        <AnimatedContent distance={40} className="mt-10">
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Magnet padding={50} magnetStrength={5}>
              <a href={`mailto:${profile.email}`} className="block rounded-2xl border border-white/10 bg-white/[0.03] px-6 py-4">
                <GradientText colors={colors.bg === '#0d0e12' ? ['#c7d2fe', '#f0abfc', '#99f6e4', '#c7d2fe'] : ['#4338ca', '#a21caf', '#0f766e', '#4338ca']} animationSpeed={6} className="text-lg font-semibold md:text-2xl">
                  {profile.email}
                </GradientText>
              </a>
            </Magnet>
            <GlareHover background="rgba(255,255,255,0.03)" borderColor="rgba(255,255,255,0.15)" borderRadius="14px" glareColor="#ffffff" glareOpacity={0.25}>
              <button onClick={copy} className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-white/90" aria-live="polite">
                {copied ? <FiCheck aria-hidden="true" /> : <FiCopy aria-hidden="true" />} {copied ? 'Copiado!' : 'Copiar'}
              </button>
            </GlareHover>
          </div>
        </AnimatedContent>

        <nav aria-label="Redes sociais" className="relative mx-auto mt-14 h-[130px] max-w-md">
          <Dock items={dockItems} baseItemSize={52} magnification={touch ? 52 : 76} panelHeight={68} showLabels />
        </nav>
      </div>
    </section>
  )
}
