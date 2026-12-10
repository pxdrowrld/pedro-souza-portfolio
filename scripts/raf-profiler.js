// Injetar antes da página carregar (initScript). Soma o tempo gasto por
// cada loop de requestAnimationFrame, agrupado pelo arquivo (chunk) que o registrou.
// Depois leia window.__rafCost para ver quem pesa mais.
(() => {
  const cost = {}
  window.__rafCost = cost
  const orig = window.requestAnimationFrame.bind(window)
  const origin = () => {
    const stack = new Error().stack || ''
    const lines = stack.split('\n').slice(2)
    for (const l of lines) {
      const m = l.match(/assets\/([A-Za-z0-9_-]+?)-[A-Za-z0-9_-]{8}\.js/)
      if (m) return m[1]
    }
    return 'outro'
  }
  window.requestAnimationFrame = (cb) => {
    const key = origin()
    return orig((t) => {
      const s = performance.now()
      try { cb(t) } finally {
        const d = performance.now() - s
        const e = cost[key] || (cost[key] = { ms: 0, calls: 0 })
        e.ms += d
        e.calls++
      }
    })
  }
})()
