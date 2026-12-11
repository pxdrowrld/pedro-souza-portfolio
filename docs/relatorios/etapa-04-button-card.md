# Etapa 4 — Componentes base Button e Card (Tailwind)

**Exigência do curso (entrega parcial, Parte 2):** componentes base (Button, Card) estilizados com Tailwind.

## O que foi feito

### `src/components/ui/Button.tsx`
- Variantes `primary` (preenchido) e `ghost` (contorno), tamanhos `md` e `sm`.
- O mesmo componente vira o elemento certo:
  - `to` → `<Link>` do React Router (navegação interna);
  - `href` → `<a>` (link externo ou download);
  - nenhum dos dois → `<button type="button">`.
- Tipagem com união discriminada: o TypeScript não deixa passar `to` e `href` ao mesmo tempo.
- Estados de foco visível (`focus-visible:outline`), hover e desabilitado.
- Cores só por variáveis CSS (`--fg`, `--bg`, `--accent`), então já funciona nos dois temas da etapa 5.

### `src/components/ui/Card.tsx`
- Superfície base: borda fina, fundo levemente elevado, cantos de 18px, `p-6`.
- `as` escolhe a tag semântica (`div`, `article`, `li`).
- `interactive` realça a borda e eleva o card 2px no hover e no foco interno (`focus-within`), para quem navega por teclado.

## Onde são usados

- **Hero:** botões "GitHub" e "Baixar CV". Antes era a classe CSS `.btn-ghost`, que foi removida do `index.css`.
- **NotFound:** botão "Voltar ao início".
- **Nova seção `Explore` na Home:** 3 Cards com Button que levam a Sobre, Projetos e Contato. A Home também ganhou conteúdo para guiar a navegação entre as páginas.
- **`GithubRepos`:** Cards dos repositórios, esqueletos, caixa de erro e botões "Tentar de novo" e "Ver perfil completo".

## Verificação

- `tsc` e `build`: sem erros.
- Visual conferido no navegador: Home (Explore) e `/projetos` (repositórios).

## Pontos para o revisor olhar

- O `as` do Card aceita só 3 tags de propósito, para manter a tipagem simples.
- Os componentes vindos do React Bits (StarBorder do "Ver projetos", ProfileCard etc.) continuam com o estilo próprio. Button e Card são a base para o código novo.
