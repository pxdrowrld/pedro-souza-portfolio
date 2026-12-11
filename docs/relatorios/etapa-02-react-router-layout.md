# Etapa 2 — React Router, Layout e páginas

**Exigência do curso (entrega parcial, Parte 2):** React Router com Layout principal (Header, Footer e Outlet) e no mínimo 3 páginas conectadas no menu.

## O que foi feito

- Instalado `react-router` 8.5.4 (o pacote único das versões novas; `react-router-dom` não é mais necessário).
- `src/App.tsx` agora só define as rotas com `createBrowserRouter` + `RouterProvider`:

| Rota | Página | Conteúdo |
|---|---|---|
| `/` | `pages/Home.tsx` | Hero + faixas animadas |
| `/sobre` | `pages/About.tsx` | Sobre mim, formação, habilidades, certificações |
| `/projetos` | `pages/Projects.tsx` | Projetos + prova de IA local |
| `/contato` | `pages/Contact.tsx` | E-mail e redes |
| `*` | `pages/NotFound.tsx` | Página 404 própria |

- `src/components/layout/Layout.tsx`: `Header` + `<Outlet />` + `Footer`, mais os efeitos globais que antes ficavam no App (intro, pontilhado, granulado, mira, qualidade adaptativa, refresh do GSAP). Inclui `<ScrollRestoration />`: ao trocar de página a rolagem volta ao topo, e o botão voltar do navegador restaura a posição.
- `src/components/layout/Header.tsx`: logo (link para `/`), menu com `NavLink` (a página atual fica destacada), botão "Modo leve" e, no celular, um botão que abre e fecha um painel com o menu. O painel fecha ao trocar de página e com a tecla Esc; usa `aria-expanded` e `aria-controls`.
- `navItems` (em `data/profile.ts`) virou a lista de rotas e alimenta o Header e o Footer, então os dois menus nunca ficam diferentes.
- Links internos antigos por âncora (`#projetos`, `#sobre`, `#contato`) viraram `<Link to="...">` ou `navigate(...)`: Hero ("Ver projetos", selo giratório, seta), ProfileCard ("Contato") e Footer.
- Novo hook `hooks/usePageTitle.ts`: o título da aba muda por página ("Projetos | Pedro Souza").
- Removidos por ficarem sem uso: `lib/scroll.ts` (rolagem até a âncora), `hooks/useHashLinks.ts` e a barra lateral de seções (`LineSidebar` deixou de ser usada no App; o arquivo do React Bits continua na pasta).
- O degradê/desfoque fixo no topo (GradualBlur) saiu: o próprio Header agora tem fundo translúcido com desfoque.
- Variáveis de cor `--fg`, `--muted` e `--accent` criadas no `:root` (base para o tema da etapa 5). O CSS do Header fica em `@layer components`, para que utilitários do Tailwind como `md:hidden` consigam sobrescrevê-lo. Antes disso, o botão do menu aparecia também no desktop: o CSS fora de camada vencia o utilitário.

## Decisões

- **Home no pacote principal, as outras páginas com `lazy()`:** a primeira tela abre sem esperar o código das outras.
- **Contexto do Outlet:** o Layout passa `{ introDone }` para as páginas via `useOutletContext`, porque o Hero precisa saber quando a animação de entrada acabou.

## Verificação

- `tsc` e `npm run build`: sem erros.
- No navegador (`vite preview`):
  - as 4 rotas abrem direto pela URL e o título da aba muda;
  - o item ativo do menu fica destacado;
  - no celular (375px), o painel abre, leva para a página clicada e fecha sozinho; a página abre no topo (`scrollY 0`) e não há rolagem lateral (`scrollWidth` 375).

## Pontos para o revisor olhar

- `useEffect(() => setOpen(false), [pathname])` no Header: é o padrão simples para fechar o painel ao navegar. A alternativa seria fechar no `onClick` de cada link.
- As seções mantêm os `id` antigos (`#sobre`...), sem uso agora, mas inofensivos.
