import { lazy, Suspense, type CSSProperties } from 'react'
import WhenVisible from './WhenVisible'
import { useLiteFx } from '../../lib/effects'
import { resolutionFor, useQuality } from '../../lib/quality'

const SideRays = lazy(() => import('../reactbits/SideRays/SideRays'))

type Origin = 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left' | 'right' | 'left'

const STATIC_AT: Record<Origin, string> = {
  'top-right': '100% 0%',
  'top-left': '0% 0%',
  'bottom-right': '100% 100%',
  'bottom-left': '0% 100%',
  right: '100% 50%',
  left: '0% 50%',
}

/**
 * Feixe de luz lateral de uma seção ("luz entrando no quarto escuro").
 * Só monta perto da tela, entra com fade e se funde nas bordas (sem cortes).
 */
export default function LightLayer({
  origin = 'top-left',
  intensity = 1.3,
  opacity = 0.7,
  warm = false,
  className = '',
  style,
}: { origin?: Origin; intensity?: number; opacity?: number; warm?: boolean; className?: string; style?: CSSProperties }) {
  const lite = useLiteFx()
  const quality = useQuality()
  // Sem placa de vídeo (qualidade baixa), criar um contexto WebGL por seção é o que mais pesa:
  // usa o mesmo degradê estático do modo leve.
  if (lite || quality === 'low') {
    const at = STATIC_AT[origin]
    const tint = warm ? '255,217,176' : '199,210,254'
    return (
      <div
        className={`light-layer ${className}`}
        style={{ ...style, background: `radial-gradient(70% 60% at ${at}, rgba(${tint},${0.1 * opacity}), transparent 70%)` }}
        aria-hidden="true"
      />
    )
  }
  return (
    <WhenVisible className={`light-layer ${className}`} style={style} margin="0px">
      <Suspense fallback={null}>
        <SideRays
          origin={origin}
          rayColor1={warm ? '#ffd9b0' : '#e8ecff'}
          rayColor2={warm ? '#c7d2fe' : '#9fb4ff'}
          intensity={intensity}
          opacity={opacity}
          speed={0.6}
          spread={0.9}
          dust={0.25}
          followMouse={false}
          maxDevicePixelRatio={resolutionFor(quality, 0.75)}
        />
      </Suspense>
    </WhenVisible>
  )
}
