// Teste de pior caso: Chrome sem placa de vídeo (WebGL no processador via SwiftShader)
// e CPU mais lenta, em perfis de PC fraco e celular fraco.
//
// Uso:  node scripts/stress.mjs [url] [perfil...]
//   url     padrão http://localhost:4173/
//   perfil  pc-fraco | celular-fraco (sem placa de vídeo) | pc-antigo | celular-basico | pc-medio
// Variáveis: FX_MODE=full|lite (padrão full), RUNS=2, PROFILE=1 (custo por chunk),
//            HIDE="seletor CSS" (esconde partes para medir o custo de cada uma)
import { chromium } from 'playwright-core'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const here = dirname(fileURLToPath(import.meta.url))
const benchSource = readFileSync(join(here, 'bench.js'), 'utf8').replace(/^\s*\/\/.*$/gm, '').trim()
const profilerSource = readFileSync(join(here, 'raf-profiler.js'), 'utf8')

const CHROME = process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe'
const url = process.argv[2] && process.argv[2].startsWith('http') ? process.argv[2] : 'http://localhost:4173/'
const wanted = process.argv.slice(2).filter((a) => !a.startsWith('http'))
const fxMode = process.env.FX_MODE || 'full'
const runs = Number(process.env.RUNS || 2)

const PROFILES = {
  'pc-fraco': {
    gpu: 'software', cpu: 4,
    context: { viewport: { width: 1366, height: 768 }, deviceScaleFactor: 1 },
  },
  'celular-fraco': {
    gpu: 'software', cpu: 6,
    context: {
      viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true,
      userAgent: 'Mozilla/5.0 (Linux; Android 12; SM-A125M) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0 Mobile Safari/537.36',
    },
  },
  // Máquinas fracas reais têm placa integrada: GPU ligada, CPU bem lenta
  'pc-antigo': {
    gpu: 'hardware', cpu: 6,
    context: { viewport: { width: 1366, height: 768 }, deviceScaleFactor: 1 },
  },
  'celular-basico': {
    gpu: 'hardware', cpu: 6,
    context: {
      viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true,
      userAgent: 'Mozilla/5.0 (Linux; Android 12; SM-A125M) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0 Mobile Safari/537.36',
    },
  },
  'pc-medio': {
    gpu: 'hardware', cpu: 2,
    context: { viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 },
  },
}

const SOFTWARE_GPU_ARGS = ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--disable-gpu-rasterization', '--disable-zero-copy']

async function runProfile(name) {
  const p = PROFILES[name]
  const browser = await chromium.launch({
    executablePath: CHROME,
    headless: true,
    args: p.gpu === 'software' ? SOFTWARE_GPU_ARGS : [],
  })
  const results = []
  try {
    for (let i = 0; i < runs; i++) {
      const context = await browser.newContext(p.context)
      await context.addInitScript((mode) => {
        try { sessionStorage.setItem('intro-visto', '1'); localStorage.setItem('fx-mode', mode) } catch { /* sem storage */ }
      }, fxMode)
      if (process.env.PROFILE) await context.addInitScript(profilerSource)
      // HIDE="seletor CSS": esconde partes da página para medir quanto cada uma custa
      // EXTRA_CSS="...": injeta CSS para testar uma otimização antes de aplicá-la no código
      if (process.env.EXTRA_CSS) {
        await context.addInitScript((css) => {
          document.addEventListener('DOMContentLoaded', () => {
            const st = document.createElement('style')
            st.textContent = css
            document.head.appendChild(st)
          })
        }, process.env.EXTRA_CSS)
      }
      if (process.env.HIDE) {
        await context.addInitScript((sel) => {
          document.addEventListener('DOMContentLoaded', () => {
            const st = document.createElement('style')
            st.textContent = `${sel}{display:none!important}`
            document.head.appendChild(st)
          })
        }, process.env.HIDE)
      }
      const page = await context.newPage()
      const errors = []
      page.on('pageerror', (e) => errors.push(String(e.message)))
      page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()) })
      const cdp = await context.newCDPSession(page)
      await cdp.send('Emulation.setCPUThrottlingRate', { rate: p.cpu })
      await page.goto(url, { waitUntil: 'load' })
      const renderer = await page.evaluate(() => {
        const gl = document.createElement('canvas').getContext('webgl')
        const ext = gl && gl.getExtension('WEBGL_debug_renderer_info')
        return ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : 'sem webgl'
      })
      const bench = await page.evaluate(`(${benchSource})()`)
      const extra = process.env.PROFILE
        ? await page.evaluate(() => Object.entries(window.__rafCost || {}).map(([k, v]) => [k, Math.round(v.ms), v.calls]).sort((a, b) => b[1] - a[1]).slice(0, 10))
        : undefined
      const quality = await page.evaluate(() => document.documentElement.dataset.quality || '-')
      results.push({ ...bench, qualidade: quality, gpu: String(renderer).slice(0, 40), erros: errors.slice(0, 3), raf: extra })
      await context.close()
    }
  } finally {
    await browser.close()
  }
  return results
}

const names = wanted.length ? wanted : Object.keys(PROFILES)
for (const name of names) {
  const res = await runProfile(name)
  console.log(JSON.stringify({ perfil: name, modo: fxMode, execucoes: res }, null, 1))
}
