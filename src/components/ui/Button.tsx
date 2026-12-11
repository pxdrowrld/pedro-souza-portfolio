import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'
import { Link } from 'react-router'

type Variant = 'primary' | 'ghost'
type Size = 'md' | 'sm'

type Common = { variant?: Variant; size?: Size; className?: string; children: ReactNode }

/** Navega dentro do app (React Router) */
type AsRoute = Common & { to: string; href?: never } & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'>
/** Link externo ou download */
type AsAnchor = Common & { href: string; to?: never } & AnchorHTMLAttributes<HTMLAnchorElement>
/** Ação na própria página */
type AsButton = Common & { to?: never; href?: never } & ButtonHTMLAttributes<HTMLButtonElement>

export type ButtonProps = AsRoute | AsAnchor | AsButton

const base =
  'inline-flex items-center justify-center gap-2 rounded-[14px] font-medium transition-colors duration-200 ' +
  'focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--accent)] disabled:pointer-events-none disabled:opacity-50'

const variants: Record<Variant, string> = {
  primary: 'bg-[var(--fg)] text-[var(--bg)] hover:bg-[var(--accent)]',
  ghost:
    'border border-[color-mix(in_srgb,var(--fg)_15%,transparent)] bg-[color-mix(in_srgb,var(--fg)_3%,transparent)] text-[var(--fg)] ' +
    'hover:border-[color-mix(in_srgb,var(--fg)_35%,transparent)] hover:bg-[color-mix(in_srgb,var(--fg)_7%,transparent)]',
}

const sizes: Record<Size, string> = {
  md: 'px-5 py-3 text-sm',
  sm: 'px-3.5 py-2 text-[13px]',
}

/** Botão base do projeto: vira <Link>, <a> ou <button> conforme as props */
export default function Button(props: ButtonProps) {
  const { variant = 'ghost', size = 'md', className = '', children, ...rest } = props
  const cls = `${base} ${variants[variant]} ${sizes[size]} ${className}`.trim()

  if ('to' in rest && rest.to !== undefined) {
    const { to, ...anchor } = rest as AsRoute
    return <Link to={to} className={cls} {...anchor}>{children}</Link>
  }
  if ('href' in rest && rest.href !== undefined) {
    return <a className={cls} {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}>{children}</a>
  }
  const { type = 'button', ...button } = rest as ButtonHTMLAttributes<HTMLButtonElement>
  return <button type={type} className={cls} {...button}>{children}</button>
}
