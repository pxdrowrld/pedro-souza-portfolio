import AboutSection from '../components/sections/About'
import Skills from '../components/sections/Skills'
import Certifications from '../components/sections/Certifications'
import { usePageTitle } from '../hooks'

/** Sobre: texto pessoal, formação, habilidades e certificações */
export default function About() {
  usePageTitle('Sobre')
  return (
    <div className="pt-16">
      <AboutSection />
      <Skills />
      <Certifications />
    </div>
  )
}
