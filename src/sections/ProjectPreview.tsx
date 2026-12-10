import type { ProjectPreview as Kind } from '../data/projects'

/**
 * Pré-visualizações ilustrativas feitas em JSX/CSS (sem prints reais),
 * para mostrar a ideia de cada produto sem expor o sistema em desenvolvimento.
 */
export default function ProjectPreview({ kind, glow }: { kind: Kind; glow: string }) {
  return (
    <div
      className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/10 bg-[#0b0c10]"
      style={{ backgroundImage: `radial-gradient(120% 90% at 85% 0%, ${glow}55, transparent 60%)` }}
      aria-hidden="true"
    >
      <div className="flex h-7 items-center gap-1.5 border-b border-white/5 px-3">
        <span className="h-2 w-2 rounded-full bg-white/20" />
        <span className="h-2 w-2 rounded-full bg-white/20" />
        <span className="h-2 w-2 rounded-full bg-white/20" />
      </div>
      <div className="absolute inset-x-0 top-7 bottom-0 p-4">
        {kind === 'workspace' && <Workspace />}
        {kind === 'clips' && <Clips glow={glow} />}
        {kind === 'clinic' && <Clinic />}
        {kind === 'narrator' && <Narrator />}
      </div>
    </div>
  )
}

const bar = 'rounded bg-white/10'

function Workspace() {
  return (
    <div className="flex h-full gap-3">
      <div className="hidden w-1/4 flex-col gap-2 sm:flex">
        {[70, 55, 80, 45, 62].map((w, i) => (
          <div key={i} className={`h-2.5 ${bar} ${i === 1 ? '!bg-violet-400/40' : ''}`} style={{ width: `${w}%` }} />
        ))}
        <div className="mt-auto h-8 rounded-lg border border-white/10" />
      </div>
      <div className="flex flex-1 flex-col gap-3">
        <div className="ml-auto w-2/3 rounded-xl rounded-br-sm bg-violet-500/25 p-2.5">
          <div className={`h-2 w-full ${bar}`} /><div className={`mt-1.5 h-2 w-2/3 ${bar}`} />
        </div>
        <div className="w-3/4 rounded-xl rounded-bl-sm border border-white/10 bg-white/[0.03] p-2.5">
          {[100, 90, 95, 60].map((w, i) => <div key={i} className={`mt-1.5 h-2 first:mt-0 ${bar}`} style={{ width: `${w}%` }} />)}
          <div className="mt-2.5 flex gap-1.5">
            {['PDF', 'DOCX', 'Local'].map((t) => <span key={t} className="rounded-full border border-white/10 px-2 py-0.5 text-[9px] text-white/50">{t}</span>)}
          </div>
        </div>
        <div className="mt-auto flex h-9 items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3">
          <div className={`h-2 flex-1 ${bar}`} /><span className="h-5 w-5 rounded-md bg-violet-400/60" />
        </div>
      </div>
    </div>
  )
}

function Clips({ glow }: { glow: string }) {
  return (
    <div className="flex h-full flex-col gap-3">
      <div className="flex flex-1 justify-center gap-3">
        {[0, 1, 2].map((i) => (
          <div key={i} className="relative aspect-[9/16] h-full overflow-hidden rounded-lg border border-white/10" style={{ background: `linear-gradient(160deg, ${glow}66, #111 70%)` }}>
            <div className="absolute inset-x-2 bottom-3 space-y-1">
              <div className="mx-auto h-1.5 w-4/5 rounded bg-white/80" /><div className="mx-auto h-1.5 w-3/5 rounded bg-yellow-300/80" />
            </div>
            <span className="absolute top-1.5 right-1.5 rounded bg-black/50 px-1 text-[8px] text-white/80">{['0:42', '0:28', '0:55'][i]}</span>
          </div>
        ))}
      </div>
      <div className="flex h-8 items-end gap-[3px] rounded-md border border-white/10 px-2 pb-1.5">
        {Array.from({ length: 48 }, (_, i) => (
          <span key={i} className="flex-1 rounded-sm" style={{ height: `${20 + Math.abs(Math.sin(i * 0.7)) * 70}%`, background: [12, 13, 14, 26, 27, 38, 39, 40].includes(i) ? '#fb923c' : 'rgba(255,255,255,.15)' }} />
        ))}
      </div>
    </div>
  )
}

function Clinic() {
  const busy = new Set([1, 4, 8, 9, 13, 15, 18, 22, 23, 27])
  return (
    <div className="flex h-full gap-3">
      <div className="grid flex-1 grid-cols-5 grid-rows-6 gap-1.5">
        {['Seg', 'Ter', 'Qua', 'Qui', 'Sex'].map((d) => <span key={d} className="text-center text-[9px] text-white/40">{d}</span>)}
        {Array.from({ length: 25 }, (_, i) => (
          <div key={i} className={`rounded-md border ${busy.has(i) ? 'border-teal-300/30 bg-teal-400/25' : 'border-white/5 bg-white/[0.02]'}`} />
        ))}
      </div>
      <div className="hidden w-1/3 flex-col gap-2 sm:flex">
        {['CPF', 'Área', 'Horário'].map((t) => (
          <div key={t} className="rounded-lg border border-white/10 bg-white/[0.03] p-2">
            <p className="text-[9px] text-white/40">{t}</p><div className={`mt-1 h-2 w-3/4 ${bar}`} />
          </div>
        ))}
        <div className="mt-auto rounded-lg bg-teal-400/30 py-1.5 text-center text-[9px] text-white/80">Agendar</div>
      </div>
    </div>
  )
}

function Narrator() {
  return (
    <div className="flex h-full flex-col gap-2.5">
      <div className="flex-1 space-y-2.5 overflow-hidden rounded-lg border border-white/10 bg-white/[0.03] p-3">
        <div>{[100, 92, 70].map((w, i) => <div key={i} className={`mt-1.5 h-2 first:mt-0 ${bar}`} style={{ width: `${w}%` }} />)}</div>
        <div className="border-l-2 border-fuchsia-300/60 pl-2">
          {[85, 55].map((w, i) => <div key={i} className="mt-1.5 h-2 rounded bg-fuchsia-200/25 first:mt-0" style={{ width: `${w}%` }} />)}
        </div>
        <div>{[96, 60].map((w, i) => <div key={i} className={`mt-1.5 h-2 first:mt-0 ${bar}`} style={{ width: `${w}%` }} />)}</div>
      </div>
      <div className="flex gap-1.5">
        {['Fala', 'Fazer', 'Narrador', 'Direcionador'].map((t, i) => (
          <span key={t} className={`rounded-full border px-2 py-0.5 text-[9px] ${i === 0 ? 'border-fuchsia-300/50 bg-fuchsia-400/20 text-white/80' : 'border-white/10 text-white/50'}`}>{t}</span>
        ))}
      </div>
      <div className="flex h-8 items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3">
        <div className={`h-2 flex-1 ${bar}`} /><span className="h-4 w-4 rounded-md bg-fuchsia-400/60" />
      </div>
    </div>
  )
}
