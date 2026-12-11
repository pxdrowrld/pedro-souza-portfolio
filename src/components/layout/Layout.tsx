import { lazy, Suspense, useCallback, useEffect, useState } from 'react'
import { Outlet, ScrollRestoration } from 'react-router'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import ClickSpark from '../reactbits/ClickSpark/ClickSpark'
import Noise from '../reactbits/Noise/Noise'
import Crosshair from '../reactbits/Crosshair/Crosshair'
import Intro from '../ui/Intro'
import { shouldPlayIntro } from '../../lib/intro'
import Header from './Header'
import Footer from '../sections/Footer'
import { useIsTouch, useTheme, useThemeColors } from '../../hooks'
import { useLiteFx } from '../../lib/effects'
import { resolutionFor, startQualityGovernor, useQuality } from '../../lib/quality'

const Dither = lazy(() => import('../reactbits/Dither/Dither'))

/** O que as páginas recebem do Layout via useOutletContext */
export type LayoutContext = { introDone: boolean }

/**
 * Layout principal (React Router): Header + página atual (Outlet) + Footer,
 * mais os efeitos globais que valem para todas as páginas.
 */
export default function Layout() {
  const touch = useIsTouch()
  const lite = useLiteFx()
  const quality = useQuality()
  const { theme } = useTheme()
  const colors = useThemeColors()
  const [intro, setIntro] = useState(shouldPlayIntro)
  const endIntro = useCallback(() => setIntro(false), [])

  // Efeitos decorativos só ligam depois da entrada e com o navegador ocioso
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

  // Páginas lazy, fontes e componentes mudam a altura depois do mount: recalcula os gatilhos do GSAP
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

  const context: LayoutContext = { introDone: !intro }

  return (
    <ClickSpark sparkColor={[colors.fg, colors.accent]} sparkCount={9} sparkRadius={22} disabled={lite}>
      {intro && <Intro onDone={endIntro} />}
      <a href="#conteudo" className="skip-link">Pular para o conteúdo</a>

      {/* Pontilhado retrô global: bem fraco, atrás de tudo */}
      {fx && !lite && quality !== 'low' && theme === 'dark' && (
        <div className="dither-bg pointer-events-none fixed inset-0 -z-10 opacity-[0.08] [mask-image:radial-gradient(90%_80%_at_50%_40%,#000,transparent)]" aria-hidden="true">
          <div className="h-full w-full animate-[light-in_2.5s_ease-out_both]">
            <Suspense fallback={null}>
              <Dither waveColor={[0.62, 0.64, 0.78]} backgroundColor="#0d0e12" colorNum={2} pixelSize={3} waveSpeed={0.02} waveFrequency={2.5} waveAmplitude={0.32} enableMouseInteraction={false} dpr={resolutionFor(quality, 0.75)} />
            </Suspense>
          </div>
        </div>
      )}

      <Header />

      <main id="conteudo" tabIndex={-1} className="outline-none">
        <Suspense fallback={<div className="min-h-screen" />}>
          <Outlet context={context} />
        </Suspense>
      </main>

      <Suspense fallback={null}>
        <Footer />
      </Suspense>

      {fx && !lite && !touch && quality !== 'low' && (
        <Crosshair color={colors.accent} opacity={0.35} thickness={1} targetEffect="lock" targetSelector="a, button" clickPulse fade={0.6} />
      )}
      {fx && !lite && quality !== 'low' && <Noise opacity={0.05} fps={12} fixed zIndex={60} />}
      <ScrollRestoration />
    </ClickSpark>
  )
}
