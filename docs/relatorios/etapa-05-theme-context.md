# Etapa 5 — ThemeContext (tema claro e escuro)

**Exigência do curso (entrega parcial, Parte 3):** Context API básico (`ThemeContext`) para alternar entre tema claro e escuro em todo o app, salvando a preferência no `localStorage`.

## O que foi feito

### Lógica
- `src/contexts/ThemeContext.tsx`: `ThemeContext` + `ThemeProvider`.
  - Estado `theme: 'dark' | 'light'`. Valor inicial: o que está salvo em `localStorage['tema']`; sem nada salvo, segue `prefers-color-scheme` do sistema.
  - `setTheme` salva no `localStorage` dentro de `try/catch`: com o storage bloqueado, o tema funciona só na sessão, sem quebrar.
  - Um efeito aplica `data-theme` e `color-scheme` no `<html>` e atualiza a `<meta name="theme-color">`.
  - O valor do contexto é memorizado (`useMemo`/`useCallback`) para não renderizar todo o app à toa.
- `src/hooks/useTheme.ts`:
  - `useTheme()` lança um erro claro se for usado fora do Provider;
  - `useThemeColors()` devolve as cores do tema atual para componentes que recebem cor por prop (canvas/WebGL/SVG não leem variáveis CSS).
- `src/main.tsx`: o `<App />` fica dentro do `<ThemeProvider>`.
- `src/components/ui/ThemeToggle.tsx`: botão sol/lua no Header, com `aria-label` dinâmico ("Mudar para o tema claro").
- `index.html`:
  - um script inline aplica o tema salvo **antes da primeira pintura**, evitando piscar o tema errado ao abrir;
  - a tela de carregamento estática também respeita o tema.

### Visual
1. **Variáveis CSS** (`--bg`, `--fg`, `--muted`, `--accent`) com valores próprios em `:root[data-theme='light']`.
2. **Truque principal:** no Tailwind v4, classes como `text-white/75`, `border-white/10` e `bg-white/5` são geradas como `color-mix(var(--color-white) …)`. No tema claro, `--color-white` passa a ser tinta escura, então os ~200 usos de "branco translúcido" no projeto viram escuros sem reescrever cada componente.
3. **Texto iluminado (`.lit`):** degradê escuro próprio no tema claro.
4. **Ilhas escuras (`.dark-island`):** cards com arte e fundo próprios continuam escuros no tema claro, como contraste proposital. São eles: card "Sobre", card de formação, cards de projetos, bento de habilidades e a janela "Sem nuvem". A classe devolve as variáveis escuras só dentro deles.
5. **Arte WebGL feita para fundo escuro** (orbe pontilhado do Hero): `filter: invert(1) hue-rotate(180deg)` no tema claro (`.invert-on-light`). Logos SVG brancos recebem `invert(1)` (`.logo-img`).
6. **Componentes que recebem cor por prop** usam `useThemeColors()`: mira do cursor, faíscas do clique, separador da faixa curva, assinatura do rodapé, selo giratório, título "Entre em contato", texto da seção Projetos, degradê das habilidades, raios de luz do Hero, borda do "Ver projetos" e e-mail em degradê.
7. **Pontilhado global de fundo (Dither):** só no tema escuro; no claro ele tingia a página de cinza.

## Verificação

- `tsc` e `build`: sem erros.
- **Toggle no navegador:** claro → clique → `data-theme="dark"`, `localStorage.tema="dark"`, fundo `rgb(13,14,18)`, rótulo do botão "Mudar para o tema claro". Depois de recarregar, a página continua escura (a preferência persistiu).
- **Prints de página inteira no tema claro** (script `scripts/screenshots.mjs`) das 4 páginas, e prints do tema escuro para conferir que nada regrediu.

## Limitações conhecidas

- Os componentes do React Bits têm cores internas próprias. No tema claro, alguns (dock de redes no Contato, prisma de fundo) ficam com aparência suave, mas legível.
- A troca de tema não refaz animações já executadas: ela só muda as cores.

## Pontos para o revisor olhar

- O override de `--color-white` também afeta `bg-white` / `text-black` (ex.: skip link). Fica consistente (inverte junto), mas vale conferir.
- A ordem do script inline no `<head>` precisa ficar antes do CSS para evitar o flash.
