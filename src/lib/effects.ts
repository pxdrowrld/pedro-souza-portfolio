import { useSyncExternalStore } from 'react'
import { useReducedMotion } from '../hooks'

/**
 * Nível de efeitos visuais.
 * - full: tudo ligado (WebGL, granulado, mira, desfoques).
 * - lite: desliga o que pesa na GPU/CPU e mantém o conteúdo e as animações baratas.
 *
 * Sem escolha salva, começa sempre em "full": em máquinas fracas a qualidade adaptativa
 * (`src/quality.ts`) reduz a resolução dos efeitos em vez de desligá-los.
 */
export type FxMode = 'full' | 'lite'

const KEY = 'fx-mode'

function readSaved(): FxMode | null {
  try {
    const v = localStorage.getItem(KEY)
    return v === 'full' || v === 'lite' ? v : null
  } catch {
    return null
  }
}

function initialMode(): FxMode {
  if (typeof window === 'undefined') return 'full'
  return readSaved() ?? 'full'
}

let mode: FxMode = initialMode()
const listeners = new Set<() => void>()

function applyToDocument(m: FxMode) {
  if (typeof document !== 'undefined') document.documentElement.dataset.fx = m
}
applyToDocument(mode)

export function setFxMode(next: FxMode) {
  mode = next
  try {
    localStorage.setItem(KEY, next)
  } catch {
    /* sem storage: vale só para esta visita */
  }
  applyToDocument(next)
  listeners.forEach((l) => l())
}

function subscribe(cb: () => void) {
  listeners.add(cb)
  return () => listeners.delete(cb)
}

export function useFxMode(): FxMode {
  return useSyncExternalStore(subscribe, () => mode, () => 'full')
}

/** true quando os efeitos pesados devem ficar desligados (modo leve OU "reduzir movimento" do sistema) */
export function useLiteFx(): boolean {
  const reduced = useReducedMotion()
  return useFxMode() === 'lite' || reduced
}
