import { useEffect } from 'react'
import { profile } from '../data/profile'

/** Define o título da aba para a página atual ("Projetos | Pedro Souza") */
export function usePageTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} | ${profile.name}` : `${profile.name} | Software Engineer`
  }, [title])
}
