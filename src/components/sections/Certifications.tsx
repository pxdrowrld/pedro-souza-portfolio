import AnimatedContent from '../reactbits/AnimatedContent/AnimatedContent'
import SectionTitle from '../ui/SectionTitle'
import LightLayer from '../ui/LightLayer'
import { certificationCount, certificationGroups } from '../../data/certifications'

/** Certificações: lista enxuta agrupada por área (sem links, só registro) */
export default function Certifications() {
  return (
    <section id="certificacoes" className="section isolate">
      <LightLayer origin="top-right" intensity={1.2} opacity={0.6} />
      <div className="container-x">
        <SectionTitle eyebrow="03 — Certificações">Certificações</SectionTitle>

        <p className="-mt-6 mb-12 font-mono text-xs tracking-[0.2em] text-white/45 uppercase md:-mt-10">
          {certificationCount} certificados · via Coursera
        </p>

        <div className="grid gap-12 lg:gap-14">
          {certificationGroups.map((g, gi) => (
            <AnimatedContent key={g.area} once={false} distance={30} stagger={0.06} duration={0.7} className="grid gap-4 md:grid-cols-[minmax(0,220px)_minmax(0,1fr)] md:gap-10">
              <div className="flex items-baseline gap-3 md:block">
                <span className="font-mono text-[11px] tracking-[0.2em] text-[var(--accent)]/70">{String(gi + 1).padStart(2, '0')}</span>
                <h3 className="text-lg font-semibold text-white md:mt-2">{g.area}</h3>
              </div>

              <ul className="divide-y divide-white/[0.06]">
                {g.items.map((c) => (
                  <li key={c.title} className="group flex flex-col gap-1 py-4 first:pt-0 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                    <p className="text-[15px] text-white/85 transition-colors group-hover:text-white md:text-base">{c.title}</p>
                    <p className="shrink-0 text-sm text-white/45 sm:text-right">
                      {c.issuer}
                      {c.issued && <span className="ml-3 font-mono text-xs text-white/30">{c.issued}</span>}
                    </p>
                  </li>
                ))}
              </ul>
            </AnimatedContent>
          ))}
        </div>
      </div>
    </section>
  )
}
