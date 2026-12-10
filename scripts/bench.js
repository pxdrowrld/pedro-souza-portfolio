// Mede a fluidez da página numa rolagem automática de cima a baixo.
// Uso (DevTools/console ou MCP): cole a função e chame. Retorna FPS médio,
// pior trecho, tempo total de tarefas longas (>50 ms) e quantos canvas existem.
async () => {
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
  await sleep(2500)
  let longTotal = 0
  let longCount = 0
  const po = new PerformanceObserver((l) => {
    for (const e of l.getEntries()) { longTotal += e.duration; longCount++ }
  })
  po.observe({ type: 'longtask', buffered: false })

  const frames = []
  let last = performance.now()
  let run = true
  const loop = (t) => { frames.push(t - last); last = t; if (run) requestAnimationFrame(loop) }
  requestAnimationFrame(loop)

  const total = document.documentElement.scrollHeight - innerHeight
  const steps = 120
  for (let i = 0; i <= steps; i++) {
    window.scrollTo(0, (total * i) / steps)
    await sleep(100)
  }
  run = false
  po.disconnect()
  const ms = frames.slice(1)
  const avg = ms.reduce((a, b) => a + b, 0) / ms.length
  const sorted = [...ms].sort((a, b) => b - a)
  const p95 = sorted[Math.floor(sorted.length * 0.05)]
  return {
    fpsMedio: Math.round(1000 / avg),
    quadroP95ms: Math.round(p95),
    quadrosAcimaDe50ms: ms.filter((m) => m > 50).length,
    tarefasLongas: longCount,
    tempoTarefasLongasMs: Math.round(longTotal),
    canvas: document.querySelectorAll('canvas').length,
    heapMB: performance.memory ? Math.round(performance.memory.usedJSHeapSize / 1048576) : null,
  }
}
