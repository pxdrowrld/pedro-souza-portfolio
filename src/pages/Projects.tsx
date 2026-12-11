import ScrollExpand from '../components/reactbits/ScrollExpand/ScrollExpand'
import LocalProof from '../components/ui/LocalProof'
import ProjectsSection from '../components/sections/Projects'
import GithubRepos from '../components/sections/GithubRepos'
import { usePageTitle, useReducedMotion } from '../hooks'

/** Projetos: os projetos em destaque, a prova de IA local e os repositórios do GitHub */
export default function Projects() {
  usePageTitle('Projetos')
  const reduced = useReducedMotion()
  return (
    <div className="pt-16">
      <ProjectsSection />

      {/* A janela se abre e mostra como tudo é feito: IA local, sem nuvem, com números reais */}
      <div className="dark-island">
      <ScrollExpand
        useWindowScroll
        enabled={!reduced}
        src={`${import.meta.env.BASE_URL}art/room.webp`}
        alt=""
        title="Sem nuvem"
        scrollHint="role"
        overlayScrim={0.35}
        className="!h-auto"
      >
        <LocalProof />
      </ScrollExpand>
      </div>

      <GithubRepos />
    </div>
  )
}
