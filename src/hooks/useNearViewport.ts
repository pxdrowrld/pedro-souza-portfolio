import { useEffect, useState, type RefObject } from 'react'

/** Renderiza algo só quando entra perto da viewport (economiza GPU) */
export function useNearViewport<T extends Element>(ref: RefObject<T | null>, margin = '200px') {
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
