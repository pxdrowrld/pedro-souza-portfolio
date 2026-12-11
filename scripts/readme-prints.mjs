// Sem rosto: nenhum print mostra a foto do autor (card Sobre fica de fora).
// Gera os prints do README (desktop e celular, tema escuro e claro) a partir do site publicado.
// Uso: node scripts/readme-prints.mjs [url-base]
import { chromium } from 'playwright-core'

const base = process.argv[2] ?? 'https://pedro-souza-portfolio.vercel.app'
const shots = [
  { file: 'desktop-inicio-escuro', w: 1440, h: 900, route: '/', theme: 'dark' },
  { file: 'desktop-certificacoes-escuro', w: 1440, h: 900, route: '/', theme: 'dark', scrollTo: '#certificacoes' },
  { file: 'desktop-projetos-github-escuro', w: 1440, h: 900, route: '/projetos', theme: 'dark', scrollTo: '[aria-labelledby="repos-title"]' },
  { file: 'desktop-inicio-claro', w: 1440, h: 900, route: '/', theme: 'light' },
  { file: 'mobile-inicio-escuro', w: 390, h: 844, route: '/', theme: 'dark' },
  { file: 'mobile-menu-claro', w: 390, h: 844, route: '/', theme: 'light', openMenu: true },
  { file: 'mobile-projetos-escuro', w: 390, h: 844, route: '/projetos', theme: 'dark', scrollTo: '[aria-labelledby="repos-title"]' },
]
const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--use-gl=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist'] })
for (const s of shots) {
  const mobile = s.w < 768
  const ctx = await browser.newContext({ viewport: { width: s.w, height: s.h }, deviceScaleFactor: mobile ? 2 : 1, isMobile: mobile, hasTouch: mobile })
  await ctx.addInitScript((t) => { sessionStorage.setItem('intro-visto', '1'); localStorage.setItem('tema', t) }, s.theme)
  const page = await ctx.newPage()
  await page.goto(base + s.route, { waitUntil: 'networkidle' })
  await page.waitForTimeout(3000)
  if (s.scrollTo) {
    await page.evaluate((sel) => { const el = document.querySelector(sel); if (el) scrollTo(0, el.getBoundingClientRect().top + scrollY - 40) }, s.scrollTo)
    await page.waitForTimeout(3000)
  }
  if (s.openMenu) { await page.tap('button[aria-controls="menu-mobile"]'); await page.waitForTimeout(500) }
  await page.screenshot({ path: `docs/prints/${s.file}.jpg`, type: 'jpeg', quality: 82 })
  await ctx.close()
}
await browser.close()
