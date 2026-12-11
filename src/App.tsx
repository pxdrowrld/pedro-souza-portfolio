import { lazy, Suspense, useCallback, useEffect, useState } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import ClickSpark from './components/reactbits/ClickSpark/ClickSpark'
import Noise from './components/reactbits/Noise/Noise'
import GradualBlur from './components/reactbits/GradualBlur/GradualBlur'
import ScrollVelocity from './components/reactbits/ScrollVelocity/ScrollVelocity'
import CurvedLoop from './components/reactbits/CurvedLoop/CurvedLoop'
import Crosshair from './components/reactbits/Crosshair/Crosshair'
import LineSidebar from './components/reactbits/LineSidebar/LineSidebar'
import ScrollExpand from './components/reactbits/ScrollExpand/ScrollExpand'
import LocalProof from './components/ui/LocalProof'
import Hero from './components/sections/Hero'
import Intro, { shouldPlayIntro } from './components/ui/Intro'
import WhenVisible from './components/ui/WhenVisible'
import FxToggle from './components/ui/FxToggle'
import { useLiteFx } from './lib/effects'
import { resolutionFor, startQualityGovernor, useQuality } from './lib/quality'
import { navItems, profile } from './data/profile'

const Dither = lazy(() => import('./components/reactbits/Dither/Dither'))
import { useHashLinks, useIsTouch, useReducedMotion } from './hooks'
import { scrollToSection } from './lib/scroll'

// Seções abaixo da dobra viram chunks separados (carregamento inicial mais leve)
const About = lazy(() => import('./components/sections/About'))
const Skills = lazy(() => import('./components/sections/Skills'))
const Certifications = lazy(() => import('./components/sections/Certifications'))
const Projects = lazy(() => import('./components/sections/Projects'))
const Contact = lazy(() => import('./components/sections/Contact'))
const Footer = lazy(() => import('./components/sections/Footer'))

const tagline = profile.keywords.join(' ✦ ')

export default function App() {
  const reduced = useReducedMotion()
  const touch = useIsTouch()
  const lite = useLiteFx()
  const quality = useQuality()
  useHashLinks()
  const [intro, setIntro] = useState(shouldPlayIntro)
  const endIntro = useCallback(() => setIntro(false), [])

  // Efeitos decorativos (pontilhado global, granulado, mira) só ligam depois da
  // entrada e com o navegador ocioso: o conteúdo principal aparece primeiro.
  const [fx, setFx] = useState(false)
  useEffect(() => {
    if (intro) return
    const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number }
    const id = w.requestIdleCallback ? w.requestIdleCallback(() => setFx(true), { timeout: 2500 }) : window.setTimeout(() => setFx(true), 1200)
    return () => { if (!w.requestIdleCallback) window.clearTimeout(id) }
  }, [intro])

  // Qualidade adaptativa: mede o FPS real e reduz a resolução dos efeitos se a máquina não acompanhar
  useEffect(() => {
    if (!fx || lite) return
    return startQualityGovernor()
  }, [fx, lite])

  // Seções lazy, fontes e componentes mudam a altura da página depois do mount:
  // recalcula os gatilhos de scroll do GSAP sempre que o layout muda.
  useEffect(() => {
    let t: number | undefined
    const ro = new ResizeObserver(() => {
      window.clearTimeout(t)
      t = window.setTimeout(() => ScrollTrigger.refresh(), 150)
    })
    ro.observe(document.body)
    document.fonts?.ready.then(() => ScrollTrigger.refresh())
    return () => { ro.disconnect(); window.clearTimeout(t) }
  }, [])

  return (
    <ClickSpark sparkColor={['#ffffff', '#c7d2fe']} sparkCount={9} sparkRadius={22} disabled={lite}>
      {intro && <Intro onDone={endIntro} />}
      <a href="#conteudo" className="skip-link">Pular para o conteúdo</a>

      {/* Pontilhado retrô global: bem fraco, atrás de tudo, dá textura à "sala escura" */}
      {fx && !lite && quality !== 'low' && (
        <div className="pointer-events-none fixed inset-0 -z-10 opacity-[0.08] [mask-image:radial-gradient(90%_80%_at_50%_40%,#000,transparent)]" aria-hidden="true">
          <div className="h-full w-full animate-[light-in_2.5s_ease-out_both]">
          <Suspense fallback={null}>
            <Dither waveColor={[0.62, 0.64, 0.78]} backgroundColor="#0d0e12" colorNum={2} pixelSize={3} waveSpeed={0.02} waveFrequency={2.5} waveAmplitude={0.32} enableMouseInteraction={false} dpr={resolutionFor(quality, 0.75)} />
          </Suspense>
          </div>
        </div>
      )}

      <FxToggle />

      {/* Navegação lateral por seções (só em telas bem largas, onde há espaço livre) */}
      <div className="fixed top-1/2 left-6 z-30 hidden -translate-y-1/2 2xl:block">
        <LineSidebar
          items={navItems.map((n) => n.label)}
          accentColor="#c7d2fe"
          textColor="rgba(233,233,239,0.55)"
          fontSize={0.85}
          itemGap={10}
          onItemClick={(i) => scrollToSection(navItems[i].link.slice(1))}
        />
      </div>

      <main id="conteudo">
        <Hero ready={!intro} />

        <div aria-hidden="true" className="fx-layer -mt-10 text-white">
          <WhenVisible className="min-h-[160px]" keepMounted>
            <CurvedLoop
              marqueeText={`${tagline} ✦ `}
              speed={reduced ? 0 : 1.2}
              curveAmount={180}
              shape="arc"
              fontSize={72}
              fontWeight={700}
              interactive={!touch}
              edgeFade={0.12}
              separatorColor="#c7d2fe"
              className="font-display"
            />
          </WhenVisible>
        </div>

        <Suspense fallback={<div className="min-h-screen" />}>
          <About />


          <Skills />

          <Certifications />

          {/* A faixa anima a cada quadro: só monta perto da tela (altura reservada = 2 linhas da fonte) */}
          <div className="py-6 text-white/80" aria-hidden="true">
            <WhenVisible className="min-h-[calc(2*clamp(1.75rem,5vw,3.5rem)+2px)]" margin="150px">
            <ScrollVelocity
              texts={['Automation • AI Engineer • Local AI Focus •', 'React • TypeScript • Python • LLMs •']}
              velocity={reduced ? 0 : 40}
              fontSize="clamp(1.75rem, 5vw, 3.5rem)"
              fontWeight={700}
              outlineAlternate
              numCopies={3}
              fadeEdges
              className="font-display tracking-tight"
            />
            </WhenVisible>
          </div>

          {/* A janela se abre e mostra como tudo é feito: IA local, sem nuvem, com números reais */}
          <ScrollExpand
            useWindowScroll
            enabled={!reduced}
            src={`${import.meta.env.BASE_URL}art/room.webp`}
            alt=""
            title="Sem nuvem"
            scrollHint="role"
            overlayScrim={0.35}
            className="!h-auto"
          >
            <LocalProof />
          </ScrollExpand>

          <Projects />


          <Contact />
          <Footer />
        </Suspense>
      </main>
      {fx && !lite && !touch && quality !== 'low' && (
        <Crosshair color="#c7d2fe" opacity={0.35} thickness={1} targetEffect="lock" targetSelector="a, button" clickPulse fade={0.6} />
      )}
      {fx && !lite && quality !== 'low' && <Noise opacity={0.05} fps={12} fixed zIndex={60} />}
      {/* desfoque de página é caro sem placa de vídeo: no nível baixo vira o degradê do modo leve */}
      {lite || quality === 'low' ? (
        <div className="pointer-events-none fixed inset-x-0 top-0 z-[35] h-24 bg-gradient-to-b from-[var(--bg)] to-transparent" aria-hidden="true" />
      ) : (
        <GradualBlur target="page" position="top" height="6rem" strength={2} layers={quality === 'high' ? 5 : 3} zIndex={35} />
      )}
    </ClickSpark>
  )
}
