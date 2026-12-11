// Descobre quais funções forçam recálculo de estilo/layout durante a rolagem
// (pilha de JS que disparou cada Layout/UpdateLayoutTree), com nomes reais via source map.
// Pré-requisito: build com --sourcemap em dist-prof servido em URL (padrão http://127.0.0.1:4175/).
import { chromium } from 'playwright-core'
import { readFileSync, existsSync } from 'node:fs'
import { SourceMapConsumer } from 'source-map-js'

const CHROME = process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe'
const url = process.env.URL || 'http://127.0.0.1:4175/'
const browser = await chromium.launch({ executablePath: CHROME, headless: true, args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--disable-gpu-rasterization'] })
const context = await browser.newContext({ viewport: { width: 1366, height: 768 } })
await context.addInitScript((mode) => {
  try { sessionStorage.setItem('intro-visto', '1'); localStorage.setItem('fx-mode', mode) } catch { /* sem storage */ }
}, process.env.FX_MODE || 'full')
const page = await context.newPage()
const cdp = await context.newCDPSession(page)
await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 })
await page.goto(url, { waitUntil: 'load' })
await page.waitForTimeout(2500)
await page.evaluate(async () => {
  const total = document.documentElement.scrollHeight - innerHeight
  for (let i = 0; i <= 30; i++) { scrollTo(0, (total * i) / 30); await new Promise((r) => setTimeout(r, 80)) }
  scrollTo(0, 0)
})
await page.waitForTimeout(800)
const events = []
cdp.on('Tracing.dataCollected', (e) => events.push(...e.value))
const done = new Promise((r) => cdp.once('Tracing.tracingComplete', r))
await cdp.send('Tracing.start', { categories: 'devtools.timeline,disabled-by-default-devtools.timeline.stack,disabled-by-default-devtools.timeline', transferMode: 'ReportEvents' })
await page.evaluate(async () => {
  const total = document.documentElement.scrollHeight - innerHeight
  for (let i = 0; i <= 80; i++) { scrollTo(0, (total * i) / 80); await new Promise((r) => setTimeout(r, 100)) }
})
await cdp.send('Tracing.end')
await done
await browser.close()

const maps = new Map()
const consumer = (u) => {
  if (maps.has(u)) return maps.get(u)
  const file = u.replace(/^https?:\/\/[^/]+\//, 'dist-prof/').split('?')[0] + '.map'
  const c = existsSync(file) ? new SourceMapConsumer(JSON.parse(readFileSync(file, 'utf8'))) : null
  maps.set(u, c)
  return c
}
const where = (f) => {
  if (!f?.url?.includes('/assets/')) return f?.functionName || '(nativo/sem pilha)'
  const pos = consumer(f.url)?.originalPositionFor({ line: f.lineNumber + 1, column: f.columnNumber })
  return pos?.source ? `${pos.name || f.functionName || '(anon)'}  ${pos.source.replace(/^.*?(src|node_modules)\//, '$1/')}:${pos.line}` : f.functionName
}
const agg = new Map()
let forced = 0
let unforced = 0
for (const e of events) {
  if (e.ph !== 'X' || !['Layout', 'UpdateLayoutTree'].includes(e.name)) continue
  const ms = (e.dur || 0) / 1000
  const stack = e.args?.beginData?.stackTrace || e.args?.data?.stackTrace
  if (!stack?.length) { unforced += ms; continue }
  forced += ms
  const key = `${e.name}: ${where(stack[0])}  <=  ${where(stack.find((f, i) => i > 0 && f.url?.includes('/assets/')) || stack[1])}`
  agg.set(key, (agg.get(key) || 0) + ms)
}
console.log(`forçado por JS: ${Math.round(forced)} ms | no ciclo normal do quadro: ${Math.round(unforced)} ms`)
for (const [k, v] of [...agg.entries()].sort((a, b) => b[1] - a[1]).slice(0, 20)) console.log(`${Math.round(v).toString().padStart(6)} ms  ${k}`)
