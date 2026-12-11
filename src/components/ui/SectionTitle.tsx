import { useEffect, useRef, useState } from 'react'

/**
 * Título de seção: as letras sobem e acendem sempre que o título entra na tela.
 * Sem máscara/overflow: nada fica cortado se a rolagem parar no meio.
 */
export default function SectionTitle({ children, eyebrow, center = false }: { children: string; eyebrow: string; center?: boolean }) {
  const ref = useRef<HTMLHeadingElement>(null)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      // Anima toda vez que o título entra na tela (descendo ou subindo)
      ([entry]) => setShown(entry.isIntersecting),
      { rootMargin: '0px 0px -12% 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  let i = 0
  return (
    <header className={`mb-12 md:mb-16 ${center ? 'text-center' : ''}`}>
      <p className="mb-3 font-mono text-xs tracking-[0.3em] text-white/45 uppercase">{eyebrow}</p>
      <h2
        ref={ref}
        data-shown={shown}
        className="reveal-title lit my-5 font-display text-[clamp(2.6rem,7vw,5rem)] leading-[1.05] font-bold tracking-[-0.04em]"
      >
        <span className="sr-only">{children}</span>
        <span aria-hidden="true">
          {children.split(/(\s+)/).map((word, w) =>
            word.trim() === '' ? word : (
              <span key={w} className="inline-block whitespace-nowrap">
                {Array.from(word).map((ch, c) => (
                  <span key={c} className="reveal-char" style={{ '--i': i++ } as React.CSSProperties}>{ch}</span>
                ))}
              </span>
            ),
          )}
        </span>
      </h2>
    </header>
  )
}
