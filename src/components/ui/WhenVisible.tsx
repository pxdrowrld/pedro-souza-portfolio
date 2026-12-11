import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { useNearViewport } from '../../hooks'

type Props = { children: ReactNode; className?: string; style?: CSSProperties; margin?: string; keepMounted?: boolean }

/**
 * Só monta o conteúdo (canvas/WebGL) quando o bloco está perto da tela.
 * Por padrão desmonta quando sai, para não acumular contextos WebGL.
 * Com `keepMounted`, monta uma vez e mantém: use em componentes que já pausam
 * sozinhos fora da tela e que custam caro para montar (órbita, partículas, arco).
 */
export default function WhenVisible({ children, className, style, margin = '300px', keepMounted = false }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const near = useNearViewport(ref, margin)
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    if (near) setSeen(true)
  }, [near])
  const show = keepMounted ? near || seen : near
  return (
    <div ref={ref} className={className} style={style}>
      {show ? children : null}
    </div>
  )
}
