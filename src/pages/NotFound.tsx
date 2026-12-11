import Button from '../components/ui/Button'
import { usePageTitle } from '../hooks'

/** Qualquer endereço que não existe cai aqui (em vez de uma tela em branco) */
export default function NotFound() {
  usePageTitle('Página não encontrada')
  return (
    <section className="section container-x flex min-h-[70vh] flex-col items-start justify-center pt-32">
      <p className="font-mono text-sm text-[var(--muted)]">Erro 404</p>
      <h1 className="font-display mt-3 text-5xl font-bold tracking-tight md:text-6xl">Página não encontrada</h1>
      <p className="mt-4 max-w-md text-[var(--muted)]">O endereço digitado não existe neste portfólio.</p>
      <Button to="/" className="mt-8">Voltar ao início</Button>
    </section>
  )
}
