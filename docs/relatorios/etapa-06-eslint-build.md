# Etapa 6 — ESLint e build de produção limpos

**Exigência do curso (entrega final, Parte 1):** rodar `npm run build` localmente e corrigir erros de compilação ou avisos do ESLint.

## O que foi feito

1. **ESLint instalado** com a configuração padrão do template React + TypeScript do Vite (`eslint.config.js`):
   `@eslint/js` recommended, `typescript-eslint` recommended, `eslint-plugin-react-hooks` (`recommended-latest`) e `eslint-plugin-react-refresh`.
   - `npm run lint` agora roda `eslint .`. O oxlint, que o projeto já usava, continua em `npm run lint:ox`.
2. **TypeScript 7.0 → 6.0.3.** O `typescript-eslint` (8.75) só aceita TypeScript `<6.1`. O TS 7 é a versão nativa nova e ainda não tem a API JavaScript que o ESLint usa. O `tsc -b` com o 6.0.3 compilou sem nenhuma mudança de código.
3. **Primeira execução: 109 problemas.** Quase todos em `src/components/reactbits/`, código de terceiros copiado do registro oficial do React Bits. A maior parte eram regras novas do React Compiler (`react-hooks/refs`).
   - Esse diretório ficou fora do lint (`globalIgnores`), com comentário explicando: o lint vale para o código do projeto, não para o do fornecedor.
   - Também ficaram de fora `dist`, `scripts` (utilitários Node de teste) e `.audit.local` (cópia local).
4. **Removidos 6 componentes React Bits sem uso:** GradualBlur, LineSidebar, ScrollFloat, ScrollReveal, SpotlightCard e StaggeredMenu.
5. **Corrigidos os 5 problemas do código próprio:**

| Arquivo | Regra | Correção |
|---|---|---|
| `components/layout/Header.tsx` | set-state-in-effect | Fechar o menu ao trocar de rota virou "ajuste de estado durante a renderização" (guarda o último `pathname`), o padrão recomendado pela documentação do React |
| `components/ui/WhenVisible.tsx` | set-state-in-effect | Mesmo padrão: `if (near && !seen) setSeen(true)` no render, sem efeito |
| `hooks/useGithubRepos.ts` | set-state-in-effect | O estado "carregando" passou a ser ligado no `retry()` (evento) e no estado inicial, não dentro do efeito |
| `contexts/ThemeContext.tsx` | only-export-components | `createContext`, tipos e a chave do storage foram para `contexts/theme-context.ts`. O `.tsx` exporta só o Provider |
| `components/ui/Intro.tsx` | only-export-components | `shouldPlayIntro` foi para `lib/intro.ts` |

## Resultado

```
npx eslint .        → 0 erros, 0 avisos
npx tsc -b          → sem erros
npm run build       → ✓ built, 0 avisos
```

Conferido também no navegador, sem nenhum erro no console:
- a navegação Início → Projetos continua funcionando;
- os 6 repositórios carregam;
- o tema continua aplicado.

## Pontos para o revisor olhar

- **Ignorar `reactbits/`:** se o professor exigir lint em 100% dos arquivos, a alternativa é corrigir o código vendorizado (58 avisos de `react-hooks/refs`), o que muda código de terceiros.
- **Downgrade do TypeScript:** reverter quando o `typescript-eslint` suportar o TS 7.
