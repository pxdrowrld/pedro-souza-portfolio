// Grava um trace do Chrome durante a rolagem no pior caso e soma o tempo por tipo
// de trabalho (script, estilo, layout, pintura, composição) na thread principal.
// Uso: node scripts/trace.mjs [perfil]   (FX_MODE=full|lite)
import { chromium } from 'playwright-core'

const CHROME = process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe'
const url = process.env.URL || 'http://localhost:4173/'
const profile = process.argv[2] || 'pc-fraco'
const mobile = profile === 'celular-fraco'

const browser = await chromium.launch({
  executablePath: CHROME,
  headless: true,
  args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--disable-gpu-rasterization', '--disable-zero-copy'],
})
const context = await browser.newContext(mobile
  ? { viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true }
  : { viewport: { width: 1366, height: 768 }, deviceScaleFactor: 1 })
await context.addInitScript((mode) => {
  try { sessionStorage.setItem('intro-visto', '1'); localStorage.setItem('fx-mode', mode) } catch { /* sem storage */ }
}, process.env.FX_MODE || 'full')
const page = await context.newPage()
const cdp = await context.newCDPSession(page)
await cdp.send('Emulation.setCPUThrottlingRate', { rate: mobile ? 6 : 4 })
await page.goto(url, { waitUntil: 'load' })
await page.waitForTimeout(2500)
// primeira passada monta tudo; a segunda (gravada) mede o custo contínuo
await page.evaluate(async () => {
  const total = document.documentElement.scrollHeight - innerHeight
  for (let i = 0; i <= 40; i++) { scrollTo(0, (total * i) / 40); await new Promise((r) => setTimeout(r, 60)) }
  scrollTo(0, 0)
})
await page.waitForTimeout(1000)

const events = []
cdp.on('Tracing.dataCollected', (e) => events.push(...e.value))
const done = new Promise((r) => cdp.once('Tracing.tracingComplete', r))
await cdp.send('Tracing.start', { categories: 'devtools.timeline,disabled-by-default-devtools.timeline,blink,cc,gpu,viz', transferMode: 'ReportEvents' })
await page.evaluate(async () => {
  const total = document.documentElement.scrollHeight - innerHeight
  for (let i = 0; i <= 80; i++) { scrollTo(0, (total * i) / 80); await new Promise((r) => setTimeout(r, 100)) }
})
await cdp.send('Tracing.end')
await done

// descobre a thread principal do renderer
const threadNames = new Map()
for (const e of events) if (e.ph === 'M' && e.name === 'thread_name') threadNames.set(`${e.pid}:${e.tid}`, e.args.name)
const sum = new Map()
const byThread = new Map()
for (const e of events) {
  if (e.ph !== 'X' || !e.dur) continue
  const tname = threadNames.get(`${e.pid}:${e.tid}`) || '?'
  const key = `${tname} | ${e.name}`
  sum.set(key, (sum.get(key) || 0) + e.dur / 1000)
  byThread.set(tname, (byThread.get(tname) || 0) + e.dur / 1000)
}
const top = [...sum.entries()].filter(([k]) => /CrRendererMain|Compositor|CrGpuMain|VizCompositor|Raster/i.test(k))
  .sort((a, b) => b[1] - a[1]).slice(0, 22).map(([k, v]) => `${Math.round(v)} ms  ${k}`)
console.log(`perfil=${profile} modo=${process.env.FX_MODE || 'full'} (rolagem de 8 s)`)
console.log(top.join('\n'))

// Quem é repintado: soma os eventos Paint por nó do DOM e descreve cada nó
const paintByNode = new Map()
for (const e of events) {
  if (e.name !== 'Paint' || e.ph !== 'X') continue
  const id = e.args?.data?.nodeId
  if (!id) continue
  const cur = paintByNode.get(id) || { ms: 0, n: 0 }
  cur.ms += (e.dur || 0) / 1000
  cur.n += 1
  paintByNode.set(id, cur)
}
await cdp.send('DOM.getDocument', { depth: -1 })
const ranked = [...paintByNode.entries()].sort((a, b) => b[1].ms - a[1].ms).slice(0, 15)
console.log('\n-- repinturas por elemento --')
for (const [backendNodeId, v] of ranked) {
  let label = String(backendNodeId)
  try {
    const { node } = await cdp.send('DOM.describeNode', { backendNodeId })
    const attrs = node.attributes || []
    const cls = attrs[attrs.indexOf('class') + 1] || ''
    const id = attrs.includes('id') ? '#' + attrs[attrs.indexOf('id') + 1] : ''
    label = `${node.nodeName}${id} .${String(cls).slice(0, 70)}`
  } catch { /* nó já removido */ }
  console.log(`${Math.round(v.ms)} ms  ${v.n}x  ${label}`)
}
await browser.close()
