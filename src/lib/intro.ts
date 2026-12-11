/** Chave da sessão que marca que a animação de entrada já foi vista */
export const INTRO_KEY = 'intro-visto'
const KEY = INTRO_KEY

/** A entrada só toca na primeira visita da aba e nunca com "menos movimento" ligado */
export function shouldPlayIntro() {
  try {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
    return sessionStorage.getItem(KEY) !== '1'
  } catch {
    return true
  }
}
