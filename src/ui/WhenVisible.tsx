import { useRef, type CSSProperties, type ReactNode } from 'react'
import { useNearViewport } from '../hooks'

/**
 * Só monta o conteúdo (canvas/WebGL) quando o bloco está perto da tela,
 * e desmonta quando sai: evita dezenas de animações rodando ao mesmo tempo.
 */
export default function WhenVisible({ children, className, style, margin = '300px' }: { children: ReactNode; className?: string; style?: CSSProperties; margin?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const near = useNearViewport(ref, margin)
  return (
    <div ref={ref} className={className} style={style}>
      {near ? children : null}
    </div>
  )
}
