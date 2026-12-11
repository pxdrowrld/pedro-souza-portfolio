# Etapa 7 — SPA Fallback (redirecionamento de rotas)

**Exigência do curso (entrega final, Parte 2):** configurar o redirecionamento de rotas para que links diretos não resultem em erro 404 no servidor.

## O problema

Com React Router, `/sobre` e `/projetos` só existem no JavaScript. Ao abrir esses endereços direto (ou dar F5), o servidor procura um arquivo `sobre/index.html`, não encontra e responde 404.

## O que foi feito

1. **`vercel.json`** na raiz do projeto:
   - `rewrites`: qualquer caminho cai no `/index.html`. A Vercel serve primeiro os arquivos que existem de verdade (`/assets/...`, `/favicon.svg`, imagens) e só reescreve o que não existe. Quem decide a página é o React Router.
   - `headers`: os arquivos de `/assets/` (nome com hash) recebem `Cache-Control: public, max-age=31536000, immutable`.
2. **`public/_redirects`** com `/*  /index.html  200`: a regra equivalente para a Netlify, caso o deploy mude de plataforma (é a dica do enunciado).
3. **`vite.config.ts`: `base: './'` → `base: '/'`.**
   - Com caminhos relativos, uma URL de dois níveis (`/a/b/c` ou `/projetos/`) fazia o navegador buscar `./assets/...` em `/a/b/assets/...`: tela branca. Agora todos os assets são absolutos (`/assets/...`).
   - O pré-carregamento da fonte e o `index.html` (`/favicon.svg`, `/mark.svg`) também passaram a ser absolutos.
4. **Pasta `public/projetos` → `public/img/projetos`.** Uma pasta real chamada `projetos` no build tem o mesmo nome da rota `/projetos` e poderia ser servida no lugar da página. As referências foram atualizadas em `ProjectPreview.tsx`.
5. **Rota `*` (`NotFound`):** endereço que não existe mostra uma página 404 do próprio app, com link de volta.

## Verificação em produção (https://pedro-souza-portfolio.vercel.app)

Conferido com `curl` em cada caminho:

| Caminho | Resposta |
|---|---|
| `/`, `/sobre`, `/projetos`, `/contato` | 200 com o `index.html` atual (`index-D5TfWifR.js`, o mesmo hash do build local) |
| `/projetos/` (barra no fim), `/nao-existe`, `/a/b/c` | 200, e o app mostra a página certa ou a 404 própria |
| `/img/projetos/corvelus.webp`, `/favicon.svg` | o arquivo real (`image/webp`, `image/svg+xml`), sem reescrita |
| `/assets/index-*.js` | `Cache-Control: public, max-age=31536000, immutable` |

No navegador:
- `/a/b/c` mostrou "Página não encontrada", com estilo e scripts carregados;
- `/projetos` recarregado com F5 abriu a página certa, com "Projetos" ativo no menu e os 6 repositórios da API.
