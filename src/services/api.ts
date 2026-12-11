/**
 * Camada de API: toda chamada de rede do app passa por aqui.
 * Componentes e páginas nunca chamam fetch direto; usam estas funções (ou os hooks que as envolvem).
 */

const GITHUB_API = 'https://api.github.com'
const TIMEOUT_MS = 10_000

/** Erro com mensagem pronta para mostrar na tela */
export class ApiError extends Error {
  readonly status: number
  constructor(message: string, status: number) {
    super(message)
    this.name = 'ApiError'
    this.status = status
  }
}

/** Repositório já no formato que a interface usa (só os campos necessários) */
export type GithubRepo = {
  id: number
  name: string
  description: string | null
  language: string | null
  stars: number
  url: string
  homepage: string | null
  updatedAt: string
}

/**
 * fetch com tempo limite, cancelamento e tratamento de erro.
 * Devolve o JSON já convertido ou lança ApiError com uma mensagem amigável.
 */
export async function fetchJson<T>(url: string, signal?: AbortSignal): Promise<T> {
  const timeout = AbortSignal.timeout(TIMEOUT_MS)
  const combined = signal ? AbortSignal.any([signal, timeout]) : timeout

  let res: Response
  try {
    res = await fetch(url, { signal: combined, headers: { Accept: 'application/vnd.github+json' } })
  } catch (err) {
    if (signal?.aborted) throw err // cancelado pelo componente: não é erro para mostrar
    if (timeout.aborted) throw new ApiError('O GitHub demorou demais para responder.', 0)
    throw new ApiError('Sem conexão com a internet ou o GitHub está fora do ar.', 0)
  }

  if (!res.ok) {
    if (res.status === 404) throw new ApiError('Usuário não encontrado no GitHub.', 404)
    if (res.status === 403 || res.status === 429) throw new ApiError('Limite de consultas ao GitHub atingido. Tente de novo em alguns minutos.', res.status)
    throw new ApiError(`O GitHub respondeu com erro (${res.status}).`, res.status)
  }
  return (await res.json()) as T
}

/** Valida e converte um item cru da API (dado externo: não confiamos no formato) */
function toRepo(raw: unknown): GithubRepo | null {
  if (typeof raw !== 'object' || raw === null) return null
  const r = raw as Record<string, unknown>
  if (typeof r.id !== 'number' || typeof r.name !== 'string' || typeof r.html_url !== 'string') return null
  if (r.fork === true || r.archived === true) return null
  return {
    id: r.id,
    name: r.name,
    description: typeof r.description === 'string' ? r.description : null,
    language: typeof r.language === 'string' ? r.language : null,
    stars: typeof r.stargazers_count === 'number' ? r.stargazers_count : 0,
    url: r.html_url,
    homepage: typeof r.homepage === 'string' && /^https?:\/\//.test(r.homepage) ? r.homepage : null,
    updatedAt: typeof r.pushed_at === 'string' ? r.pushed_at : '',
  }
}

const CACHE_MS = 10 * 60 * 1000

/** Cache de 10 min na sessão: a API sem chave aceita só 60 consultas por hora por IP */
function readCache(key: string): GithubRepo[] | null {
  try {
    const raw = sessionStorage.getItem(key)
    if (!raw) return null
    const { at, repos } = JSON.parse(raw) as { at: number; repos: GithubRepo[] }
    return Date.now() - at < CACHE_MS && Array.isArray(repos) ? repos : null
  } catch {
    return null
  }
}

function writeCache(key: string, repos: GithubRepo[]) {
  try { sessionStorage.setItem(key, JSON.stringify({ at: Date.now(), repos })) } catch { /* sem storage: segue sem cache */ }
}

/** Repositórios públicos do usuário (sem forks nem arquivados), do mais recente para o mais antigo */
export async function getGithubRepos(user: string, signal?: AbortSignal, limit = 6): Promise<GithubRepo[]> {
  if (!/^[a-z\d](?:[a-z\d-]{0,38})$/i.test(user)) throw new ApiError('Nome de usuário do GitHub inválido.', 400)
  const cacheKey = `github-repos:${user}:${limit}`
  const cached = readCache(cacheKey)
  if (cached) return cached
  const data = await fetchJson<unknown>(`${GITHUB_API}/users/${user}/repos?per_page=100&sort=pushed`, signal)
  if (!Array.isArray(data)) throw new ApiError('Resposta inesperada do GitHub.', 500)
  const repos = data
    .map(toRepo)
    .filter((r): r is GithubRepo => r !== null)
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
    .slice(0, limit)
  writeCache(cacheKey, repos)
  return repos
}
