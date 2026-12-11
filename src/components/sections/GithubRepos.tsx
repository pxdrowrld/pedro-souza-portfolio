import { FiAlertCircle, FiArrowUpRight, FiRefreshCw, FiStar } from 'react-icons/fi'
import Button from '../ui/Button'
import Card from '../ui/Card'
import SectionTitle from '../ui/SectionTitle'
import { profile } from '../../data/profile'
import { useGithubRepos } from '../../hooks'

const dateFmt = new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: 'short', year: 'numeric' })

/** Repositórios públicos vindos da API do GitHub (consumo de API pública) */
export default function GithubRepos() {
  const { state, retry } = useGithubRepos(profile.githubUser)

  return (
    <section className="section" aria-labelledby="repos-title" aria-busy={state.status === 'loading'}>
      <div className="container-x">
        <SectionTitle eyebrow="API do GitHub">No GitHub</SectionTitle>
        <p id="repos-title" className="sr-only">Repositórios públicos no GitHub</p>
        <p className="-mt-6 mb-10 max-w-xl text-sm text-[var(--muted)]">
          Atualizado em tempo real: os repositórios públicos mais recentes de @{profile.githubUser}, buscados na API pública do GitHub.
        </p>

        {state.status === 'loading' && (
          <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3" aria-label="Carregando repositórios">
            {Array.from({ length: 6 }, (_, i) => (
              <Card as="li" key={i} className="h-40 animate-pulse">
                <div className="h-4 w-2/3 rounded bg-[color-mix(in_srgb,var(--fg)_10%,transparent)]" />
                <div className="mt-4 h-3 w-full rounded bg-[color-mix(in_srgb,var(--fg)_6%,transparent)]" />
                <div className="mt-2 h-3 w-4/5 rounded bg-[color-mix(in_srgb,var(--fg)_6%,transparent)]" />
              </Card>
            ))}
          </ul>
        )}

        {state.status === 'error' && (
          <Card role="alert" className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <FiAlertCircle className="shrink-0 text-xl text-[var(--accent)]" aria-hidden="true" />
            <p className="flex-1 text-sm text-[var(--fg)]">{state.message}</p>
            <Button size="sm" onClick={retry}><FiRefreshCw aria-hidden="true" /> Tentar de novo</Button>
          </Card>
        )}

        {state.status === 'success' && state.repos.length === 0 && (
          <Card><p className="text-sm text-[var(--muted)]">Nenhum repositório público por enquanto.</p></Card>
        )}

        {state.status === 'success' && state.repos.length > 0 && (
          <>
            <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {state.repos.map((r) => (
                <Card as="li" key={r.id} interactive className="flex flex-col">
                  <h3 className="font-mono text-[15px] font-medium break-all text-[var(--fg)]">
                    <a href={r.url} target="_blank" rel="noopener noreferrer" className="after:absolute after:inset-0 after:rounded-[18px]">
                      {r.name}
                    </a>
                  </h3>
                  <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-[var(--muted)]">
                    {r.description ?? 'Sem descrição.'}
                  </p>
                  <div className="mt-5 flex items-center gap-4 text-xs text-[var(--muted)]">
                    {r.language && <span>{r.language}</span>}
                    {r.stars > 0 && <span className="inline-flex items-center gap-1"><FiStar aria-hidden="true" /> {r.stars}</span>}
                    {r.updatedAt && <time dateTime={r.updatedAt} className="ml-auto">{dateFmt.format(new Date(r.updatedAt))}</time>}
                    <FiArrowUpRight aria-hidden="true" className="text-[var(--fg)]" />
                  </div>
                </Card>
              ))}
            </ul>
            <Button href={profile.socials.github} target="_blank" rel="noopener noreferrer" className="mt-8">
              Ver perfil completo <FiArrowUpRight aria-hidden="true" />
            </Button>
          </>
        )}
      </div>
    </section>
  )
}
