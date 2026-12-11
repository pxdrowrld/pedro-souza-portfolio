import { useEffect, useRef, useState } from 'react'
import type { IconType } from 'react-icons'
import { LuBrain, LuCloudOff, LuLaptop, LuPackageCheck } from 'react-icons/lu'
import CountUp from '../reactbits/CountUp/CountUp'
import { labStats, pipelineLog } from '../../data/lab'
import { useNearViewport, useReducedMotion } from '../../hooks'

const CHAR_MS = 26
const LINE_PAUSE_MS = 420
const LOOP_PAUSE_MS = 2800
/** Opacidade a partir da qual a janela de luz é considerada aberta */
const OPEN_AT = 0.85

/**
 * O ScrollExpand monta o conteúdo desde o início e só controla a opacidade do
 * contêiner pai. Este hook avisa (uma vez) quando o conteúdo ficou visível.
 */
function useOpened(ref: React.RefObject<HTMLElement | null>) {
  const [opened, setOpened] = useState(false)
  useEffect(() => {
    const host = ref.current?.parentElement
    if (!host || opened) return
    const check = () => {
      if (Number(host.style.opacity || '0') >= OPEN_AT) setOpened(true)
    }
    check()
    window.addEventListener('scroll', check, { passive: true })
    const id = window.setInterval(check, 250)
    return () => {
      window.removeEventListener('scroll', check)
      window.clearInterval(id)
    }
  }, [ref, opened])
  return opened
}

type Node = { icon: IconType; title: string; detail: string }

const nodes: Node[] = [
  { icon: LuLaptop, title: 'Seu PC', detail: 'GPU e CPU de casa' },
  { icon: LuBrain, title: 'Modelo local', detail: 'Ollama · Whisper · Gemma' },
  { icon: LuPackageCheck, title: 'Resultado', detail: 'código · cortes · histórias' },
]

/** Diagrama: PC → modelo local → resultado, com a nuvem fora do caminho */
function LocalFlow() {
  return (
    <div className="relative w-full">
      <div className="mx-auto mb-3 flex w-fit items-center gap-2 rounded-full border border-white/10 bg-black/40 px-3 py-1 text-[11px] text-white/55 backdrop-blur-sm">
        <LuCloudOff aria-hidden="true" className="text-[#ffd9b0]" />
        <span className="line-through decoration-[#ffd9b0]/70">nuvem</span>
        <span className="text-white/40">fora do caminho</span>
      </div>
      <ol className="flex flex-col items-stretch gap-2 sm:flex-row sm:items-center sm:gap-0">
        {nodes.map((n, i) => (
          <li key={n.title} className="flex flex-col items-center sm:flex-1 sm:flex-row">
            <div className="flex w-full items-center gap-3 rounded-2xl border border-white/12 bg-black/45 px-3.5 py-3 text-left backdrop-blur-md sm:min-h-[6.25rem] sm:flex-col sm:justify-center sm:gap-2 sm:px-3 sm:text-center">
              <n.icon aria-hidden="true" className="shrink-0 text-xl text-[var(--accent)]" />
              <div>
                <p className="font-display text-sm font-semibold text-white">{n.title}</p>
                <p className="text-[11px] leading-snug text-white/55">{n.detail}</p>
              </div>
            </div>
            {i < nodes.length - 1 && <span className="flow-link" aria-hidden="true" />}
          </li>
        ))}
      </ol>
    </div>
  )
}

/** Terminal que digita as etapas reais do ViceClips, em loop enquanto está na tela */
function PipelineTerminal({ active }: { active: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  const near = useNearViewport(ref, '0px')
  const reduced = useReducedMotion()
  const [pos, setPos] = useState({ line: 0, chars: 0 })

  useEffect(() => {
    if (!active || !near || reduced) return
    const current = pipelineLog[pos.line]
    let delay = CHAR_MS
    let next = { line: pos.line, chars: pos.chars + 1 }
    if (!current) {
      delay = LOOP_PAUSE_MS
      next = { line: 0, chars: 0 }
    } else if (pos.chars >= current.text.length) {
      delay = LINE_PAUSE_MS
      next = { line: pos.line + 1, chars: 0 }
    }
    const id = window.setTimeout(() => setPos(next), delay)
    return () => window.clearTimeout(id)
  }, [active, near, reduced, pos])

  const shown = reduced ? pipelineLog.length : pos.line + 1

  return (
    <div ref={ref} className="w-full overflow-hidden rounded-2xl border border-white/12 bg-[#07080b]/80 text-left font-mono text-[11px] leading-relaxed shadow-[0_20px_60px_-30px_rgba(0,0,0,0.9)] backdrop-blur-md sm:text-xs">
      <div className="flex items-center gap-1.5 border-b border-white/10 px-3 py-2">
        <span className="h-2 w-2 rounded-full bg-white/15" /><span className="h-2 w-2 rounded-full bg-white/15" /><span className="h-2 w-2 rounded-full bg-white/15" />
        <span className="ml-2 text-[10px] tracking-wide text-white/45">viceclips · terminal</span>
      </div>
      <ul className="min-h-[9.5rem] space-y-1 px-3.5 py-3" aria-label="Etapas do ViceClips">
        {pipelineLog.slice(0, shown).map((l, i) => {
          const typing = !reduced && i === pos.line
          const text = typing ? l.text.slice(0, pos.chars) : l.text
          const tone = l.tone === 'done' ? 'text-[#b9f6ca]' : l.tone === 'cmd' ? 'text-white' : 'text-white/70'
          return (
            <li key={l.text} className={`flex gap-2.5 ${tone}`}>
              <span className="w-3 shrink-0 text-[var(--accent)]/80" aria-hidden="true">{l.mark}</span>
              <span>{text}{typing && <span className="term-caret" aria-hidden="true" />}</span>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

/** Conteúdo que aparece quando a janela de luz termina de abrir */
export default function LocalProof() {
  const ref = useRef<HTMLDivElement>(null)
  const opened = useOpened(ref)
  return (
    <div ref={ref} className="mx-auto flex w-full max-w-5xl flex-col items-center gap-5 sm:gap-7">
      <p className="lit font-display text-[clamp(2.25rem,6.5vw,5.5rem)] leading-none font-bold tracking-[-0.05em]">Tudo roda aqui.</p>
      <div className="grid w-full items-center gap-4 md:grid-cols-[1.25fr_1fr] md:gap-6">
        <LocalFlow />
        <PipelineTerminal active={opened} />
      </div>
      <dl className="grid w-full grid-cols-3 gap-2 border-t border-white/10 pt-4 sm:gap-6 sm:pt-5">
        {labStats.map((s) => (
          <div key={s.label} className="flex flex-col items-center">
            <dt className="order-2 mt-1 text-[11px] text-white/60 sm:text-xs">{s.label}</dt>
            <dd className="order-1 font-display text-2xl font-bold text-white sm:text-4xl">
              <CountUp to={s.value} suffix={s.suffix} separator="." duration={1.6} startWhen={opened} />
            </dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
