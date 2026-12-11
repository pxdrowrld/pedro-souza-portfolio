# Etapa 1 — Estrutura de pastas

**Exigência do curso (entrega parcial, Parte 1):** pastas `components`, `pages`, `services`, `contexts`, `hooks` e escopo do projeto.

## O que foi feito

Antes, o código ficava espalhado em `src/sections`, `src/ui`, `src/hooks.ts`, `src/effects.ts` e `src/quality.ts`.
Agora:

```
src/
├── components/
│   ├── reactbits/   # componentes visuais da biblioteca React Bits (sem alteração de lugar)
│   ├── sections/    # blocos grandes de conteúdo (Hero, About, Projects...) — antes src/sections
│   └── ui/          # peças pequenas reutilizáveis (SectionTitle, WhenVisible...) — antes src/ui
├── hooks/           # um hook por arquivo + index.ts que reexporta — antes um único src/hooks.ts
│   ├── useReducedMotion.ts
│   ├── useIsTouch.ts
│   ├── useNearViewport.ts
│   ├── useHashLinks.ts
│   └── index.ts
├── lib/             # lógica sem React: effects.ts (modo leve), quality.ts (qualidade adaptativa), scroll.ts
├── data/            # conteúdo do portfólio (perfil, projetos, skills, certificações)
├── pages/           # criada na etapa 2
├── services/        # criada na etapa 3
└── contexts/        # criada na etapa 5
```

## Como foi feito

1. Commit de base (`a987780`) com o estado anterior, para que cada etapa tenha seu próprio diff.
2. Script Node (fora do projeto) que:
   - moveu os 20 arquivos com `git mv` (o histórico de cada arquivo é preservado);
   - reescreveu todo import relativo: resolve o caminho antigo do alvo, aplica o mapa antigo→novo e recalcula o caminho relativo a partir do novo local do arquivo.
3. `src/hooks.ts` foi dividido em um arquivo por hook. `scrollToSection` não é hook (é uma função comum), então foi para `src/lib/scroll.ts`.
4. `React.RefObject` (global implícito) virou `import { type RefObject } from 'react'` em `useNearViewport.ts`.

## Verificação

- `npx tsc --noEmit -p tsconfig.app.json`: sem erros.
- `npm run build`: passa.
- `oxlint`: só 2 avisos antigos em componentes React Bits de terceiros não usados (Dock, PixelCard) — tratados na etapa 6.
- Nenhuma mudança visual ou de comportamento: só caminhos de arquivo.

## Escopo do projeto (planejamento)

Portfólio pessoal de Pedro Souza (Software Engineer em formação, foco em IA/ML):
- **Início:** apresentação, frase, chamada para os projetos.
- **Projetos:** os 4 projetos, a prova de IA local e os repositórios públicos vindos da API do GitHub.
- **Sobre:** texto sobre mim, formação, idiomas, habilidades e certificações.
- **Contato:** e-mail e redes.
- Tema claro e escuro, responsivo, publicado na Vercel.

## Pontos para o revisor olhar

- Algum import quebrado em caminho dinâmico (`lazy(() => import(...))`)? O script também trata `import(`; o tsc e o build passaram.
- `src/lib` não está na lista do curso; foi criada para não misturar lógica sem React dentro de `hooks`.
