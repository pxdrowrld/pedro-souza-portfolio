import { FiArrowUpRight } from 'react-icons/fi'
import AnimatedContent from '../reactbits/AnimatedContent/AnimatedContent'
import Button from '../ui/Button'
import Card from '../ui/Card'
import SectionTitle from '../ui/SectionTitle'

const pages = [
  { to: '/sobre', index: '01', title: 'Sobre', text: 'Quem eu sou, formação, idiomas, tecnologias e certificações.' },
  { to: '/projetos', index: '02', title: 'Projetos', text: 'IA local, automação e os repositórios públicos no GitHub.' },
  { to: '/contato', index: '03', title: 'Contato', text: 'E-mail e redes para conversar sobre estágio ou projetos.' },
]

/** Atalhos da página inicial para as outras páginas do portfólio */
export default function Explore() {
  return (
    <section className="section">
      <div className="container-x">
        <SectionTitle eyebrow="Navegue">Conheça o portfólio</SectionTitle>
        <AnimatedContent once={false} distance={30} stagger={0.1} duration={0.8} className="grid gap-4 md:grid-cols-3">
          {pages.map((p) => (
            <Card key={p.to} as="article" interactive className="flex flex-col">
              <span className="font-mono text-xs text-[var(--muted)]">{p.index}</span>
              <h3 className="font-display mt-6 text-2xl font-semibold tracking-tight text-[var(--fg)]">{p.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-[var(--muted)]">{p.text}</p>
              <Button to={p.to} size="sm" className="mt-6 self-start" aria-label={`Ir para ${p.title}`}>
                Abrir <FiArrowUpRight aria-hidden="true" />
              </Button>
            </Card>
          ))}
        </AnimatedContent>
      </div>
    </section>
  )
}
