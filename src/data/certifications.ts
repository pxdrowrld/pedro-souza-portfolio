/**
 * EDITE AQUI: certificações, agrupadas por área.
 * Para adicionar outra, copie uma linha dentro do grupo certo e troque os textos.
 */
export type Certification = {
  title: string
  issuer: string
  /** Ex.: 'dez. 2026'. Vazio esconde a data */
  issued: string
}

export type CertificationGroup = { area: string; items: Certification[] }

export const certificationGroups: CertificationGroup[] = [
  {
    area: 'Desenvolvimento web',
    items: [
      { title: 'Introduction to HTML, CSS, & JavaScript', issuer: 'IBM', issued: 'dez. 2026' },
      { title: 'JavaScript Basics', issuer: 'University of California, Davis', issued: 'dez. 2026' },
      { title: 'Desenvolvimento para Web', issuer: 'TechX · Oxygeni Hub CEUMA', issued: '' },
    ],
  },
  {
    area: 'Dados & IA',
    items: [
      { title: 'Data Collection and Processing with Python', issuer: 'University of Michigan', issued: 'dez. 2026' },
      { title: 'Data Analytics Foundations: Turn Data into Insights', issuer: 'IBM', issued: 'dez. 2026' },
      { title: 'Computational Vision', issuer: 'University of Colorado Boulder', issued: 'dez. 2026' },
    ],
  },
  {
    area: 'Design',
    items: [
      { title: 'UX / UI: Fundamentos para o design de interface', issuer: 'Universidade de São Paulo', issued: 'dez. 2026' },
      { title: 'Design de Experiência e Prototipação', issuer: 'TechX · Oxygeni Hub CEUMA', issued: 'out. 2026' },
    ],
  },
]

export const certificationCount = certificationGroups.reduce((n, g) => n + g.items.length, 0)
