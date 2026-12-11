import { useEffect, useState } from 'react'

/** Qual seção está no meio da tela agora (para destacar o item do menu durante a rolagem) */
export function useActiveSection(ids: readonly string[]) {
  const [active, setActive] = useState(ids[0])
  useEffect(() => {
    const seen = new Map<string, boolean>()
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) seen.set(e.target.id, e.isIntersecting)
        const current = ids.filter((id) => seen.get(id)).at(-1)
        if (current) setActive(current)
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    // as seções carregam sob demanda: observa de novo quando a página cresce
    const observe = () => ids.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el) })
    observe()
    const mo = new MutationObserver(observe)
    mo.observe(document.getElementById('conteudo') ?? document.body, { childList: true, subtree: true })
    return () => { io.disconnect(); mo.disconnect() }
  }, [ids])
  return active
}
