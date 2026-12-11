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
    setState({ status: 'loading' })
    getGithubRepos(user, controller.signal)
      .then((repos) => setState({ status: 'success', repos }))
      .catch((err: unknown) => {
        if (controller.signal.aborted) return
        setState({ status: 'error', message: err instanceof Error ? err.message : 'Erro inesperado.' })
      })
    return () => controller.abort()
  }, [user, attempt])

  const retry = useCallback(() => setAttempt((n) => n + 1), [])
  return { state, retry }
}
