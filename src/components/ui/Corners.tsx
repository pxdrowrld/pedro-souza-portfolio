/** Cantos em "L" decorativos, inspirados no site de referência */
export default function Corners() {
  const base = 'pointer-events-none absolute h-4 w-4 border-white/70'
  return (
    <>
      <span className={`${base} -top-px -left-px border-t-2 border-l-2`} />
      <span className={`${base} -top-px -right-px border-t-2 border-r-2`} />
      <span className={`${base} -bottom-px -left-px border-b-2 border-l-2`} />
      <span className={`${base} -right-px -bottom-px border-r-2 border-b-2`} />
    </>
  )
}
