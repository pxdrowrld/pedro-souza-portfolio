# Portfólio — React + Vite + React Bits

Portfólio de página única (tema escuro), feito do zero com **React 19, TypeScript, Vite, Tailwind CSS v4**
e componentes da biblioteca **[React Bits](https://reactbits.dev)** (variante TS + Tailwind, baixados do registro oficial).

## Rodar

```bash
npm install
npm run dev       # desenvolvimento em http://localhost:5173
npm run build     # gera a pasta dist/ otimizada
npm run preview   # testa o build de produção
```

## Personalizar (5 minutos)

Tudo que é pessoal fica em **`src/data/`**:

| Arquivo | O que editar |
|---|---|
| `src/data/profile.ts` | nome, cargos, frase, e-mail, redes, "sobre mim", formação, link do CV |
| `src/data/projects.ts` | textos e stacks dos 4 projetos |
| `src/data/skills.tsx` | tecnologias exibidas (ícones do `react-icons/si`) |
| `public/logo.svg` / `public/favicon.svg` | logo e ícone da aba |
| `index.html` | título da aba e descrição para Google/redes |

CV: coloque o PDF em `public/` (ex.: `public/cv.pdf`) e defina `cvUrl: '/cv.pdf'` no `profile.ts`.

Os projetos **não têm links** de propósito: todos estão em desenvolvimento. As imagens dos cards são
ilustrações feitas em JSX/CSS (`src/sections/ProjectPreview.tsx`), não prints reais.

## Componentes React Bits usados

Veja a tabela completa em `CONTEXTO_SESSAO.md` (seção 5).

## Otimizações

- Seções abaixo da dobra e o fundo WebGL são carregados sob demanda (`React.lazy`), em chunks separados.
- O LightRays só renderiza enquanto o hero está visível e limita o DPR a 1.5.
- `prefers-reduced-motion` desliga WebGL, ruído, faíscas e marquees.
- Fontes self-hosted (Fontsource), sem bloquear a renderização em CDN.
- HTML semântico, `lang="pt-BR"`, link "pular para o conteúdo", títulos reais para leitores de tela.

## Publicar grátis

**Vercel**: importe o repositório em vercel.com → framework "Vite" → Deploy.
**Netlify**: build `npm run build`, pasta `dist`.
