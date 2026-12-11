import { FiMoon, FiSun } from 'react-icons/fi'
import { useTheme } from '../../hooks'

/** Botão do Header que alterna entre tema claro e escuro */
export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  const next = theme === 'dark' ? 'claro' : 'escuro'
  return (
    <button type="button" className="icon-btn" onClick={toggleTheme} aria-label={`Mudar para o tema ${next}`} title={`Tema ${next}`}>
      {theme === 'dark' ? <FiSun aria-hidden="true" /> : <FiMoon aria-hidden="true" />}
    </button>
  )
}
