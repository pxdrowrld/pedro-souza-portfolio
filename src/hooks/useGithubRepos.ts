import { useCallback, useEffect, useState } from 'react'
import { getGithubRepos, type GithubRepo } from '../services/api'

type State =
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | { status: 'success'; repos: GithubRepo[] }

/** Busca os repositórios via services/api e expõe carregando / erro / sucesso, mais "tentar de novo" */
export function useGithubRepos(user: string) {
  const [state, setState] = useState<State>({ status: 'loading' })
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    const controller = new AbortController()
    getGithubRepos(user, controller.signal)
      .then((repos) => setState({ status: 'success', repos }))
      .catch((err: unknown) => {
        if (controller.signal.aborted) return
        setState({ status: 'error', message: err instanceof Error ? err.message : 'Erro inesperado.' })
      })
    return () => controller.abort()
  }, [user, attempt])

  // O "carregando" é ligado aqui, no evento, e não dentro do efeito
  const retry = useCallback(() => {
    setState({ status: 'loading' })
    setAttempt((n) => n + 1)
  }, [])
  return { state, retry }
}
