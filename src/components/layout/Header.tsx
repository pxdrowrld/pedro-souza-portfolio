import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router'
import { FiMenu, FiX } from 'react-icons/fi'
import FxToggle from '../ui/FxToggle'
import ThemeToggle from '../ui/ThemeToggle'
import { navItems, profile } from '../../data/profile'
import { useActiveSection } from '../../hooks'
import { scrollToSection } from '../../lib/scroll'

const sectionIds = navItems.map((n) => n.sectionId)


/** Cabeçalho fixo: logo, menu de rotas e botões de preferência. No celular o menu abre num painel. */
export default function Header() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const active = useActiveSection(sectionIds)

  // Cada item é uma rota (/sobre...). A página é única: a rota rola até a seção.
  // Clicar de novo na rota atual não muda a URL, então rola direto.
  const item = (n: (typeof navItems)[number]) => (
    <li key={n.to}>
      <Link
        to={n.to}
        className={`nav-link ${active === n.sectionId ? 'nav-link-active' : ''}`}
        aria-current={active === n.sectionId ? 'page' : undefined}
        onClick={() => {
          setOpen(false)
          if (pathname === n.to) scrollToSection(n.sectionId)
        }}
      >
        {n.label}
      </Link>
    </li>
  )


  // Esc fecha o painel
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="site-header">
      <div className="container-x flex h-16 items-center justify-between gap-2 sm:gap-4">
        <Link to="/" className="shrink-0" aria-label={`${profile.name} — início`}>
          <img src={`${import.meta.env.BASE_URL}logo.svg`} alt="" className="logo-img h-6 w-auto sm:h-7" width={111} height={28} />
        </Link>

        <nav aria-label="Principal" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {navItems.map(item)}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <FxToggle />
          <ThemeToggle />
          <button
            type="button"
            className="icon-btn md:hidden"
            aria-label={open ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={open}
            aria-controls="menu-mobile"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="menu-mobile" aria-label="Principal" className="mobile-panel md:hidden">
          <ul className="container-x grid gap-1 pb-4">
            {navItems.map(item)}
          </ul>
        </nav>
      )}
    </header>
  )
}
