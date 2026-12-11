import ContactSection from '../components/sections/Contact'
import { usePageTitle } from '../hooks'

/** Contato: e-mail e redes */
export default function Contact() {
  usePageTitle('Contato')
  return (
    <div className="pt-16">
      <ContactSection />
    </div>
  )
}
