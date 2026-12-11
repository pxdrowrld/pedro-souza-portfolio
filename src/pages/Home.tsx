import { useOutletContext } from 'react-router'
import CurvedLoop from '../components/reactbits/CurvedLoop/CurvedLoop'
import ScrollVelocity from '../components/reactbits/ScrollVelocity/ScrollVelocity'
import Hero from '../components/sections/Hero'
import Explore from '../components/sections/Explore'
import WhenVisible from '../components/ui/WhenVisible'
import type { LayoutContext } from '../components/layout/Layout'
import { profile } from '../data/profile'
import { useIsTouch, usePageTitle, useReducedMotion, useThemeColors } from '../hooks'

const tagline = profile.keywords.join(' ✦ ')

/** Página inicial: apresentação e faixas animadas */
export default function Home() {
  usePageTitle()
  const { introDone } = useOutletContext<LayoutContext>()
  const reduced = useReducedMotion()
  const touch = useIsTouch()
  const colors = useThemeColors()

  return (
    <>
      <Hero ready={introDone} />

      <div aria-hidden="true" className="fx-layer marquee-text -mt-10">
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

      <div className="marquee-text py-6 opacity-80" aria-hidden="true">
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

      <Explore />
    </>
  )
}
