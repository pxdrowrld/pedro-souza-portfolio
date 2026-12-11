import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

const KEY = 'intro-visto'

/**
 * Entrada: a sala está escura, a "janela" da logo acende, o feixe de luz
 * varre a tela e a cortina sobe revelando o site. ~1.6s, só na 1ª visita da aba.
 */
export function shouldPlayIntro() {
  try {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
    return sessionStorage.getItem(KEY) !== '1'
  } catch {
    return true
  }
}

export default function Intro({ onDone }: { onDone: () => void }) {
  const root = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = root.current!
    const q = gsap.utils.selector(el)
    document.documentElement.style.overflow = 'hidden'
    const finish = () => {
      document.documentElement.style.overflow = ''
      try { sessionStorage.setItem(KEY, '1') } catch { /* sem storage */ }
      onDone()
    }
    const tl = gsap.timeline({ onComplete: finish })
    tl.set(q('.i-frame'), { strokeDasharray: 230, strokeDashoffset: 230 })
      .to(q('.i-frame'), { strokeDashoffset: 0, duration: 0.7, ease: 'power2.inOut' })
      .fromTo(q('.i-beam'), { opacity: 0, scaleY: 0.2 }, { opacity: 1, scaleY: 1, duration: 0.45, ease: 'power2.out', transformOrigin: '50% 0%' }, '-=0.25')
      .fromTo(q('.i-dot'), { scale: 0 }, { scale: 1, duration: 0.3, ease: 'back.out(3)', transformOrigin: '50% 50%' }, '<')
      .fromTo(q('.i-word'), { opacity: 0, x: -12, filter: 'blur(6px)' }, { opacity: 1, x: 0, filter: 'blur(0px)', duration: 0.5, ease: 'power3.out' }, '-=0.3')
      .fromTo(q('.i-sweep'), { xPercent: -120, opacity: 0 }, { xPercent: 120, opacity: 1, duration: 0.9, ease: 'power2.inOut' }, '-=0.2')
      .to(q('.i-logo'), { opacity: 0, y: -16, duration: 0.35, ease: 'power2.in' }, '-=0.35')
      .to(el, { yPercent: -100, duration: 0.75, ease: 'expo.inOut' }, '-=0.1')

    // Clique/tecla pula a entrada
    const skip = () => tl.progress(1)
    window.addEventListener('keydown', skip, { once: true })
    el.addEventListener('click', skip, { once: true })
    return () => { tl.kill(); window.removeEventListener('keydown', skip); document.documentElement.style.overflow = '' }
  }, [onDone])

  return (
    <div ref={root} className="fixed inset-0 z-[200] grid place-items-center overflow-hidden bg-[#07080b]" aria-hidden="true">
      <div className="i-sweep pointer-events-none absolute inset-y-0 left-0 w-full opacity-0 [background:linear-gradient(100deg,transparent_35%,rgba(232,236,255,0.10)_48%,rgba(255,255,255,0.22)_50%,rgba(232,236,255,0.10)_52%,transparent_65%)]" />
      <div className="i-logo flex items-center gap-4">
        <svg viewBox="0 0 64 64" className="h-16 w-16 overflow-visible">
          <defs>
            <linearGradient id="ib" x1="0" y1="0" x2="0.35" y2="1">
              <stop offset="0" stopColor="#fff" stopOpacity=".95" />
              <stop offset=".55" stopColor="#c7d2fe" stopOpacity=".35" />
              <stop offset="1" stopColor="#c7d2fe" stopOpacity="0" />
            </linearGradient>
            <clipPath id="ic"><rect x="4" y="4" width="56" height="56" rx="16" /></clipPath>
          </defs>
          <g clipPath="url(#ic)"><polygon className="i-beam" points="38,4 54,4 30,60 6,60" fill="url(#ib)" /></g>
          <rect className="i-frame" x="4" y="4" width="56" height="56" rx="16" fill="none" stroke="#e9e9ef" strokeWidth="3.5" />
          <circle className="i-dot" cx="47" cy="11" r="3" fill="#fff" />
        </svg>
        <span className="i-word font-display text-4xl font-bold tracking-tight text-[#e9e9ef]">pxdrowrld</span>
      </div>
    </div>
  )
}
