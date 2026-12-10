import { useSyncExternalStore } from 'react'
import { useReducedMotion } from './hooks'

/**
 * Nível de efeitos visuais.
 * - full: tudo ligado (WebGL, granulado, mira, desfoques).
 * - lite: desliga o que pesa na GPU/CPU e mantém o conteúdo e as animações baratas.
 *
 * Sem escolha salva, começa em "lite" quando o aparelho parece fraco
 * (poucos núcleos, pouca memória ou economia de dados ligada).
 */
export type FxMode = 'full' | 'lite'

const KEY = 'fx-mode'
const LOW_CORES = 4
const LOW_MEMORY_GB = 4

type NavigatorHints = Navigator & {
  deviceMemory?: number
  connection?: { saveData?: boolean }
}

export function isWeakDevice(): boolean {
  if (typeof navigator === 'undefined') return false
  const nav = navigator as NavigatorHints
  const fewCores = (nav.hardwareConcurrency ?? 8) <= LOW_CORES
  const lowMemory = (nav.deviceMemory ?? 8) <= LOW_MEMORY_GB
  const saveData = nav.connection?.saveData === true
  return fewCores || lowMemory || saveData
}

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
  return readSaved() ?? (isWeakDevice() ? 'lite' : 'full')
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
