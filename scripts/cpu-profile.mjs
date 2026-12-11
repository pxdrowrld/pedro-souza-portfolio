// Perfil de CPU durante a rolagem no pior caso, com nomes reais das funções (via source map).
// Pré-requisito: `npx vite build --sourcemap --outDir dist-prof` e
// `npx vite preview --outDir dist-prof --port 4175`.
// Uso: node scripts/cpu-profile.mjs [pc-fraco|celular-fraco]  (FX_MODE=full|lite, GPU=hardware, CPU=6)
import { chromium } from 'playwright-core'
import { readFileSync, existsSync } from 'node:fs'
import { SourceMapConsumer } from 'source-map-js'

const CHROME = process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe'
const url = process.env.URL || 'http://localhost:4175/'
const mobile = process.argv[2] === 'celular-fraco'
const softwareGpu = process.env.GPU !== 'hardware'
const browser = await chromium.launch({ executablePath: CHROME, headless: true, args: softwareGpu ? ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--disable-gpu-rasterization'] : [] })
const context = await browser.newContext(mobile
  ? { viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true }
  : { viewport: { width: 1366, height: 768 } })
await context.addInitScript((mode) => {
  try { sessionStorage.setItem('intro-visto', '1'); localStorage.setItem('fx-mode', mode) } catch { /* sem storage */ }
}, process.env.FX_MODE || 'full')
const page = await context.newPage()
const cdp = await context.newCDPSession(page)
await cdp.send('Emulation.setCPUThrottlingRate', { rate: Number(process.env.CPU) || (mobile ? 6 : 4) })
await page.goto(url, { waitUntil: 'load' })
await page.waitForTimeout(2500)
await page.evaluate(async () => {
  const total = document.documentElement.scrollHeight - innerHeight
  for (let i = 0; i <= 30; i++) { scrollTo(0, (total * i) / 30); await new Promise((r) => setTimeout(r, 80)) }
  scrollTo(0, 0)
})
await page.waitForTimeout(800)
await cdp.send('Profiler.enable')
await cdp.send('Profiler.setSamplingInterval', { interval: 200 })
await cdp.send('Profiler.start')
await page.evaluate(async () => {
  const total = document.documentElement.scrollHeight - innerHeight
  for (let i = 0; i <= 80; i++) { scrollTo(0, (total * i) / 80); await new Promise((r) => setTimeout(r, 100)) }
})
const { profile } = await cdp.send('Profiler.stop')
await browser.close()

// tempo próprio por nó
const dt = new Map()
for (let i = 0; i < profile.samples.length; i++) dt.set(profile.samples[i], (dt.get(profile.samples[i]) || 0) + (profile.timeDeltas[i] || 0) / 1000)
const maps = new Map()
const consumer = (u) => {
  if (maps.has(u)) return maps.get(u)
  const file = u.replace(/^https?:\/\/[^/]+\//, 'dist-prof/').split('?')[0] + '.map'
  const c = existsSync(file) ? new SourceMapConsumer(JSON.parse(readFileSync(file, 'utf8'))) : null
  maps.set(u, c)
  return c
}
const agg = new Map()
for (const n of profile.nodes) {
  const ms = dt.get(n.id) || 0
  if (!ms) continue
  const cf = n.callFrame
  let key = cf.functionName || '(anon)'
  if (cf.url.includes('/assets/')) {
    const c = consumer(cf.url)
    const pos = c?.originalPositionFor({ line: cf.lineNumber + 1, column: cf.columnNumber })
    if (pos?.source) key = `${pos.name || cf.functionName || '(anon)'}  ${pos.source.replace(/^.*?(src|node_modules)\//, '$1/')}:${pos.line}`
  } else if (!cf.url) {
    key = `[${cf.functionName || 'nativo'}]`
  }
  agg.set(key, (agg.get(key) || 0) + ms)
}
const total = [...agg.values()].reduce((a, b) => a + b, 0)
console.log(`total amostrado ${Math.round(total)} ms`)
for (const [k, v] of [...agg.entries()].sort((a, b) => b[1] - a[1]).slice(0, 30)) console.log(`${Math.round(v).toString().padStart(6)} ms  ${k}`)

// atribui o tempo de cada amostra ao componente do projeto (src/) mais próximo na pilha
const parent = new Map()
for (const n of profile.nodes) for (const c of n.children || []) parent.set(c, n.id)
const byId = new Map(profile.nodes.map((n) => [n.id, n]))
const srcOf = (n) => {
  const cf = n.callFrame
  if (!cf.url.includes('/assets/')) return null
  const pos = consumer(cf.url)?.originalPositionFor({ line: cf.lineNumber + 1, column: cf.columnNumber })
  return pos?.source && /\bsrc\//.test(pos.source) ? pos.source.replace(/^.*?src\//, 'src/') : null
}
const owner = new Map()
for (const [id, ms] of dt) {
  let cur = byId.get(id)
  let found = null
  while (cur && !found) { found = srcOf(cur); cur = byId.get(parent.get(cur.id)) }
  const k = found || (byId.get(id)?.callFrame.url ? '(lib sem componente)' : '[nativo/ocioso]')
  owner.set(k, (owner.get(k) || 0) + ms)
}
console.log('\n-- por componente que originou (inclui bibliotecas chamadas por ele) --')
for (const [k, v] of [...owner.entries()].sort((a, b) => b[1] - a[1]).slice(0, 16)) console.log(`${Math.round(v).toString().padStart(6)} ms  ${k}`)

// agrupa por arquivo de origem
const byFile = new Map()
for (const [k, v] of agg) {
  const m = k.match(/\s{2}((?:src|node_modules)\/[^:]+)/)
  const f = m ? m[1].replace(/^node_modules\/([^/]+).*/, 'node_modules/$1') : k.startsWith('[') ? k : '(outros)'
  byFile.set(f, (byFile.get(f) || 0) + v)
}
console.log('\n-- por arquivo --')
for (const [k, v] of [...byFile.entries()].sort((a, b) => b[1] - a[1]).slice(0, 20)) console.log(`${Math.round(v).toString().padStart(6)} ms  ${k}`)
