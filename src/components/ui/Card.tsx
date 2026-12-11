import type { HTMLAttributes, ReactNode } from 'react'

type CardProps = HTMLAttributes<HTMLElement> & {
  /** Elemento HTML usado (article para itens de lista, div para blocos) */
  as?: 'div' | 'article' | 'li'
  /** Realça a borda ao passar o mouse (para cards clicáveis) */
  interactive?: boolean
  children: ReactNode
}

/** Superfície base do projeto: borda fina, fundo levemente elevado, cantos de 18px */
export default function Card({ as: Tag = 'div', interactive = false, className = '', children, ...rest }: CardProps) {
  const cls =
    'relative rounded-[18px] border border-[color-mix(in_srgb,var(--fg)_10%,transparent)] ' +
    'bg-[color-mix(in_srgb,var(--fg)_3%,var(--bg))] p-6 ' +
    (interactive
      ? 'transition-[border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-[color-mix(in_srgb,var(--accent)_45%,transparent)] focus-within:border-[color-mix(in_srgb,var(--accent)_45%,transparent)] '
      : '') +
    className
  return <Tag className={cls} {...rest}>{children}</Tag>
}
