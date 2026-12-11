# Etapa 11 — Conferência final e deploy

## O que foi feito

1. **impeccable detect** nos arquivos novos e nas 4 páginas renderizadas.
   - Corrigido: contraste dos textos secundários. 13 arquivos passaram de `text-white/30…/50` para `text-white/60`, que dá mais de 4,5:1 no fundo `#0d0e12`.
   - Mantidos de propósito, por já serem a identidade visual aprovada: títulos em degradê, rótulos numerados acima dos títulos, halos de luz.
2. **Correções que apareceram nos prints da etapa 9:** painel do menu no celular opaco e nome do ProfileCard legível no tema claro.
3. **ESLint, tsc e build:** 0 erros e 0 avisos.
4. **Deploy final na Vercel.** O hash em produção (`index-Dzj5LZp1.js`) confere com o build local.
5. **Bateria de testes e Lighthouse:** ver `relatorio-bateria-de-testes.md`.
6. **Relatório de otimização:** ver `relatorio-otimizacao.md`.

## Links da entrega

- **Deploy:** https://pedro-souza-portfolio.vercel.app
- **Repositório:** https://github.com/pxdrowrld/pedro-souza-portfolio

## Checklist do curso

### Entrega parcial

| Exigência | Onde |
|---|---|
| Pastas `components`, `pages`, `services`, `contexts`, `hooks` | `src/` (etapa 1) |
| React Router + Layout (Header, Footer, Outlet) | `src/App.tsx`, `src/components/layout/` (etapa 2) |
| 3+ páginas no menu | Início, Sobre, Projetos, Contato (etapa 2) |
| Serviço com fetch | `src/services/api.ts` (etapa 3) |
| Button e Card com Tailwind | `src/components/ui/Button.tsx`, `Card.tsx` (etapa 4) |
| ThemeContext + localStorage | `src/contexts/` (etapa 5) |
| Reflexão 1 no README | README, seção "Reflexões" |

### Entrega final

| Exigência | Onde |
|---|---|
| Build sem erros nem avisos do ESLint | etapa 6 |
| Publicado na Vercel | https://pedro-souza-portfolio.vercel.app |
| SPA fallback | `vercel.json`, `public/_redirects` (etapa 7) |
| Testes em produção | `scripts/prod-check.mjs`, 179/179 (etapa 8) |
| README com descrição, prints, tecnologias, como rodar e links | `README.md` (etapa 9) |
| Reflexão 2 no README | README, seção "Reflexões" |
| Repositório no GitHub | etapa 10 |
