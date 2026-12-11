import { useEffect, useState } from 'react'

/** true quando o usuário pediu menos animação no sistema operacional */
export function useReducedMotion() {
  const [reduced, setReduced] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const on = () => setReduced(mq.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])
  return reduced
}

/** true em telas pequenas / ponteiro grosso (celular) */
export function useIsTouch() {
  const [touch, setTouch] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches,
  )
  useEffect(() => {
    const mq = window.matchMedia('(pointer: coarse)')
    const on = () => setTouch(mq.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])
  return touch
}

/** Renderiza algo só quando entra perto da viewport (economiza GPU) */
export function useNearViewport<T extends Element>(ref: React.RefObject<T | null>, margin = '200px') {
  const [near, setNear] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setNear(e.isIntersecting), { rootMargin: margin })
    io.observe(el)
    return () => io.disconnect()
  }, [ref, margin])
  return near
}

/**
 * Rola até uma seção e corrige a posição ao final: como vários efeitos só montam
 * quando aparecem, a altura da página muda durante a rolagem e o destino "anda".
 */
// Só a navegação mais recente corrige a rolagem: cliques rápidos cancelam as anteriores
let navTimer: number | undefined
let navCancel: (() => void) | undefined

export function scrollToSection(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  window.clearTimeout(navTimer)
  navCancel?.()
  const offset = 72
  const target = () => el.getBoundingClientRect().top + window.scrollY - (id === 'inicio' ? 0 : offset)
  const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({ top: target(), behavior: smooth ? 'smooth' : 'auto' })
  // Se a pessoa rolar por conta própria, para de corrigir
  const stop = () => { window.clearTimeout(navTimer); navCancel?.() }
  const opts = { passive: true, once: true } as const
  window.addEventListener('wheel', stop, opts)
  window.addEventListener('touchstart', stop, opts)
  navCancel = () => {
    window.removeEventListener('wheel', stop)
    window.removeEventListener('touchstart', stop)
    navCancel = undefined
  }
  let tries = 0
  const fix = () => {
    // Seções lazy podem mudar a altura da página: ajusta o destino sem animação para não oscilar
    if (Math.abs(window.scrollY - target()) > 4 && tries++ < 3) {
      window.scrollTo({ top: target(), behavior: 'auto' })
      navTimer = window.setTimeout(fix, 400)
    } else {
      navCancel?.()
    }
  }
  navTimer = window.setTimeout(fix, 1100)
  if (history.replaceState) history.replaceState(null, '', `#${id}`)
}

/** Intercepta todos os links internos (#secao) da página */
export function useHashLinks() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return
      const a = (e.target as Element | null)?.closest?.('a[href^="#"]') as HTMLAnchorElement | null
      if (!a) return
      const id = a.getAttribute('href')!.slice(1)
      if (!id || !document.getElementById(id)) return
      e.preventDefault()
      scrollToSection(id)
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])
}
