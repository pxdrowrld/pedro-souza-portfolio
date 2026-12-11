import { LuFeather } from 'react-icons/lu'
import { setFxMode, useFxMode } from '../../lib/effects'

/**
 * Botão fixo no canto superior direito: liga/desliga o modo leve.
 * Fica visível desde o primeiro instante para quem tem um computador mais fraco.
 */
export default function FxToggle() {
  const mode = useFxMode()
  const isLite = mode === 'lite'
  const hint = isLite
    ? 'Modo leve ligado: efeitos pesados desligados. Clique para ligar todos os efeitos.'
    : 'Todos os efeitos ligados. Clique para o modo leve (melhor em computadores mais fracos).'

  return (
    <button
      type="button"
      className="fx-toggle"
      aria-pressed={isLite}
      aria-label={hint}
      title={hint}
      onClick={() => setFxMode(isLite ? 'full' : 'lite')}
    >
      <LuFeather aria-hidden="true" className="text-[15px]" />
      <span className="hidden sm:inline">Modo leve</span>
      <span className="fx-switch" aria-hidden="true"><span /></span>
    </button>
  )
}
