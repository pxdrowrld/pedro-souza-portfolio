import { lazy, Suspense, useEffect } from 'react'
import { useOutletContext, useParams } from 'react-router'
import CurvedLoop from '../components/reactbits/CurvedLoop/CurvedLoop'
import ScrollVelocity from '../components/reactbits/ScrollVelocity/ScrollVelocity'
import ScrollExpand from '../components/reactbits/ScrollExpand/ScrollExpand'
import Hero from '../components/sections/Hero'
import LocalProof from '../components/ui/LocalProof'
import WhenVisible from '../components/ui/WhenVisible'
import type { LayoutContext } from '../components/layout/Layout'
import { profile, sectionRoutes } from '../data/profile'
import { useIsTouch, usePageTitle, useReducedMotion, useThemeColors } from '../hooks'
import { scrollToSection } from '../lib/scroll'
import NotFound from './NotFound'

// Seções abaixo da dobra viram arquivos separados (a primeira tela abre mais leve)
const About = lazy(() => import('../components/sections/About'))
const Skills = lazy(() => import('../components/sections/Skills'))
const Certifications = lazy(() => import('../components/sections/Certifications'))
const Projects = lazy(() => import('../components/sections/Projects'))
const GithubRepos = lazy(() => import('../components/sections/GithubRepos'))
const Contact = lazy(() => import('../components/sections/Contact'))

const tagline = profile.keywords.join(' ✦ ')

/**
 * O portfólio é uma página única de rolagem. As rotas /sobre, /projetos e /contato
 * mostram esta mesma página e rolam até a seção correspondente.
 */
export default function Home() {
  const { secao } = useParams()
  const route = sectionRoutes.find((r) => r.slug === (secao ?? ''))
  usePageTitle(route?.title)
  const { introDone } = useOutletContext<LayoutContext>()
  const reduced = useReducedMotion()
  const touch = useIsTouch()
  const colors = useThemeColors()

  // Ao entrar por /sobre, /projetos ou /contato (link direto, menu ou voltar do navegador), rola até a seção
  useEffect(() => {
    if (!route) return
    // a seção pode ainda estar carregando (lazy): tenta até ela existir
    let tries = 0
    let t: number | undefined
    const go = () => {
      if (document.getElementById(route.sectionId)) scrollToSection(route.sectionId)
      else if (tries++ < 40) t = window.setTimeout(go, 100)
    }
    go()
    return () => window.clearTimeout(t)
  }, [route])

  if (!route) return <NotFound />

  return (
    <>
      <Hero ready={introDone} />

      <div aria-hidden="true" className="fx-layer -mt-10">
        <WhenVisible className="min-h-[160px]" keepMounted>
          <CurvedLoop
            marqueeText={`${tagline} ✦ `}
            speed={reduced ? 0 : 1.2}
            curveAmount={180}
            shape="arc"
            fontSize={72}
            fontWeight={700}
            interactive={!touch}
            edgeFade={0.12}
            separatorColor={colors.accent}
            className="font-display"
          />
        </WhenVisible>
      </div>

      <Suspense fallback={<div className="min-h-screen" />}>
        <About />
        <Skills />
        <Certifications />

        {/* A faixa anima a cada quadro: só monta perto da tela */}
        <div className="py-6 opacity-80" aria-hidden="true">
          <WhenVisible className="min-h-[calc(2*clamp(1.75rem,5vw,3.5rem)+2px)]" margin="150px">
            <ScrollVelocity
              texts={['Automation • AI Engineer • Local AI Focus •', 'React • TypeScript • Python • LLMs •']}
              velocity={reduced ? 0 : 40}
              fontSize="clamp(1.75rem, 5vw, 3.5rem)"
              fontWeight={700}
              outlineAlternate
              numCopies={3}
              fadeEdges
              className="font-display tracking-tight"
            />
          </WhenVisible>
        </div>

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

        <Projects />
        <GithubRepos />
        <Contact />
      </Suspense>
    </>
  )
}
