import { Link } from 'react-router'
import StrokeText from '../reactbits/StrokeText/StrokeText'
import { profile, navItems } from '../../data/profile'
import { useReducedMotion, useThemeColors } from '../../hooks'

const YEAR = new Date().getFullYear()

export default function Footer() {
  const reduced = useReducedMotion()
  const colors = useThemeColors()
  return (
    <footer className="relative">
      <div className="container-x flex flex-col gap-8 py-12 md:flex-row md:items-start md:justify-between">
        <div>
          <img src={`${import.meta.env.BASE_URL}logo.svg`} alt={profile.githubUser} className="logo-img h-8 w-auto" width={127} height={32} loading="lazy" decoding="async" />
          <p className="mt-3 max-w-xs text-sm text-white/50">{profile.keywords.join(' • ')}</p>
        </div>
        <div className="grid grid-cols-2 gap-10 text-sm">
          <div>
            <p className="mb-3 text-white/40">Navegação</p>
            <ul className="space-y-2">
              {navItems.map((n) => <li key={n.to}><Link className="text-white/75 hover:text-white" to={n.to}>{n.label}</Link></li>)}
            </ul>
          </div>
          <div>
            <p className="mb-3 text-white/40">Redes sociais</p>
            <ul className="space-y-2">
              {Object.entries(profile.socials).map(([k, v]) => (
                <li key={k}><a className="capitalize text-white/75 hover:text-white" href={v} target="_blank" rel="noreferrer">{k}</a></li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Assinatura: o contorno se desenha e a luz enche as letras de cima para baixo */}
      <div className="relative overflow-hidden px-3 pt-4" aria-hidden="true">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-2/3 bg-[radial-gradient(50%_70%_at_50%_45%,color-mix(in_srgb,var(--accent)_10%,transparent),transparent_70%)]" />
        <StrokeText
          text={profile.githubUser}
          fontFamily="Poppins, sans-serif"
          fontWeight={700}
          fontSize={220}
          letterSpacing={-6}
          strokeColor={colors.accent}
          fillColor={colors.fg}
          strokeWidth={1.4}
          drawDuration={reduced ? 0.01 : 2.2}
          fillDelay={reduced ? 0 : 0.4}
          stagger={0.08}
          trigger="scroll"
          fillMode="wipe"
          wipeFrom="top"
          shadow
          shadowColor="rgba(199,210,254,0.35)"
          hoverRedraw
          className="-mb-[2.2vw] select-none"
        />
      </div>

      <p className="relative py-6 text-center text-xs text-white/35">© {YEAR} {profile.name} · Feito com React, Vite e React Bits</p>
    </footer>
  )
}
