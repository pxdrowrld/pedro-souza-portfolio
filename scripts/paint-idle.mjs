// Para em cada seção sem rolar e conta as repinturas durante 2 s.
// Repintura com a página parada = algo animando sem camada própria (caro sem placa de vídeo).
// Uso: node scripts/paint-idle.mjs   (FX_MODE=full|lite)
import { chromium } from 'playwright-core'

const CHROME = process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe'
const url = process.env.URL || 'http://localhost:4173/'
const browser = await chromium.launch({ executablePath: CHROME, headless: true, args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--disable-gpu-rasterization'] })
const context = await browser.newContext({ viewport: { width: 1366, height: 768 } })
await context.addInitScript((mode) => {
  try { sessionStorage.setItem('intro-visto', '1'); localStorage.setItem('fx-mode', mode) } catch { /* sem storage */ }
}, process.env.FX_MODE || 'full')
const page = await context.newPage()
const cdp = await context.newCDPSession(page)
await page.goto(url, { waitUntil: 'load' })
await page.waitForTimeout(2500)
await page.evaluate(async () => {
  const total = document.documentElement.scrollHeight - innerHeight
  for (let i = 0; i <= 30; i++) { scrollTo(0, (total * i) / 30); await new Promise((r) => setTimeout(r, 80)) }
})
await cdp.send('DOM.getDocument', { depth: -1 })

const stops = await page.evaluate(() => {
  const ids = ['inicio', 'sobre', 'habilidades', 'projetos', 'contato']
  const out = ids.map((id) => ({ id, y: document.getElementById(id).getBoundingClientRect().top + scrollY }))
  const expand = [...document.querySelectorAll('p')].find((p) => p.textContent === 'Tudo roda aqui.')
  if (expand) {
    const track = expand.closest('.sticky').parentElement
    out.splice(3, 0, { id: 'tudo-roda-aqui', y: track.getBoundingClientRect().top + scrollY + innerHeight * 1.4 })
  }
  out.splice(2, 0, { id: 'formacao', y: [...document.querySelectorAll('h3')].find((h) => h.textContent.includes('Forma')).getBoundingClientRect().top + scrollY - 100 })
  return out
})

for (const stop of stops) {
  await page.evaluate((y) => scrollTo(0, y), stop.y)
  await page.waitForTimeout(1500)
  const events = []
  cdp.on('Tracing.dataCollected', (e) => events.push(...e.value))
  const done = new Promise((r) => cdp.once('Tracing.tracingComplete', r))
  await cdp.send('Tracing.start', { categories: 'devtools.timeline,disabled-by-default-devtools.timeline', transferMode: 'ReportEvents' })
  await page.waitForTimeout(2000)
  await cdp.send('Tracing.end')
  await done
  cdp.removeAllListeners('Tracing.dataCollected')
  const byNode = new Map()
  for (const e of events) {
    if (e.name !== 'Paint' || e.ph !== 'X') continue
    const id = e.args?.data?.nodeId
    const c = e.args?.data?.clip
    const key = id || 0
    const cur = byNode.get(key) || { ms: 0, n: 0, clip: c }
    cur.ms += (e.dur || 0) / 1000
    cur.n++
    byNode.set(key, cur)
  }
  const rows = []
  for (const [backendNodeId, v] of [...byNode.entries()].sort((a, b) => b[1].n - a[1].n).slice(0, 5)) {
    let label = String(backendNodeId)
    try {
      const { node } = await cdp.send('DOM.describeNode', { backendNodeId })
      const a = node.attributes || []
      label = `${node.nodeName}.${String(a[a.indexOf('class') + 1] || '').slice(0, 60)}`
    } catch { /* removido */ }
    const clip = v.clip ? ` clip y=${Math.round(v.clip[1])}..${Math.round(v.clip[5])} x=${Math.round(v.clip[0])}..${Math.round(v.clip[2])}` : ''
    rows.push(`   ${v.n}x ${Math.round(v.ms)}ms ${label}${clip}`)
  }
  console.log(`[${stop.id}] repinturas parada:\n${rows.join('\n') || '   nenhuma'}`)
}
await browser.close()
