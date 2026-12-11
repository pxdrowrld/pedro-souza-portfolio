import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import tseslint from 'typescript-eslint'
import { defineConfig, globalIgnores } from 'eslint/config'

// Configuração padrão do template React + TypeScript do Vite
export default defineConfig([
  // dist: build gerado. scripts: utilitários Node de teste de desempenho, fora do app.
  // .audit.local: cópia local de auditoria. src/components/reactbits: código de terceiros (React Bits)
  // copiado do registro oficial sem alterar a lógica; lintamos o código do projeto, não o do fornecedor.
  globalIgnores(['dist', 'scripts', '.audit.local', 'src/components/reactbits']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs.flat['recommended-latest'],
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      ecmaVersion: 2022,
      globals: globals.browser,
    },
  },
])
