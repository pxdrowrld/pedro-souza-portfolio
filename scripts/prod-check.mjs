// Testes em produção: responsividade (sem rolagem lateral), menu, navegação, API e temas.
// Uso: node scripts/prod-check.mjs [url-base]
import { chromium } from 'playwright-core'

const base = process.argv[2] ?? 'https://pedro-souza-portfolio.vercel.app'
const widths = [320, 375, 768, 1024, 1440]
const routes = ['/', '/sobre', '/projetos', '/contato']
const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true })
const results = []
let failures = 0
const check = (name, ok, detail = '') => { results.push(`${ok ? 'OK  ' : 'FALHA'} ${name}${detail ? ' — ' + detail : ''}`); if (!ok) failures++ }

for (const theme of ['dark', 'light']) {
  for (const w of widths) {
    const mobile = w < 768
    const ctx = await browser.newContext({ viewport: { width: w, height: 800 }, isMobile: mobile, hasTouch: mobile })
    await ctx.addInitScript((t) => { sessionStorage.setItem('intro-visto', '1'); localStorage.setItem('tema', t) }, theme)
    const page = await ctx.newPage()
    const errors = []
    page.on('pageerror', (e) => errors.push(e.message))
    for (const r of routes) {
      const res = await page.goto(base + r, { waitUntil: 'networkidle' })
      await page.waitForTimeout(800)
      const m = await page.evaluate(() => ({
        sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth,
        theme: document.documentElement.dataset.theme,
        desktopNav: getComputedStyle(document.querySelector('header nav')).display !== 'none',
        burger: !!document.querySelector('button[aria-controls="menu-mobile"]') && getComputedStyle(document.querySelector('button[aria-controls="menu-mobile"]')).display !== 'none',
      }))
      check(`[${theme} ${w}px] ${r} status ${res.status()}`, res.status() === 200)
      check(`[${theme} ${w}px] ${r} sem rolagem lateral`, m.sw <= m.cw, `scrollWidth ${m.sw} / largura ${m.cw}`)
      check(`[${theme} ${w}px] ${r} tema aplicado`, m.theme === theme)
      check(`[${theme} ${w}px] ${r} menu certo para a largura`, w >= 768 ? m.desktopNav && !m.burger : m.burger && !m.desktopNav)
    }
    check(`[${theme} ${w}px] sem erros de JavaScript`, errors.length === 0, errors.join(' | '))
    await ctx.close()
  }
}

// Navegação pelo menu (desktop e celular) + API
{
  const ctx = await browser.newContext({ viewport: { width: 1366, height: 800 } })
  await ctx.addInitScript(() => sessionStorage.setItem('intro-visto', '1'))
  const page = await ctx.newPage()
  await page.goto(base + '/', { waitUntil: 'networkidle' })
  for (const [label, path] of [['Sobre', '/sobre'], ['Projetos', '/projetos'], ['Contato', '/contato'], ['Início', '/']]) {
    await page.click(`header nav >> text=${label}`)
    await page.waitForURL(base + path)
    // a página nova é carregada sob demanda (lazy): espera ela entrar antes de conferir o item ativo
    await page.waitForFunction((l) => document.querySelector('header nav a[aria-current="page"]')?.textContent === l, label, { timeout: 10000 }).catch(() => {})
    const active = await page.textContent('header nav a[aria-current="page"]')
    check(`menu desktop: ${label} → ${path}`, page.url() === base + path && active === label, `url ${page.url()}, ativo ${active}`)
  }
  await page.goto(base + '/projetos', { waitUntil: 'networkidle' })
  await page.locator('[aria-labelledby="repos-title"]').scrollIntoViewIfNeeded()
  // A API sem chave aceita 60 consultas/hora por IP: se o limite acabou, o certo é aparecer o aviso
  await page.waitForSelector('[aria-labelledby="repos-title"] li h3, [role="alert"]', { timeout: 15000 })
  const n = await page.locator('[aria-labelledby="repos-title"] li h3').count()
  const limitMsg = n === 0 ? (await page.textContent('[role="alert"]'))?.trim() : ''
  check('API do GitHub: repositórios carregados (ou aviso de limite)', n > 0 || /Limite/.test(limitMsg ?? ''), n > 0 ? `${n} repositórios` : limitMsg)
  const rateLimited = n === 0
  // falha simulada da API
  // limpa o cache da sessão para a próxima carga ir mesmo à rede (que estará bloqueada)
  await page.evaluate(() => Object.keys(sessionStorage).filter((k) => k.startsWith('github-repos')).forEach((k) => sessionStorage.removeItem(k)))
  await page.route('https://api.github.com/**', (route) => route.abort())
  await page.goto(base + '/projetos', { waitUntil: 'domcontentloaded' })
  await page.locator('[aria-labelledby="repos-title"]').scrollIntoViewIfNeeded()
  const alert = await page.waitForSelector('[role="alert"]', { timeout: 15000 }).then((e) => e.textContent())
  check('API do GitHub: mensagem de erro quando a API falha', !!alert, alert?.trim())
  await page.unroute('https://api.github.com/**')
  if (!rateLimited) {
    await page.click('[role="alert"] button')
    await page.waitForSelector('[aria-labelledby="repos-title"] li h3', { timeout: 10000 })
    check('API do GitHub: "Tentar de novo" recupera', true)
  }
  // botão de tema persiste
  await page.click('button[aria-label^="Mudar para o tema"]')
  const t1 = await page.evaluate(() => [document.documentElement.dataset.theme, localStorage.getItem('tema')])
  await page.reload({ waitUntil: 'networkidle' })
  const t2 = await page.evaluate(() => document.documentElement.dataset.theme)
  check('tema: botão troca e salva no localStorage', t1[0] === t1[1] && t2 === t1[0], `após clique ${t1[0]}, após recarregar ${t2}`)
  await ctx.close()
}
{
  const ctx = await browser.newContext({ viewport: { width: 375, height: 800 }, isMobile: true, hasTouch: true })
  await ctx.addInitScript(() => sessionStorage.setItem('intro-visto', '1'))
  const page = await ctx.newPage()
  await page.goto(base + '/', { waitUntil: 'networkidle' })
  await page.tap('button[aria-controls="menu-mobile"]')
  await page.tap('#menu-mobile >> text=Contato')
  await page.waitForURL(base + '/contato')
  await page.waitForSelector('#menu-mobile', { state: 'detached', timeout: 10000 }).catch(() => {})
  const panel = await page.locator('#menu-mobile').count()
  check('menu celular: abre, navega e fecha', panel === 0, `painel aberto: ${panel}`)
  await ctx.close()
}
await browser.close()
console.log(results.join('\n'))
console.log(`\n${results.length - failures}/${results.length} verificações passaram`)
process.exit(failures ? 1 : 0)
