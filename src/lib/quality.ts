import { useSyncExternalStore } from 'react'

/**
 * Qualidade adaptativa do modo completo. Os efeitos continuam ligados;
 * o que muda é a resolução dos efeitos de luz (WebGL) e, no nível baixo,
 * as camadas fixas mais caras (granulado, mira, desfoques de página).
 *
 * - Começa em "low" quando o navegador desenha WebGL sem placa de vídeo.
 * - Um governador mede o FPS real e desce um nível quando a máquina não acompanha
 *   de forma constante. Nunca sobe de novo na mesma sessão (evita oscilar).
 * - O nível alcançado fica salvo na sessão, para a próxima página/visita já começar certa.
 */
export type Quality = 'high' | 'medium' | 'low'

const ORDER: Quality[] = ['high', 'medium', 'low']
/** Multiplicador de resolução dos efeitos WebGL em cada nível */
const RESOLUTION: Record<Quality, number> = { high: 1, medium: 0.55, low: 0.32 }
const SESSION_KEY = 'fx-quality'

const SAMPLE_MS = 1500
/** Ignora os primeiros segundos: seções, fontes e efeitos ainda estão montando */
const WARMUP_MS = 3500
/** FPS mínimo aceitável; em telas de 30 Hz o limite acompanha a taxa da tela */
const MIN_FPS = 42
const MIN_FPS_SHARE_OF_REFRESH = 0.7
/** Janelas lentas seguidas antes de descer (lentidão constante, não um soluço) */
const SLOW_WINDOWS = 3
/** Uma pausa maior que isto entre quadros é pontual (seção carregando, aba em segundo plano) */
const HICCUP_MS = 250
/** Janelas descartadas seguidas que passam a contar como lentas (máquina travando sempre) */
const MAX_DISCARDS = 2
/** Janelas ignoradas depois de uma troca de nível (os efeitos estão remontando) */
const COOLDOWN_WINDOWS = 2

const SOFTWARE_RENDERER = /swiftshader|llvmpipe|softpipe|software|basic render/i

/**
 * WebGL sem aceleração. Dois sinais, porque cada um falha num caso:
 * - `failIfMajorPerformanceCaveat` recusa o contexto (funciona com o nome da placa escondido);
 * - o nome do renderizador (pega o SwiftShader quando o navegador não marca a ressalva).
 */
export function detectSoftwareGpu(): boolean {
  if (typeof document === 'undefined') return false
  try {
    const gl = document.createElement('canvas').getContext('webgl', { failIfMajorPerformanceCaveat: true })
    if (!gl) return true
    const ext = gl.getExtension('WEBGL_debug_renderer_info')
    const name = ext ? String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL)) : ''
    gl.getExtension('WEBGL_lose_context')?.loseContext()
    return SOFTWARE_RENDERER.test(name)
  } catch {
    return false
  }
}

function readSession(): Quality | null {
  try {
    const v = sessionStorage.getItem(SESSION_KEY)
    return v === 'high' || v === 'medium' || v === 'low' ? v : null
  } catch {
    return null
  }
}

function initialQuality(): Quality {
  if (typeof window === 'undefined') return 'high'
  return readSession() ?? (detectSoftwareGpu() ? 'low' : 'high')
}

let quality: Quality = initialQuality()
const listeners = new Set<() => void>()

function apply(q: Quality) {
  if (typeof document !== 'undefined') document.documentElement.dataset.quality = q
}
apply(quality)

function setQuality(next: Quality) {
  if (next === quality) return
  quality = next
  apply(next)
  try {
    sessionStorage.setItem(SESSION_KEY, next)
  } catch {
    /* sem storage: vale só para esta página */
  }
  listeners.forEach((l) => l())
}

function subscribe(cb: () => void) {
  listeners.add(cb)
  return () => listeners.delete(cb)
}

export function useQuality(): Quality {
  return useSyncExternalStore(subscribe, () => quality, () => 'high')
}

/** Resolução para um efeito WebGL: `base` é o valor usado na qualidade alta */
export function resolutionFor(q: Quality, base: number): number {
  return Math.max(0.2, +(base * RESOLUTION[q]).toFixed(2))
}

/**
 * Mede o FPS em janelas curtas e desce a qualidade quando fica abaixo do mínimo.
 * Contar quadros é praticamente gratuito, então a medição segue a visita inteira.
 * Retorna a função que para a medição.
 */
export function startQualityGovernor(): () => void {
  let raf = 0
  let stopped = false
  let startedAt = 0
  let windowStart = 0
  let frames = 0
  let last = 0
  let hiccup = false
  let slowStreak = 0
  let discards = 0
  let cooldown = 0
  let fastestFps = 0

  const resetWindow = (t: number) => {
    windowStart = t
    frames = 0
    hiccup = false
  }

  const judge = (fps: number) => {
    // a melhor janela observada estima a taxa da tela (60, 120, 30 Hz...)
    fastestFps = Math.max(fastestFps, fps)
    const minFps = Math.min(MIN_FPS, fastestFps * MIN_FPS_SHARE_OF_REFRESH)
    if (cooldown > 0) {
      cooldown--
      return
    }
    if (hiccup) {
      discards++
      if (discards < MAX_DISCARDS) return
    }
    discards = 0
    slowStreak = hiccup || fps < minFps ? slowStreak + 1 : 0
    const idx = ORDER.indexOf(quality)
    if (slowStreak >= SLOW_WINDOWS && idx < ORDER.length - 1) {
      setQuality(ORDER[idx + 1])
      slowStreak = 0
      cooldown = COOLDOWN_WINDOWS
    }
  }

  const tick = (t: number) => {
    if (stopped) return
    if (!startedAt) startedAt = t
    if (document.hidden || t - startedAt < WARMUP_MS) {
      resetWindow(t)
      last = t
    } else {
      if (last && t - last > HICCUP_MS) hiccup = true
      last = t
      frames++
      const elapsed = t - windowStart
      if (elapsed >= SAMPLE_MS) {
        judge((frames * 1000) / elapsed)
        resetWindow(t)
        // mede a visita inteira (uma seção pesada pode estar mais abaixo); para só no nível mínimo
        if (quality === 'low') {
          stopped = true
          return
        }
      }
    }
    raf = requestAnimationFrame(tick)
  }
  raf = requestAnimationFrame(tick)
  return () => {
    stopped = true
    cancelAnimationFrame(raf)
  }
}
