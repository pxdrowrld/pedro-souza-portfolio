# Etapa 12 — Volta para página única (pedido do Pedro)

**Pedido:** "a página ainda é página única, com o gosto principal sendo scrollar para baixo, mantenha a página única" e "adicione as regras da faculdade, mas mude o mínimo do original".

## O que mudou em relação às etapas anteriores

1. **Uma página só de novo.** `pages/Home.tsx` monta todas as seções na ordem original:
   Hero → faixa curva → Sobre (com Formação) → Habilidades → Certificações → faixa de velocidade → "Sem nuvem" → Projetos → **No GitHub** → Contato.
   - Apagados: `pages/About.tsx`, `pages/Projects.tsx`, `pages/Contact.tsx` e a seção `Explore` (os atalhos da etapa 4, que não existiam no original).
2. **Rotas mantidas, sem trocar de tela.** O React Router continua exigido pelo curso:
   - `App.tsx` tem `{ path: ':secao?', element: <Home /> }` e `{ path: '*', element: <NotFound /> }`;
   - `/`, `/sobre`, `/projetos` e `/contato` mostram a mesma página e **rolam até a seção** (`useEffect` na rota + `lib/scroll.ts`, restaurado da versão original);
   - como é o mesmo elemento de rota, a página não remonta ao trocar de item do menu;
   - um slug desconhecido (`/xyz`) mostra o `NotFound`.
3. **Menu:**
   - o Header (exigido: Layout com Header, Outlet e Footer) usa `<Link>` para as rotas;
   - o item ativo agora segue a **rolagem** (novo hook `useActiveSection`, com IntersectionObserver), não só a URL;
   - clicar de novo no item da rota atual rola até a seção.
4. **`ScrollRestoration` removido:** brigava com a rolagem até a seção.
5. **Revertido o aumento de contraste da etapa 11** (`text-white/60`): não era exigência do curso e mudava o visual original. Os 8 arquivos voltaram exatamente como eram antes daquele commit.
6. **Cache de 10 min (sessionStorage) em `services/api.ts`.** Durante os testes, a API do GitHub chegou ao limite de 60 consultas/hora por IP. Com o cache, quem recarrega a página não gasta outra consulta. O teste passou a aceitar o aviso de limite como resultado correto quando o limite acabou.
7. **Correção:** ir para "Início" vindo de outra seção usava `window.scrollTo`. As correções de rolagem pendentes da navegação anterior puxavam a página de volta. Agora usa `scrollToSection('inicio')`, que cancela as anteriores.

## O que continua das exigências do curso

| Exigência | Como está |
|---|---|
| Pastas `components`, `pages`, `services`, `contexts`, `hooks` | Mantidas |
| React Router + Layout (Header, Footer, Outlet) | Mantido |
| Menu ligado a rotas | 4 rotas no menu, cada uma leva à sua seção |
| `services/api.ts` com fetch | Mantido (+ cache) |
| Button e Card | Mantidos (usados nos repositórios, no Hero e no 404) |
| ThemeContext + localStorage | Mantido |
| SPA fallback, ESLint, README, deploy | Mantidos |

## Risco a conferir com o professor

A Parte 2 da entrega parcial pede "no mínimo 3 páginas conectadas no menu". Aqui são 4 **rotas** no menu, mas elas mostram a mesma página única (cada uma rolando até a sua seção), e a pasta `pages/` tem só `Home` e `NotFound`. Se o professor exigir 3 telas separadas, a saída com menor mudança visual seria uma rota extra separada (por exemplo, `/projetos/:nome` com o detalhe de um projeto), mantendo a página única intacta.

## Verificação

- `tsc -b`, `eslint .` e `build`: 0 erros e 0 avisos.
- No navegador:
  - `/projetos` aberto direto rola até Projetos (topo da seção a 72px, logo abaixo do Header);
  - o clique em Contato rola até Contato;
  - rolar até Sobre muda o item ativo para "Sobre";
  - clicar de novo em Contato volta à seção;
  - o botão voltar do navegador leva de volta a Projetos.
- `scripts/prod-check.mjs` no build local: **178/178**. O item "Tentar de novo" não roda quando a API está no limite.
