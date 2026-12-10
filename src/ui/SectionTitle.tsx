import ScrollFloat from '../components/reactbits/ScrollFloat/ScrollFloat'

export default function SectionTitle({ children, eyebrow, center = false }: { children: string; eyebrow: string; center?: boolean }) {
  return (
    <header className={`mb-12 md:mb-16 ${center ? 'text-center' : ''}`}>
      <p className="mb-3 font-mono text-xs tracking-[0.3em] text-white/45 uppercase">{eyebrow}</p>
      <div>
        <ScrollFloat
          effect="float"
          textClassName="lit font-display text-[clamp(2.6rem,7vw,5rem)] font-bold leading-none tracking-[-0.04em]"
          containerClassName={center ? 'flex justify-center' : ''}
          scrollStart="top bottom-=10%"
          scrollEnd="bottom center"
          stagger={0.03}
        >
          {children}
        </ScrollFloat>
      </div>
    </header>
  )
}
