// Tira prints de página inteira de todas as rotas, num tema e numa largura.
// Uso: node scripts/screenshots.mjs <light|dark> <pasta-de-saida> [largura] [altura] [url-base]
import { chromium } from 'playwright-core'

const [,, theme = 'dark', outDir = 'docs/prints', w = '1366', h = '800', base = 'http://localhost:4173'] = process.argv
const mobile = +w < 768
const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--use-gl=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist'] })
const ctx = await browser.newContext({ viewport: { width: +w, height: +h }, deviceScaleFactor: mobile ? 2 : 1, isMobile: mobile, hasTouch: mobile })
await ctx.addInitScript((t) => { try { sessionStorage.setItem('intro-visto', '1'); localStorage.setItem('tema', t) } catch { /* sem storage */ } }, theme)
const page = await ctx.newPage()
for (const route of ['/', '/sobre', '/projetos', '/contato']) {
  await page.goto(base + route, { waitUntil: 'networkidle' })
  await page.waitForTimeout(2500)
  // rola devagar para disparar as animações de entrada de cada seção
  const H = await page.evaluate(() => document.body.scrollHeight)
  for (let y = 0; y < H; y += 450) { await page.evaluate((y) => scrollTo(0, y), y); await page.waitForTimeout(300) }
  await page.evaluate(() => scrollTo(0, 0)); await page.waitForTimeout(1500)
  const name = route === '/' ? 'inicio' : route.slice(1)
  await page.screenshot({ path: `${outDir}/${name}-${theme}-${w}.png`, fullPage: true })
}
await browser.close()
