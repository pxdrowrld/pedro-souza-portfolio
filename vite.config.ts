import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import type { Plugin } from 'vite'

// Pré-carrega a fonte do título (maior elemento da primeira tela)
function preloadHeroFont(): Plugin {
  return {
    name: 'preload-hero-font',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      handler(_html, ctx) {
        const file = Object.keys(ctx.bundle ?? {}).find((k) => k.includes('poppins-latin-700-normal') && k.endsWith('.woff2'))
        return file ? [{ tag: 'link', attrs: { rel: 'preload', as: 'font', type: 'font/woff2', href: `/${file}`, crossorigin: '' }, injectTo: 'head' }] : []
      },
    },
  }
}

export default defineConfig({
  // Caminhos absolutos: com React Router, uma URL como /projetos/ ou /a/b não pode quebrar os assets
  base: '/',
  plugins: [react(), tailwindcss(), preloadHeroFont()],
  build: {
    target: 'es2020',
    cssCodeSplit: true,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/gsap') || id.includes('@gsap')) return 'gsap'
          if (id.includes('node_modules/motion') || id.includes('framer-motion')) return 'motion'
          if (/node_modules[\\/](react|react-dom|scheduler)[\\/]/.test(id)) return 'react'
        },
      },
    },
  },
})
